const eu=(name,id)=>({name,celex:id,kind:'EUR-Lex'});
const link=(name,url,kind)=>({name,url,kind});
module.exports={
'ap-clearview':link('Dutch Data Protection Authority — Clearview fine, 3 September 2024','https://autoriteitpersoonsgegevens.nl/en/current/dutch-dpa-imposes-a-fine-on-clearview-because-of-illegal-data-collection-for-facial-recognition','Dutch DPA'),
'ap-clearview-decision':link('Dutch Data Protection Authority — Decision fine Clearview AI','https://autoriteitpersoonsgegevens.nl/en/documents/decision-fine-clearview-ai','Dutch DPA'),
'agcm-review-guidelines-2026':link('AGCM — Online review guidelines, Decision 32067, 13 October 2026','https://www.agcm.it/competenze/tutela-del-consumatore/pratiche-commerciali-scorrette/linee-guida-recensioni-online','AGCM'),
'agcm-review-guidelines-news':link('AGCM — Online review guidelines published, 19 October 2026','https://www.agcm.it/media/comunicati-stampa/2026/10/Pubblicate-le-Linee-Guida-per-le-recensioni-online/cmd.php','AGCM'),
'italy-review-law-2026':link('Italia — Legge 11 marzo 2026, n. 34, Capo IV','https://www.gazzettaufficiale.it/atto/vediMenuHTML?atto.codiceRedazionale=26G00050&atto.dataPubblicazioneGazzetta=2026-03-23&tipoSerie=serie_generale&tipoVigenza=originario','Gazzetta Ufficiale'),
"eu-code":link("European Commission — Code of Practice on Transparency of AI-generated Content","https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content","European Commission"),
"eu-code-opinion":link("European Commission — Opinion on the transparency code, 9 July 2026","https://digital-strategy.ec.europa.eu/en/library/commission-opinion-assessment-code-practice-transparency-ai-generated-content","European Commission"),
"italy-ai":link("Italia — Legge 23 settembre 2025, n. 132","https://www.normattiva.it/eli/id/2025/09/25/25G00143/CONSOLIDATED","Normattiva"),
"italy-ai-decree":link("Italia — D.Lgs. 7 ottobre 2026, n. 179","https://www.normattiva.it/eli/id/2026/10/08/26G00200/ORIGINAL","Normattiva"),
"google-manual":link("Google Search Console — Manual actions report","https://support.google.com/webmasters/answer/9044175?hl=en","Google"),
"google-drops":link("Google Search Central — Debugging search traffic drops","https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops","Google"),
"google-canonical":link("Google Search Central — URL canonicalization","https://developers.google.com/search/docs/crawling-indexing/canonicalization","Google"),
"google-review-snippet":link("Google Search Central — Review snippet structured data","https://developers.google.com/search/docs/appearance/structured-data/review-snippet","Google"),
"google-sd":link("Google Search Central — General structured data guidelines","https://developers.google.com/search/docs/appearance/structured-data/sd-policies","Google"),
"google-product-schema":link("Google Search Central — Introduction to Product structured data","https://developers.google.com/search/docs/appearance/structured-data/product/","Google"),
"google-merchant-ai":link("Google Merchant Center — AI-generated content","https://support.google.com/merchants/answer/14743464?hl=en","Google"),
"google-ads-misrepresentation":link("Google Ads — Misrepresentation","https://support.google.com/adspolicy/answer/6020955?hl=en","Google"),
"google-ads-appeals":link("Google Ads — Account suspensions overview","https://support.google.com/google-ads/answer/9841640?hl=en","Google"),
"google-publisher-policy":link("Google — Publisher Policies","https://support.google.com/adsense/answer/10502938?hl=en","Google"),
"google-ai-search":link("Google Search Central — Optimizing for generative AI features","https://developers.google.com/search/docs/fundamentals/ai-optimization-guide","Google"),
"owasp-cheats":link("OWASP Cheat Sheet Series","https://cheatsheetseries.owasp.org/","OWASP"),
"owasp-auth":link("OWASP — Authentication Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html","OWASP"),
"owasp-session":link("OWASP — Session Management Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html","OWASP"),
"owasp-authz":link("OWASP — Authorization Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html","OWASP"),
"owasp-injection":link("OWASP — Injection Prevention Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html","OWASP"),
"owasp-input":link("OWASP — Input Validation Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html","OWASP"),
"owasp-secrets":link("OWASP — Secrets Management Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html","OWASP"),
"owasp-payment":link("OWASP — Third Party Payment Gateway Integration Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html","OWASP"),
"owasp-ssrf":link("OWASP — Server Side Request Forgery Prevention Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html","OWASP"),
"genai-owasp":link("OWASP — GenAI Security Project","https://genai.owasp.org/","OWASP"),
"owasp-prompt":link("OWASP — LLM01:2026 Prompt Injection","https://genai.owasp.org/llm2026/llm012026-prompt-injection/","OWASP"),
"owasp-agency":link("OWASP — LLM03:2026 Excessive Agency","https://genai.owasp.org/llm2026/llm032026-excessive-agency/","OWASP"),
"wcag22":link("W3C — Web Content Accessibility Guidelines 2.2","https://www.w3.org/TR/WCAG22/","W3C"),
"cra":eu("Regulation (EU) 2024/2847 — Cyber Resilience Act","32024R2847"),
"eaa":eu("Directive (EU) 2019/882 — European Accessibility Act","32019L0882"),
'ai-omnibus':eu('Regulation (EU) 2026/1744 — Digital Omnibus on AI','32026R1744'),
'agcm-consumers':link('AGCM — Consumer protection and sanctions','https://www.agcm.it/per-i-consumatori/index','AGCM'),
'agcm-report':link('AGCM — Reporting unfair commercial practices','https://www.agcm.it/competenze/tutela-del-consumatore/come-segnalare','AGCM'),
'cpc':eu('Regulation (EU) 2017/2394 — Consumer protection cooperation','32017R2394'),

'price':eu('Directive 98/6/EC — Price indication, including article 6a','01998L0006-20220528'),
'green':eu('Directive (EU) 2024/825 — Empowering consumers for the green transition','32024L0825'),
'consumer-rights':eu('Directive 2011/83/EU — Consumer rights','32011L0083'),
'goods':eu('Directive (EU) 2019/771 — Sale of goods','02019L0771-20260731'),
'comparative':eu('Directive 2006/114/EC — Misleading and comparative advertising','32006L0114'),
'cosmetics':eu('Regulation (EC) 1223/2009 — Cosmetic products','32009R1223'),
'cosmetics-claims':eu('Regulation (EU) 655/2013 — Common criteria for cosmetic claims','32013R0655'),
'medicines':eu('Directive 2001/83/EC — Medicinal products for human use','02001L0083-20250101'),
'medical-devices':eu('Regulation (EU) 2017/745 — Medical devices, article 7','32017R0745'),
'vet-medicines':eu('Regulation (EU) 2019/6 — Veterinary medicinal products','32019R0006'),
'ppe':eu('Regulation (EU) 2016/425 — Personal protective equipment','32016R0425'),
'low-voltage':eu('Directive 2014/35/EU — Electrical equipment','32014L0035'),
'batteries':eu('Regulation (EU) 2023/1542 — Batteries','32023R1542'),
'biocides':eu('Regulation (EU) 528/2012 — Biocidal products, article 72','32012R0528'),
'clp':eu('Regulation (EC) 1272/2008 — Classification, labelling and packaging','32008R1272'),
'clp-echa':link('ECHA — CLP legislation and amendments','https://echa.europa.eu/it/regulations/clp/legislation','ECHA'),
'liability-corrigendum':eu('Corrigendum to Directive 2024/2853 — 7 May 2026','32024L2853R(01)'),
'clp-amendment':eu('Regulation (EU) 2024/2865 — Amendment to CLP','32024R2865'),
'old-toys':eu('Directive 2009/48/EC — Toy safety, article 11','32009L0048'),
'new-toys':eu('Regulation (EU) 2025/2509 — Toy safety, article 59','32025R2509'),
'product-liability':eu('Directive (EU) 2024/2853 — Liability for defective products','02024L2853-20241118'),
'safety-gate':link('European Commission — Safety Gate alerts','https://ec.europa.eu/safety-gate-alerts/','European Commission'),
'google-product-data':link('Google Merchant Center — Product data specification','https://support.google.com/merchants/answer/7052112','Google'),

'ai-act':eu('Regulation (EU) 2024/1689 — Artificial Intelligence Act (consolidated 27.07.2026)','02024R1689-20260727'),
'eu-guidelines':link('European Commission — Guidelines on AI transparency obligations','https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations','European Commission'),
'eu-faq':link('European Commission — Article 50 transparency obligations','https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act','European Commission'),
'gdpr':eu('Regulation (EU) 2016/679 — GDPR','32016R0679'),
'ucpd':eu('Directive 2005/29/EC — Unfair commercial practices (consolidated 27.09.2026)','02005L0029-20260927'),
'italy-consumer':link('Italia — D.Lgs. 26/2023, artt. 23 e 27 del Codice del consumo','https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2023-03-07;26','Normattiva'),
'agcm-trustpilot':link('AGCM — PS12962, Trustpilot, 23.03.2026','https://agcm.it/media/comunicati-stampa/2026/3/PS12962','AGCM'),
'gpsr':eu('Regulation (EU) 2023/988 — General product safety','02023R0988-20260529'),
'food-info':eu('Regulation (EU) 1169/2011 — Food information','32011R1169'),
'health-claims':eu('Regulation (EC) 1924/2006 — Nutrition and health claims','32006R1924'),
'feed':eu('Regulation (EC) 767/2009 — Marketing and use of feed','32009R0767'),
'google-ai':link('Google Search Central — Generative AI content','https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/','Google'),
'google-spam':link('Google Search Central — Spam policies','https://developers.google.com/search/docs/essentials/spam-policies','Google'),
'google-helpful':link('Google Search Central — Helpful, reliable, people-first content','https://developers.google.com/search/docs/fundamentals/creating-helpful-content','Google'),
'google-hreflang':link('Google Search Central — Localized versions','https://developers.google.com/search/docs/specialty/international/localized-versions','Google'),
'google-merchant':link('Google Merchant Center — Misrepresentation','https://support.google.com/merchants/answer/6150127','Google'),
'edpb':link('EDPB — Opinion 28/2024 on personal data in AI models','https://www.edpb.europa.eu/documents/opinion-of-the-board-art-64/opinion-282024-on-certain-data-protection-aspects-related-to_en','EDPB'),
'euipo':link('EUIPO — Development of generative AI from a copyright perspective','https://www.euipo.europa.eu/publications/genai-from-a-copyright-perspective-2025','EUIPO'),
'infosoc':eu('Directive 2001/29/EC — Copyright in the information society','32001L0029'),
'dsm':eu('Directive (EU) 2019/790 — Copyright in the Digital Single Market','32019L0790'),
'c2pa-explainer':link('C2PA — Content Credentials Explainer v2.4','https://spec.c2pa.org/specifications/specifications/2.4/explainer/Explainer.html','C2PA'),
'nist':link('NIST AI 100-4 — Reducing risks posed by synthetic content','https://www.nist.gov/publications/reducing-risks-posed-synthetic-content-overview-technical-approaches-digital-content','NIST'),
'owasp':link('OWASP — Application Security Verification Standard','https://owasp.org/www-project-application-security-verification-standard/','OWASP'),
'nis2':eu('Directive (EU) 2022/2555 — NIS2','32022L2555'),
'owasp-logging':link('OWASP — Logging Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html','OWASP'),
'wai-forms':link('W3C WAI — Forms Tutorial','https://www.w3.org/WAI/tutorials/forms/','W3C'),
'gdpr-scc':link('European Commission — Standard contractual clauses Q&A','https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/new-standard-contractual-clauses-questions-and-answers-overview_en','European Commission'),
'edpb-breach':link('EDPB — Guidelines 9/2022 on personal data breach notification','https://www.edpb.europa.eu/documents/guideline/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en','EDPB'),
'ep-privacy':eu('Directive 2002/58/EC — ePrivacy, Article 5(3)','32002L0058'),
'trade-secrets':eu('Directive (EU) 2016/943 — Trade secrets','32016L0943'),
'eu-trademark':eu('Regulation (EU) 2017/1001 — EU trade mark','32017R1001'),
'software-copyright':eu('Directive 2009/24/EC — Computer programs','32009L0024'),
'charter':eu('Charter of Fundamental Rights of the European Union','12012P/TXT'),
'database-rights':eu('Directive 96/9/EC — Legal protection of databases','31996L0009'),
'edpb-eprivacy':link('EDPB — Guidelines 2/2023 on Article 5(3) of ePrivacy','https://www.edpb.europa.eu/documents/guideline/guidelines-22023-on-technical-scope-of-art-53-of-eprivacy-directive_en','EDPB'),
'iptc-photo':link('IPTC — Photo Metadata Standard 2025.1','https://iptc.org/std/photometadata/specification/IPTC-PhotoMetadata-2025.1.html','IPTC'),
'c2pa-25':link('C2PA — Content Credentials Technical Specification 2.5','https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html','C2PA'),
'image-context':link('Google Search Help — Learn more about an image','https://support.google.com/websearch/answer/14177408?hl=en','Google'),
'unesco-journalism':link('UNESCO — Journalism, Fake News & Disinformation (2018)','https://www.unesco.org/en/articles/journalism-fake-news-disinformation','UNESCO'),
'multitude':link('Macko et al. — MULTITuDE, EMNLP 2023','https://aclanthology.org/2023.emnlp-main.616/','Peer-reviewed research'),
'ceaid':link('Macko & Kopál — CEAID, Findings ACL 2026','https://aclanthology.org/2026.findings-acl.1458/','Peer-reviewed research'),
'detector-bias':link('Liang et al. — GPT detectors are biased against non-native English writers, Patterns 2023','https://doi.org/10.1016/j.patter.2023.100779','Peer-reviewed research')
};

