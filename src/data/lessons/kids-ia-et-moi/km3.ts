import { Language } from '../../translations';
import { LessonContent } from '../../lessonContent';

// Karatou Kids — module « L'IA et moi : apprendre avec l'IA, sans tricher » (kids-ia-et-moi) — leçon km3
// Trilingue FR / EN / HA. ⚠️ Traductions HA à faire valider par un locuteur natif haoussa.
export const kmLesson3: Record<Language, LessonContent> = {
  "fr": {
    "id": "km3",
    "lessonNumber": 3,
    "title": "L’IA peut se tromper : je vérifie et je protège mes données",
    "objective": "À la fin de cette leçon, tu sauras reconnaître qu’une IA peut inventer ou répéter des idées injustes, et vérifier ses réponses. Tu sauras quelles informations ne jamais lui donner. Tu connaîtras aussi les 3 réflexes de tout le module : Vérifier, Protéger, Demander à un adulte.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Quand l’IA invente une réponse : je vérifie",
        "body": "Parfois, une IA donne une réponse fausse. Et elle la dit avec beaucoup d’assurance. On appelle cela une « hallucination ». Par exemple, elle peut te donner une mauvaise date ou inventer le titre d’un livre.\n\nPourquoi ? Souviens-toi de la Leçon 1 : l’IA devine la réponse la plus probable. Elle ne « sait » pas vraiment. Le plus probable n’est pas toujours le vrai. Elle ne te prévient pas quand elle se trompe.\n\nAlors, garde un réflexe simple : vérifier. Regarde dans ton manuel. Demande à ton enseignant. Ou compare avec une deuxième source sérieuse, comme un livre de la bibliothèque. Si les réponses ne sont pas d’accord, fais confiance au manuel et à l’enseignant."
      },
      {
        "title": "Les idées injustes et les fausses images : je reste prudent",
        "body": "L’IA apprend à partir de millions d’exemples écrits par des humains. Certains exemples contiennent des idées injustes. L’IA peut alors les répéter : par exemple, dire qu’un métier est « pour les garçons ». On appelle cela un « biais ». Tu as le droit de dire : « Ce n’est pas juste. »\n\nL’IA peut aussi fabriquer des images, des vidéos et même des voix. Elles semblent vraies, mais elles sont fausses. On appelle cela un « hypertrucage », ou « deepfake » en anglais. Avant de croire ou de partager une image étonnante, arrête-toi. Demande-toi : « Qui l’a publiée ? Est-ce qu’une source sérieuse en parle ? »\n\nSi tu vois une fausse image de toi ou d’un ami, ne réponds pas et ne la partage pas. Parles-en tout de suite à un adulte de confiance : parent, enseignant ou animateur. Ton pays a peut-être aussi un service d’écoute pour les enfants. Ce n’est jamais ta faute."
      },
      {
        "title": "Ce que je ne donne jamais à une IA : mes données personnelles",
        "body": "Ce que tu tapes dans une IA peut être conservé. Des personnes ou d’autres programmes peuvent parfois le relire. Alors, protège tes informations, comme tu protèges la clé de ta maison.\n\nNe donne jamais à une IA : ton nom complet, ton adresse, le nom de ton école, ton numéro de téléphone, tes photos ou tes mots de passe. Ne donne pas non plus ceux de tes amis ou de ta famille. Ce sont des « données personnelles ».\n\nTu peux quand même poser ta question ! Écris seulement le sujet : « Explique-moi la photosynthèse simplement. » Pas besoin de dire qui tu es. Si une IA ou une appli te demande des informations personnelles, arrête-toi et demande à un adulte."
      },
      {
        "title": "Récapitulatif du module : mes 3 réflexes IA",
        "body": "Tu as terminé le module ! Retiens 3 réflexes. Vérifier : je compare la réponse de l’IA avec mon manuel ou mon enseignant. Protéger : je ne donne jamais mes données personnelles. Demander à un adulte : en cas de doute, j’en parle à un adulte de confiance.\n\nUne phrase pour chaque leçon. Leçon 1 : l’IA est déjà dans mon téléphone, elle devine, et ce n’est pas une personne. Leçon 2 : je demande à l’IA de m’expliquer, pas de faire mes devoirs, avec la méthode RCTF. Leçon 3 : l’IA peut se tromper, alors je vérifie et je protège mes données.\n\nEn terminant ce module, tu débloques un badge et ton attestation de réussite dans l’application. Bravo ! Tu sais maintenant apprendre avec l’IA, sans tricher et en restant prudent."
      }
    ],
    "example": {
      "title": "Wanjiru vérifie une date avant son exposé",
      "challenge": "Wanjiru a 17 ans et vit à Nakuru, au Kenya. Elle prépare un exposé d’histoire sur l’indépendance de son pays. Avec l’accord de sa mère, elle demande l’année à un assistant IA. L’assistant répond « 1961 », avec beaucoup d’assurance.",
      "solution": "Wanjiru se souvient du réflexe : vérifier. Elle ouvre son manuel d’histoire. La bonne année est 1963. Elle corrige son exposé et note la page du manuel. Elle n’a donné ni son nom ni son école à l’assistant : seulement sa question.",
      "impact": "Son exposé est juste, et elle peut citer sa source si l’enseignant demande. En classe, elle raconte l’erreur de l’IA. Plusieurs camarades décident, eux aussi, de toujours vérifier dans le manuel."
    },
    "practice": {
      "title": "Mes 3 réflexes IA, sur papier",
      "instructions": [
        "Sur une feuille, écris 3 informations que tu ne donneras jamais à une IA (par exemple : mon adresse, mon mot de passe, le nom de mon école). Écris le type d’information, pas l’information elle-même.",
        "Avec un adulte de confiance, sur son téléphone, posez à un assistant IA une question dont tu connais la réponse, par exemple une date de ton manuel. Ne donnez aucune information personnelle. Comparez sa réponse avec ton manuel.",
        "Fabrique une petite affiche « Mes 3 réflexes IA » : Vérifier, Protéger, Demander à un adulte. Ajoute un dessin pour chaque réflexe et accroche-la près de ton coin de devoirs."
      ],
      "observation": "Tu constates que l’IA peut avoir raison, mais aussi se tromper avec assurance. Seule la vérification te permet de savoir. Tu vois aussi que tu peux poser une question sans dire qui tu es. Ton affiche te rappelle chaque jour les 3 réflexes."
    },
    "quiz": [
      {
        "question": "Comment une IA trouve-t-elle sa réponse ?",
        "options": [
          { "key": "A", "text": "Elle lit un grand livre où tout est vrai" },
          { "key": "B", "text": "Elle devine la réponse la plus probable à partir d’exemples" },
          { "key": "C", "text": "Une personne cachée lui souffle la réponse" },
          { "key": "D", "text": "Elle réfléchit exactement comme un humain" }
        ],
        "answer": "B",
        "explanation": "Bravo si tu as trouvé ! Comme tu l’as vu dans la Leçon 1, l’IA devine la réponse la plus probable à partir de nombreux exemples. Ce n’est pas une personne, et elle n’a pas un livre où tout est vrai."
      },
      {
        "question": "Tu ne comprends pas ta leçon de maths. Quelle demande à l’IA est la meilleure ?",
        "options": [
          { "key": "A", "text": "« Fais mes exercices à ma place. »" },
          { "key": "B", "text": "« Donne-moi seulement les réponses. »" },
          { "key": "C", "text": "« Explique-moi la règle avec un exemple simple, puis laisse-moi essayer. »" },
          { "key": "D", "text": "« Écris mon devoir pour que je le recopie. »" }
        ],
        "answer": "C",
        "explanation": "Oui ! Dans la Leçon 2, tu as appris à demander une explication, pas un devoir tout fait. Comme ça, tu comprends vraiment, et c’est toi qui fais le travail."
      },
      {
        "question": "Qu’est-ce qu’une « hallucination » d’une IA ?",
        "options": [
          { "key": "A", "text": "Une réponse fausse, dite avec assurance" },
          { "key": "B", "text": "Une image très colorée" },
          { "key": "C", "text": "Une réponse toujours vraie" },
          { "key": "D", "text": "Une panne de téléphone" }
        ],
        "answer": "A",
        "explanation": "C’est ça ! Une hallucination, c’est quand l’IA invente une réponse fausse mais la dit avec assurance. C’est pour cela qu’il faut toujours vérifier."
      },
      {
        "question": "Que peux-tu écrire à une IA sans danger ?",
        "options": [
          { "key": "A", "text": "Ton adresse" },
          { "key": "B", "text": "Le nom de ton école" },
          { "key": "C", "text": "Le mot de passe de ton ami" },
          { "key": "D", "text": "Ta question sur la leçon d’histoire, sans ton nom" }
        ],
        "answer": "D",
        "explanation": "Exactement ! Tu peux poser ta question sur le sujet de la leçon. Mais ton adresse, ton école et les mots de passe sont des données personnelles : on ne les donne jamais."
      },
      {
        "question": "Tu reçois une vidéo étrange où une personne connue dit des choses bizarres. Que fais-tu ?",
        "options": [
          { "key": "A", "text": "Je la partage vite à tous mes amis" },
          { "key": "B", "text": "Je la crois, car c’est une vidéo" },
          { "key": "C", "text": "Je ne la partage pas, je vérifie et j’en parle à un adulte" },
          { "key": "D", "text": "Je l’envoie à une IA avec mon nom complet" }
        ],
        "answer": "C",
        "explanation": "Bien joué ! Une vidéo peut être fabriquée : c’est un hypertrucage. Avant de croire ou de partager, tu vérifies et tu demandes à un adulte de confiance."
      }
    ],
    "reflection": "Quelle réponse d’une IA ou quelle image en ligne aimerais-tu vérifier la prochaine fois, et à quel adulte de confiance pourrais-tu en parler ?",
    "glossary": [
      { "term": "Hallucination", "definition": "Une réponse fausse qu’une IA invente et dit avec assurance. Il faut toujours la vérifier." },
      { "term": "Source sérieuse", "definition": "Un endroit fiable pour vérifier une information : ton manuel, ton enseignant, un livre de la bibliothèque." },
      { "term": "Biais", "definition": "Une idée injuste que l’IA a apprise dans ses exemples et qu’elle peut répéter." },
      { "term": "Hypertrucage (deepfake)", "definition": "Une image, une vidéo ou une voix fabriquée par ordinateur, qui semble vraie mais qui est fausse." },
      { "term": "Données personnelles", "definition": "Les informations qui disent qui tu es : nom complet, adresse, école, numéro, photos, mots de passe." },
      { "term": "Adulte de confiance", "definition": "Un adulte qui t’écoute et te protège : parent, enseignant ou animateur. Tu peux toujours lui parler." }
    ]
  },
  "en": {
    "id": "km3",
    "lessonNumber": 3,
    "title": "AI can make mistakes: I check and I protect my data",
    "objective": "By the end of this lesson, you will know that an AI can make things up or repeat unfair ideas, and you will be able to check its answers. You will know which information never to give it. You will also know the 3 habits from the whole module: Check, Protect, Ask an adult.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "When AI makes up an answer: I check",
        "body": "Sometimes, an AI gives a wrong answer. And it says it very confidently. This is called a “hallucination”. For example, it may give you the wrong date or invent the title of a book.\n\nWhy? Remember Lesson 1: AI guesses the most likely answer. It does not really “know”. The most likely answer is not always the true one. And it does not warn you when it is wrong.\n\nSo keep one simple habit: check. Look in your textbook. Ask your teacher. Or compare with a second reliable source, like a library book. If the answers do not agree, trust the textbook and the teacher."
      },
      {
        "title": "Unfair ideas and fake pictures: I stay careful",
        "body": "AI learns from millions of examples written by humans. Some examples contain unfair ideas. The AI may then repeat them: for example, say that a job is “for boys”. This is called a “bias”. You have the right to say: “That is not fair.”\n\nAI can also make pictures, videos and even voices. They look real, but they are fake. This is called a “deepfake”. Before you believe or share a surprising picture, stop. Ask yourself: “Who posted it? Does a reliable source talk about it?”\n\nIf you see a fake picture of you or a friend, do not reply and do not share it. Tell a trusted adult right away: a parent, a teacher or a youth leader. Your country may also have a helpline for children. It is never your fault."
      },
      {
        "title": "What I never give to an AI: my personal data",
        "body": "What you type into an AI can be kept. People or other programs can sometimes read it again. So protect your information, the way you protect the key to your home.\n\nNever give an AI: your full name, your address, the name of your school, your phone number, your photos or your passwords. Do not give those of your friends or family either. This is called “personal data”.\n\nYou can still ask your question! Just write the topic: “Explain photosynthesis to me simply.” No need to say who you are. If an AI or an app asks for personal information, stop and ask an adult."
      },
      {
        "title": "Module summary: my 3 AI habits",
        "body": "You have finished the module! Remember 3 habits. Check: I compare the AI’s answer with my textbook or my teacher. Protect: I never give my personal data. Ask an adult: when in doubt, I talk to a trusted adult.\n\nOne sentence for each lesson. Lesson 1: AI is already in my phone, it guesses, and it is not a person. Lesson 2: I ask AI to explain, not to do my homework, using the RCTF method. Lesson 3: AI can make mistakes, so I check and I protect my data.\n\nBy finishing this module, you unlock a badge and your certificate of achievement in the app. Well done! You now know how to learn with AI, without cheating and while staying careful."
      }
    ],
    "example": {
      "title": "Wanjiru checks a date before her presentation",
      "challenge": "Wanjiru is 17 and lives in Nakuru, Kenya. She is preparing a history presentation on her country’s independence. With her mother’s permission, she asks an AI assistant for the year. The assistant answers “1961”, very confidently.",
      "solution": "Wanjiru remembers the habit: check. She opens her history textbook. The correct year is 1963. She corrects her presentation and notes the textbook page. She did not give the assistant her name or her school: only her question.",
      "impact": "Her presentation is correct, and she can name her source if the teacher asks. In class, she tells everyone about the AI’s mistake. Several classmates decide to always check in the textbook too."
    },
    "practice": {
      "title": "My 3 AI habits, on paper",
      "instructions": [
        "On a sheet of paper, write 3 pieces of information you will never give to an AI (for example: my address, my password, the name of my school). Write the type of information, not the information itself.",
        "With a trusted adult, on their phone, ask an AI assistant a question you already know the answer to, for example a date from your textbook. Do not give any personal information. Compare its answer with your textbook.",
        "Make a small poster “My 3 AI habits”: Check, Protect, Ask an adult. Add a drawing for each habit and put it up near the place where you do your homework."
      ],
      "observation": "You notice that AI can be right, but it can also be wrong and sound sure. Only checking lets you know. You also see that you can ask a question without saying who you are. Your poster reminds you of the 3 habits every day."
    },
    "quiz": [
      {
        "question": "How does an AI find its answer?",
        "options": [
          { "key": "A", "text": "It reads a big book where everything is true" },
          { "key": "B", "text": "It guesses the most likely answer from examples" },
          { "key": "C", "text": "A hidden person whispers the answer to it" },
          { "key": "D", "text": "It thinks exactly like a human" }
        ],
        "answer": "B",
        "explanation": "Well done if you got it! As you saw in Lesson 1, AI guesses the most likely answer from many examples. It is not a person, and it does not have a book where everything is true."
      },
      {
        "question": "You do not understand your maths lesson. Which request to the AI is best?",
        "options": [
          { "key": "A", "text": "“Do my exercises for me.”" },
          { "key": "B", "text": "“Just give me the answers.”" },
          { "key": "C", "text": "“Explain the rule with a simple example, then let me try.”" },
          { "key": "D", "text": "“Write my homework so I can copy it.”" }
        ],
        "answer": "C",
        "explanation": "Yes! In Lesson 2, you learned to ask for an explanation, not for finished homework. That way, you really understand, and you are the one doing the work."
      },
      {
        "question": "What is an AI “hallucination”?",
        "options": [
          { "key": "A", "text": "A wrong answer, said confidently" },
          { "key": "B", "text": "A very colourful picture" },
          { "key": "C", "text": "An answer that is always true" },
          { "key": "D", "text": "A broken phone" }
        ],
        "answer": "A",
        "explanation": "That’s right! A hallucination is when AI makes up a wrong answer but says it confidently. That is why you should always check."
      },
      {
        "question": "What can you safely write to an AI?",
        "options": [
          { "key": "A", "text": "Your address" },
          { "key": "B", "text": "The name of your school" },
          { "key": "C", "text": "Your friend’s password" },
          { "key": "D", "text": "Your question about the history lesson, without your name" }
        ],
        "answer": "D",
        "explanation": "Exactly! You can ask your question about the lesson topic. But your address, your school and passwords are personal data: you never give them."
      },
      {
        "question": "You receive a strange video where a famous person says odd things. What do you do?",
        "options": [
          { "key": "A", "text": "I quickly share it with all my friends" },
          { "key": "B", "text": "I believe it, because it is a video" },
          { "key": "C", "text": "I do not share it, I check and I talk to an adult" },
          { "key": "D", "text": "I send it to an AI with my full name" }
        ],
        "answer": "C",
        "explanation": "Well done! A video can be made up: that is a deepfake. Before you believe or share it, you check and you ask a trusted adult."
      }
    ],
    "reflection": "Which AI answer or online picture would you like to check next time, and which trusted adult could you talk to about it?",
    "glossary": [
      { "term": "Hallucination", "definition": "A wrong answer that an AI makes up and says confidently. You should always check it." },
      { "term": "Reliable source", "definition": "A trustworthy place to check information: your textbook, your teacher, a library book." },
      { "term": "Bias", "definition": "An unfair idea that the AI learned from its examples and may repeat." },
      { "term": "Deepfake", "definition": "A picture, video or voice made by a computer, which looks real but is fake." },
      { "term": "Personal data", "definition": "Information that tells who you are: full name, address, school, phone number, photos, passwords." },
      { "term": "Trusted adult", "definition": "An adult who listens to you and protects you: a parent, a teacher or a youth leader. You can always talk to them." }
    ]
  },
  "ha": {
    "id": "km3",
    "lessonNumber": 3,
    "title": "AI na iya yin kuskure: ina tantancewa kuma ina kare bayanaina",
    "objective": "A karshen wannan darasi, za ku san cewa AI na iya kirkirar abu ko maimaita ra’ayoyin da ba su da adalci, kuma za ku iya tantance amsoshinsa. Za ku san bayanan da ba za ku taba ba shi ba. Za ku kuma san dabi’u 3 na dukkan wannan kwas: Tantancewa, Kariya, Tambayar babba.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Idan AI ya kirkiri amsa: ina tantancewa",
        "body": "Wani lokaci, AI yana ba da amsar da ba daidai ba. Kuma yana fadin ta da tabbaci sosai. Ana kiran wannan « hallucination » (kirkirar karya). Misali, zai iya ba ku kwanan wata marar daidai ko ya kirkiri sunan wani littafi.\n\nMe ya sa? Ku tuna Darasi 1: AI yana hasashen amsar da ta fi yiwuwa. Ba ya « sani » da gaske. Abin da ya fi yiwuwa ba koyaushe ne gaskiya ba. Kuma ba ya gargade ku idan ya yi kuskure.\n\nDon haka, ku rike dabi’a guda mai sauki: tantancewa. Ku duba littafin karatunku. Ku tambayi malaminku. Ko ku kwatanta da wata majiya ta biyu amintacciya, kamar littafin dakin karatu. Idan amsoshin ba su yi daidai ba, ku amince da littafin karatu da malami."
      },
      {
        "title": "Ra’ayoyin rashin adalci da hotunan bogi: ina yin hankali",
        "body": "AI yana koyo daga miliyoyin misalai da mutane suka rubuta. Wasu misalai suna dauke da ra’ayoyin rashin adalci. Sai AI ya maimaita su: misali, ya ce wata sana’a « ta maza ce kawai ». Ana kiran wannan « son kai » (bias). Kuna da ’yancin cewa: « Wannan ba adalci ba ne. »\n\nAI kuma yana iya kera hotuna, bidiyo, har ma da muryoyi. Suna kama da na gaske, amma na bogi ne. Ana kiran wannan « deepfake » (bidiyo ko hoto na bogi). Kafin ku yarda ko ku yada wani hoto mai ban mamaki, ku tsaya. Ku tambayi kanku: « Wa ya wallafa shi? Shin wata majiya amintacciya ta yi magana a kai? »\n\nIdan kun ga hoton bogi na ku ko na aboki, kada ku amsa kuma kada ku yada shi. Ku gaya wa babba da kuka amince da shi nan take: iyaye, malami ko jagoran matasa. Kasarku na iya samun cibiyar sauraron yara. Ba laifinku ba ne ko kadan."
      },
      {
        "title": "Abin da ba zan taba ba AI ba: bayanaina na sirri",
        "body": "Abin da kuka rubuta a cikin AI na iya zama a ajiye. Wasu mutane ko wasu shirye-shirye na iya sake karanta shi. Don haka, ku kare bayananku, kamar yadda kuke kare makullin gidanku.\n\nKada ku taba ba AI: cikakken sunanku, adireshinku, sunan makarantarku, lambar wayarku, hotunanku ko kalmomin sirrinku. Kada kuma ku ba da na abokanku ko na iyalinku. Wadannan su ne « bayanan sirri ».\n\nKuna iya yin tambayarku duk da haka! Ku rubuta batun kawai: « Ka bayyana mini photosynthesis a saukake. » Babu bukatar fadin ko ku wane ne. Idan AI ko wata manhaja ta nemi bayananku na sirri, ku tsaya ku tambayi babba."
      },
      {
        "title": "Takaitaccen kwas: dabi’u 3 na AI",
        "body": "Kun kammala wannan kwas! Ku tuna dabi’u 3. Tantancewa: ina kwatanta amsar AI da littafin karatuna ko malamina. Kariya: ba zan taba ba da bayanaina na sirri ba. Tambayar babba: idan ina shakka, ina magana da babba da na amince da shi.\n\nJumla daya ga kowane darasi. Darasi 1: AI yana cikin wayata tuni, yana hasashe, kuma ba mutum ba ne. Darasi 2: ina rokon AI ya bayyana mini, ba ya yi mini aikin gida ba, da hanyar RCTF. Darasi 3: AI na iya yin kuskure, don haka ina tantancewa kuma ina kare bayanaina.\n\nIdan kun kammala wannan kwas, za ku bude lamba (badge) da takardar shaidar nasara a cikin manhajar. Madalla! Yanzu kun san yadda ake koyo da AI, ba tare da magudi ba, kuma cikin hankali."
      }
    ],
    "example": {
      "title": "Wanjiru ta tantance kwanan wata kafin gabatarwarta",
      "challenge": "Wanjiru tana da shekara 17 kuma tana zaune a Nakuru, a kasar Kenya. Tana shirya gabatarwar tarihi game da ’yancin kan kasarta. Da izinin mahaifiyarta, ta tambayi wani mataimakin AI shekarar. Mataimakin ya amsa « 1961 », da tabbaci sosai.",
      "solution": "Wanjiru ta tuna da dabi’ar: tantancewa. Ta bude littafin tarihinta. Shekarar da ta dace ita ce 1963. Ta gyara gabatarwarta kuma ta rubuta shafin littafin. Ba ta ba mataimakin sunanta ko makarantarta ba: tambayarta kawai.",
      "impact": "Gabatarwarta ta yi daidai, kuma za ta iya ambaton majiyarta idan malami ya tambaya. A aji, ta ba da labarin kuskuren AI. Wasu abokan karatunta sun yanke shawarar su ma koyaushe su duba littafin karatu."
    },
    "practice": {
      "title": "Dabi’u 3 na AI, a takarda",
      "instructions": [
        "A kan takarda, ku rubuta bayanai 3 da ba za ku taba ba AI ba (misali: adireshina, kalmar sirrina, sunan makarantata). Ku rubuta irin bayanin, ba bayanin kansa ba.",
        "Tare da babba da kuka amince da shi, a wayarsa, ku tambayi wani mataimakin AI tambayar da kuka riga kuka san amsarta, misali kwanan wata daga littafin karatunku. Kada ku ba da wani bayani na sirri. Ku kwatanta amsarsa da littafin karatunku.",
        "Ku yi karamin fasta « Dabi’u 3 na AI »: Tantancewa, Kariya, Tambayar babba. Ku zana hoto ga kowace dabi’a, ku rataye shi kusa da wurin da kuke aikin gida."
      ],
      "observation": "Za ku ga cewa AI na iya yin daidai, amma kuma yana iya yin kuskure da tabbaci. Tantancewa ce kawai za ta sa ku sani. Za ku kuma ga cewa kuna iya yin tambaya ba tare da fadin ko ku wane ne ba. Fastarku za ta tuna muku dabi’u 3 kowace rana."
    },
    "quiz": [
      {
        "question": "Ta yaya AI yake samun amsarsa?",
        "options": [
          { "key": "A", "text": "Yana karanta wani babban littafi inda komai gaskiya ne" },
          { "key": "B", "text": "Yana hasashen amsar da ta fi yiwuwa daga misalai" },
          { "key": "C", "text": "Wani mutum da ke boye yana rada masa amsar" },
          { "key": "D", "text": "Yana tunani daidai kamar dan adam" }
        ],
        "answer": "B",
        "explanation": "Madalla idan kun gane! Kamar yadda kuka gani a Darasi 1, AI yana hasashen amsar da ta fi yiwuwa daga misalai masu yawa. Ba mutum ba ne, kuma ba shi da littafin da komai a cikinsa gaskiya ne."
      },
      {
        "question": "Ba ku fahimci darasin lissafi ba. Wace bukata ga AI ce ta fi kyau?",
        "options": [
          { "key": "A", "text": "« Ka yi mini atisayena. »" },
          { "key": "B", "text": "« Ka ba ni amsoshin kawai. »" },
          { "key": "C", "text": "« Ka bayyana mini ka’idar da misali mai sauki, sannan ka bar ni in gwada. »" },
          { "key": "D", "text": "« Ka rubuta mini aikin gida don in kwafa. »" }
        ],
        "answer": "C",
        "explanation": "Haka ne! A Darasi 2, kun koyi neman bayani, ba aikin gida da aka gama ba. Ta haka, kuna fahimta da gaske, kuma ku ne kuke yin aikin."
      },
      {
        "question": "Mene ne « hallucination » ta AI?",
        "options": [
          { "key": "A", "text": "Amsa marar daidai, da aka fade ta da tabbaci" },
          { "key": "B", "text": "Hoto mai launuka masu yawa" },
          { "key": "C", "text": "Amsar da koyaushe gaskiya ce" },
          { "key": "D", "text": "Lalacewar waya" }
        ],
        "answer": "A",
        "explanation": "Daidai ne! Hallucination ita ce lokacin da AI ya kirkiri amsa marar daidai amma ya fade ta da tabbaci. Shi ya sa dole ne koyaushe a tantance."
      },
      {
        "question": "Me za ku iya rubuta wa AI ba tare da hadari ba?",
        "options": [
          { "key": "A", "text": "Adireshinku" },
          { "key": "B", "text": "Sunan makarantarku" },
          { "key": "C", "text": "Kalmar sirrin abokinku" },
          { "key": "D", "text": "Tambayarku game da darasin tarihi, ba tare da sunanku ba" }
        ],
        "answer": "D",
        "explanation": "Daidai kuwa! Kuna iya yin tambaya game da batun darasi. Amma adireshinku, makarantarku da kalmomin sirri bayanan sirri ne: ba a taba ba da su."
      },
      {
        "question": "Kun karbi wani bidiyo mai ban mamaki inda wani shahararren mutum yake fadin abubuwa masu ban mamaki. Me za ku yi?",
        "options": [
          { "key": "A", "text": "Zan yada shi da sauri ga dukkan abokaina" },
          { "key": "B", "text": "Zan yarda da shi, saboda bidiyo ne" },
          { "key": "C", "text": "Ba zan yada shi ba, zan tantance kuma in gaya wa babba" },
          { "key": "D", "text": "Zan aika shi ga AI tare da cikakken sunana" }
        ],
        "answer": "C",
        "explanation": "Kun yi kyau! Ana iya kera bidiyo: wannan shi ne deepfake. Kafin ku yarda ko ku yada shi, ku tantance kuma ku tambayi babba da kuka amince da shi."
      }
    ],
    "reflection": "Wace amsar AI ko wane hoto a intanet kuke son tantancewa a gaba, kuma wane babba da kuka amince da shi za ku iya yi wa magana a kai?",
    "glossary": [
      { "term": "Hallucination (kirkirar karya)", "definition": "Amsar karya da AI ya kirkira kuma ya fade ta da tabbaci. Dole ne koyaushe a tantance ta." },
      { "term": "Majiya amintacciya", "definition": "Wuri mai inganci don tantance bayani: littafin karatunku, malaminku, littafin dakin karatu." },
      { "term": "Son kai (bias)", "definition": "Ra’ayin rashin adalci da AI ya koya daga misalansa kuma zai iya maimaitawa." },
      { "term": "Deepfake (hoto ko bidiyo na bogi)", "definition": "Hoto, bidiyo ko murya da kwamfuta ta kera, wanda yake kama da na gaske amma na bogi ne." },
      { "term": "Bayanan sirri", "definition": "Bayanan da ke nuna ko ku wane ne: cikakken suna, adireshi, makaranta, lambar waya, hotuna, kalmomin sirri." },
      { "term": "Babba da kuka amince da shi", "definition": "Babba da ke sauraron ku kuma yake kare ku: iyaye, malami ko jagoran matasa. Kuna iya yi masa magana koyaushe." }
    ]
  }
};
