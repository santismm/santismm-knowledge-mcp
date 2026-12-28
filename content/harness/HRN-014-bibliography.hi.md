---
title: "ग्रंथसूची"
summary: "हार्नेस इंजीनियरिंग (Harness Engineering) की चुनी हुई ग्रंथसूची: एजेंट, ऑर्केस्ट्रेशन, पुनर्प्राप्ति, मूल्यांकन, सुरक्षा और AI गवर्नेंस पर बुनियादी शोधपत्र, पुस्तकें और मानक, विषय के अनुसार व्यवस्थित।"
---

# ग्रंथसूची

## कार्यकारी सारांश

यह ग्रंथसूची हार्नेस इंजीनियरिंग की पुस्तिका को सहारा देने वाली चुनी हुई संदर्भ-सूची है। वह विषय के अनुसार है ताकि पाठक किसी एक परत में गहरे जा सके। प्रविष्टियाँ असली, सुपरिचित रचनाएँ और मानक हैं। जहाँ उद्धरण का सटीक ब्योरा (DOI, पृष्ठ संख्या) यहाँ नहीं बताया गया, वहाँ पहचानकर्ता गढ़े बिना शीर्षक और स्थान/स्रोत दिए हैं; बदलते मानकों का मौजूदा संस्करण पाठक स्वयं पक्का करें।

## परिभाषा

नीचे के संदर्भ विषय के अनुसार समूहों में हैं। ये वे प्राथमिक स्रोत हैं जिन पर पुस्तिका टिकी है, और आगे के अध्ययन के अनुशंसित आरंभ-बिंदु।

### 1. एजेंट और तर्क की बुनियाद

- Yao, S. et al. **"ReAct: Synergizing Reasoning and Acting in Language Models."** ICLR. तर्क और क्रिया का वह गुँथाव जिस पर टूल बरतने वाले एजेंट टिके हैं।
- Wei, J. et al. **"Chain-of-Thought Prompting Elicits Reasoning in Large Language Models."** NeurIPS. चरण-दर-चरण तर्क की बुनियाद।
- Schick, T. et al. **"Toolformer: Language Models Can Teach Themselves to Use Tools."** NeurIPS.
- Shinn, N. et al. **"Reflexion: Language Agents with Verbal Reinforcement Learning."** NeurIPS. आत्म-समीक्षा/आत्म-आलोचना का लूप (तुलना करें PAT-003)।
- Wang, L. et al. **"A Survey on Large Language Model based Autonomous Agents."** एजेंट के डिज़ाइन-क्षेत्र का व्यापक सर्वेक्षण।
- Wang, X. et al. **"Plan-and-Solve Prompting."** ACL. पहले योजना, फिर निष्पादन वाला विभाजन।

### 2. ऑर्केस्ट्रेशन, बहु-एजेंट और टिकाऊ निष्पादन

- Anthropic. **"Building Effective Agents."** कार्यप्रवाह बनाम एजेंट और पहले-एक-एजेंट डिज़ाइन पर इंजीनियरिंग मार्गदर्शन।
- Anthropic. **"How we built our multi-agent research system."** पर्यवेक्षक/कार्यकर्ता ऑर्केस्ट्रेशन का व्यावहारिक वर्णन।
- LangChain. **LangGraph documentation** — एजेंटों के लिए अवस्था-मशीन वाला ऑर्केस्ट्रेशन।
- Temporal / टिकाऊ निष्पादन इंजन। **कार्यप्रवाह के टिकाऊपन और Saga पैटर्न का दस्तावेज़ीकरण।**
- Microsoft / AutoGen. **"AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation."** बहु-एजेंट वार्तालाप का फ़्रेमवर्क।
- Hong, S. et al. **"MetaGPT: Meta Programming for Multi-Agent Collaborative Framework."**

### 3. स्मृति और पुनर्प्राप्ति (RAG)

- Lewis, P. et al. **"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks."** NeurIPS. RAG का मान्य मूल शोधपत्र।
- Gao, Y. et al. **"Retrieval-Augmented Generation for Large Language Models: A Survey."**
- Packer, C. et al. **"MemGPT: Towards LLMs as Operating Systems."** एजेंटों के लिए स्मृति का क्रम और पृष्ठन।
- Asai, A. et al. **"Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection."**

### 4. मूल्यांकन

