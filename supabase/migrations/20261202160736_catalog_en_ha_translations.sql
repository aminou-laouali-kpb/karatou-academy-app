-- Catalogue : titres, sous-titres, descriptions et niveaux en anglais et en haoussa.
--
-- Le corps des 52 leçons publiées existe déjà en fr, en et ha (lesson_content),
-- mais les fiches du catalogue n'avaient pas de traduction : en anglais ou en
-- haoussa, le web comme le mobile affichaient les titres des 8 modules et de
-- 45 leçons en français (repli de `translations.{en,ha}` absent).
--
-- Fusion à sens unique : une clé déjà présente dans translations.{en,ha} n'est
-- jamais écrasée (les 7 leçons c2 à c8 gardent leurs titres et leur contenu
-- hérité). Rejouable sans effet.
--
-- Le haoussa est à faire relire par un locuteur natif.

with src as (
  select *
  from jsonb_to_recordset($j$[
    {"slug": "intelligence-artificielle",
     "en": {"title": "Artificial Intelligence", "subtitle": "Fundamentals & Applications", "description": "Master the core concepts of AI and apply them to your work.", "level": "Beginner"},
     "ha": {"title": "Ƙirƙirarriyar Basira (AI)", "subtitle": "Tushe da Amfani", "description": "Ku fahimci muhimman ka'idojin AI, ku kuma yi amfani da su a aikinku.", "level": "Mafari"}},
    {"slug": "data-analysis",
     "en": {"title": "Data Analysis", "subtitle": "Excel -> Python -> Insights", "description": "From Excel to Python, learn to turn your data into strategic decisions.", "level": "Intermediate"},
     "ha": {"title": "Nazarin Bayanai", "subtitle": "Excel -> Python -> Fahimta", "description": "Daga Excel zuwa Python, ku koyi yadda ake mayar da bayananku zuwa shawarwari masu muhimmanci.", "level": "Matsakaici"}},
    {"slug": "gestion-projet",
     "en": {"title": "Project Management", "subtitle": "Agile & Digital", "description": "Run your projects with agile methods adapted to the African context.", "level": "Beginner"},
     "ha": {"title": "Gudanar da Ayyuka", "subtitle": "Agile da Dijital", "description": "Ku jagoranci ayyukanku da hanyoyin agile da suka dace da yanayin Afirka.", "level": "Mafari"}},
    {"slug": "introduction-claude-ai",
     "en": {"title": "Introduction to Claude AI", "subtitle": "Using an AI assistant every day", "description": "Get started with Claude step by step: write a clear request, work with your own documents and check the answers before using them.", "level": "Beginner"},
     "ha": {"title": "Gabatarwa ga Claude AI", "subtitle": "Amfani da mataimakin AI a kullum", "description": "Ku fara amfani da Claude mataki-mataki: ku rubuta buƙata bayyananniya, ku yi aiki da takardunku, kuma ku tantance amsoshi kafin ku yi amfani da su.", "level": "Mafari"}},
    {"slug": "ia-expliquee-simplement",
     "en": {"title": "AI Explained Simply", "subtitle": "Understand it, use it, avoid the traps", "description": "Karatou Academy's starter course: spot AI around you, understand how it learns, talk to it with the RCTF method and keep three reflexes in mind when facing its limits.", "level": "Beginner"},
     "ha": {"title": "AI a Sauƙaƙe", "subtitle": "Fahimta, amfani, kauce wa tarko", "description": "Darasin farko na Karatou Academy: ku gane AI a kewayenku, ku fahimci yadda yake koyo, ku yi magana da shi da hanyar RCTF, kuma ku riƙe dabi'u uku a gaban iyakokinsa.", "level": "Mafari"}},
    {"slug": "creer-agents-ia",
     "en": {"title": "How to Build AI Agents", "subtitle": "Five methods, from the simplest to the most powerful", "description": "Build an AI agent that helps your work by choosing the right method among five: projects and skills, scheduled agents, connectors and MCP, n8n workflows, persistent agents. With a human in charge.", "level": "Intermediate"},
     "ha": {"title": "Yadda Ake Ƙirƙirar Agent na AI", "subtitle": "Hanyoyi biyar, daga mafi sauƙi zuwa mafi ƙarfi", "description": "Ku ƙirƙiri agent na AI mai amfani ga aikinku ta hanyar zaɓar hanyar da ta dace a cikin biyar: projects da skills, agents masu aiki a lokaci ƙayyadadde, connectors da MCP, workflows na n8n, da agents masu aiki koyaushe. Mutum ne ke da iko.", "level": "Matsakaici"}},
    {"slug": "ia-administration",
     "en": {"title": "AI for Public Administration", "subtitle": "Letters, minutes, summaries and reports", "description": "Prepare letters, minutes, summaries of regulations and activity reports with AI, without disclosing anything and while staying in control: AI drafts, the officer checks, the signatory commits.", "level": "Beginner"},
     "ha": {"title": "AI don Ayyukan Hukuma", "subtitle": "Wasiƙu, rahotannin taro, taƙaitawa da rahotanni", "description": "Ku shirya wasiƙu, rahotannin taro (PV), taƙaitattun rubutun doka da rahotannin ayyuka da AI, ba tare da tona asirin kowa ba, kuma iko yana hannunku: AI na shiryawa, ma'aikaci na tantancewa, mai sa hannu na ɗaukar alhaki.", "level": "Mafari"}},
    {"slug": "outils-ia-gratuits",
     "en": {"title": "Choosing the Right Free AI Tool and Installing an Open-Source AI", "subtitle": "Online or installed on your device", "description": "For each task, choose a suitable free AI tool, tested and set up to protect your data, then install an open-source AI on your phone or computer to use it offline.", "level": "Beginner"},
     "ha": {"title": "Zaɓar Kayan Aikin AI Kyauta da Ya Dace, da Shigar da AI na Open Source", "subtitle": "Ta intanet ko a cikin na'urarku", "description": "Ku zaɓi, don kowane aiki, kayan aikin AI kyauta da ya dace, wanda aka gwada kuma aka saita don kare bayananku, sannan ku shigar da AI na open source a wayarku ko kwamfutarku don amfani da shi ba tare da intanet ba.", "level": "Mafari"}}
  ]$j$::jsonb) as x(slug text, en jsonb, ha jsonb)
)
update public.karatou_modules m
set translations = coalesce(m.translations, '{}'::jsonb)
  || jsonb_build_object(
       'en', src.en || coalesce(m.translations -> 'en', '{}'::jsonb),
       'ha', src.ha || coalesce(m.translations -> 'ha', '{}'::jsonb))
