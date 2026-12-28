import {
  ResourceNotFoundError,
  ResourceTemplate,
} from "@modelcontextprotocol/server";
import { loadArticles } from "./articles.ts";
import {
  benchmarkRecord,
  benchmarkSlug,
  findBenchmark,
  findProfession,
  loadBenchmarkCorpus,
  loadRanking,
  professionRecord,
} from "./benchmarks.ts";
import type { Domain, Locale } from "./content.ts";
import { resourceSurfaceOf, resourceUri } from "./resource-uris.ts";
import type { Surface } from "./surfaces.ts";
import { mergedLabs, type HomericKind, type McpContent } from "./tools.ts";
import { PhysicalAiRejection, getPhysicalAiItem, listPhysicalAi, type PhysicalAiItemType } from "./physical-ai.ts";

const LOCALES = ["en", "es", "pt", "fr", "de", "ja", "zh", "hi", "ar"] as const satisfies readonly Locale[];
const LOCAL_CACHE = { ttlMs: 60 * 60 * 1000, cacheScope: "public" } as const;
const FEDERATED_CACHE = { ttlMs: 5 * 60 * 1000, cacheScope: "public" } as const;

type ResourceResult = {
  contents: Array<{ uri: string; mimeType: string; text: string }>;
};

type TemplateVariables = Record<string, string | string[]>;
type ResourceListEntry = {
  uri: string;
  name: string;
  title?: string;
  description?: string;
  mimeType?: string;
};

export interface McpResourceServer {
  registerResource(
    name: string,
    uri: string,
    config: Record<string, unknown>,
    callback: (uri: URL, context: unknown) => ResourceResult | Promise<ResourceResult>,
  ): unknown;
  registerResource(
    name: string,
    template: ResourceTemplate,
    config: Record<string, unknown>,
    callback: (
      uri: URL,
      variables: TemplateVariables,
      context: unknown,
    ) => ResourceResult | Promise<ResourceResult>,
  ): unknown;
}

export type McpResourceOutcome = "ok" | "not_found" | "error";

export interface McpResourceResultEvent {
  resource: string;
  uri: string;
  surface: Surface;
  outcome: McpResourceOutcome;
}

export interface McpResourceTelemetry {
  resourceResult?(event: McpResourceResultEvent): void;
}

export interface ResourceManifestEntry {
  name: string;
  title: string;
  description: string;
  uri_template: string;
  surface: Surface;
  federated: boolean;
}