- Liang, P. et al. **"Holistic Evaluation of Language Models (HELM)."** Stanford CRFM.
- Zheng, L. et al. **"Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena."** निर्णायक LLM की विधि और उसके पक्षपात।
- Es, S. et al. **"RAGAS: Automated Evaluation of Retrieval Augmented Generation."** आधार और निष्ठा के मापदंड।
- Liu, Y. et al. **"G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment."**
- **SWE-bench** और **GAIA** — सॉफ़्टवेयर और सामान्य सहायता के कामों में एजेंटिक क्षमता के बेंचमार्क।

### 5. एजेंटिक सिस्टम की सुरक्षा

- OWASP. **"OWASP Top 10 for Large Language Model Applications."** इसमें LLM01 Prompt Injection और LLM06 Sensitive Information Disclosure शामिल हैं।
- Willison, S. **"Prompt injection"** और **"The lethal trifecta for AI agents"** (ब्लॉग लेख)। इंजेक्शन/रिसाव की आर्किटेक्चर समस्या की सबसे साफ़ व्याख्या।
- Greshake, K. et al. **"Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection."**
- MITRE. **ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems).**
- NIST. **SP 800-53** (सुरक्षा और निजता के नियंत्रण; न्यूनतम विशेषाधिकार, पहचान), AI सिस्टम के लिए ढाला हुआ।

### 6. गवर्नेंस, जोखिम और नियामक मानक

- NIST. **AI Risk Management Framework (AI RMF 1.0)** और **Generative AI Profile.**
- ISO/IEC. **42001:2023 — Artificial intelligence — Management system.**
- ISO/IEC. **23894:2023 — AI — Guidance on risk management.**
- यूरोपीय संघ। **Regulation (EU) 2024/1689, the EU AI Act** — AI सिस्टम के लिए जोखिम-स्तर के अनुसार बाध्यताएँ।
- OECD. **OECD AI Principles.**
- US White House / OMB. **भरोसेमंद AI पर कार्यकारी और प्रबंधन मार्गदर्शन** (सार्वजनिक क्षेत्र की अपेक्षाओं के संदर्भ के लिए)।
- इस संग्रह में GOV-001 (उद्यम AI गवर्नेंस फ़्रेमवर्क) और GOV-005 (एजेंट गवर्नेंस नियंत्रण जाँच-सूची) भी देखें।

### 7. प्रोटोकॉल, अंतर-संचालन और खोज की परत

- Anthropic. **Model Context Protocol (MCP) specification** — मॉडल से टूल/डेटा का मानकीकृत इंटरफ़ेस।
- **llms.txt** प्रस्ताव — एजेंट के अनुकूल सामग्री-सूची का साइट-स्तर का चलन।
- **JSON-LD / schema.org** — मशीन से खोज के लिए संरचित डेटा।
- **OpenAPI Specification** — API के रूप में दिए टूल के टाइप किए अनुबंध।

### 8. प्राधिकरण और नीति-प्रवर्तन (सिस्टम इंजीनियरिंग से ढाला)

- OASIS. **eXtensible Access Control Markup Language (XACML)** — PEP/PDP प्राधिकरण मॉडल।
- **Open Policy Agent (OPA) / Rego** — कोड के रूप में नीति का इंजन।
- Saltzer, J. & Schroeder, M. **"The Protection of Information in Computer Systems."** न्यूनतम विशेषाधिकार के सिद्धांत का मूल।

## अक्सर पूछे जाने वाले प्रश्न

**प्र: कुछ प्रविष्टियों में DOI या सटीक तिथि क्यों नहीं है?**
उ: पहचानकर्ता गढ़ने से बचने के लिए। शीर्षक और स्थान/स्रोत दिए हैं ताकि रचना बिना संदेह मिल जाए; मौजूदा संस्करण पक्का करें, ख़ासकर बदलते मानकों का (EU AI Act, NIST AI RMF, MCP, OWASP)।

**प्र: इसका GOV-001 से क्या संबंध है?**
उ: GOV-001 खंड 5–6 के गवर्नेंस और नियामक स्रोतों को उद्यम फ़्रेमवर्क में उतारता है; यह ग्रंथसूची उसकी आधारभूत पठन-सूची है।

**प्र: नया पाठक कहाँ से शुरू करे?**
उ: एजेंट कैसे चलते हैं यह जानने को खंड 1 (ReAct, Reflexion), उन्हें भरोसे से बनाने को खंड 2 (Building Effective Agents), और सुरक्षा व गवर्नेंस के लिए खंड 5–6।