Object.assign(module.exports,{
 'dsa':eu('Regulation (EU) 2022/2065 — Digital Services Act','32022R2065'),
 'political-ads':eu('Regulation (EU) 2024/900 — Transparency and targeting of political advertising','32024R0900'),
 'violence-directive':eu('Directive (EU) 2024/1385 — Combating violence against women and domestic violence','32024L1385'),
 'child-abuse':eu('Directive 2011/93/EU — Combating sexual abuse and exploitation of children','32011L0093'),
 'racial-equality':eu('Directive 2000/43/EC — Equal treatment irrespective of racial or ethnic origin','32000L0043'),
 'avmsd':eu('Directive 2010/13/EU — Audiovisual media services','32010L0013'),
 'who-ai-health':link('WHO — Ethics and governance of AI for health: large multi-modal models (2024)','https://www.who.int/publications/b/70584','WHO'),
 'esma-ai':link('ESMA — Warning on the use of AI for investing (2025)','https://www.esma.europa.eu/document/warning-use-ai-investing','ESMA'),
 'ftc-reviews':link('FTC — Trade Regulation Rule on the Use of Consumer Reviews and Testimonials','https://www.ftc.gov/policy/public-comments/trade-regulation-rule-use-consumer-reviews-testimonials-0','FTC'),
 'ftc-rytr':link('FTC — Rytr LLC, matter 232-3052, case timeline','https://www.ftc.gov/legal-library/browse/cases-proceedings/232-3052-rytr-llc-matter','FTC'),
 'ftc-rytr-setaside':link('FTC — Rytr, order reopened and set aside, 22 December 2025','https://www.ftc.gov/legal-library/browse/cases-proceedings/rytr-llc-matter-timeline-item-2025-12-22','FTC'),
 'uk-reviews':link('CMA — Fake reviews guidance, 4 April 2025','https://www.gov.uk/government/publications/fake-reviews','CMA'),
 'edmo-literacy':link('EDMO — Guidelines for Effective Media Literacy Initiatives: ongoing development','https://edmo.eu/edmo-news/call-for-submissions-help-shape-the-future-of-media-literacy-in-europe/','EDMO')
});
Object.assign(module.exports,{
 'ecommerce-directive':eu('Directive 2000/31/EC — Electronic commerce, Article 5','02000L0031-20240217'),
 'rdap':link('ICANN — Registration Data Access Protocol','https://www.icann.org/en/contracted-parties/registry-operators/resources/registration-data-access-protocol','ICANN'),
 'tls13':link('IETF — RFC 9846, TLS 1.3 (July 2026)','https://www.rfc-editor.org/info/rfc9846/','IETF'),
 'http-semantics':link('IETF — RFC 9110, HTTP Semantics','https://www.rfc-editor.org/rfc/rfc9110.html','IETF')
});
Object.assign(module.exports,{
 'italy-civil-code':link('Italia — Codice civile, artt. 1218 e 2043','https://www.normattiva.it/eli/id/1942/04/04/042U0262/CONSOLIDATED','Normattiva'),
 'italy-penal-code':link('Italia — Codice penale, artt. 595 e 612-quater','https://www.normattiva.it/eli/id/1930/10/26/030U1398/CONSOLIDATED','Normattiva'),
 'italy-cpc-ruling':link('Consiglio di Stato, sez. VI, 6 maggio 2026, n. 3555 — art. 27 comma 9-bis','https://www.giustizia-amministrativa.it/en/web/guest/-/105486-1869','Giustizia amministrativa'),
 'italy-privacy-complaint':link('Garante per la protezione dei dati personali — Reclami','https://www.garanteprivacy.it/diritti/come-agire-per-tutelare-i-tuoi-dati-personali/reclamo','Garante'),
 'de-uwg':link('Deutschland — UWG, Anhang zu § 3 Abs. 3','https://www.gesetze-im-internet.de/uwg_2004/anhang.html','Gesetze im Internet'),
 'de-hwg':link('Deutschland — Heilmittelwerbegesetz, § 3','https://www.gesetze-im-internet.de/heilmwerbg/__3.html','Gesetze im Internet'),
 'de-ddg':link('Deutschland — Digitale-Dienste-Gesetz, § 5','https://www.gesetze-im-internet.de/ddg/__5.html','Gesetze im Internet'),
 'fr-consumer':link('France — Code de la consommation, article L121-4','https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044224578/','Légifrance'),
 'fr-penalties':link('France — Code de la consommation, articles L132-1 et suivants','https://www.legifrance.gouv.fr/codes/id/LEGISCTA000032227126','Légifrance'),
 'fr-influencers':link('France — Loi n° 2023-451, article 5 (version en vigueur)','https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000050468897','Légifrance'),
 'fr-signalconso':link('DGCCRF — SignalConso','https://signal.conso.gouv.fr/','DGCCRF'),
 'fr-signal-stats':link('DGCCRF — Tableau de bord SignalConso','https://www.economie.gouv.fr/dgccrf/laction-de-la-dgccrf/le-tableau-de-bord-de-signalconso','DGCCRF'),
 'es-competition':link('España — Ley 3/1991 de Competencia Desleal, arts. 5, 26 y 27','https://www.boe.es/buscar/act.php?id=BOE-A-1991-628','BOE'),
 'es-aesia':link('España — Real Decreto 729/2023, Estatuto de AESIA','https://www.boe.es/eli/es/rd/2023/08/22/729','BOE'),
 'es-aepd':link('Agencia Española de Protección de Datos','https://www.aepd.es/','AEPD'),
 'ie-ccpc':link('CCPC — Misleading advertising and consumer reviews','https://www.ccpc.ie/consumer-advice/consumer-rights/pricing-and-advertising/misleading-advertising','CCPC'),
 'ie-scams':link('CCPC — Fake online shops','https://www.ccpc.ie/manage-your-money/scams-and-frauds/common-scams/fake-online-shops','CCPC'),
 'ftc-reviews-faq':link('FTC — Consumer Reviews and Testimonials Rule: Questions and Answers','https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers','FTC')
});
Object.assign(module.exports,{
'fr-l132-2':link('France — Code de la consommation, article L132-2','https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049532070','Légifrance'),
'ie-consumer-act':link('Ireland — Consumer Protection Act 2007, revised text, sections 46 and 55','https://revisedacts.lawreform.ie/eli/2007/act/19/revised/en/html','Law Reform Commission'),
'uk-dmcc':link('UK — Digital Markets, Competition and Consumers Act 2024, Schedule 20 paragraph 13','https://www.legislation.gov.uk/ukpga/2024/13/schedule/20/paragraph/13','Legislation.gov.uk'),
'ftc-rytr-2025':link('FTC — Reopens and Sets Aside Rytr Final Order, 22 December 2025','https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-reopens-sets-aside-rytr-final-order-response-trump-administrations-ai-action-plan','FTC'),
'dora':eu('Regulation (EU) 2022/2554 — Digital operational resilience (DORA)','32022R2554'),
'consumer-credit':eu('Directive (EU) 2023/2225 — Consumer credit — including arts. 10, 13, 18 and 48','32023L2225'),
'public-procurement':eu('Directive 2014/24/EU — Public procurement','32014L0024'),
});
Object.assign(module.exports,{
'idd':eu('Directive (EU) 2016/97 — Insurance distribution, art. 20','32016L0097'),
'public-web-accessibility':eu('Directive (EU) 2016/2102 — Public sector websites and mobile apps','32016L2102'),
'ftc-donotpay':link('FTC — DoNotPay, final order announcement, 11 February 2025','https://www.ftc.gov/news-events/news/press-releases/2025/02/ftc-finalizes-order-donotpay-prohibits-deceptive-ai-lawyer-claims-imposes-monetary-relief-requires','FTC'),
'ftc-donotpay-case':link('FTC — DoNotPay case file and status','https://www.ftc.gov/legal-library/browse/cases-proceedings/donotpay','FTC')
});
Object.assign(module.exports,{
'nist-genai':link('NIST AI 600-1 — Generative AI Profile (2024)','https://doi.org/10.6028/NIST.AI.600-1','NIST'),
'nist-rmf':link('NIST — AI Risk Management Framework 1.0 and draft update','https://www.nist.gov/itl/ai-risk-management-framework','NIST'),
'ct-rfc':link('IETF — RFC 9162, Certificate Transparency v2.0','https://www.rfc-editor.org/rfc/rfc9162.html','IETF'),
 'textile-labels':eu('Regulation (EU) 1007/2011 — Textile fibre names and composition','32011R1007')
});
Object.assign(module.exports,{
 'owasp-agentic':link('OWASP — Top 10 for Agentic Applications 2026','https://genai.owasp.org/top-10-for-agentic-applications-2026/','OWASP'),
 'owasp-agent-tools':link('OWASP — ASI02: Tool Misuse and Exploitation','https://genai.owasp.org/agentic-applications-2026/asi02-tool-misuse-and-exploitation/','OWASP'),
 'owasp-agent-identity':link('OWASP — ASI03: Identity and Privilege Abuse','https://genai.owasp.org/agentic-applications-2026/asi03-identity-and-privilege-abuse/','OWASP'),
 'owasp-agent-memory':link('OWASP — ASI06: Memory & Context Poisoning','https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/','OWASP'),
 'owasp-agent-cascade':link('OWASP — ASI08: Cascading Failures','https://genai.owasp.org/agentic-applications-2026/asi08-cascading-failures/','OWASP'),
 'owasp-tenant':link('OWASP — Multi-Tenant Application Security Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html','OWASP'),
 'owasp-output':link('OWASP — LLM10:2026 Improper Output Handling','https://genai.owasp.org/llm2026/llm102026-improper-output-handling/','OWASP'),
 'owasp-vector':link('OWASP — LLM09:2026 Vector and Embedding Weaknesses','https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/','OWASP'),
 'owasp-csp':link('OWASP — Content Security Policy Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html','OWASP'),
 'owasp-upload':link('OWASP — File Upload Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html','OWASP'),
 'owasp-xss':link('OWASP — Cross Site Scripting Prevention Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html','OWASP'),
 'nist-ssdf':link('NIST SP 800-218 — Secure Software Development Framework v1.1','https://csrc.nist.gov/pubs/sp/800/218/final','NIST'),
 'nist-ssdf-ai':link('NIST SP 800-218A — Secure Software Development Practices for Generative AI and Dual-Use Foundation Models','https://csrc.nist.gov/pubs/sp/800/218/a/final','NIST')
});