const RESOURCE_MANIFEST: readonly ResourceManifestEntry[] = [
  {
    name: "corpus-overview",
    title: "SANTISMM corpus overview",
    description: "Read the corpus map, licences, languages, extensions and bulk-ingest URLs.",
    uri_template: resourceUri.overview(),
    surface: "meta",
    federated: false,
  },
  ...(["knowledge", "patterns", "architectures", "governance"] as const).map((domain) => ({
    name: `${domain}-unit`,
    title: `${domain[0].toUpperCase()}${domain.slice(1)} unit`,
    description: `Read one complete ${domain} unit, localised and carrying provenance plus canonical citation URLs.`,
    uri_template: `santismm://${domain}/{locale}/{slug}`,
    surface: "core" as const,
    federated: false,
  })),
  {
    name: "handbook-chapter",
    title: "Harness Engineering Handbook chapter",
    description: "Read one complete Handbook chapter by stable id or slug and locale.",
    uri_template: "santismm://handbook/{locale}/{id}",
    surface: "core",
    federated: false,
  },
  {
    name: "first-party-article",
    title: "First-party essay",
    description: "Read one complete first-party essay from the canonical Articles API.",
    uri_template: "santismm://articles/{slug}",
    surface: "articles",
    federated: true,
  },
  {
    name: "lab-definition",
    title: "SANTISMM Lab definition",
    description: "Read one calculator, converter, experiment or educational-game definition without executing it.",
    uri_template: "santismm://labs/{slug}",
    surface: "labs",
    federated: true,
  },
  {
    name: "homeric-atlas-artifact",
    title: "Homeric Atlas artifact",
    description: "Read one place, episode or route with competing identifications and rubric evidence.",
    uri_template: "santismm://homeric/{kind}/{locale}/{slug}",
    surface: "homeric_atlas",
    federated: false,
  },
  {
    name: "epistemic-claim",
    title: "Epistemic claim record",
    description: "Read one load-bearing claim, including limits and falsification criteria.",
    uri_template: "santismm://claims/{locale}/{id}",
    surface: "claims",
    federated: false,
  },
  // Appended, not inserted: the registrations below address this array by
  // index (`[0]`, `slice(1, 5)`), so an entry in the middle would shift the
  // core domains onto the wrong readers.
  {
    name: "author-profile",
    title: "Who wrote this corpus",
    description:
      "Read the author's professional facts: name and its other forms, current role with its start date, previous organisations, the frameworks he authored, how to cite, licence, and when these facts were last verified.",
    uri_template: resourceUri.authorProfile(),
    surface: "meta",
    federated: false,
  },
  {
    name: "profession-ranking",
    title: "AI model ranking for one profession",
    description: "Read one profession's AI model ranking from benchmarks.santismm.com, with its direct or indirect evaluation and the tasks no benchmark measures.",
    uri_template: "santismm://professions/{id}",
    surface: "benchmarks",
    federated: true,
  },
  {
    name: "benchmark-record",
    title: "AI benchmark record",
    description: "Read one benchmark from the AI Agent Benchmarks catalogue: SOTA, saturation, source, radar axis and recorded model scores.",
    uri_template: "santismm://benchmarks/{slug}",
    surface: "benchmarks",
    federated: true,
  },
  // Physical AI: most of the catalogue is reading, not action, so it is served
  // here instead of as more tools. Appended, for the same index reason as above.
  {
    name: "physical-ai-platform",
    title: "Physical AI platform sheet",
    description: "Read one robot platform: specs with test conditions and provenance, autonomy by task, evidence stage, access, lifecycle and the sources behind each claim.",
    uri_template: "santismm://physical-ai/platforms/{slug}{?locale}",
    surface: "physical_ai",
    federated: true,
  },
  {
    name: "physical-ai-case-study",
    title: "Physical AI documented deployment",
    description: "Read one documented deployment: sourced facts, published KPIs (null where unpublished), payback if published, and integration, maintenance and scaling lessons.",
    uri_template: "santismm://physical-ai/case-studies/{slug}{?locale}",
    surface: "physical_ai",
    federated: true,
  },
  {
    name: "physical-ai-guide",
    title: "Physical AI guide",
    description: "Read the enterprise deployment guide or the operational-continuity guide for robot fleets, as structured sections.",
    uri_template: "santismm://physical-ai/guides/{slug}{?locale}",
    surface: "physical_ai",
    federated: true,
  },
  {
    name: "physical-ai-taxonomy",
    title: "Physical AI taxonomy",
    description: "Read the reference taxonomy: families, autonomy levels 0–5, coordination, control modes, sensors, environments and sectors.",
    uri_template: "santismm://physical-ai/taxonomy{?locale}",
    surface: "physical_ai",
    federated: true,
  },
  {
    name: "physical-ai-methodology",
    title: "Physical AI evidence methodology",
    description: "Read how evidence levels A–D are derived, the spec-condition policy and what is documented versus modelled.",
    uri_template: "santismm://physical-ai/methodology{?locale}",
    surface: "physical_ai",
    federated: true,
  },
  {
    name: "physical-ai-source",
    title: "Physical AI cited source",
    description: "Read one cited source: publisher, date, accessed date, provenance, review, support and its derived evidence level.",
    uri_template: "santismm://physical-ai/sources/{id}{?locale}",
    surface: "physical_ai",
    federated: true,
  },
  {
    name: "physical-ai-sources",
    title: "Physical AI bibliography",
    description: "Read every cited source of the Physical AI dataset at once, resolved, each with its derived A–D evidence level — including sources no platform, case or guide cites.",
    uri_template: "santismm://physical-ai/sources{?locale}",
    surface: "physical_ai",
    federated: true,
  },
] as const;

