import { Language } from '../../translations';
import { LessonContent } from '../../lessonContent';

// Karatou Kids — module « L’IA et moi : apprendre avec l’IA, sans tricher » (kids-ia-et-moi) — leçon km2
// Trilingue FR / EN / HA. ⚠️ Traductions HA à faire valider par un locuteur natif haoussa.
export const kmLesson2: Record<Language, LessonContent> = {
  "fr": {
    "id": "km2",
    "lessonNumber": 2,
    "title": "Demander à l’IA de m’expliquer une leçon, pas de faire mes devoirs",
    "objective": "À la fin de cette leçon, tu sauras utiliser l’IA comme un professeur patient, et non pour tricher. Tu sauras écrire une bonne consigne avec la méthode RCTF : Rôle, Contexte, Tâche, Format. Tu sauras aussi vérifier son explication avec ton cahier, ton manuel et ton enseignant.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Professeur patient ou tricherie : quelle différence ?",
        "body": "Imagine deux élèves avec le même exercice. Le premier demande la réponse à l’IA et la recopie. Le second lui demande de l’aider à comprendre. Le soir, les deux cahiers sont remplis. Mais un seul élève a vraiment appris.\n\nCopier une réponse de l’IA, c’est tricher. Tu n’apprends rien. Et le jour de l’examen, tu seras seul devant ta feuille. En plus, beaucoup d’écoles interdisent de rendre un travail écrit par l’IA.\n\nUtiliser l’IA pour comprendre, c’est différent. Elle devient un professeur patient, qui réexplique sans se fâcher. Mais chaque école a ses règles. Demande toujours à ton enseignant ce qui est permis."
      },
      {
        "title": "Bien demander avec la méthode RCTF",
        "body": "Pour que l’IA t’aide bien, ta demande doit être claire. Une demande écrite à une IA s’appelle une consigne. Chez Karatou, on utilise la méthode RCTF. Ce sont quatre lettres : Rôle, Contexte, Tâche, Format.\n\nRôle : qui doit répondre ? « Tu es un professeur de maths patient. » Contexte : quelle est ta situation ? « Je suis en classe de 4e, je ne comprends pas les fractions. » Tâche : que doit faire l’IA ? « Explique-moi avec un exemple du marché, puis pose-moi 3 questions pour vérifier. »\n\nFormat : comment veux-tu la réponse ? « Phrases courtes, ne me donne pas les réponses de mes exercices. » Cette phrase garde l’IA dans son rôle de professeur. C’est toi qui travailles. Ta classe suffit : ne donne jamais ton nom, ton école ou ton adresse."
      },
      {
        "title": "Les bons et les mauvais usages de l’IA pour l’école",
        "body": "L’IA peut t’expliquer une notion autrement. Plus simplement, avec un exemple, ou dans ta langue : haoussa, français ou anglais. Elle peut aussi t’interroger avec un petit quiz. C’est comme un camarade qui te fait réviser avant le contrôle.\n\nElle peut aussi corriger ta façon de raisonner. Tu écris tes étapes, elle te montre où tu t’es trompé. Pour un exposé, pars de tes propres idées. Ensuite, l’IA t’aide à les mettre en ordre.\n\nLes mauvais usages ? Lui faire rédiger ton devoir à ta place. Ou recopier sa réponse sans la comprendre. Pose-toi une question simple : « Est-ce que c’est moi qui réfléchis ? » Si la réponse est non, change ta demande."
      },
      {
        "title": "Après la réponse : reformuler, refaire seul et vérifier",
        "body": "Quand l’IA a répondu, ton travail commence. D’abord, reformule l’explication avec tes mots. Dis-la à voix haute ou écris-la dans ton cahier. Si tu n’y arrives pas, demande une autre explication.\n\nEnsuite, refais un exercice seul, sans l’IA. C’est le vrai test : as-tu compris ? Enfin, compare avec ton cahier ou ton manuel.\n\nL’IA peut se tromper, même quand elle a l’air sûre d’elle. Si son explication ne colle pas avec ton manuel, ne choisis pas au hasard. Montre les deux à ton enseignant : c’est lui ou elle qui tranche."
      }
    ],
    "example": {
      "title": "Fatouma, 16 ans, à Bamako : comprendre les pourcentages sans tricher",
      "challenge": "Fatouma a 16 ans et vit à Bamako, au Mali. Elle bloque sur les pourcentages. Ce soir, elle a cinq exercices à faire. Elle a très envie d’écrire à l’IA : « Fais mon exercice. » Mais elle sait qu’au contrôle, l’IA ne sera pas là.",
      "solution": "Avec l’accord de sa grande sœur, elle utilise le téléphone de la famille. Elle écrit une consigne RCTF : « Tu es un professeur de maths patient. Je suis au lycée, je ne comprends pas les pourcentages. Explique-moi avec un exemple de prix au marché, puis pose-moi 3 questions. Phrases courtes, ne me donne pas les réponses de mes exercices. » L’IA prend l’exemple d’un pagne à 5 000 FCFA avec 10 % de remise. Fatouma trouve une remise de 500 FCFA. Elle répond aux 3 questions. Puis elle ferme l’application et refait ses exercices seule. Elle vérifie sa méthode dans son manuel.",
      "impact": "Le lendemain, Fatouma explique la méthode à sa camarade de banc, sans regarder ses notes. Ses exercices, elle les a faits elle-même. Et elle sait maintenant poser une bonne question à l’IA, dans n’importe quelle matière."
    },
    "practice": {
      "title": "Écris ta propre consigne RCTF",
      "instructions": [
        "Choisis une notion difficile de ton programme scolaire : les fractions, une règle de grammaire, une leçon de sciences…",
        "Sur une feuille, écris une consigne RCTF complète : Rôle, Contexte, Tâche, Format. N’y mets aucune information personnelle : ni ton nom, ni ton école, ni ton adresse.",
        "Avec l’accord d’un adulte de confiance, teste ta consigne sur un assistant IA, sur son téléphone. Ne crée pas de compte toi-même. Puis vérifie l’explication avec ton manuel."
      ],
      "observation": "Tu remarques qu’une consigne RCTF donne une explication plus claire qu’une simple question. L’IA t’explique et t’interroge, sans faire le travail à ta place. Et ton manuel te permet de vérifier que l’explication est juste."
    },
    "quiz": [
      {
        "question": "Pourquoi recopier la réponse de l’IA est-il une mauvaise idée ?",
        "options": [
          { "key": "A", "text": "Parce que l’IA écrit trop lentement" },
          { "key": "B", "text": "Parce que tu n’apprends rien et qu’à l’examen tu seras seul" },
          { "key": "C", "text": "Parce que l’IA se trompe à chaque fois" },
          { "key": "D", "text": "Parce que ton téléphone peut tomber en panne" }
        ],
        "answer": "B",
        "explanation": "Bravo si tu as choisi B ! En recopiant, ta tête ne travaille pas. Le jour de l’examen, l’IA ne sera pas là. Et beaucoup d’écoles l’interdisent."
      },
      {
        "question": "Que veulent dire les lettres RCTF ?",
        "options": [
          { "key": "A", "text": "Réponse, Copie, Texte, Fin" },
          { "key": "B", "text": "Règle, Cahier, Test, Faute" },
          { "key": "C", "text": "Recopier, Corriger, Terminer, Fermer" },
          { "key": "D", "text": "Rôle, Contexte, Tâche, Format" }
        ],
        "answer": "D",
        "explanation": "RCTF, c’est Rôle, Contexte, Tâche, Format. Ces quatre parties rendent ta consigne claire. Avec elles, l’IA comprend mieux ce dont tu as besoin."
      },
      {
        "question": "Quelle demande utilise bien l’IA pour apprendre ?",
        "options": [
          { "key": "A", "text": "« Pose-moi 5 questions pour réviser les fractions. »" },
          { "key": "B", "text": "« Écris ma rédaction de français à ma place. »" },
          { "key": "C", "text": "« Donne-moi toutes les réponses de mon exercice. »" },
          { "key": "D", "text": "« Fais mon exposé, je le recopierai demain. »" }
        ],
        "answer": "A",
        "explanation": "Te faire interroger, c’est un très bon usage. C’est toi qui réfléchis et qui réponds. Les autres demandes font le travail à ta place."
      },
      {
        "question": "Dans une consigne RCTF, à quoi sert la phrase « ne me donne pas les réponses de mes exercices » ?",
        "options": [
          { "key": "A", "text": "Elle donne un rôle à l’IA" },
          { "key": "B", "text": "Elle raconte ta situation" },
          { "key": "C", "text": "Elle fait partie du Format et garde l’IA dans son rôle de professeur" },
          { "key": "D", "text": "Elle ne sert à rien" }
        ],
        "answer": "C",
        "explanation": "Cette phrase précise la forme de la réponse : c’est le Format. Elle évite que l’IA fasse tes exercices. Comme ça, c’est toi qui apprends."
      },
      {
        "question": "L’explication de l’IA ne colle pas avec ton manuel. Que fais-tu ?",
        "options": [
          { "key": "A", "text": "Je crois l’IA, elle sait tout" },
          { "key": "B", "text": "Je montre les deux à mon enseignant, qui tranche" },
          { "key": "C", "text": "J’abandonne la leçon" },
          { "key": "D", "text": "Je choisis une réponse au hasard" }
        ],
        "answer": "B",
        "explanation": "Bien joué ! L’IA peut se tromper. Ton enseignant connaît ton programme. C’est lui ou elle qui t’aide à trancher."
      }
    ],
    "reflection": "Quelle matière te donne le plus de mal, et quelle consigne RCTF pourrais-tu écrire pour te la faire expliquer sans tricher ?",
    "glossary": [
      {
        "term": "Consigne (prompt)",
        "definition": "La demande que tu écris à une IA. Plus elle est claire, plus la réponse t’aide."
      },
      {
        "term": "Méthode RCTF",
        "definition": "La méthode de Karatou pour bien écrire une consigne. Elle a quatre parties : Rôle, Contexte, Tâche, Format."
      },
      {
        "term": "Assistant IA",
        "definition": "Un programme qui répond à tes questions par écrit, comme Gemini, ChatGPT ou Claude. Il peut aider, mais il peut aussi se tromper."
      },
      {
        "term": "Tricher",
        "definition": "Rendre un travail que tu n’as pas fait toi-même, par exemple en recopiant l’IA. Tu n’apprends rien, et c’est souvent interdit."
      },
      {
        "term": "Reformuler",
        "definition": "Redire une explication avec tes propres mots. C’est un bon moyen de vérifier que tu as compris."
      },
      {
        "term": "Quiz",
        "definition": "Une petite série de questions pour réviser. Tu peux demander à l’IA de t’interroger avec un quiz."
      }
    ]
  },
  "en": {
    "id": "km2",
    "lessonNumber": 2,
    "title": "Asking AI to explain a lesson to me, not to do my homework",
    "objective": "By the end of this lesson, you will know how to use AI like a patient teacher, not to cheat. You will know how to write a good prompt with the RCTF method: Role, Context, Task, Format. You will also know how to check its explanation with your notebook, your textbook and your teacher.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Patient teacher or cheating: what’s the difference?",
        "body": "Imagine two students with the same exercise. The first asks AI for the answer and copies it. The second asks it for help to understand. In the evening, both notebooks are full. But only one student has really learned.\n\nCopying an answer from AI is cheating. You learn nothing. And on exam day, you will be alone in front of your paper. On top of that, many schools forbid handing in work written by AI.\n\nUsing AI to understand is different. It becomes a patient teacher who explains again without getting upset. But every school has its own rules. Always ask your teacher what is allowed."
      },
      {
        "title": "Asking well with the RCTF method",
        "body": "For AI to help you well, your request must be clear. A request written to an AI is called a prompt. At Karatou, we use the RCTF method. It is four letters: Role, Context, Task, Format.\n\nRole: who should answer? “You are a patient maths teacher.” Context: what is your situation? “I’m in 8th grade and I don’t understand fractions.” Task: what should the AI do? “Explain it to me with an example from the market, then ask me 3 questions to check.”\n\nFormat: how do you want the answer? “Short sentences, don’t give me the answers to my exercises.” This sentence keeps the AI in its teacher role. You are the one doing the work. Your grade is enough: never give your name, your school or your address."
      },
      {
        "title": "Good and bad ways to use AI for school",
        "body": "AI can explain an idea to you in another way. More simply, with an example, or in your language: Hausa, French or English. It can also test you with a short quiz. It’s like a classmate who helps you revise before a test.\n\nIt can also correct the way you reason. You write your steps, and it shows you where you went wrong. For a presentation, start from your own ideas. Then AI helps you put them in order.\n\nThe bad uses? Getting it to write your homework for you. Or copying its answer without understanding it. Ask yourself a simple question: “Am I the one doing the thinking?” If the answer is no, change your request."
      },
      {
        "title": "After the answer: rephrase, redo alone and check",
        "body": "When the AI has answered, your work begins. First, rephrase the explanation in your own words. Say it out loud or write it in your notebook. If you can’t, ask for another explanation.\n\nNext, do another exercise on your own, without AI. That is the real test: did you understand? Finally, compare with your notebook or your textbook.\n\nAI can make mistakes, even when it sounds sure of itself. If its explanation doesn’t match your textbook, don’t pick at random. Show both to your teacher: they are the one who decides."
      }
    ],
    "example": {
      "title": "Fatouma, 16, in Bamako: understanding percentages without cheating",
      "challenge": "Fatouma is 16 and lives in Bamako, Mali. She is stuck on percentages. Tonight, she has five exercises to do. She really wants to write to AI: “Do my exercise.” But she knows that AI won’t be there during the test.",
      "solution": "With her big sister’s permission, she uses the family phone. She writes an RCTF prompt: “You are a patient maths teacher. I’m in secondary school and I don’t understand percentages. Explain them with an example of prices at the market, then ask me 3 questions. Short sentences, don’t give me the answers to my exercises.” The AI uses the example of a cloth wrapper at 5,000 CFA francs with a 10% discount. Fatouma works out a discount of 500 CFA francs. She answers the 3 questions. Then she closes the app and redoes her exercises on her own. She checks her method in her textbook.",
      "impact": "The next day, Fatouma explains the method to her deskmate, without looking at her notes. She did her exercises herself. And now she knows how to ask AI a good question, in any subject."
    },
    "practice": {
      "title": "Write your own RCTF prompt",
      "instructions": [
        "Choose a difficult topic from your school programme: fractions, a grammar rule, a science lesson…",
        "On a sheet of paper, write a complete RCTF prompt: Role, Context, Task, Format. Put no personal information in it: not your name, not your school, not your address.",
        "With the permission of a trusted adult, test your prompt on an AI assistant, on their phone. Don’t create an account yourself. Then check the explanation with your textbook."
      ],
      "observation": "You notice that an RCTF prompt gives a clearer explanation than a simple question. The AI explains and tests you, without doing the work for you. And your textbook lets you check that the explanation is right."
    },
    "quiz": [
      {
        "question": "Why is copying the AI’s answer a bad idea?",
        "options": [
          { "key": "A", "text": "Because AI writes too slowly" },
          { "key": "B", "text": "Because you learn nothing and you’ll be alone at the exam" },
          { "key": "C", "text": "Because AI gets it wrong every time" },
          { "key": "D", "text": "Because your phone might break down" }
        ],
        "answer": "B",
        "explanation": "Well done if you chose B! When you copy, your brain doesn’t work. On exam day, AI won’t be there. And many schools forbid it."
      },
      {
        "question": "What do the letters RCTF stand for?",
        "options": [
          { "key": "A", "text": "Reply, Copy, Text, Finish" },
          { "key": "B", "text": "Rule, Copybook, Test, Fault" },
          { "key": "C", "text": "Rewrite, Correct, Tidy, Finish" },
          { "key": "D", "text": "Role, Context, Task, Format" }
        ],
        "answer": "D",
        "explanation": "RCTF means Role, Context, Task, Format. These four parts make your prompt clear. With them, the AI better understands what you need."
      },
      {
        "question": "Which request uses AI well for learning?",
        "options": [
          { "key": "A", "text": "“Ask me 5 questions to revise fractions.”" },
          { "key": "B", "text": "“Write my French essay for me.”" },
          { "key": "C", "text": "“Give me all the answers to my exercise.”" },
          { "key": "D", "text": "“Do my presentation, I’ll copy it tomorrow.”" }
        ],
        "answer": "A",
        "explanation": "Getting AI to test you is a very good use. You are the one thinking and answering. The other requests do the work for you."
      },
      {
        "question": "In an RCTF prompt, what is the sentence “don’t give me the answers to my exercises” for?",
        "options": [
          { "key": "A", "text": "It gives the AI a role" },
          { "key": "B", "text": "It describes your situation" },
          { "key": "C", "text": "It is part of the Format and keeps the AI in its teacher role" },
          { "key": "D", "text": "It is useless" }
        ],
        "answer": "C",
        "explanation": "This sentence sets the shape of the answer: that is the Format. It stops the AI from doing your exercises. That way, you are the one who learns."
      },
      {
        "question": "The AI’s explanation doesn’t match your textbook. What do you do?",
        "options": [
          { "key": "A", "text": "I believe the AI, it knows everything" },
          { "key": "B", "text": "I show both to my teacher, who decides" },
          { "key": "C", "text": "I give up on the lesson" },
          { "key": "D", "text": "I pick an answer at random" }
        ],
        "answer": "B",
        "explanation": "Well done! AI can make mistakes. Your teacher knows your school programme. They are the one who helps you decide."
      }
    ],
    "reflection": "Which subject do you find hardest, and what RCTF prompt could you write to have it explained to you without cheating?",
    "glossary": [
      {
        "term": "Prompt",
        "definition": "The request you write to an AI. The clearer it is, the more the answer helps you."
      },
      {
        "term": "RCTF method",
        "definition": "Karatou’s method for writing a good prompt. It has four parts: Role, Context, Task, Format."
      },
      {
        "term": "AI assistant",
        "definition": "A program that answers your questions in writing, like Gemini, ChatGPT or Claude. It can help, but it can also make mistakes."
      },
      {
        "term": "Cheating",
        "definition": "Handing in work you didn’t do yourself, for example by copying AI. You learn nothing, and it is often forbidden."
      },
      {
        "term": "Rephrase",
        "definition": "To say an explanation again in your own words. It is a good way to check that you have understood."
      },
      {
        "term": "Quiz",
        "definition": "A short set of questions to help you revise. You can ask AI to test you with a quiz."
      }
    ]
  },
  "ha": {
    "id": "km2",
    "lessonNumber": 2,
    "title": "Ina neman AI ya bayyana mini darasi, ba ya yi mini aikin gida ba",
    "objective": "A karshen wannan darasi, za ku san yadda ake amfani da AI kamar malami mai hakuri, ba don yin magudi ba. Za ku san yadda ake rubuta umurni mai kyau da hanyar RCTF: Role (matsayi), Context (yanayi), Task (aiki), Format (tsari). Za ku kuma san yadda ake duba bayaninsa da littafin rubutunku, littafin karatunku da malaminku.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Malami Mai Hakuri ko Magudi: Mene ne Bambancin?",
        "body": "Ku yi tunanin dalibai biyu da aiki iri daya. Na farko ya roki AI amsar, ya kwafe ta. Na biyu ya roke shi ya taimaka masa ya fahimta. Da yamma, littattafansu biyu sun cika. Amma daya kadai ne ya koyi wani abu da gaske.\n\nKwafar amsar AI magudi ne. Ba za ku koyi komai ba. Kuma ranar jarrabawa, ku kadai za ku zauna gaban takardarku. Ban da haka, makarantu da yawa sun hana a mika aikin da AI ya rubuta.\n\nAmfani da AI don fahimta ya bambanta. Yana zama kamar malami mai hakuri, wanda yake sake bayani ba tare da fushi ba. Amma kowace makaranta tana da ka’idodinta. Kullum ku tambayi malaminku abin da aka yarda da shi."
      },
      {
        "title": "Yadda Ake Tambaya da Kyau da Hanyar RCTF",
        "body": "Domin AI ya taimake ku da kyau, bukatarku dole ta fito fili. Bukatar da aka rubuta wa AI ana kiranta umurni. A Karatou, muna amfani da hanyar RCTF. Haruffa hudu ne: Role (matsayi), Context (yanayi), Task (aiki), Format (tsari).\n\nMatsayi: wa zai amsa? « Kai malamin lissafi ne mai hakuri. » Yanayi: yaya halinku yake? « Ina aji na 4e, ban fahimci juzu’i (fractions) ba. » Aiki: me AI zai yi? « Bayyana mini da misali daga kasuwa, sannan ka yi mini tambayoyi 3 don dubawa. »\n\nTsari: yaya kuke son amsar? « Jumloli gajeru, kada ka ba ni amsoshin aikina. » Wannan jumla tana sa AI ya tsaya a matsayin malami. Ku ne kuke aiki. Ajinku ya isa: kada ku taba ba da sunanku, makarantarku ko adireshinku."
      },
      {
        "title": "Amfani Mai Kyau da Mara Kyau na AI a Makaranta",
        "body": "AI zai iya bayyana muku wani abu ta wata hanya dabam. A saukake, da misali, ko a harshenku: Hausa, Faransanci ko Turanci. Zai kuma iya yi muku gajerun tambayoyin bita (quiz). Kamar abokin aji ne da ke taimaka muku yin bita kafin jarrabawa.\n\nZai kuma iya gyara yadda kuke tunani. Kuna rubuta matakanku, shi kuma ya nuna muku inda kuka yi kuskure. Don gabatarwa (exposé), ku fara daga ra’ayoyinku na kanku. Sannan AI ya taimaka muku ku tsara su.\n\nAmfani mara kyau fa? Sa shi ya rubuta muku aikin gida. Ko kwafar amsarsa ba tare da fahimta ba. Ku tambayi kanku tambaya mai sauki: « Shin ni ne nake tunani? » Idan amsar a’a ce, ku canza bukatarku."
      },
      {
        "title": "Bayan Amsar: Ku Sake Fada, Ku Sake Yi Ku Kadai, Ku Duba",
        "body": "Idan AI ya amsa, aikinku ya fara. Da farko, ku sake fadin bayanin da kalmominku. Ku fade shi da babbar murya ko ku rubuta shi a littafinku. Idan ba ku iya ba, ku nemi wani bayani.\n\nSannan, ku sake yin wani aiki ku kadai, ba tare da AI ba. Wannan ne ainihin gwaji: shin kun fahimta? A karshe, ku kwatanta da littafin rubutunku ko littafin karatunku.\n\nAI zai iya yin kuskure, ko da yana nuna kamar ya tabbata. Idan bayaninsa bai dace da littafinku ba, kada ku zaba haka kawai. Ku nuna wa malaminku duka biyun: shi ko ita ne zai yanke hukunci."
      }
    ],
    "example": {
      "title": "Fatouma, Shekara 16, a Bamako: Fahimtar Kashi Cikin Dari Ba Tare da Magudi Ba",
      "challenge": "Fatouma tana da shekara 16 kuma tana zaune a Bamako, a kasar Mali. Kashi cikin dari (pourcentages) yana ba ta wahala. Yau da dare, tana da ayyuka biyar. Tana son ta rubuta wa AI: « Yi mini aikina. » Amma ta san cewa ranar jarrabawa, AI ba zai kasance tare da ita ba.",
      "solution": "Da izinin yayarta, tana amfani da wayar gidansu. Ta rubuta umurnin RCTF: « Kai malamin lissafi ne mai hakuri. Ina makarantar sakandare, ban fahimci kashi cikin dari ba. Bayyana mini da misalin farashi a kasuwa, sannan ka yi mini tambayoyi 3. Jumloli gajeru, kada ka ba ni amsoshin aikina. » AI ya dauki misalin atamfa ta FCFA 5 000 da rangwamen kashi 10 cikin dari. Fatouma ta gano rangwamen FCFA 500. Ta amsa tambayoyin 3. Sannan ta rufe manhajar, ta sake yin ayyukanta ita kadai. Ta duba hanyarta a littafin karatunta.",
      "impact": "Washegari, Fatouma ta bayyana hanyar ga abokiyar zamanta a aji, ba tare da kallon rubutunta ba. Ita da kanta ta yi ayyukanta. Kuma yanzu ta san yadda ake yi wa AI tambaya mai kyau, a kowane darasi."
    },
    "practice": {
      "title": "Ku Rubuta Umurnin RCTF Naku",
      "instructions": [
        "Ku zabi wani abu mai wuya a cikin shirin karatunku: juzu’i, wata ka’idar nahawu, darasin kimiyya…",
        "A kan takarda, ku rubuta cikakken umurnin RCTF: Role (matsayi), Context (yanayi), Task (aiki), Format (tsari). Kada ku sa wani bayanin kanku: ba suna, ba makaranta, ba adireshi.",
        "Da izinin babban mutum da kuka amince da shi, ku gwada umurninku a kan mataimakin AI, a wayarsa. Kada ku bude asusu (account) da kanku. Sannan ku duba bayanin da littafin karatunku."
      ],
      "observation": "Kun lura cewa umurnin RCTF yana kawo bayani mafi fita fiye da tambaya kawai. AI yana bayyana muku kuma yana tambayarku, ba tare da yi muku aikin ba. Kuma littafin karatunku yana ba ku damar tabbatar da cewa bayanin daidai ne."
    },
    "quiz": [
      {
        "question": "Me yasa kwafar amsar AI ba shi da kyau?",
        "options": [
          { "key": "A", "text": "Saboda AI yana rubutu a hankali sosai" },
          { "key": "B", "text": "Saboda ba za ku koyi komai ba, kuma a jarrabawa ku kadai za ku kasance" },
          { "key": "C", "text": "Saboda AI yana kuskure kowane lokaci" },
          { "key": "D", "text": "Saboda wayarku na iya lalacewa" }
        ],
        "answer": "B",
        "explanation": "Madalla idan kun zabi B! Idan kuna kwafa, kwakwalwarku ba ta aiki. Ranar jarrabawa, AI ba zai kasance ba. Kuma makarantu da yawa sun hana shi."
      },
      {
        "question": "Me haruffan RCTF suke nufi?",
        "options": [
          { "key": "A", "text": "Amsa, Kwafi, Rubutu, Karshe" },
          { "key": "B", "text": "Ka’ida, Littafi, Gwaji, Kuskure" },
          { "key": "C", "text": "Kwafa, Gyara, Gamawa, Rufewa" },
          { "key": "D", "text": "Role (matsayi), Context (yanayi), Task (aiki), Format (tsari)" }
        ],
        "answer": "D",
        "explanation": "RCTF yana nufin Role (matsayi), Context (yanayi), Task (aiki), Format (tsari). Wadannan sassa hudu suna sa umurninku ya fito fili. Da su, AI yana fahimtar abin da kuke bukata sosai."
      },
      {
        "question": "Wace bukata ce ke amfani da AI da kyau don koyo?",
        "options": [
          { "key": "A", "text": "« Yi mini tambayoyi 5 don bitar juzu’i. »" },
          { "key": "B", "text": "« Rubuta mini insha’ina na Faransanci. »" },
          { "key": "C", "text": "« Ba ni dukkan amsoshin aikina. »" },
          { "key": "D", "text": "« Yi mini gabatarwata, zan kwafe ta gobe. »" }
        ],
        "answer": "A",
        "explanation": "Sa AI ya yi muku tambayoyi amfani ne mai kyau sosai. Ku ne kuke tunani kuma kuke amsawa. Sauran bukatun suna yi muku aikin ne."
      },
      {
        "question": "A cikin umurnin RCTF, mene ne amfanin jumlar « kada ka ba ni amsoshin aikina »?",
        "options": [
          { "key": "A", "text": "Tana ba AI matsayi" },
          { "key": "B", "text": "Tana bayyana halinku" },
          { "key": "C", "text": "Tana cikin Tsari (Format) kuma tana sa AI ya tsaya a matsayin malami" },
          { "key": "D", "text": "Ba ta da amfani" }
        ],
        "answer": "C",
        "explanation": "Wannan jumla tana nuna yadda amsar za ta kasance: wannan shi ne Tsari. Tana hana AI yi muku ayyukanku. Ta haka, ku ne kuke koyo."
      },
      {
        "question": "Bayanin AI bai dace da littafin karatunku ba. Me za ku yi?",
        "options": [
          { "key": "A", "text": "Zan yarda da AI, ya san komai" },
          { "key": "B", "text": "Zan nuna wa malamina duka biyun, shi ne zai yanke hukunci" },
          { "key": "C", "text": "Zan bar darasin" },
          { "key": "D", "text": "Zan zabi amsa haka kawai" }
        ],
        "answer": "B",
        "explanation": "Madalla! AI zai iya yin kuskure. Malaminku ya san shirin karatunku. Shi ko ita ne zai taimake ku ku yanke hukunci."
      }
    ],
    "reflection": "Wane darasi ne ya fi ba ku wahala, kuma wane umurnin RCTF za ku iya rubutawa don a bayyana muku shi ba tare da magudi ba?",
    "glossary": [
      {
        "term": "Umurni (prompt)",
        "definition": "Bukatar da kuke rubuta wa AI. Idan ta fito fili, amsar za ta fi taimaka muku."
      },
      {
        "term": "Hanyar RCTF",
        "definition": "Hanyar Karatou don rubuta umurni mai kyau. Tana da sassa hudu: Role (matsayi), Context (yanayi), Task (aiki), Format (tsari)."
      },
      {
        "term": "Mataimakin AI",
        "definition": "Shirin da ke amsa tambayoyinku a rubuce, kamar Gemini, ChatGPT ko Claude. Zai iya taimakawa, amma zai iya yin kuskure."
      },
      {
        "term": "Magudi",
        "definition": "Mika aikin da ba ku yi da kanku ba, misali ta hanyar kwafar AI. Ba za ku koyi komai ba, kuma sau da yawa an hana shi."
      },
      {
        "term": "Sake fadi da kalmominku",
        "definition": "Sake fadin bayani da kalmominku na kanku. Hanya ce mai kyau ta duba ko kun fahimta."
      },
      {
        "term": "Quiz (tambayoyin bita)",
        "definition": "Gajerun tambayoyi don yin bita. Kuna iya rokon AI ya yi muku tambayoyi da quiz."
      }
    ]
  }
};