module.exports['cra-reporting']=link('European Commission — Cyber Resilience Act: reporting obligations','https://digital-strategy.ec.europa.eu/en/policies/cra-reporting','European Commission');

Object.assign(module.exports,{
 'customs-origin':eu('Regulation (EU) 952/2013 — Union Customs Code, art. 60','32013R0952'),
 'energy-label':eu('Regulation (EU) 2017/1369 — Energy labelling framework','32017R1369'),
 'eprel':link('European Commission — European Product Registry for Energy Labelling','https://energy-efficient-products.ec.europa.eu/eprel_en','European Commission'),
 'construction-products':eu('Regulation (EU) 2024/3110 — Construction products, including transition rules','32024R3110'),
 'iec-ip':link('IEC 60529, consolidated edition — Degrees of protection provided by enclosures','https://webstore.iec.ch/en/publication/2452','IEC'),
 'crd-consolidated':eu('Directive 2011/83/EU — Consumer rights, consolidated text 28 May 2022','02011L0083-20220528'),
 'crd-guidance':link('European Commission — Consumer rights directive and guidance','https://commission.europa.eu/law/law-topic/consumer-protection-law/consumer-contract-law/consumer-rights-directive_en','European Commission'),
 'package-travel':eu('Directive (EU) 2015/2302 — Package travel and linked travel arrangements','32015L2302'),
 'package-travel-updates':link('EUR-Lex — Package travel, consumer rights and 2026 amendment','https://eur-lex.europa.eu/EN/legal-content/summary/package-travel-consumer-rights-from-2018-as-updated-in-2026.html','EUR-Lex'),
 'buildings-energy':eu('Directive (EU) 2024/1275 — Energy performance of buildings','32024L1275'),
 'food-supplements':eu('Directive 2002/46/EC — Food supplements','32002L0046'),
 'nist-evidence':link('NIST IR 8387 — Digital Evidence Preservation (2022)','https://doi.org/10.6028/NIST.IR.8387','NIST'),
 'berkeley-protocol':link('UC Berkeley and OHCHR — Berkeley Protocol on Digital Open Source Investigations','https://humanrights.berkeley.edu/publications/berkeley-protocol-on-digital-open-source-investigations/','UC Berkeley / OHCHR'),
 'loc-archive':link('Library of Congress — Tips on Searching the Web Archive','https://www.loc.gov/programs/web-archiving/for-researchers/searching-the-web-archive/','Library of Congress'),
 'warc':link('ISO 28500:2017 — WARC file format (public catalogue)','https://www.iso.org/standard/68004.html','ISO'),
 'rfc3339':link('IETF RFC 3339 — Internet timestamps','https://datatracker.ietf.org/doc/rfc3339/','IETF'),
 'citation-study':link('Walters & Wilder, Scientific Reports (2023) — Fabrication and errors in bibliographic citations','https://pubmed.ncbi.nlm.nih.gov/37679503/','PubMed'),
 'clinical-citations':link('Hallucination Rate of Peer-Reviewed Citations Generated by Large Language Models in Neurocritical Care (2026)','https://pubmed.ncbi.nlm.nih.gov/42640622/','PubMed')
});
Object.assign(module.exports,{
 'rome-i':eu('Regulation (EC) 593/2008 — Rome I, applicable law','32008R0593'),
 'brussels-i':eu('Regulation (EU) 1215/2012 — Brussels I bis, jurisdiction','32012R1215'),
 'unfair-terms':eu('Directive 93/13/EEC — Unfair terms in consumer contracts','31993L0013'),
 'accounting-directive':eu('Directive 2013/34/EU — Financial statements, article 4','32013L0034'),
 'vat-directive':eu('Directive 2006/112/EC — Common system of VAT','32006L0112'),
 'vat-rates':link('European Commission — VAT rates and national data','https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en','European Commission'),
 'eurocodes-ndp':link('European Commission JRC — Eurocodes, Nationally Determined Parameters','https://eurocodes.jrc.ec.europa.eu/en-eurocodes-implementation/nationally-determined-parameters','European Commission JRC'),
 'services-insurance':eu('Directive 2006/123/EC — Services, professional liability insurance, art. 23','32006L0123')
});

