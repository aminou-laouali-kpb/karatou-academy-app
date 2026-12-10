import { Language } from '../../translations';
import { LessonContent } from '../../lessonContent';

// Karatou Kids — module « L’IA et moi : apprendre avec l’IA, sans tricher » (kids-ia-et-moi) — leçon km1
// Trilingue FR / EN / HA. ⚠️ Traductions HA à faire valider par un locuteur natif haoussa.
export const kmLesson1: Record<Language, LessonContent> = {
  "fr": {
    "id": "km1",
    "lessonNumber": 1,
    "title": "L’IA est déjà dans mon téléphone",
    "objective": "À la fin de cette leçon, tu sauras expliquer simplement ce qu’est l’intelligence artificielle. Tu sauras repérer où elle se cache dans un téléphone et la classer : elle devine, elle reconnaît ou elle écrit. Tu sauras aussi ce que l’IA n’est pas : une personne qui sait tout.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Ce qu’est l’IA : un programme qui devine la réponse probable",
        "body": "IA veut dire « intelligence artificielle ». Ce n’est pas un robot de film. C’est un programme d’ordinateur. Il a appris à partir d’énormément d’exemples : des textes, des photos, des sons.\n\nImagine un élève qui a lu des milliers de cahiers. Il a repéré ce qui revient souvent. Quand tu lui poses une question, il devine la réponse la plus probable. Mais il n’a pas toujours compris ce qu’il a lu.\n\nL’IA fonctionne un peu comme cet élève. Elle ne réfléchit pas comme toi. Elle calcule ce qui a le plus de chances d’être juste. Souvent, elle tombe juste. Parfois, elle se trompe."
      },
      {
        "title": "Où l’IA se cache déjà dans ton téléphone",
        "body": "Tu utilises peut-être l’IA sans le savoir. Le clavier qui propose le mot suivant ? C’est de l’IA : elle devine. Le correcteur qui souligne une faute ? Il devine aussi le bon mot.\n\nL’application de traduction reconnaît une phrase et la passe dans une autre langue. Les filtres photo reconnaissent ton visage pour y poser des lunettes ou des oreilles. L’assistant vocal reconnaît ta voix quand tu parles.\n\nLes vidéos qu’on te propose ne tombent pas du ciel. Une IA devine ce que tu as envie de regarder ensuite. Elle s’appuie sur ce que tu as déjà regardé."
      },
      {
        "title": "Les assistants IA qui écrivent, et la règle de l’âge",
        "body": "Certaines IA écrivent. On les appelle des assistants : ChatGPT, Gemini, Claude, ou Meta AI dans WhatsApp. Tu leur poses une question, ils répondent en quelques secondes. Ils peuvent aussi rédiger un texte, un résumé ou un message.\n\nVoici une règle importante. Chaque outil fixe un âge minimum dans ses conditions d’utilisation. Cet âge change d’un outil à l’autre. Il peut aussi changer avec le temps.\n\nAlors, avant d’utiliser un assistant, vérifie cet âge avec un adulte. Utilise-le seulement avec l’accord d’un parent ou d’un enseignant. Ce n’est pas une punition : c’est pour te protéger."
      },
      {
        "title": "Ce que l’IA n’est pas : une personne qui sait tout",
        "body": "L’IA n’est pas une personne. Elle n’a pas de sentiments, même si elle écrit « je suis content de t’aider ». Ce n’est pas une amie : c’est un programme.\n\nL’IA ne sait pas tout. Elle peut se tromper en ayant l’air très sûre d’elle. Elle peut même inventer un fait, un nom ou une date. Comme l’élève aux mille cahiers, elle devine sans toujours comprendre.\n\nRetiens ceci : l’IA est un outil, comme une calculatrice ou un dictionnaire. Toi, tu gardes la tête. Tu vérifies, tu réfléchis, et c’est toi qui décides."
      }
    ],
    "example": {
      "title": "Ibrahim, 15 ans, trouve 5 IA dans le téléphone familial à Kano",
      "challenge": "Ibrahim a 15 ans et vit à Kano, au Nigeria. Il est sûr de ne jamais utiliser l’IA. Pour lui, c’est une affaire de robots et de grands laboratoires. Il ne voit pas le rapport avec sa vie.",
      "solution": "Un soir, avec son grand frère Musa, il ouvre le téléphone familial. Ils cherchent ensemble où l’IA travaille. Le clavier propose le mot suivant : elle devine. Le correcteur souligne un mot mal écrit et propose le bon : elle devine. La traduction passe une phrase du haoussa à l’anglais : elle reconnaît. Le filtre photo trouve son visage : il reconnaît. Les vidéos proposées sont choisies par une IA qui devine ses goûts. Ibrahim note les 5 sur une feuille.",
      "impact": "Ibrahim a changé d’avis : l’IA était déjà dans sa poche. Le lendemain, il explique sa liste à sa petite sœur Hauwa, 9 ans. Il lui répète aussi la règle : on n’utilise un assistant IA qu’avec l’accord d’un adulte."
    },
    "practice": {
      "title": "Chasse aux IA dans le téléphone familial",
      "instructions": [
        "Avec l’accord d’un adulte de confiance, prends le téléphone familial. Cherchez ensemble 5 endroits où l’IA travaille : clavier, correcteur, traduction, filtres photo, vidéos proposées, assistant vocal… Note-les sur une feuille. Ne crée aucun compte et n’ouvre rien sans l’adulte.",
        "Classe tes 5 trouvailles en trois colonnes : « devine », « reconnaît », « écrit ». Par exemple, le clavier devine le mot suivant ; le filtre photo reconnaît un visage.",
        "Écris en une phrase, avec tes mots, ce qu’est l’IA. Puis explique-la à un plus petit : un frère, une sœur ou un voisin."
      ],
      "observation": "Tu constates que l’IA est déjà partout dans un téléphone ordinaire. La plupart de tes trouvailles devinent ou reconnaissent ; peu écrivent vraiment. Si le plus petit comprend ta phrase, c’est que tu as bien compris toi aussi."
    },
    "quiz": [
      {
        "question": "Quelle phrase décrit le mieux l’IA ?",
        "options": [
          { "key": "A", "text": "Un robot qui pense exactement comme un humain" },
          { "key": "B", "text": "Un programme qui a appris de beaucoup d’exemples et devine la réponse la plus probable" },
          { "key": "C", "text": "Une personne cachée dans le téléphone" },
          { "key": "D", "text": "Un site qui connaît toutes les réponses" }
        ],
        "answer": "B",
        "explanation": "Bravo si tu as choisi B ! L’IA est un programme. Elle a appris de milliers d’exemples, comme l’élève aux mille cahiers. Elle devine la réponse probable, sans toujours comprendre."
      },
      {
        "question": "Ton clavier propose le mot suivant pendant que tu écris. Que fait l’IA ?",
        "options": [
          { "key": "A", "text": "Elle reconnaît ton visage" },
          { "key": "B", "text": "Elle écrit tout le message à ta place" },
          { "key": "C", "text": "Elle lit dans tes pensées" },
          { "key": "D", "text": "Elle devine le mot le plus probable" }
        ],
        "answer": "D",
        "explanation": "Le clavier devine le mot qui vient le plus souvent après les tiens. Il ne lit pas dans tes pensées. C’est toi qui choisis d’accepter ou non sa proposition."
      },
      {
        "question": "Tu veux utiliser un assistant IA comme ChatGPT ou Gemini. Que fais-tu d’abord ?",
        "options": [
          { "key": "A", "text": "Je vérifie l’âge minimum avec un adulte et je demande l’accord d’un parent ou d’un enseignant" },
          { "key": "B", "text": "Je crée un compte tout seul, sans en parler" },
          { "key": "C", "text": "Je donne mon nom et mon adresse pour qu’il me connaisse" },
          { "key": "D", "text": "Rien : tous les outils sont pour tous les âges" }
        ],
        "answer": "A",
        "explanation": "Chaque outil a un âge minimum, et il change d’un outil à l’autre. Vérifie-le avec un adulte de confiance. Et ne donne jamais tes informations personnelles à une IA."
      },
      {
        "question": "Un assistant IA te répond avec beaucoup d’assurance. Que retiens-tu ?",
        "options": [
          { "key": "A", "text": "Il a forcément raison" },
          { "key": "B", "text": "C’est une personne qui ressent des choses" },
          { "key": "C", "text": "Il peut se tromper, même en ayant l’air sûr : je vérifie" },
          { "key": "D", "text": "Il sait tout sur tout" }
        ],
        "answer": "C",
        "explanation": "L’IA peut se tromper avec assurance, et même inventer. Ce n’est pas une personne, et elle ne sait pas tout. Toi, tu gardes la tête : tu vérifies."
      },
      {
        "question": "Un filtre photo pose des lunettes sur ton visage. Dans quelle colonne le classes-tu ?",
        "options": [
          { "key": "A", "text": "Devine" },
          { "key": "B", "text": "Reconnaît" },
          { "key": "C", "text": "Écrit" },
          { "key": "D", "text": "Ce n’est pas de l’IA" }
        ],
        "answer": "B",
        "explanation": "Pour poser les lunettes au bon endroit, le filtre doit d’abord trouver ton visage et tes yeux. Il reconnaît. Bien joué si tu l’as classé dans la bonne colonne !"
      }
    ],
    "reflection": "Parmi les IA que tu utilises déjà, laquelle t’aide le plus, et dans quel cas préfères-tu réfléchir seul, sans elle ?",
    "glossary": [
      {
        "term": "Intelligence artificielle (IA)",
        "definition": "Un programme qui a appris à partir de beaucoup d’exemples. Il devine la réponse la plus probable."
      },
      {
        "term": "Programme",
        "definition": "Une liste d’instructions que suit un ordinateur ou un téléphone. Chaque application de ton téléphone est un programme."
      },
      {
        "term": "Données",
        "definition": "Les exemples à partir desquels l’IA apprend : textes, photos, sons. Ce sont les « cahiers » qu’elle a lus."
      },
      {
        "term": "Assistant IA",
        "definition": "Une IA qui répond aux questions et rédige des textes. Par exemple ChatGPT, Gemini, Claude ou Meta AI."
      },
      {
        "term": "Conditions d’utilisation",
        "definition": "Les règles fixées par chaque outil. On y trouve notamment l’âge minimum pour l’utiliser."
      },
      {
        "term": "Recommandation",
        "definition": "Une vidéo ou un contenu qu’une IA te propose. Elle devine ce que tu aimeras d’après ce que tu as déjà regardé."
      }
    ]
  },
  "en": {
    "id": "km1",
    "lessonNumber": 1,
    "title": "AI is already in my phone",
    "objective": "By the end of this lesson, you will be able to explain simply what artificial intelligence is. You will know how to spot where it hides in a phone and sort it: it guesses, it recognises or it writes. You will also know what AI is not: a person who knows everything.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "What AI is: a program that guesses the likely answer",
        "body": "AI stands for “artificial intelligence”. It is not a movie robot. It is a computer program. It has learned from an enormous number of examples: texts, photos, sounds.\n\nImagine a student who has read thousands of exercise books. They have noticed what comes up often. When you ask them a question, they guess the most likely answer. But they have not always understood what they read.\n\nAI works a bit like that student. It does not think like you. It calculates what is most likely to be right. Often, it gets it right. Sometimes, it gets it wrong."
      },
      {
        "title": "Where AI is already hiding in your phone",
        "body": "You may be using AI without knowing it. The keyboard that suggests the next word? That is AI: it guesses. The spellchecker that underlines a mistake? It also guesses the right word.\n\nThe translation app recognises a sentence and turns it into another language. Photo filters recognise your face to add glasses or ears. The voice assistant recognises your voice when you speak.\n\nThe videos suggested to you do not fall from the sky. An AI guesses what you want to watch next. It relies on what you have already watched."
      },
      {
        "title": "AI assistants that write, and the age rule",
        "body": "Some AIs write. They are called assistants: ChatGPT, Gemini, Claude, or Meta AI in WhatsApp. You ask them a question, and they answer in a few seconds. They can also write a text, a summary or a message.\n\nHere is an important rule. Every tool sets a minimum age in its terms of use. This age changes from one tool to another. It can also change over time.\n\nSo, before using an assistant, check this age with an adult. Only use it with the permission of a parent or a teacher. It is not a punishment: it is there to protect you."
      },
      {
        "title": "What AI is not: a person who knows everything",
        "body": "AI is not a person. It has no feelings, even if it writes “I’m happy to help you”. It is not a friend: it is a program.\n\nAI does not know everything. It can be wrong while sounding very sure of itself. It can even make up a fact, a name or a date. Like the student with a thousand exercise books, it guesses without always understanding.\n\nRemember this: AI is a tool, like a calculator or a dictionary. You keep your own head. You check, you think, and you are the one who decides."
      }
    ],
    "example": {
      "title": "Ibrahim, 15, finds 5 AIs in the family phone in Kano",
      "challenge": "Ibrahim is 15 and lives in Kano, in Nigeria. He is sure he never uses AI. To him, it is something for robots and big laboratories. He does not see what it has to do with his life.",
      "solution": "One evening, with his big brother Musa, he opens the family phone. Together, they look for where AI is at work. The keyboard suggests the next word: it guesses. The spellchecker underlines a misspelled word and suggests the right one: it guesses. The translation app turns a sentence from Hausa into English: it recognises. The photo filter finds his face: it recognises. The suggested videos are chosen by an AI that guesses his tastes. Ibrahim writes down all 5 on a sheet of paper.",
      "impact": "Ibrahim changed his mind: AI was already in his pocket. The next day, he explains his list to his little sister Hauwa, aged 9. He also repeats the rule to her: you only use an AI assistant with an adult’s permission."
    },
    "practice": {
      "title": "AI hunt in the family phone",
      "instructions": [
        "With the permission of a trusted adult, take the family phone. Together, look for 5 places where AI is at work: keyboard, spellchecker, translation, photo filters, suggested videos, voice assistant… Write them down on a sheet of paper. Do not create any account and do not open anything without the adult.",
        "Sort your 5 finds into three columns: “guesses”, “recognises”, “writes”. For example, the keyboard guesses the next word; the photo filter recognises a face.",
        "Write in one sentence, in your own words, what AI is. Then explain it to someone younger: a brother, a sister or a neighbour."
      ],
      "observation": "You notice that AI is already everywhere in an ordinary phone. Most of your finds guess or recognise; few really write. If the younger child understands your sentence, it means you have understood it well too."
    },
    "quiz": [
      {
        "question": "Which sentence best describes AI?",
        "options": [
          { "key": "A", "text": "A robot that thinks exactly like a human" },
          { "key": "B", "text": "A program that has learned from many examples and guesses the most likely answer" },
          { "key": "C", "text": "A person hidden inside the phone" },
          { "key": "D", "text": "A website that knows all the answers" }
        ],
        "answer": "B",
        "explanation": "Well done if you chose B! AI is a program. It has learned from thousands of examples, like the student with a thousand exercise books. It guesses the likely answer, without always understanding."
      },
      {
        "question": "Your keyboard suggests the next word while you type. What is the AI doing?",
        "options": [
          { "key": "A", "text": "It recognises your face" },
          { "key": "B", "text": "It writes the whole message for you" },
          { "key": "C", "text": "It reads your mind" },
          { "key": "D", "text": "It guesses the most likely word" }
        ],
        "answer": "D",
        "explanation": "The keyboard guesses the word that most often comes after yours. It does not read your mind. You are the one who chooses whether to accept its suggestion."
      },
      {
        "question": "You want to use an AI assistant like ChatGPT or Gemini. What do you do first?",
        "options": [
          { "key": "A", "text": "I check the minimum age with an adult and ask for a parent’s or teacher’s permission" },
          { "key": "B", "text": "I create an account on my own, without telling anyone" },
          { "key": "C", "text": "I give my name and address so it gets to know me" },
          { "key": "D", "text": "Nothing: all tools are for all ages" }
        ],
        "answer": "A",
        "explanation": "Every tool has a minimum age, and it changes from one tool to another. Check it with a trusted adult. And never give your personal information to an AI."
      },
      {
        "question": "An AI assistant answers you with great confidence. What do you remember?",
        "options": [
          { "key": "A", "text": "It must be right" },
          { "key": "B", "text": "It is a person who has feelings" },
          { "key": "C", "text": "It can be wrong, even when it sounds sure: I check" },
          { "key": "D", "text": "It knows everything about everything" }
        ],
        "answer": "C",
        "explanation": "AI can be wrong with confidence, and can even make things up. It is not a person, and it does not know everything. You keep your own head: you check."
      },
      {
        "question": "A photo filter puts glasses on your face. Which column do you put it in?",
        "options": [
          { "key": "A", "text": "Guesses" },
          { "key": "B", "text": "Recognises" },
          { "key": "C", "text": "Writes" },
          { "key": "D", "text": "It is not AI" }
        ],
        "answer": "B",
        "explanation": "To place the glasses in the right spot, the filter must first find your face and your eyes. It recognises. Well done if you put it in the right column!"
      }
    ],
    "reflection": "Among the AIs you already use, which one helps you the most, and when do you prefer to think on your own, without it?",
    "glossary": [
      {
        "term": "Artificial intelligence (AI)",
        "definition": "A program that has learned from many examples. It guesses the most likely answer."
      },
      {
        "term": "Program",
        "definition": "A list of instructions that a computer or a phone follows. Every app on your phone is a program."
      },
      {
        "term": "Data",
        "definition": "The examples AI learns from: texts, photos, sounds. They are the “exercise books” it has read."
      },
      {
        "term": "AI assistant",
        "definition": "An AI that answers questions and writes texts. For example ChatGPT, Gemini, Claude or Meta AI."
      },
      {
        "term": "Terms of use",
        "definition": "The rules set by each tool. They include, among other things, the minimum age to use it."
      },
      {
        "term": "Recommendation",
        "definition": "A video or other content that an AI suggests to you. It guesses what you will like based on what you have already watched."
      }
    ]
  },
  "ha": {
    "id": "km1",
    "lessonNumber": 1,
    "title": "AI tana cikin wayata tun tuni",
    "objective": "A karshen wannan darasi, za ku iya bayyana a saukake abin da basirar da aka kirkira (AI) take. Za ku san inda take boye a cikin waya, kuma za ku iya rarraba ta: tana hasashe, tana ganewa ko tana rubutu. Za ku kuma san abin da AI ba ita ba ce: mutum da ya san komai.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Mece ce AI: shirin da ke hasashen amsar da ta fi yiwuwa",
        "body": "AI tana nufin « basirar da aka kirkira » (artificial intelligence). Ba mutum-mutumin fim ba ce. Shiri ne na kwamfuta. Ya koya daga misalai masu yawan gaske: rubutu, hotuna da sautuka.\n\nKu yi tunanin dalibin da ya karanta dubban littattafan rubutu. Ya lura da abin da ke maimaituwa. Idan kuka tambaye shi, yana hasashen amsar da ta fi yiwuwa. Amma ba kullum ya fahimci abin da ya karanta ba.\n\nAI tana aiki kamar wannan dalibi. Ba ta tunani kamar ku. Tana lissafin abin da ya fi yiwuwa ya zama daidai. Sau da yawa tana dacewa. Wani lokaci kuma tana kuskure."
      },
      {
        "title": "Inda AI ke boye a cikin wayarku",
        "body": "Watakila kuna amfani da AI ba tare da kun sani ba. Madannin rubutu da ke ba da shawarar kalma ta gaba? Wannan AI ce: tana hasashe. Mai gyaran rubutu da ke nuna kuskure? Shi ma yana hasashen kalmar da ta dace.\n\nManhajar fassara tana gane jimla, kuma tana mayar da ita wani harshe. Matatun hoto suna gane fuskarku don su sa mata tabarau ko kunnuwa. Mataimakin murya yana gane muryarku idan kuna magana.\n\nBidiyon da ake nuna muku ba haka kawai suke zuwa ba. AI tana hasashen abin da kuke son kallo na gaba. Tana dogara ne da abin da kuka riga kuka kalla."
      },
      {
        "title": "Mataimakan AI masu rubutu, da ka’idar shekaru",
        "body": "Wasu AI suna rubutu. Ana kiran su mataimaka: ChatGPT, Gemini, Claude, ko Meta AI a cikin WhatsApp. Kuna yi musu tambaya, su amsa cikin ’yan dakiku. Suna iya rubuta rubutu, takaitawa ko sako.\n\nGa wata muhimmiyar ka’ida. Kowane kayan aiki yana da mafi karancin shekaru a cikin sharuddan amfaninsa. Wannan shekaru sun bambanta daga wani kayan aiki zuwa wani. Suna iya canzawa da lokaci.\n\nDon haka, kafin ku yi amfani da mataimaki, ku duba wannan shekaru tare da babba. Ku yi amfani da shi kawai da izinin iyaye ko malami. Ba horo ba ne: don a kare ku ne."
      },
      {
        "title": "Abin da AI ba ita ba ce: mutum da ya san komai",
        "body": "AI ba mutum ba ce. Ba ta da ji a zuciya, ko da ta rubuta « ina farin cikin taimaka muku ». Ba aminiya ba ce: shiri ne kawai.\n\nAI ba ta san komai ba. Tana iya yin kuskure alhali tana nuna kamar ta tabbata. Tana iya ma kirkirar wani labari, suna ko kwanan wata. Kamar dalibin nan na dubban littattafai, tana hasashe ba tare da ta fahimta kullum ba.\n\nKu rike wannan: AI kayan aiki ce, kamar na’urar lissafi ko kamus. Ku ne ke rike da hankalinku. Ku duba, ku yi tunani, kuma ku ne ke yanke shawara."
      }
    ],
    "example": {
      "title": "Ibrahim, mai shekaru 15, ya gano AI 5 a cikin wayar gidansu a Kano",
      "challenge": "Ibrahim yana da shekaru 15, kuma yana zaune a Kano, a Najeriya. Ya tabbata cewa bai taba amfani da AI ba. A gare shi, abu ne na mutum-mutumi da manyan dakunan bincike. Bai ga alakarsa da rayuwarsa ba.",
      "solution": "Wata rana da yamma, tare da yayansa Musa, ya bude wayar gidansu. Suka nemi tare inda AI ke aiki. Madannin rubutu yana ba da shawarar kalma ta gaba: tana hasashe. Mai gyaran rubutu yana nuna kalmar da aka rubuta ba daidai ba, ya ba da daidai: tana hasashe. Manhajar fassara tana mayar da jimla daga Hausa zuwa Turanci: tana ganewa. Matatar hoto tana gano fuskarsa: tana ganewa. Bidiyon da ake ba da shawara AI ce ke zabar su, tana hasashen abin da yake so. Ibrahim ya rubuta su 5 a kan takarda.",
      "impact": "Ibrahim ya sauya ra’ayi: AI tana cikin aljihunsa tun tuni. Washegari, ya bayyana jerinsa ga kanwarsa Hauwa, mai shekaru 9. Ya kuma maimaita mata ka’idar: ba a amfani da mataimakin AI sai da izinin babba."
    },
    "practice": {
      "title": "Farautar AI a cikin wayar gida",
      "instructions": [
        "Da izinin babba da kuka amince da shi, ku dauki wayar gida. Ku nemi tare wurare 5 da AI ke aiki: madannin rubutu, mai gyaran rubutu, fassara, matatun hoto, bidiyon da ake ba da shawara, mataimakin murya… Ku rubuta su a kan takarda. Kada ku bude wani asusu, kuma kada ku bude komai ba tare da babban ba.",
        "Ku rarraba abubuwa 5 da kuka gano zuwa ginshikai uku: « hasashe », « ganewa », « rubutu ». Misali, madannin rubutu yana hasashen kalma ta gaba; matatar hoto tana gane fuska.",
        "Ku rubuta a jimla daya, da kalmominku, abin da AI take. Sannan ku bayyana ta ga wanda ya fi ku karanci: kane, kanwa ko makwabci."
      ],
      "observation": "Kun lura cewa AI tana ko’ina a cikin waya ta yau da kullum. Yawancin abubuwan da kuka gano suna hasashe ko suna ganewa; kadan ne ke rubutu da gaske. Idan karamin ya fahimci jimlarku, to ku ma kun fahimta sosai."
    },
    "quiz": [
      {
        "question": "Wace jimla ce ta fi bayyana AI?",
        "options": [
          { "key": "A", "text": "Mutum-mutumi da ke tunani daidai kamar dan Adam" },
          { "key": "B", "text": "Shirin da ya koya daga misalai masu yawa, kuma yana hasashen amsar da ta fi yiwuwa" },
          { "key": "C", "text": "Mutum da ke boye a cikin waya" },
          { "key": "D", "text": "Shafin intanet da ya san dukkan amsoshi" }
        ],
        "answer": "B",
        "explanation": "Madalla idan kun zabi B! AI shiri ne. Ta koya daga dubban misalai, kamar dalibin nan na dubban littattafai. Tana hasashen amsar da ta fi yiwuwa, ba tare da ta fahimta kullum ba."
      },
      {
        "question": "Madannin rubutunku yana ba da shawarar kalma ta gaba yayin da kuke rubutu. Me AI take yi?",
        "options": [
          { "key": "A", "text": "Tana gane fuskarku" },
          { "key": "B", "text": "Tana rubuta muku dukkan sakon" },
          { "key": "C", "text": "Tana karanta tunaninku" },
          { "key": "D", "text": "Tana hasashen kalmar da ta fi yiwuwa" }
        ],
        "answer": "D",
        "explanation": "Madannin rubutu yana hasashen kalmar da ta fi yawan zuwa bayan taku. Ba ya karanta tunaninku. Ku ne ke zabar ko za ku karbi shawararsa ko a’a."
      },
      {
        "question": "Kuna son amfani da mataimakin AI kamar ChatGPT ko Gemini. Me za ku fara yi?",
        "options": [
          { "key": "A", "text": "Mu duba mafi karancin shekaru tare da babba, mu nemi izinin iyaye ko malami" },
          { "key": "B", "text": "Mu bude asusu mu kadai, ba tare da mun fada wa kowa ba" },
          { "key": "C", "text": "Mu ba da sunanmu da adireshinmu don ya san mu" },
          { "key": "D", "text": "Babu komai: dukkan kayan aiki na kowane shekaru ne" }
        ],
        "answer": "A",
        "explanation": "Kowane kayan aiki yana da mafi karancin shekaru, kuma ya bambanta daga wani zuwa wani. Ku duba shi tare da babba da kuka amince da shi. Kuma kada ku taba ba AI bayananku na sirri."
      },
      {
        "question": "Mataimakin AI ya amsa muku da tabbaci sosai. Me za ku tuna?",
        "options": [
          { "key": "A", "text": "Lallai yana da gaskiya" },
          { "key": "B", "text": "Mutum ne da ke jin abubuwa a zuciya" },
          { "key": "C", "text": "Yana iya yin kuskure, ko da yana nuna tabbaci: mu duba" },
          { "key": "D", "text": "Ya san komai game da komai" }
        ],
        "answer": "C",
        "explanation": "AI tana iya yin kuskure da tabbaci, har ma ta kirkiri abu. Ba mutum ba ce, kuma ba ta san komai ba. Ku ne ke rike da hankalinku: ku duba."
      },
      {
        "question": "Matatar hoto ta sa tabarau a fuskarku. A wane ginshiki za ku sa ta?",
        "options": [
          { "key": "A", "text": "Hasashe" },
          { "key": "B", "text": "Ganewa" },
          { "key": "C", "text": "Rubutu" },
          { "key": "D", "text": "Ba AI ba ce" }
        ],
        "answer": "B",
        "explanation": "Don ta sa tabarau a wurin da ya dace, matatar dole ne ta fara gano fuskarku da idanunku. Tana ganewa. Madalla idan kun sa ta a ginshikin da ya dace!"
      }
    ],
    "reflection": "Daga cikin AI da kuke amfani da su tun tuni, wace ce ta fi taimaka muku, kuma a wane yanayi kuka fi son yin tunani da kanku, ba tare da ita ba?",
    "glossary": [
      {
        "term": "Basirar da aka kirkira (AI)",
        "definition": "Shirin da ya koya daga misalai masu yawa. Yana hasashen amsar da ta fi yiwuwa."
      },
      {
        "term": "Shiri (program)",
        "definition": "Jerin umarni da kwamfuta ko waya ke bi. Kowace manhaja a wayarku shiri ce."
      },
      {
        "term": "Bayanai (data)",
        "definition": "Misalan da AI ke koya daga gare su: rubutu, hotuna, sautuka. Su ne « littattafan rubutu » da ta karanta."
      },
      {
        "term": "Mataimakin AI",
        "definition": "AI da ke amsa tambayoyi kuma tana rubuta rubutu. Misali ChatGPT, Gemini, Claude ko Meta AI."
      },
      {
        "term": "Sharuddan amfani",
        "definition": "Dokokin da kowane kayan aiki ya gindaya. A cikinsu ake samun mafi karancin shekarun amfani da shi."
      },
      {
        "term": "Shawarar abun kallo (recommendation)",
        "definition": "Bidiyo ko wani abu da AI ke ba ku shawara. Tana hasashen abin da za ku so bisa ga abin da kuka riga kuka kalla."
      }
    ]
  }
};