export function resourceManifest(): ResourceManifestEntry[] {
  return RESOURCE_MANIFEST.map((entry) => ({ ...entry }));
}

function stringVariable(value: unknown): string {
  if (Array.isArray(value)) return String(value[0] ?? "");
  return typeof value === "string" ? value : "";
}

function localeVariable(value: unknown, uri: URL): Locale {
  const locale = stringVariable(value);
  if ((LOCALES as readonly string[]).includes(locale)) return locale as Locale;
  throw new ResourceNotFoundError(uri.href, `Unsupported locale in ${uri.href}`);
}

function jsonResource(uri: URL, value: unknown): ResourceResult {
  return {
    contents: [
      {
        uri: uri.href,
        mimeType: "application/json",
        text: JSON.stringify(value, null, 2),
      },
    ],
  };
}

function cardText(value: Record<string, unknown>): string | undefined {
  for (const key of ["summary", "description", "statement"]) {
    const text = value[key];
    if (typeof text === "string" && text.trim()) return text.trim().slice(0, 280);
  }
  return undefined;
}

function listEntry(
  uri: string,
  fallbackName: string,
  value: Record<string, unknown>,
): ResourceListEntry {
  return {
    uri,
    name: fallbackName,
    title: String(value.name ?? value.title ?? value.label ?? value.statement ?? fallbackName),
    description: cardText(value),
    mimeType: "application/json",
  };
}

function completeFrom(values: () => string[]) {
  return (prefix: string) =>
    values()
      .filter((value) => value.toLowerCase().startsWith(prefix.toLowerCase()))
      .slice(0, 50);
}

function observeRead(
  name: string,
  surface: Surface,
  telemetry: McpResourceTelemetry | undefined,
  callback: (uri: URL, variables: TemplateVariables) => ResourceResult | Promise<ResourceResult>,
) {
  return async (uri: URL, variables: TemplateVariables): Promise<ResourceResult> => {
    try {
      const result = await callback(uri, variables);
      try {
        telemetry?.resourceResult?.({ resource: name, uri: uri.href, surface, outcome: "ok" });
      } catch {
        // Observation can never break a resource response.
      }
      return result;
    } catch (error) {
      try {
        telemetry?.resourceResult?.({
          resource: name,
          uri: uri.href,
          surface,
          outcome: error instanceof ResourceNotFoundError ? "not_found" : "error",
        });
      } catch {
        // Preserve the resource error.
      }
      throw error;
    }
  };
}

/**
 * The enumerations, computed once per content provider.
 *
 * `resources/list` was the slowest method on the endpoint by an order of
 * magnitude — 455 ms average and a 1 s p95 on 9 Sep 2026, against 12–22 ms
 * for everything else — and the whole cost was rebuilding the same answer:
 * 987 cards, every unit in every locale, summarised on each call (217 ms of
 * construction, 2 ms of serialisation, and a second pass exactly as slow as
 * the first because nothing upstream remembers).
 *
 * The corpus is read from files fixed at build time, so within a process the
 * listing cannot change; the route already promises as much with a one-hour
 * `cacheHint` on this very method. Keyed by provider rather than held in a
 * closure because the stateless HTTP transport re-runs `registerResources`
 * for every request: a closure would be born and die with the request, and
 * the memo would never be hit. `WeakMap` so a provider built for one test
 * does not pin its listing for the next.
 */
const LISTINGS = new WeakMap<McpContent, Map<string, ResourceListEntry[]>>();