from src
where m.slug = src.slug;

with src as (
  select *
  from jsonb_to_recordset($j$[
    {"slug": "intelligence-artificielle", "id": "c1",
     "en": {"title": "Introduction to AI", "description": "Understand what AI can and cannot do."},
     "ha": {"title": "Gabatarwa ga AI", "description": "Ku fahimci abin da AI zai iya yi da abin da ba zai iya yi ba."}},
    {"slug": "intelligence-artificielle", "id": "c2",
     "en": {"description": "Identify the strengths and limits of large language models."},
     "ha": {"description": "Ku gano ƙarfi da iyakokin manyan model na harshe (LLM)."}},
    {"slug": "intelligence-artificielle", "id": "c3",
     "en": {"description": "Write effective instructions for professional use."},
     "ha": {"description": "Ku rubuta umarni masu tasiri don amfani a wurin aiki."}},
    {"slug": "intelligence-artificielle", "id": "c4",
     "en": {"description": "Choose the right use cases in your organization."},
     "ha": {"description": "Ku zaɓi ayyukan da suka dace da AI a cikin ƙungiyarku."}},
    {"slug": "intelligence-artificielle", "id": "c5",
     "en": {"description": "Automate a simple process without losing human control."},
     "ha": {"description": "Ku sarrafa wani tsari mai sauƙi ta atomatik ba tare da mutum ya rasa iko ba."}},
    {"slug": "intelligence-artificielle", "id": "c6",
     "en": {"description": "Recognize the risks, the biases and the essential safeguards."},
     "ha": {"description": "Ku gane haɗurra, nuna bambanci, da muhimman matakan kariya."}},
    {"slug": "intelligence-artificielle", "id": "c7",
     "en": {"description": "Compare useful AI tools for learning, creating and analyzing."},
     "ha": {"description": "Ku kwatanta kayan aikin AI masu amfani don koyo, samarwa da nazari."}},
    {"slug": "intelligence-artificielle", "id": "c8",
     "en": {"description": "Validate what you learned and get your digital certificate."},
     "ha": {"description": "Ku tabbatar da abin da kuka koya, ku kuma sami takardar shaidar dijital."}},

    {"slug": "data-analysis", "id": "d1",
     "en": {"title": "Clean an Excel file", "description": "Spot common errors and prepare a dataset."},
     "ha": {"title": "Tsaftace fayil ɗin Excel", "description": "Ku gano kurakuran da aka saba yi, ku kuma shirya bayanai don nazari."}},
    {"slug": "data-analysis", "id": "d2",
     "en": {"title": "Pivot tables and indicators", "description": "Build clear indicators for a field team."},
     "ha": {"title": "Tebur masu giciye da alamomi", "description": "Ku gina alamomi masu sauƙin karantawa ga ma'aikatan filin aiki."}},
    {"slug": "data-analysis", "id": "d3",
     "en": {"title": "Introduction to Python", "description": "Read a CSV file and compute simple statistics."},
     "ha": {"title": "Gabatarwa ga Python", "description": "Ku karanta fayil ɗin CSV, ku kuma lissafa ƙididdiga masu sauƙi."}},
    {"slug": "data-analysis", "id": "d4",
     "en": {"title": "Visualize the results", "description": "Choose the right chart for the business question."},
     "ha": {"title": "Nuna sakamako a hoto", "description": "Ku zaɓi jadawalin da ya dace da tambayar kasuwanci."}},
    {"slug": "data-analysis", "id": "d5",
     "en": {"title": "Tell the story of an analysis", "description": "Turn a result into a clear decision."},
     "ha": {"title": "Ba da labarin nazari", "description": "Ku mayar da sakamako zuwa shawara bayyananniya."}},
    {"slug": "data-analysis", "id": "d6",
     "en": {"title": "Data mini-project", "description": "Produce a short, complete and verifiable report."},
     "ha": {"title": "Ƙaramin aikin bayanai", "description": "Ku rubuta ƙaramin rahoto cikakke wanda za a iya tantancewa."}},

    {"slug": "gestion-projet", "id": "p1",
     "en": {"title": "Frame a project", "description": "Define the objective, users, constraints and expected results."},
     "ha": {"title": "Tsara aiki", "description": "Ku ayyana manufa, masu amfani, ƙuntatawa da sakamakon da ake sa rai."}},
    {"slug": "gestion-projet", "id": "p2",
     "en": {"title": "Prioritize the MVP", "description": "Decide what must be tested now and what can wait."},
     "ha": {"title": "Ba MVP fifiko", "description": "Ku zaɓi abin da za a gwada yanzu da abin da zai jira."}},
    {"slug": "gestion-projet", "id": "p3",
     "en": {"title": "Organize a sprint", "description": "Plan a week of work with clear deliverables."},
     "ha": {"title": "Shirya sprint", "description": "Ku tsara mako ɗaya na aiki tare da sakamako bayyanannu."}},
    {"slug": "gestion-projet", "id": "p4",
     "en": {"title": "Track risks", "description": "Spot blockers before they slow the team down."},
     "ha": {"title": "Bibiyar haɗari", "description": "Ku gano cikas kafin su rage saurin ƙungiyar."}},
    {"slug": "gestion-projet", "id": "p5",
     "en": {"title": "Retrospective and improvement", "description": "Help the team improve after each cycle."},
     "ha": {"title": "Bita da ingantawa", "description": "Ku taimaka wa ƙungiyar ta ci gaba bayan kowane zagaye."}},

    {"slug": "introduction-claude-ai", "id": "cl1",
     "en": {"title": "What is Claude?", "description": "Understand what Claude is, where to access it and what not to expect from it."},
     "ha": {"title": "Menene Claude?", "description": "Ku fahimci menene Claude, inda za ku same shi, da abin da bai kamata ku sa rai daga gare shi ba."}},
    {"slug": "introduction-claude-ai", "id": "cl2",
     "en": {"title": "Write a clear request", "description": "The four ingredients of a clear instruction: context, task, format, example."},
     "ha": {"title": "Rubuta buƙata mai kyau", "description": "Abubuwa huɗu na umarni bayyananne: yanayi, aiki, tsari, misali."}},
    {"slug": "introduction-claude-ai", "id": "cl3",
     "en": {"title": "Work with your own documents", "description": "Upload a PDF or a spreadsheet, then summarize, extract and translate."},
     "ha": {"title": "Aiki da takardunku", "description": "Ku ɗora PDF ko tebur, sannan ku taƙaita, ku ciro bayanai, ku kuma fassara."}},
    {"slug": "introduction-claude-ai", "id": "cl4",
     "en": {"title": "Everyday practical uses", "description": "Write, translate, prepare a meeting and read a simple table."},
     "ha": {"title": "Amfani na yau da kullum", "description": "Ku rubuta, ku fassara, ku shirya taro, ku kuma karanta tebur mai sauƙi."}},
    {"slug": "introduction-claude-ai", "id": "cl5",
     "en": {"title": "Limits, verification and privacy", "description": "Spot plausible-looking errors and protect sensitive data."},
     "ha": {"title": "Iyaka, tantancewa da sirri", "description": "Ku gano kurakurai masu kama da gaskiya, ku kuma kare bayanan sirri."}},
    {"slug": "introduction-claude-ai", "id": "cl6",
     "en": {"title": "Final assessment", "description": "Validate what you learned and get your digital certificate."},
     "ha": {"title": "Jarabawar ƙarshe", "description": "Ku tabbatar da abin da kuka koya, ku kuma sami takardar shaidar dijital."}},

    {"slug": "ia-expliquee-simplement", "id": "is1",
     "en": {"title": "You're already using AI", "description": "Spot AI on your phone and explain it simply."},
     "ha": {"title": "Kuna amfani da AI tuni", "description": "Ku gane AI a wayarku, ku kuma bayyana shi a sauƙaƙe."}},
    {"slug": "ia-expliquee-simplement", "id": "is2",
     "en": {"title": "How an AI learns", "description": "Understand that an AI learns from examples and gives the most likely answer."},
     "ha": {"title": "Yadda AI ke koyo", "description": "Ku fahimci cewa AI yana koyo daga misalai, kuma yana ba da amsar da ta fi yiwuwa."}},
    {"slug": "ia-expliquee-simplement", "id": "is3",
     "en": {"title": "Your first conversation with an AI assistant", "description": "Chat with a free AI assistant and follow up until you get a useful result."},
     "ha": {"title": "Tattaunawarku ta farko da mataimakin AI", "description": "Ku yi hira da mataimakin AI kyauta, ku sake tambayarsa har sai kun sami sakamako mai amfani."}},
    {"slug": "ia-expliquee-simplement", "id": "is4",
     "en": {"title": "Asking well: the RCTF method", "description": "Write a clear instruction in four blocks: role, context, task, format."},
     "ha": {"title": "Yadda ake tambaya da kyau: hanyar RCTF", "description": "Ku rubuta umarni bayyananne cikin sassa huɗu: matsayi, yanayi, aiki, tsari."}},
    {"slug": "ia-expliquee-simplement", "id": "is5",
     "en": {"title": "What AI is changing in Africa", "description": "Weigh, with sources, the opportunities and risks for your job."},
     "ha": {"title": "Abin da AI ke canzawa a Afirka", "description": "Ku auna, da hujjoji, damammaki da haɗurran da ke tattare da sana'arku."}},
    {"slug": "ia-expliquee-simplement", "id": "is6",
     "en": {"title": "The limits of AI: three reflexes", "description": "Verify, protect and question when facing AI's errors and biases."},
     "ha": {"title": "Iyakokin AI: dabi'u uku", "description": "Ku tantance, ku kare, ku kuma yi tambaya a gaban kurakurai da nuna bambanci na AI."}},
    {"slug": "ia-expliquee-simplement", "id": "is7",
     "en": {"title": "Final project: solve a real problem with AI", "description": "Solve and document a real problem with AI, and earn the certificate."},
     "ha": {"title": "Aikin ƙarshe: warware matsala ta gaske da AI", "description": "Ku warware matsala ta gaske da AI, ku rubuta yadda kuka yi, ku kuma sami takardar shaida."}},

    {"slug": "creer-agents-ia", "id": "ag1",
     "en": {"title": "AI agent or simple assistant: the difference, and 5 ways to build an agent", "description": "Recognize an agent, describe it in six parts and choose the method to build your own."},
     "ha": {"title": "Agent na AI ko mataimaki kawai: bambancin, da hanyoyi 5 na ƙirƙirar agent", "description": "Ku gane agent, ku bayyana shi cikin sassa shida, ku kuma zaɓi hanyar ƙirƙirar naku."}},
    {"slug": "creer-agents-ia", "id": "ag2",
     "en": {"title": "Method 1: build an agent with a Claude project, a GPT or a Gem", "description": "An on-demand agent, with instructions and files set up once and for all."},
     "ha": {"title": "Hanya ta 1: ƙirƙirar agent da project na Claude, GPT ko Gem", "description": "Agent da ke aiki idan kun buƙata, da umarni da fayiloli da aka saka sau ɗaya tak."}},
    {"slug": "creer-agents-ia", "id": "ag3",
     "en": {"title": "Method 2: schedule an agent that works on its own at a set time", "description": "One task and one schedule: the agent runs on its own, every day or every week."},
     "ha": {"title": "Hanya ta 2: tsara agent da ke aiki shi kaɗai a lokaci ƙayyadadde", "description": "Aiki ɗaya da lokaci ɗaya: agent na aiki shi kaɗai, kowace rana ko kowane mako."}},
    {"slug": "creer-agents-ia", "id": "ag4",
     "en": {"title": "Method 3: connect your agent to Gmail, your calendar and Drive", "description": "Plug an agent into your tools with connectors and MCP, with minimum access."},
     "ha": {"title": "Hanya ta 3: haɗa agent ɗinku da Gmail, kalanda da Drive", "description": "Ku haɗa agent da kayan aikinku ta connectors da MCP, da ƙaramin izini kawai."}},
    {"slug": "creer-agents-ia", "id": "ag5",
     "en": {"title": "Method 4: automate a sequence of tasks with n8n", "description": "An agent workflow that starts on its own when an event happens."},
     "ha": {"title": "Hanya ta 4: sarrafa jerin ayyuka kai tsaye da n8n", "description": "Workflow na agent da ke farawa da kansa idan wani abu ya faru."}},
    {"slug": "creer-agents-ia", "id": "ag6",
     "en": {"title": "Method 5: an agent that answers day and night on WhatsApp or Telegram", "description": "Persistent agents, a Telegram prototype and the rules of the official WhatsApp platform."},
     "ha": {"title": "Hanya ta 5: agent da ke amsawa dare da rana a WhatsApp ko Telegram", "description": "Agents masu aiki koyaushe, samfurin gwaji a Telegram, da dokokin WhatsApp na hukuma."}},
    {"slug": "creer-agents-ia", "id": "ag7",
     "en": {"title": "Protect your agent: human approval, data and tests", "description": "The safeguards that keep a human in charge: approval, data, ten tests."},
     "ha": {"title": "Kare agent ɗinku: amincewar mutum, bayanai da gwaje-gwaje", "description": "Matakan kariya da ke barin mutum da iko: amincewa, bayanai, gwaje-gwaje goma."}},
    {"slug": "creer-agents-ia", "id": "ag8",
     "en": {"title": "Final project: build, test and document your own agent", "description": "Build, test and document your agent, and earn the certificate."},
     "ha": {"title": "Aikin ƙarshe: ƙirƙira, gwadawa da rubuta bayanin agent ɗinku", "description": "Ku ƙirƙiri agent ɗinku, ku gwada shi, ku rubuta bayaninsa, ku kuma sami takardar shaida."}},

    {"slug": "ia-administration", "id": "ad1",
     "en": {"title": "Write an administrative letter with AI, without disclosing any data", "description": "A draft letter in the right tone, built from anonymized details and your office's template."},
     "ha": {"title": "Rubuta wasiƙar hukuma da AI, ba tare da tona wani bayani ba", "description": "Daftarin wasiƙa mai salon da ya dace, daga bayanan da aka ɓoye sunaye da kuma samfurin ofishinku."}},
    {"slug": "ia-administration", "id": "ad2",
     "en": {"title": "Turn your meeting notes into minutes with AI", "description": "Accurate minutes with an action table, ready for approval."},
     "ha": {"title": "Mayar da bayanan taro zuwa rahoton taro (PV) da AI", "description": "Rahoton taro (PV) mai inganci tare da teburin ayyuka, a shirye don a amince da shi."}},
    {"slug": "ia-administration", "id": "ad3",
     "en": {"title": "Summarize a regulation with AI and check every article", "description": "A summary of a public text, with each point checked against the text in force."},
     "ha": {"title": "Taƙaita rubutun doka da AI, kuma ku tabbatar da kowane sashe", "description": "Taƙaitaccen bayanin rubutun hukuma, inda aka tantance kowane batu a cikin rubutun da ke aiki yanzu."}},
    {"slug": "ia-administration", "id": "ad4",
     "en": {"title": "Write an activity report with AI, from your verified figures", "description": "A report that separates facts, analysis and recommendations, based on recalculated figures."},
     "ha": {"title": "Rubuta rahoton ayyuka da AI, daga ƙididdigarku da aka tantance", "description": "Rahoton da ke raba gaskiya, nazari da shawarwari, bisa ƙididdigar da aka sake lissafawa."}},
    {"slug": "ia-administration", "id": "ad5",
     "en": {"title": "Final project: prepare a complete meeting file with AI", "description": "The complete file for a meeting and its checklist, to earn the certificate."},
     "ha": {"title": "Aikin ƙarshe: shirya cikakken fayil na taro da AI", "description": "Cikakken fayil na taro da takardar bincikensa, don samun takardar shaida."}},

    {"slug": "outils-ia-gratuits", "id": "og1",
     "en": {"title": "Choose the right family of AI tools for each task", "description": "The five families of AI tools, and the difference between the app and the model."},
     "ha": {"title": "Zaɓar nau'in kayan aikin AI da ya dace da kowane aiki", "description": "Nau'o'i biyar na kayan aikin AI, da bambanci tsakanin manhaja da model."}},
    {"slug": "outils-ia-gratuits", "id": "og2",
     "en": {"title": "Compare Gemini, ChatGPT, Claude and Copilot on your own task", "description": "The same instruction in four assistants, a four-criteria grid and a plan B."},
     "ha": {"title": "Kwatanta Gemini, ChatGPT, Claude da Copilot a kan aikinku", "description": "Umarni ɗaya a cikin mataimaka huɗu, ma'auni huɗu, da wani shiri na daban."}},
    {"slug": "outils-ia-gratuits", "id": "og3",
     "en": {"title": "Get a sourced answer from AI and check every source", "description": "A sourced answer, with every source opened, dated and checked."},
     "ha": {"title": "Samun amsa mai majiya daga AI da duba kowace majiya", "description": "Amsa mai majiya, inda aka buɗe kowace majiya, aka duba kwanan watanta, aka kuma tantance ta."}},
    {"slug": "outils-ia-gratuits", "id": "og4",
     "en": {"title": "Free or paid AI: what you really trade, and how to protect your data", "description": "What free really costs, and the settings that protect your data."},
     "ha": {"title": "AI kyauta ko ta biya: abin da kuke musanyawa da gaske, da yadda za ku kare bayananku", "description": "Abin da kyauta ke ci da gaske, da saitunan da ke kare bayananku."}},
    {"slug": "outils-ia-gratuits", "id": "og5",
     "en": {"title": "Install an open-source AI on your phone, to use it offline", "description": "A small open-source model on your phone, downloaded once, usable in airplane mode."},
     "ha": {"title": "Shigar da AI na open source a wayarku, don amfani da shi ba tare da intanet ba", "description": "Ƙaramin model na open source a wayarku, wanda ake saukewa sau ɗaya, kuma yana aiki a yanayin jirgin sama."}},
    {"slug": "outils-ia-gratuits", "id": "og6",
     "en": {"title": "Install an open-source AI on your computer with LM Studio", "description": "Read a model's size, check your RAM, then install and test a model with LM Studio."},
     "ha": {"title": "Shigar da AI na open source a kwamfutarku da LM Studio", "description": "Ku karanta girman model, ku duba ƙwaƙwalwar (RAM) kwamfutarku, sannan ku shigar ku gwada model da LM Studio."}},
    {"slug": "outils-ia-gratuits", "id": "og7",
     "en": {"title": "Final project: build your AI toolkit, online and installed", "description": "Your AI toolkit with the reason for each choice, including one installed tool, to earn the certificate."},
     "ha": {"title": "Aikin ƙarshe: gina akwatin kayan aikin AI ɗinku, na intanet da wanda aka shigar", "description": "Akwatin kayan aikin AI ɗinku tare da dalilin kowane zaɓi, har da kayan aiki ɗaya da aka shigar, don samun takardar shaida."}}
  ]$j$::jsonb) as x(slug text, id text, en jsonb, ha jsonb)
)
update public.karatou_courses c
set translations = coalesce(c.translations, '{}'::jsonb)
  || jsonb_build_object(
       'en', src.en || coalesce(c.translations -> 'en', '{}'::jsonb),
       'ha', src.ha || coalesce(c.translations -> 'ha', '{}'::jsonb))
from src
join public.karatou_modules m on m.slug = src.slug
where c.module_id = m.id and c.id = src.id;
