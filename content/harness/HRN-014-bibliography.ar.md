---
title: "ثبت المراجع"
summary: "ثبت مراجع منتقى لهندسة الهارنس (Harness Engineering): أبحاث وكتب ومعايير تأسيسية في الوكلاء والتنسيق والاسترجاع والتقييم والأمن وحوكمة الذكاء الاصطناعي، مرتبة بحسب الموضوع."
---

# ثبت المراجع

## ملخص تنفيذي

هذا الثبت هو قائمة المراجع المنتقاة التي يستند إليها دليل هندسة الهارنس. وهو مرتب بحسب الموضوع كي يتعمق القارئ في أي طبقة بعينها. والمدخلات أعمال ومعايير حقيقية معروفة. وحيث لا تُذكر تفاصيل الاستشهاد الدقيقة (DOI أو أرقام الصفحات) يُعطى العنوان وجهة النشر أو المصدر دون اختلاق معرّفات؛ وعلى القارئ التأكد من الإصدارات الحالية للمعايير المتطورة.

## تعريف

المراجع التالية مجمّعة بحسب الموضوع. وهي المصادر الأولية التي يستقي منها الدليل ونقاط البداية الموصى بها للتوسع.

### 1. أسس الوكلاء والاستدلال

- Yao, S. et al. **"ReAct: Synergizing Reasoning and Acting in Language Models."** ICLR. تداخل الاستدلال والفعل الذي يقوم عليه الوكلاء المستخدمون للأدوات.
- Wei, J. et al. **"Chain-of-Thought Prompting Elicits Reasoning in Large Language Models."** NeurIPS. تأسيسي للاستدلال خطوة بخطوة.
- Schick, T. et al. **"Toolformer: Language Models Can Teach Themselves to Use Tools."** NeurIPS.
- Shinn, N. et al. **"Reflexion: Language Agents with Verbal Reinforcement Learning."** NeurIPS. حلقة التأمل والنقد الذاتي (قارن PAT-003).
- Wang, L. et al. **"A Survey on Large Language Model based Autonomous Agents."** مسح واسع لفضاء تصميم الوكلاء.
- Wang, X. et al. **"Plan-and-Solve Prompting."** ACL. تفكيك خطط ثم نفّذ.

### 2. التنسيق وتعدد الوكلاء والتنفيذ الدائم

- Anthropic. **"Building Effective Agents."** إرشاد هندسي عن مسارات العمل مقابل الوكلاء والتصميم بوكيل واحد أولًا.
- Anthropic. **"How we built our multi-agent research system."** عرض عملي لتنسيق المشرف/العامل.
- LangChain. **LangGraph documentation** — تنسيق الوكلاء بآلات الحالات.
- Temporal / محركات التنفيذ الدائم. **توثيق ديمومة مسارات العمل ونمط Saga.**
- Microsoft / AutoGen. **"AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation."** إطار محادثة متعدد الوكلاء.
- Hong, S. et al. **"MetaGPT: Meta Programming for Multi-Agent Collaborative Framework."**

### 3. الذاكرة والاسترجاع (RAG)

- Lewis, P. et al. **"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks."** NeurIPS. البحث المرجعي الأصلي عن RAG.
- Gao, Y. et al. **"Retrieval-Augmented Generation for Large Language Models: A Survey."**
- Packer, C. et al. **"MemGPT: Towards LLMs as Operating Systems."** هرم الذاكرة وترحيل الصفحات للوكلاء.
- Asai, A. et al. **"Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection."**

### 4. التقييم

- Liang, P. et al. **"Holistic Evaluation of Language Models (HELM)."** Stanford CRFM.
- Zheng, L. et al. **"Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena."** منهجية النموذج الحَكَم وتحيزاته.
- Es, S. et al. **"RAGAS: Automated Evaluation of Retrieval Augmented Generation."** مقاييس الاستناد والأمانة.
- Liu, Y. et al. **"G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment."**
- **SWE-bench** و**GAIA** — اختبارات معيارية للقدرة الوكيلية في مهام البرمجيات والمساعدة العامة.

### 5. أمن الأنظمة الوكيلية

- OWASP. **"OWASP Top 10 for Large Language Model Applications."** بما فيه LLM01 Prompt Injection وLLM06 Sensitive Information Disclosure.
- Willison, S. **"Prompt injection"** و**"The lethal trifecta for AI agents"** (مقالات مدونة). أوضح صياغة لمشكلة الحقن والتسريب المعمارية.
- Greshake, K. et al. **"Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection."**
- MITRE. **ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems).**
- NIST. **SP 800-53** (ضوابط الأمن والخصوصية؛ أقل الامتيازات والهوية) مكيّفًا لأنظمة الذكاء الاصطناعي.

### 6. الحوكمة والمخاطر والمعايير التنظيمية

- NIST. **AI Risk Management Framework (AI RMF 1.0)** و**Generative AI Profile.**
- ISO/IEC. **42001:2023 — Artificial intelligence — Management system.**
- ISO/IEC. **23894:2023 — AI — Guidance on risk management.**
- الاتحاد الأوروبي. **Regulation (EU) 2024/1689, the EU AI Act** — التزامات متدرجة بحسب الخطر لأنظمة الذكاء الاصطناعي.
- OECD. **OECD AI Principles.**
- US White House / OMB. **إرشادات تنفيذية وإدارية بشأن الذكاء الاصطناعي الجدير بالثقة** (سياقًا لتوقعات القطاع العام).
- انظر أيضًا GOV-001 (إطار حوكمة الذكاء الاصطناعي المؤسسي) وGOV-005 (قائمة تحقق ضوابط حوكمة الوكلاء) في هذه المدوّنة.

### 7. البروتوكولات والتشغيل البيني وطبقة الاكتشاف

- Anthropic. **Model Context Protocol (MCP) specification** — واجهة موحدة بين النموذج والأدوات والبيانات.
- مقترح **llms.txt** — عرف على مستوى الموقع لفهرسة محتوى ملائمة للوكلاء.
- **JSON-LD / schema.org** — بيانات منظمة للاكتشاف الآلي.
- **OpenAPI Specification** — عقود محددة الأنواع للأدوات المعروضة واجهاتٍ برمجية.

### 8. التفويض وإنفاذ السياسة (مكيّفة من هندسة الأنظمة)

- OASIS. **eXtensible Access Control Markup Language (XACML)** — نموذج التفويض PEP/PDP.
- **Open Policy Agent (OPA) / Rego** — محرك السياسة شيفرةً.
- Saltzer, J. & Schroeder, M. **"The Protection of Information in Computer Systems."** أصل مبدأ أقل الامتيازات.

## أسئلة شائعة

**س: لماذا تنقص بعض المدخلات معرّفات DOI أو تواريخ دقيقة؟**
ج: لتجنب اختلاق المعرّفات. تُعطى العناوين وجهات النشر أو المصادر ليمكن العثور على العمل بلا لبس؛ وتأكد من الإصدار الحالي، ولا سيما للمعايير المتطورة (EU AI Act وNIST AI RMF وMCP وOWASP).

**س: ما صلة هذا بـGOV-001؟**
ج: يحوّل GOV-001 مصادر الحوكمة والتنظيم في القسمين 5–6 إلى إطار مؤسسي عملي؛ وهذا الثبت هو قائمة القراءة التي يستند إليها.

**س: من أين يبدأ القارئ الجديد؟**
ج: القسم 1 (ReAct وReflexion) لكيفية عمل الوكلاء، والقسم 2 (Building Effective Agents) لهندستهم بموثوقية، والقسمان 5–6 للأمن والحوكمة.