function remembered(
  content: McpContent,
  key: string,
  build: () => ResourceListEntry[],
): () => ResourceListEntry[] {
  return () => {
    let perProvider = LISTINGS.get(content);
    if (!perProvider) {
      perProvider = new Map();
      LISTINGS.set(content, perProvider);
    }
    let listing = perProvider.get(key);
    if (!listing) {
      listing = build();
      perProvider.set(key, listing);
    }
    // A fresh array each time: the SDK may hand it on, and a caller that sorts
    // or pages in place must not be editing the memo.
    return [...listing];
  };
}

function localTemplate(
  pattern: string,
  list: () => ResourceListEntry[],
  complete: Record<string, (prefix: string) => string[]>,
): ResourceTemplate {
  return new ResourceTemplate(pattern, {
    list: () => ({ resources: list() }),
    complete,
  });
}

function templateConfig(entry: ResourceManifestEntry, cacheHint = LOCAL_CACHE) {
  return {
    title: entry.title,
    description: entry.description,
    mimeType: "application/json",
    cacheHint,
  };
}

/** Register the read-only content surface once for both stdio and HTTP. */
export function registerResources(
  server: McpResourceServer,
  content: McpContent,
  telemetry?: McpResourceTelemetry,
): void {
  const overview = RESOURCE_MANIFEST[0];
  server.registerResource(
    overview.name,
    overview.uri_template,
    templateConfig(overview),
    observeRead(overview.name, overview.surface, telemetry, (uri) =>
      jsonResource(uri, { ...content.overview(), resource_uri: resourceUri.overview() }),
    ) as unknown as (uri: URL, context: unknown) => Promise<ResourceResult>,
  );

  // Same document the `get_author_profile` tool returns: an agent that found
  // the citation facts through a tool call and an agent that read them as a
  // resource must not get different answers.
  const author = RESOURCE_MANIFEST.find((e) => e.name === "author-profile")!;
  server.registerResource(
    author.name,
    author.uri_template,
    templateConfig(author),
    observeRead(author.name, author.surface, telemetry, (uri) =>
      jsonResource(uri, { resource_uri: resourceUri.authorProfile(), ...PROFILE }),
    ) as unknown as (uri: URL, context: unknown) => Promise<ResourceResult>,
  );

  const core = RESOURCE_MANIFEST.slice(1, 5);
  for (const entry of core) {
    const domain = entry.name.replace(/-unit$/, "") as Domain;
    const slugs = () =>
      (content.listDomain(domain, "en") as Array<Record<string, unknown>>)
        .map((item) => String(item.slug ?? ""))
        .filter(Boolean);
    const template = localTemplate(
      entry.uri_template,
      remembered(content, entry.name, () => LOCALES.flatMap((locale) =>
        (content.listDomain(domain, locale) as Array<Record<string, unknown>>).map((item) => {
          const slug = String(item.slug ?? "");
          return listEntry(resourceUri.core(domain, slug, locale), `${domain}/${slug}@${locale}`, item);
        }),
      )),
      { locale: completeFrom(() => [...LOCALES]), slug: completeFrom(slugs) },
    );
    server.registerResource(
      entry.name,
      template,
      templateConfig(entry),
      observeRead(entry.name, entry.surface, telemetry, (uri, variables) => {
        const locale = localeVariable(variables.locale, uri);
        const slug = stringVariable(variables.slug);
        const value = content.getEntry(domain, slug, locale);
        if (!value) throw new ResourceNotFoundError(uri.href);
        return jsonResource(uri, value);
      }),
    );
  }

  const handbook = RESOURCE_MANIFEST[5];
  const handbookIds = () =>
    (content.listHandbook("en") as Array<Record<string, unknown>>)
      .flatMap((item) => [String(item.id ?? ""), String(item.slug ?? "")])
      .filter(Boolean);
  server.registerResource(
    handbook.name,
    localTemplate(
      handbook.uri_template,
      remembered(content, handbook.name, () => LOCALES.flatMap((locale) =>
        (content.listHandbook(locale) as Array<Record<string, unknown>>).map((item) => {
          const id = String(item.id ?? item.slug ?? "");
          return listEntry(resourceUri.handbook(id, locale), `handbook/${id}@${locale}`, item);
        }),
      )),
      { locale: completeFrom(() => [...LOCALES]), id: completeFrom(handbookIds) },
    ),
    templateConfig(handbook),
    observeRead(handbook.name, handbook.surface, telemetry, (uri, variables) => {
      const locale = localeVariable(variables.locale, uri);
      const id = stringVariable(variables.id);
      const value = content.getHandbookChapter(id, locale);
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, value);
    }),
  );

  const articles = RESOURCE_MANIFEST[6];
  server.registerResource(
    articles.name,
    new ResourceTemplate(articles.uri_template, { list: undefined }),
    templateConfig(articles, FEDERATED_CACHE),
    observeRead(articles.name, articles.surface, telemetry, async (uri, variables) => {
      const slug = stringVariable(variables.slug);
      const value = (await loadArticles()).find((article) => article.slug === slug);
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, { ...value, resource_uri: resourceUri.article(value.slug) });
    }),
  );

  const labs = RESOURCE_MANIFEST[7];
  server.registerResource(
    labs.name,
    new ResourceTemplate(labs.uri_template, { list: undefined }),
    templateConfig(labs, FEDERATED_CACHE),
    observeRead(labs.name, labs.surface, telemetry, async (uri, variables) => {
      const slug = stringVariable(variables.slug);
      const value = (await mergedLabs(content)).find((lab) => lab.slug === slug);
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, value);
    }),
  );

  const homeric = RESOURCE_MANIFEST[8];
  const kinds = ["places", "episodes", "routes"] as const satisfies readonly HomericKind[];
  const homericSlugs = () =>
    kinds.flatMap((kind) =>
      (content.listHomeric(kind, "en") as Array<Record<string, unknown>>)
        .map((item) => String(item.slug ?? ""))
        .filter(Boolean),
    );
  server.registerResource(
    homeric.name,
    localTemplate(
      homeric.uri_template,
      remembered(content, homeric.name, () => kinds.flatMap((kind) => LOCALES.flatMap((locale) =>
        (content.listHomeric(kind, locale) as Array<Record<string, unknown>>).map((item) => {
          const slug = String(item.slug ?? "");
          return listEntry(resourceUri.homeric(kind, slug, locale), `homeric/${kind}/${slug}@${locale}`, item);
        }),
      ))),
      {
        kind: completeFrom(() => [...kinds]),
        locale: completeFrom(() => [...LOCALES]),
        slug: completeFrom(homericSlugs),
      },
    ),
    templateConfig(homeric),
    observeRead(homeric.name, homeric.surface, telemetry, (uri, variables) => {
      const kind = stringVariable(variables.kind) as HomericKind;
      const locale = localeVariable(variables.locale, uri);
      const slug = stringVariable(variables.slug);
      if (!(kinds as readonly string[]).includes(kind)) throw new ResourceNotFoundError(uri.href);
      const value = content.getHomeric(kind, slug, locale);
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, value);
    }),
  );

  const claims = RESOURCE_MANIFEST[9];
  const claimIds = () =>
    (content.listClaims(undefined, "en") as Array<Record<string, unknown>>)
      .flatMap((item) => [String(item.id ?? ""), String(item.slug ?? "")])
      .filter(Boolean);
  server.registerResource(
    claims.name,
    localTemplate(
      claims.uri_template,
      remembered(content, claims.name, () => LOCALES.flatMap((locale) =>
        (content.listClaims(undefined, locale) as Array<Record<string, unknown>>).map((item) => {
          const id = String(item.id ?? item.slug ?? "");
          return listEntry(resourceUri.claim(id, locale), `claims/${id}@${locale}`, item);
        }),
      )),
      { locale: completeFrom(() => [...LOCALES]), id: completeFrom(claimIds) },
    ),
    templateConfig(claims),
    observeRead(claims.name, claims.surface, telemetry, (uri, variables) => {
      const locale = localeVariable(variables.locale, uri);
      const id = stringVariable(variables.id);
      const value = content.getClaim(id, locale);
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, value);
    }),
  );

  const professions = RESOURCE_MANIFEST[11];
  server.registerResource(
    professions.name,
    new ResourceTemplate(professions.uri_template, { list: undefined }),
    templateConfig(professions, FEDERATED_CACHE),
    observeRead(professions.name, professions.surface, telemetry, async (uri, variables) => {
      const file = await loadRanking();
      const value = findProfession(file, stringVariable(variables.id));
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, { ...professionRecord(value, file), resource_uri: resourceUri.profession(value.id) });
    }),
  );

  const benchmarks = RESOURCE_MANIFEST[12];
  server.registerResource(
    benchmarks.name,
    new ResourceTemplate(benchmarks.uri_template, { list: undefined }),
    templateConfig(benchmarks, FEDERATED_CACHE),
    observeRead(benchmarks.name, benchmarks.surface, telemetry, async (uri, variables) => {
      const corpus = await loadBenchmarkCorpus();
      const value = findBenchmark(corpus, stringVariable(variables.slug));
      if (!value) throw new ResourceNotFoundError(uri.href);
      return jsonResource(uri, { ...benchmarkRecord(corpus, value), resource_uri: resourceUri.benchmark(benchmarkSlug(value.name)) });
    }),
  );

  // Physical AI — seven templates over one reader. Like Articles and Labs they do
  // not enumerate: `resources/list` stays local and fast (it was once the
  // slowest method on the endpoint), and a federated host must not add network
  // latency to it. Slugs still complete from the host's own lists.
  const physical: Array<{ name: string; type: PhysicalAiItemType; variable?: "slug" | "id"; list?: "platforms" | "case-studies" | "guides" | "sources" }> = [
    { name: "physical-ai-platform", type: "platform", variable: "slug", list: "platforms" },
    { name: "physical-ai-case-study", type: "case_study", variable: "slug", list: "case-studies" },
    { name: "physical-ai-guide", type: "guide", variable: "slug", list: "guides" },
    { name: "physical-ai-taxonomy", type: "taxonomy" },
    { name: "physical-ai-methodology", type: "methodology" },
    { name: "physical-ai-source", type: "source", variable: "id", list: "sources" },
    // The bibliography: type source with no id reads /api/sources.
    { name: "physical-ai-sources", type: "source" },
  ];
  for (const spec of physical) {
    const entry = RESOURCE_MANIFEST.find((e) => e.name === spec.name)!;
    const listKind = spec.list;
    const template = new ResourceTemplate(entry.uri_template, {
      list: undefined,
      complete: {
        locale: completeFrom(() => [...LOCALES]),
        ...(listKind && spec.variable
          ? {
              [spec.variable]: async (prefix: string) =>
                (await listPhysicalAi(listKind).catch(() => []))
                  .map((item) => String((listKind === "sources" ? item.id : item.slug) ?? ""))
                  .filter((slug) => slug.toLowerCase().startsWith(prefix.toLowerCase()))
                  .slice(0, 50),
            }
          : {}),
      },
    });
    server.registerResource(
      entry.name,
      template,
      templateConfig(entry, FEDERATED_CACHE),
      observeRead(entry.name, entry.surface, telemetry, async (uri, variables) => {
        const locale = localeVariable(variables.locale, uri);
        const slug = spec.variable ? stringVariable(variables[spec.variable]) : undefined;
        try {
          const value = await getPhysicalAiItem(spec.type, slug, locale);
          return jsonResource(uri, {
            ...value,
            resource_uri: spec.type === "source" && !slug
              ? resourceUri.physicalAi("sources", "sources", locale)
              : resourceUri.physicalAi(spec.type, slug ?? spec.type, locale),
          });
        } catch (error) {
          if (error instanceof PhysicalAiRejection && error.status === 404) throw new ResourceNotFoundError(uri.href);
          throw error;
        }
      }),
    );
  }
}

export { resourceSurfaceOf };
import { PROFILE } from "./profile.ts";