Object.assign(module.exports,{
 'platform-work':eu('Directive (EU) 2024/2831 — Platform work, algorithmic management','32024L2831'),
 'mifid2':eu('Directive 2014/65/EU — MiFID II','32014L0065'),
 'mifid-delegated':eu('Delegated Regulation (EU) 2017/565 — MiFID II, client information and suitability','32017R0565'),
 'open-data':eu('Directive (EU) 2019/1024 — Open data and reuse of public sector information','32019L1024'),
 'rts6':eu('Delegated Regulation (EU) 2017/589 — Algorithmic trading systems and controls','32017R0589')
});
module.exports['europass-edc']=link('Europass — European Digital Credentials for Learning','https://europass.europa.eu/en/european-digital-credentials-learning','European Commission');
Object.assign(module.exports,{
 'aml-directive':eu('Directive (EU) 2015/849 — AML, art. 33','32015L0849'),
 'market-abuse':eu('Regulation (EU) 596/2014 — Market abuse','32014R0596'),
 'data-act':eu('Regulation (EU) 2023/2854 — Data Act, Chapter VI','32023R2854')
});
Object.assign(module.exports,{
 'ai-procurement-clauses':link('European Commission — Updated EU AI model contractual clauses','https://public-buyers-community.ec.europa.eu/communities/procurement-ai/resources/updated-eu-ai-model-contractual-clauses','European Commission'),
 'cer':eu('Directive (EU) 2022/2557 — Resilience of critical entities','32022L2557')
});
module.exports['robots-rfc']=link('IETF — RFC 9309, Robots Exclusion Protocol','https://www.rfc-editor.org/rfc/rfc9309.html','IETF');
module.exports['nist-playbook']=link('NIST — AI RMF 1.0 Playbook','https://www.nist.gov/itl/ai-risk-management-framework/nist-ai-rmf-playbook','NIST');
Object.assign(module.exports,{
 'nist-rmf-draft':link('NIST — Draft SI RMF 2.0 announcement, 9 December 2026','https://www.nist.gov/news-events/news/2026/12/nist-drafts-updated-super-intelligence-risk-management-framework-seeks','NIST'),
 'nist-ci':link('NIST/SEMATECH — Confidence intervals for proportions','https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm','NIST'),
 'oecd-incidents':link('OECD — Defining AI incidents and related terms (2024)','https://doi.org/10.1787/d1a8d965-en','OECD'),
 'oecd-aim':link('OECD — AI Incidents and Hazards Monitor methodology','https://oecd.ai/en/incidents-methodology','OECD'),
 'acm-artifacts':link('ACM SIGIR — Artifact review and badging','https://sigir.org/general-information/acm-sigir-artifact-badging/','ACM SIGIR')
});

