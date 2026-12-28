/**
 * Which language physicalai.santismm.com answers in.
 *
 * That site publishes seven locales and answers anything else with a 400, so
 * Hindi and Arabic are resolved to English here — once, for the links on this
 * site and for the MCP tools — instead of handing the caller a failure. The
 * tools report the substitution; see `withResolution` in `physical-ai.ts`.
 *
 * No imports: the navigation bar is client code and pulls this file in.
 */
export const PHYSICAL_AI_LOCALES = ["en", "es", "pt", "fr", "de", "ja", "zh"] as const;
export type PhysicalAiLocale = (typeof PHYSICAL_AI_LOCALES)[number];

export function physicalAiLocale(locale: string): PhysicalAiLocale {
  return (PHYSICAL_AI_LOCALES as readonly string[]).includes(locale) ? (locale as PhysicalAiLocale) : "en";
}