module.exports['esma-ai-services']=link('ESMA — Guidance for firms using AI in investment services (30 May 2024)','https://www.esma.europa.eu/press-news/esma-news/esma-provides-guidance-firms-using-artificial-intelligence-investment-services','ESMA');

// v0.10 — primary and technical references
Object.assign(module.exports,{
 'general-food-law':eu('Regulation (EC) 178/2002 — General Food Law, arts. 14–20','32002R0178'),
 'dietetic-feed':eu('Regulation (EU) 2020/354 — Particular nutritional purposes of feed (consolidated 22.04.2025)','02020R0354-20250422'),
 'owasp-asvs5':link('OWASP ASVS 5.0.0 — Web application security verification','https://asvs.owasp.org/','OWASP'),
 'edpb-roles':link('EDPB — Guidelines 07/2020, concepts of controller and processor','https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en','EDPB')
});
module.exports['eu-health-register']=link('European Commission — EU register of health claims','https://food.ec.europa.eu/food-safety/labelling-and-nutrition/nutrition-and-health-claims/eu-register-health-claims_en','European Commission');

// v0.11 — primary legislation, case law and enforcement
Object.assign(module.exports,{
 'italy-consumer-2023':link('Italia — D.Lgs. 26/2023, art. 1, comma 7: modifica art. 27','https://www.normattiva.it/eli/id/2023/03/18/23G00033/ORIGINAL','Normattiva'),
 'italy-ai-art26':link('Italia — Legge 132/2025, art. 26, disposizioni penali','https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=25G00143&art.dataPubblicazioneGazzetta=2025-09-25&art.flagTipoArticolo=0&art.idArticolo=26&art.idGruppo=5&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1','Gazzetta Ufficiale'),
 'italy-ai-art25':link('Italia — Legge 132/2025, art. 25, diritto d’autore','https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=25G00143&art.dataPubblicazioneGazzetta=2025-09-25&art.flagTipoArticolo=0&art.idArticolo=25&art.idGruppo=4&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1','Gazzetta Ufficiale'),
 'cjeu-damage-gdpr':eu('CJEU — C-300/21, Österreichische Post, 4 May 2023 (Article 82 GDPR)','62021CJ0300'),
 'cjeu-fault-gdpr':eu('CJEU — C-683/21, 5 December 2023 (Article 83 GDPR)','62021CJ0683'),
 'garante-openai-status':link('Garante — ChatGPT, communication of 20 December 2024, updated with Tribunal of Rome judgment 4153/2026','https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/10085432','Garante per la protezione dei dati personali'),
 'ftc-accessibe':link('FTC — Final consent order requiring accessiBe to pay $1 million, April 2025','https://www.ftc.gov/legal-library/browse/cases-proceedings/2223156-accessibe-inc','FTC'),
 'ftc-accessibe-news':link('FTC — Final order and substantiation of accessibility claims','https://search.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million','FTC')
});
module.exports['garante-replika-status']=link('Garante — Replika, communication of 19 May 2025, with opposition status','https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10132048','Garante per la protezione dei dati personali');

// v0.12 — product data, advertising, qualifications and documented commitments
Object.assign(module.exports,{
 'google-structured-title':link('Google Merchant Center — Title and structured title (English technical specification)','https://support.google.com/merchants/answer/6324415?hl=en','Google'),
 'google-structured-description':link('Google Merchant Center — Description and structured description','https://support.google.com/merchants/answer/6324468?hl=en','Google'),
 'google-ads-unacceptable':link('Google Ads — Unacceptable business practices','https://support.google.com/adspolicy/answer/15938071?hl=en','Google'),
 'eu-ce-marking':link('Your Europe — CE marking and conformity assessment','https://europa.eu/youreurope/business/product-rules-compliance/general-product-compliance/ce-marking/index_en.htm','European Commission'),
 'eu-nando':link('European Commission — NANDO, notified bodies and scope of notification','https://webgate.ec.europa.eu/single-market-compliance-space/notified-bodies','European Commission'),
 'eu-regulated-professions':link('Your Europe — Regulated professions and recognition of qualifications','https://europa.eu/youreurope/citizens/work/professional-qualifications/regulated-professions/index_en.htm','European Commission'),
 'osi-mit':link('Open Source Initiative — MIT License','https://opensource.org/license/mit','Open Source Initiative'),
 'apache-license':link('Apache Software Foundation — Apache License, version 2.0','https://www.apache.org/licenses/LICENSE-2.0','Apache Software Foundation'),
 'agcm-hallucinations':link('AGCM — PS12942, PS12968, PS12973, commitments on hallucination transparency, 30 April 2026','https://agcm.it/media/comunicati-stampa/2026/4/ps12942-ps12968-ps12973','AGCM'),
 'ec-temu-cpc-2026':link('European Commission — CPC commitments accepted, 26 November 2026','https://italy.representation.ec.europa.eu/notizie-ed-eventi/notizie/temu-si-impegna-rispettare-le-norme-ue-tutela-dei-consumatori-seguito-dellintervento-delle-autorita-2026-11-26_it','European Commission'),
 'ec-temu-dsa-2026':link('European Commission — Temu DSA fine, 28 May 2026','https://digital-strategy.ec.europa.eu/en/news/commission-fines-temu-eu200-million-breaching-digital-services-act','European Commission')
});
Object.assign(module.exports,{
 'italy-ai-art13':link('Italia — Legge 132/2025, art. 13, professioni intellettuali','https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=25G00143&art.dataPubblicazioneGazzetta=2025-09-25&art.flagTipoArticolo=0&art.idArticolo=13&art.idGruppo=2&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1','Gazzetta Ufficiale'),
 'osi-gpl3':link('Open Source Initiative — GNU GPL version 3','https://opensource.org/license/gpl-3.0','Open Source Initiative'),
 'osi-agpl3':link('Open Source Initiative — GNU AGPL version 3','https://opensource.org/license/agpl-3.0','Open Source Initiative'),
 'ec-temu-action-plan':link('European Commission — DSA action plan accepted, 26 October 2026','https://digital-strategy.ec.europa.eu/en/news/commission-accepts-temus-action-plan-remedy-breach-digital-services-act','European Commission')
});

// v0.13 — documentary verification and performance claims
Object.assign(module.exports,{
 'c2pa-25-credentials':link('C2PA — Content Credentials 2.5, sections 7.3 and 9','https://spec.c2pa.org/specifications/specifications/2.5/specs/ContentCredentials.html','C2PA'),
 'iptc-source-type':link('IPTC — Quick guide to Photo Metadata and Google Images','https://iptc.org/standards/photo-metadata/quick-guide-to-iptc-photo-metadata-and-google-images/','IPTC'),
 'crossmark-status':link('Crossref — Crossmark FAQ, updates and current status','https://support.crossref.org/hc/en-us/articles/115000110883-Crossmark-FAQ','Crossref'),
 'crossmark-deposit':link('Crossref — Participating in Crossmark, editorial updates','https://www.crossref.org/get-started/crossmark','Crossref'),
 'eu-bris':link('European e-Justice Portal — Finding a company in the EU (BRIS)','https://e-justice.europa.eu/topics/registers-business-insolvency-land/business-registers-search-company-eu/general-information-find-company_en','European Commission'),
 'gsc-report-data':link('Google Search Console — Performance report: about the data','https://support.google.com/webmasters/answer/17011364?hl=en','Google'),
 'ads-conversion-count':link('Google Ads — Conversions imported from Analytics: counting and reporting','https://support.google.com/google-ads/answer/2375435?hl=en','Google')
});

// v0.14 — identifiers and bibliographic metadata.
Object.assign(module.exports,{
 'doi-foundation-id':link('DOI Foundation — What is a DOI?','https://www.doi.org/the-identifier/what-is-a-doi/','DOI Foundation'),
 'crossref-api':link('Crossref — REST API, work metadata and registration agency','https://www.crossref.org/documentation/retrieve-metadata/rest-api/','Crossref')
});
Object.assign(module.exports,{
 'icmje-manuscript':link('ICMJE — Preparing a manuscript, references and AI-generated material','https://www.icmje.org/recommendations/browse/manuscript-preparation/preparing-for-submission.html','ICMJE'),
 'sourcecheckup-study':link('An automated framework for assessing how well LLMs cite relevant medical references (2025)','https://pubmed.ncbi.nlm.nih.gov/40240349/','PubMed')
});

// v0.15 — preliminary accessibility checks, not a conformance audit.
Object.assign(module.exports,{
 'wai-easy-checks':link('W3C WAI — Easy Checks: A First Review of Web Accessibility','https://www.w3.org/WAI/test-evaluate/preliminary/','W3C')
});
