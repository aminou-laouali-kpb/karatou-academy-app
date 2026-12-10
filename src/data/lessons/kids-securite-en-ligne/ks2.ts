import { Language } from '../../translations';
import { LessonContent } from '../../lessonContent';

// Karatou Kids — module « En sécurité sur Internet » (kids-securite-en-ligne) — leçon ks2
// Trilingue FR / EN / HA. ⚠️ Traductions HA à faire valider par un locuteur natif haoussa.
export const ksLesson2: Record<Language, LessonContent> = {
  "fr": {
    "id": "ks2",
    "lessonNumber": 2,
    "title": "Un inconnu me parle en ligne : je dis non, je bloque et j’en parle à un adulte",
    "objective": "À la fin de cette leçon, tu sauras reconnaître les signaux d’alerte quand un inconnu te parle en ligne. Tu connaîtras la règle des 4 gestes pour te protéger. Tu sauras aussi vers qui te tourner si quelqu’un est méchant avec toi ou avec un ami.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Derrière l’écran, on ne voit pas qui parle vraiment",
        "body": "Sur Internet, tu ne vois pas la personne qui t’écrit. Elle peut mentir sur son âge, son nom ou sa photo. Un adulte peut dire qu’il a 12 ans. Une jolie photo peut venir de n’importe où.\n\nUn « ami » rencontré dans un jeu ou sur une appli reste un inconnu. Même s’il est gentil. Même si vous parlez depuis des semaines. Tu connais seulement ce qu’il veut bien montrer.\n\nLa plupart des gens en ligne sont corrects. Mais tu ne peux pas savoir qui est qui. Alors, avec un inconnu, tu restes prudent. C’est normal, et c’est malin."
      },
      {
        "title": "Les signaux d’alerte à reconnaître",
        "body": "Certains messages doivent allumer une petite lampe rouge dans ta tête. Trop de compliments, très vite. Des cadeaux offerts : du crédit téléphonique, de l’argent mobile, des bonus de jeu. Une demande de garder un secret, « rien qu’entre nous ».\n\nD’autres signaux sont encore plus clairs. On te demande des photos de toi. On veut passer en conversation privée, loin des autres. On te propose de se rencontrer. Ou la personne insiste, se fâche, ou te menace.\n\nUn seul de ces signaux suffit pour t’arrêter. Tu n’as pas besoin d’être sûr à 100 %. Un adulte qui te veut du bien ne te demande jamais de cacher quelque chose à tes parents."
      },
      {
        "title": "La règle des 4 gestes pour te protéger",
        "body": "Premier geste : je ne réponds pas, j’arrête la conversation. Deuxième geste : je bloque la personne et je la signale dans l’appli. Troisième geste : je garde la preuve avec une capture d’écran. Je la montre seulement à un adulte de confiance, sans la partager.\n\nQuatrième geste, le plus important : j’en parle à un adulte de confiance. Tu peux dire simplement : « Quelqu’un m’a écrit, et ça me gêne. » L’adulte est là pour t’aider, pas pour te gronder.\n\nRetiens bien ceci : ce n’est jamais ta faute. Même si tu as déjà répondu. Même si tu as envoyé quelque chose. Il n’est jamais trop tard pour en parler."
      },
      {
        "title": "Le harcèlement entre jeunes et ton cercle de confiance",
        "body": "Parfois, ce sont d’autres jeunes qui font du mal en ligne. Des messages méchants. Des moqueries dans un groupe. Une photo partagée sans accord. C’est du harcèlement, et ça fait mal, même derrière un écran.\n\nSi ça t’arrive, ne réponds pas et ne transfère rien. Si ça arrive à un ami, ne ris pas avec les autres. Écris-lui un mot gentil et aide-le à en parler. Toi aussi, parles-en à un adulte.\n\nPrépare ton cercle de confiance : 3 adultes à qui tu peux tout dire. Un parent, un enseignant, un animateur, une tante… Dans beaucoup de pays, il existe aussi un service d’écoute pour enfants. Demande à un adulte de t’aider à le trouver."
      }
    ],
    "example": {
      "title": "Moussa, 13 ans, reçoit une offre bizarre dans un jeu en ligne",
      "challenge": "Moussa a 13 ans et vit à Abidjan, en Côte d’Ivoire. Il joue à un jeu en ligne sur le téléphone de sa mère. Un « joueur » très sympa lui écrit chaque jour. Un soir, il lui propose du crédit téléphonique contre une photo de lui. Il ajoute : « Garde ça secret, d’accord ? »",
      "solution": "Moussa repère deux signaux d’alerte : un cadeau et un secret. Il applique les 4 gestes. Il ne répond plus. Il bloque le « joueur » et le signale dans le jeu. Il fait une capture d’écran, sans la partager. Puis il montre tout à sa tante Awa, qui l’écoute calmement. Elle lui dit : « Tu as très bien fait. Ce n’est pas ta faute. »",
      "impact": "Moussa se sent soulagé et fier d’avoir bien réagi. Sa tante en parle à l’animateur de son club de jeu. Le club a ajouté une règle : on ne garde jamais un secret demandé en ligne. Moussa a aussi appris les 4 gestes à son petit frère."
    },
    "practice": {
      "title": "Prépare ton bouclier : ton cercle de confiance et les 4 gestes",
      "instructions": [
        "Sur une feuille, dessine un cercle avec ton prénom au milieu. Autour, écris le nom de 3 adultes de confiance (parent, enseignant, animateur…).",
        "Avec un parent, jouez la scène « Que fais-tu si… ». Le parent lit un message inventé, par exemple « Je t’offre du crédit, mais c’est notre secret ». Toi, tu dis les 4 gestes à voix haute.",
        "Avec un adulte, sur le téléphone de la famille, cherchez ensemble les boutons « bloquer » et « signaler » dans une appli. Regardez seulement, sans écrire à personne."
      ],
      "observation": "Tu constates que tu as 3 adultes prêts à t’écouter. Tu connais les 4 gestes par cœur. Et tu sais où trouver « bloquer » et « signaler ». Si un jour un message te gêne, tu sauras quoi faire, et tu ne seras pas seul."
    },
    "quiz": [
      {
        "question": "Un « ami » rencontré dans un jeu en ligne dit qu’il a 12 ans. Que sais-tu vraiment de lui ?",
        "options": [
          { "key": "A", "text": "Il a forcément 12 ans" },
          { "key": "B", "text": "C’est un ami, comme à l’école" },
          { "key": "C", "text": "Rien de sûr : il reste un inconnu" },
          { "key": "D", "text": "Sa photo prouve qui il est" }
        ],
        "answer": "C",
        "explanation": "En ligne, on ne voit pas qui est derrière l’écran. Une personne peut mentir sur son âge, son nom ou sa photo. Un « ami » en ligne reste un inconnu. Bravo si tu as trouvé !"
      },
      {
        "question": "Lequel de ces messages est un signal d’alerte ?",
        "options": [
          { "key": "A", "text": "« Je t’envoie du crédit, mais garde le secret. »" },
          { "key": "B", "text": "« Bonne partie, à demain ! »" },
          { "key": "C", "text": "« Ton équipe a gagné le match. »" },
          { "key": "D", "text": "« Le jeu sera mis à jour ce soir. »" }
        ],
        "answer": "A",
        "explanation": "Un cadeau offert et une demande de secret sont deux signaux d’alerte. Les autres messages sont normaux. Tu sais déjà repérer les pièges !"
      },
      {
        "question": "Quels sont les 4 gestes quand un inconnu te met mal à l’aise ?",
        "options": [
          { "key": "A", "text": "Répondre, se fâcher, menacer, oublier" },
          { "key": "B", "text": "Tout effacer et ne rien dire" },
          { "key": "C", "text": "Accepter le cadeau, puis bloquer" },
          { "key": "D", "text": "Arrêter, bloquer et signaler, garder la preuve, en parler à un adulte" }
        ],
        "answer": "D",
        "explanation": "Les 4 gestes sont : je ne réponds pas, je bloque et je signale, je garde la preuve, j’en parle à un adulte de confiance. Tout effacer et se taire te laisse seul avec le problème."
      },
      {
        "question": "Fatou, 12 ans, a déjà répondu à un inconnu avant de comprendre le danger. Que doit-elle se dire ?",
        "options": [
          { "key": "A", "text": "C’est sa faute, elle doit se taire" },
          { "key": "B", "text": "Ce n’est pas sa faute, elle peut encore en parler" },
          { "key": "C", "text": "C’est trop tard pour demander de l’aide" },
          { "key": "D", "text": "Elle doit régler ça toute seule" }
        ],
        "answer": "B",
        "explanation": "Ce n’est jamais ta faute, même si tu as déjà répondu. Il n’est jamais trop tard pour en parler à un adulte de confiance. Il est là pour aider, pas pour gronder."
      },
      {
        "question": "Une photo moqueuse d’un camarade circule dans ton groupe. Que fais-tu ?",
        "options": [
          { "key": "A", "text": "Je la transfère à mes amis" },
          { "key": "B", "text": "J’ajoute un commentaire drôle" },
          { "key": "C", "text": "Je ne transfère pas, je soutiens mon camarade et j’en parle à un adulte" },
          { "key": "D", "text": "Je ne fais rien, ce n’est pas mon problème" }
        ],
        "answer": "C",
        "explanation": "Transférer ou se moquer, c’est participer au harcèlement. Tu peux aider : ne rien transférer, soutenir la victime et en parler à un adulte. Ton geste compte beaucoup !"
      }
    ],
    "reflection": "Qui sont les 3 adultes de ton cercle de confiance, et comment pourrais-tu commencer à parler avec l’un d’eux si un message te gêne ?",
    "glossary": [
      {
        "term": "Inconnu en ligne",
        "definition": "Une personne que tu connais seulement par Internet. Même si elle est gentille, elle reste un inconnu."
      },
      {
        "term": "Signal d’alerte",
        "definition": "Un signe qui doit te rendre prudent. Par exemple : un cadeau, un secret ou une demande de photo."
      },
      {
        "term": "Bloquer",
        "definition": "Un bouton qui empêche une personne de t’écrire ou de voir ton profil."
      },
      {
        "term": "Signaler",
        "definition": "Prévenir l’appli ou le jeu qu’une personne se comporte mal. L’appli peut alors agir contre elle."
      },
      {
        "term": "Harcèlement en ligne",
        "definition": "Quand quelqu’un fait du mal à une personne sur Internet, souvent plusieurs fois. Par exemple : messages méchants, moqueries ou photo partagée sans accord."
      },
      {
        "term": "Cercle de confiance",
        "definition": "Les adultes à qui tu peux tout dire, comme un parent, un enseignant ou un animateur. Ils sont là pour t’écouter et t’aider."
      }
    ]
  },
  "en": {
    "id": "ks2",
    "lessonNumber": 2,
    "title": "A stranger talks to me online: I say no, I block and I tell an adult",
    "objective": "By the end of this lesson, you will know how to spot the warning signs when a stranger talks to you online. You will know the 4-step rule to protect yourself. You will also know who to turn to if someone is mean to you or to a friend.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Behind the screen, you can’t see who is really talking",
        "body": "On the Internet, you can’t see the person writing to you. They can lie about their age, name or photo. An adult can say they are 12. A nice photo can come from anywhere.\n\nA “friend” you met in a game or an app is still a stranger. Even if they are kind. Even if you have been chatting for weeks. You only know what they choose to show.\n\nMost people online are fine. But you can’t tell who is who. So, with a stranger, you stay careful. That is normal, and it is smart."
      },
      {
        "title": "The warning signs to spot",
        "body": "Some messages should switch on a little red light in your head. Too many compliments, too fast. Gifts on offer: phone credit, mobile money, game bonuses. A request to keep a secret, “just between us”.\n\nOther signs are even clearer. Someone asks for photos of you. They want to move to a private chat, away from others. They suggest meeting up. Or the person insists, gets angry, or threatens you.\n\nJust one of these signs is enough to stop. You don’t need to be 100% sure. An adult who truly cares about you never asks you to hide things from your parents."
      },
      {
        "title": "The 4-step rule to protect yourself",
        "body": "Step one: I don’t reply, I stop the chat. Step two: I block the person and report them in the app. Step three: I keep the proof with a screenshot. I only show it to a trusted adult, without sharing it.\n\nStep four, the most important: I tell a trusted adult. You can simply say: “Someone wrote to me, and it makes me uncomfortable.” The adult is there to help you, not to scold you.\n\nRemember this well: it is never your fault. Even if you already replied. Even if you sent something. It is never too late to talk about it."
      },
      {
        "title": "Bullying between young people and your circle of trust",
        "body": "Sometimes, other young people are the ones causing harm online. Mean messages. Mocking in a group chat. A photo shared without permission. This is bullying, and it hurts, even behind a screen.\n\nIf it happens to you, don’t reply and don’t forward anything. If it happens to a friend, don’t laugh along with the others. Send them a kind word and help them talk about it. You should tell an adult too.\n\nPrepare your circle of trust: 3 adults you can tell anything. A parent, a teacher, a youth leader, an aunt… In many countries, there is also a listening service for children. Ask an adult to help you find it."
      }
    ],
    "example": {
      "title": "Moussa, 13, gets a strange offer in an online game",
      "challenge": "Moussa is 13 and lives in Abidjan, Côte d’Ivoire. He plays an online game on his mother’s phone. A very friendly “player” writes to him every day. One evening, the player offers him phone credit in exchange for a photo of himself. He adds: “Keep this secret, okay?”",
      "solution": "Moussa spots two warning signs: a gift and a secret. He uses the 4 steps. He stops replying. He blocks the “player” and reports him in the game. He takes a screenshot, without sharing it. Then he shows everything to his aunt Awa, who listens calmly. She tells him: “You did very well. It is not your fault.”",
      "impact": "Moussa feels relieved and proud that he reacted well. His aunt tells the leader of his gaming club. The club added a rule: never keep a secret someone asks for online. Moussa also taught the 4 steps to his little brother."
    },
    "practice": {
      "title": "Build your shield: your circle of trust and the 4 steps",
      "instructions": [
        "On a sheet of paper, draw a circle with your first name in the middle. Around it, write the names of 3 trusted adults (parent, teacher, youth leader…).",
        "With a parent, act out the scene “What do you do if…”. The parent reads a made-up message, for example “I’ll give you credit, but it’s our secret”. You say the 4 steps out loud.",
        "With an adult, on the family phone, look together for the “block” and “report” buttons in an app. Only look, without writing to anyone."
      ],
      "observation": "You see that you have 3 adults ready to listen to you. You know the 4 steps by heart. And you know where to find “block” and “report”. If one day a message bothers you, you will know what to do, and you will not be alone."
    },
    "quiz": [
      {
        "question": "A “friend” you met in an online game says he is 12. What do you really know about him?",
        "options": [
          { "key": "A", "text": "He must be 12" },
          { "key": "B", "text": "He is a friend, like at school" },
          { "key": "C", "text": "Nothing for sure: he is still a stranger" },
          { "key": "D", "text": "His photo proves who he is" }
        ],
        "answer": "C",
        "explanation": "Online, you can’t see who is behind the screen. A person can lie about their age, name or photo. A “friend” online is still a stranger. Well done if you got it!"
      },
      {
        "question": "Which of these messages is a warning sign?",
        "options": [
          { "key": "A", "text": "“I’ll send you credit, but keep it secret.”" },
          { "key": "B", "text": "“Good game, see you tomorrow!”" },
          { "key": "C", "text": "“Your team won the match.”" },
          { "key": "D", "text": "“The game will be updated tonight.”" }
        ],
        "answer": "A",
        "explanation": "A gift on offer and a request to keep a secret are two warning signs. The other messages are normal. You already know how to spot the traps!"
      },
      {
        "question": "What are the 4 steps when a stranger makes you uncomfortable?",
        "options": [
          { "key": "A", "text": "Reply, get angry, threaten, forget" },
          { "key": "B", "text": "Delete everything and say nothing" },
          { "key": "C", "text": "Accept the gift, then block" },
          { "key": "D", "text": "Stop, block and report, keep the proof, tell an adult" }
        ],
        "answer": "D",
        "explanation": "The 4 steps are: I don’t reply, I block and report, I keep the proof, I tell a trusted adult. Deleting everything and staying quiet leaves you alone with the problem."
      },
      {
        "question": "Fatou, 12, already replied to a stranger before she understood the danger. What should she tell herself?",
        "options": [
          { "key": "A", "text": "It’s her fault, she must keep quiet" },
          { "key": "B", "text": "It’s not her fault, she can still talk about it" },
          { "key": "C", "text": "It’s too late to ask for help" },
          { "key": "D", "text": "She must sort it out on her own" }
        ],
        "answer": "B",
        "explanation": "It is never your fault, even if you already replied. It is never too late to tell a trusted adult. They are there to help, not to scold."
      },
      {
        "question": "A mocking photo of a classmate is going around your group chat. What do you do?",
        "options": [
          { "key": "A", "text": "I forward it to my friends" },
          { "key": "B", "text": "I add a funny comment" },
          { "key": "C", "text": "I don’t forward it, I support my classmate and I tell an adult" },
          { "key": "D", "text": "I do nothing, it’s not my problem" }
        ],
        "answer": "C",
        "explanation": "Forwarding or mocking means taking part in bullying. You can help: forward nothing, support the person being hurt and tell an adult. What you do matters a lot!"
      }
    ],
    "reflection": "Who are the 3 adults in your circle of trust, and how could you start talking to one of them if a message bothers you?",
    "glossary": [
      {
        "term": "Online stranger",
        "definition": "A person you only know through the Internet. Even if they are kind, they are still a stranger."
      },
      {
        "term": "Warning sign",
        "definition": "A sign that should make you careful. For example: a gift, a secret or a request for a photo."
      },
      {
        "term": "Block",
        "definition": "A button that stops a person from writing to you or seeing your profile."
      },
      {
        "term": "Report",
        "definition": "Telling the app or game that a person is behaving badly. The app can then take action against them."
      },
      {
        "term": "Online bullying",
        "definition": "When someone hurts another person on the Internet, often again and again. For example: mean messages, mocking or a photo shared without permission."
      },
      {
        "term": "Circle of trust",
        "definition": "The adults you can tell anything, such as a parent, a teacher or a youth leader. They are there to listen to you and help you."
      }
    ]
  },
  "ha": {
    "id": "ks2",
    "lessonNumber": 2,
    "title": "Wani bako yana yi mini magana a intanet: na ce a’a, na toshe shi, kuma na fada wa babba",
    "objective": "A karshen wannan darasi, za ku san yadda ake gane alamun hadari idan bako yana muku magana a intanet. Za ku san ka’idar matakai 4 don ku kare kanku. Za ku kuma san wanda za ku nema idan wani yana muku mugunta, ko yana yi wa abokinku.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "A bayan allo, ba a ganin wanda ke magana da gaske",
        "body": "A intanet, ba kwa ganin mutumin da ke rubuto muku. Zai iya yin karya game da shekarunsa, sunansa ko hotonsa. Babba zai iya cewa shekararsa 12 ne. Hoto mai kyau zai iya fitowa daga ko’ina.\n\n« Aboki » da kuka hadu da shi a wasa ko a manhaja har yanzu bako ne. Ko da yana da kirki. Ko da kun shafe makonni kuna hira. Abin da yake so ya nuna muku kawai kuka sani.\n\nYawancin mutane a intanet mutanen kirki ne. Amma ba za ku iya sanin wane ne wane ba. Don haka, da bako, ku yi hankali. Wannan abu ne na al’ada, kuma dabara ce."
      },
      {
        "title": "Alamun hadari da ya kamata ku gane",
        "body": "Wasu sakonni ya kamata su kunna jan fitila a cikin kanku. Yabo mai yawa, cikin sauri. Kyautar da ake ba ku: katin waya, kudin waya (mobile money), ko kyautar wasa. Rokon ku boye wani sirri, « tsakaninmu kawai ».\n\nWasu alamun sun fi bayyana. Ana rokon hotunanku. Ana so ku koma hira ta sirri, nesa da sauran mutane. Ana ce muku ku hadu ido da ido. Ko mutumin yana matsawa, yana fushi, ko yana yi muku barazana.\n\nAlama daya kawai ta isa ku tsaya. Ba sai kun tabbata dari bisa dari ba. Babban da yake son alheri gare ku ba zai taba ce muku ku boye wa iyayenku wani abu ba."
      },
      {
        "title": "Ka’idar matakai 4 don kare kanku",
        "body": "Mataki na farko: ba na amsawa, na dakatar da hirar. Mataki na biyu: na toshe mutumin, na kai rahotonsa a cikin manhajar. Mataki na uku: na ajiye shaida da hoton allo (screenshot). Ina nuna shi ga babba amintacce kawai, ba tare da yada shi ba.\n\nMataki na hudu, mafi muhimmanci: na fada wa babba amintacce. Kuna iya cewa kawai: « Wani ya rubuto mini, kuma hakan bai yi mini dadi ba. » Babban yana nan ne don ya taimake ku, ba don ya tsawata muku ba.\n\nKu tuna da wannan sosai: ba laifinku ba ne, har abada. Ko da kun riga kun amsa. Ko da kun aika wani abu. Ba a taba makara ba don ku yi magana."
      },
      {
        "title": "Cin zarafi tsakanin matasa da da’irar amincinku",
        "body": "Wani lokaci, wasu matasa ne ke cutarwa a intanet. Sakonni na mugunta. Ba’a a cikin wani rukuni. Hoton da aka yada ba tare da izini ba. Wannan cin zarafi ne, kuma yana ciwo, ko da a bayan allo ne.\n\nIdan ya same ku, kada ku amsa, kuma kada ku tura komai ga wasu. Idan ya sami abokinku, kada ku yi dariya tare da sauran. Ku rubuta masa kalma mai dadi, ku taimake shi ya yi magana. Ku ma, ku fada wa babba.\n\nKu shirya da’irar amincinku: manya 3 da za ku iya fada musu komai. Mahaifi ko mahaifiya, malami, mai kula da kungiya, goggo… A kasashe da yawa, akwai kuma layin sauraron yara. Ku roki babba ya taimake ku ku nemo shi."
      }
    ],
    "example": {
      "title": "Moussa, dan shekara 13, ya sami wani tayi mai ban mamaki a wasan intanet",
      "challenge": "Moussa dan shekara 13 ne, yana zaune a Abidjan, a kasar Côte d’Ivoire. Yana buga wani wasa na intanet a wayar mahaifiyarsa. Wani « dan wasa » mai fara’a yana rubuto masa kowace rana. Wata yamma, ya ce zai ba shi katin waya idan ya aiko masa da hotonsa. Ya kara da cewa: « Ka boye wannan, ka ji? »",
      "solution": "Moussa ya gane alamun hadari biyu: kyauta da sirri. Ya bi matakai 4. Bai sake amsawa ba. Ya toshe « dan wasan », ya kai rahotonsa a cikin wasan. Ya dauki hoton allo, bai tura wa kowa ba. Sannan ya nuna wa goggonsa Awa komai, ita kuma ta saurare shi cikin natsuwa. Ta ce masa: « Ka yi daidai sosai. Ba laifinka ba ne. »",
      "impact": "Moussa ya ji sauki, kuma ya yi alfahari da yadda ya yi. Goggonsa ta fada wa mai kula da kungiyar wasansa. Kungiyar ta kara wata ka’ida: ba za a taba boye sirrin da aka roka a intanet ba. Moussa ya kuma koya wa kaninsa matakai 4."
    },
    "practice": {
      "title": "Ku shirya garkuwarku: da’irar amincinku da matakai 4",
      "instructions": [
        "A kan takarda, ku zana da’ira, ku rubuta sunanku a tsakiya. A kewaye, ku rubuta sunayen manya 3 amintattu (mahaifi ko mahaifiya, malami, mai kula da kungiya…).",
        "Tare da mahaifi ko mahaifiya, ku yi wasan kwaikwayon « Me za ku yi idan… ». Babban zai karanta wani sako na kirkira, misali « Zan ba ka katin waya, amma sirrinmu ne ». Ku kuma, ku fadi matakai 4 da babbar murya.",
        "Tare da babba, a wayar iyali, ku nemi tare inda maballan « toshe » da « kai rahoto » suke a wata manhaja. Ku duba kawai, ba tare da rubuta wa kowa ba."
      ],
      "observation": "Za ku ga cewa kuna da manya 3 da suke shirye su saurare ku. Kun haddace matakai 4. Kuma kun san inda za ku sami « toshe » da « kai rahoto ». Idan wata rana wani sako ya dame ku, za ku san abin da za ku yi, kuma ba za ku kasance ku kadai ba."
    },
    "quiz": [
      {
        "question": "Wani « aboki » da kuka hadu da shi a wasan intanet ya ce shekararsa 12. Me kuka sani game da shi da gaske?",
        "options": [
          { "key": "A", "text": "Tabbas shekararsa 12 ne" },
          { "key": "B", "text": "Aboki ne, kamar a makaranta" },
          { "key": "C", "text": "Babu abin da yake tabbas: har yanzu bako ne" },
          { "key": "D", "text": "Hotonsa ya tabbatar da ko wane ne shi" }
        ],
        "answer": "C",
        "explanation": "A intanet, ba a ganin wanda ke bayan allo. Mutum zai iya yin karya game da shekarunsa, sunansa ko hotonsa. « Aboki » na intanet har yanzu bako ne. Madalla idan kun gano!"
      },
      {
        "question": "Wanne daga cikin wadannan sakonni alamar hadari ne?",
        "options": [
          { "key": "A", "text": "« Zan aiko maka da katin waya, amma ka boye sirrin. »" },
          { "key": "B", "text": "« Wasa mai kyau, sai gobe! »" },
          { "key": "C", "text": "« Kungiyarka ta ci wasan. »" },
          { "key": "D", "text": "« Za a sabunta wasan a daren nan. »" }
        ],
        "answer": "A",
        "explanation": "Kyautar da ake bayarwa da rokon boye sirri alamun hadari ne guda biyu. Sauran sakonnin na al’ada ne. Kun riga kun san yadda ake gane tarko!"
      },
      {
        "question": "Mene ne matakai 4 idan bako ya sa ku ji ba dadi?",
        "options": [
          { "key": "A", "text": "Amsawa, fushi, barazana, mantawa" },
          { "key": "B", "text": "Goge komai kuma kada a ce komai" },
          { "key": "C", "text": "Karbar kyautar, sannan a toshe" },
          { "key": "D", "text": "Dakatarwa, toshewa da kai rahoto, ajiye shaida, fada wa babba" }
        ],
        "answer": "D",
        "explanation": "Matakai 4 sune: ba na amsawa, na toshe kuma na kai rahoto, na ajiye shaida, na fada wa babba amintacce. Goge komai da yin shiru zai bar ku ku kadai da matsalar."
      },
      {
        "question": "Fatou, ’yar shekara 12, ta riga ta amsa wa wani bako kafin ta fahimci hadarin. Me ya kamata ta fada wa kanta?",
        "options": [
          { "key": "A", "text": "Laifinta ne, dole ta yi shiru" },
          { "key": "B", "text": "Ba laifinta ba ne, har yanzu tana iya magana" },
          { "key": "C", "text": "Ya makara don neman taimako" },
          { "key": "D", "text": "Dole ta warware shi ita kadai" }
        ],
        "answer": "B",
        "explanation": "Ba laifinku ba ne har abada, ko da kun riga kun amsa. Ba a taba makara ba don ku fada wa babba amintacce. Yana nan don ya taimaka, ba don ya tsawata ba."
      },
      {
        "question": "Wani hoton ba’a na abokin karatunku yana yawo a rukuninku. Me za ku yi?",
        "options": [
          { "key": "A", "text": "Zan tura shi ga abokaina" },
          { "key": "B", "text": "Zan kara wani sharhi mai ban dariya" },
          { "key": "C", "text": "Ba zan tura ba, zan tallafa wa abokin karatuna kuma in fada wa babba" },
          { "key": "D", "text": "Ba zan yi komai ba, ba matsalata ba ce" }
        ],
        "answer": "C",
        "explanation": "Turawa ko yin ba’a shiga cin zarafi ne. Kuna iya taimakawa: kada ku tura komai, ku tallafa wa wanda ake cutarwa, ku fada wa babba. Abin da kuke yi yana da muhimmanci sosai!"
      }
    ],
    "reflection": "Su wane ne manya 3 na da’irar amincinku, kuma ta yaya za ku fara magana da daya daga cikinsu idan wani sako ya dame ku?",
    "glossary": [
      {
        "term": "Bako a intanet",
        "definition": "Mutumin da kuka sani ta intanet kawai. Ko da yana da kirki, har yanzu bako ne."
      },
      {
        "term": "Alamar hadari",
        "definition": "Alamar da ya kamata ta sa ku yi hankali. Misali: kyauta, sirri, ko rokon hoto."
      },
      {
        "term": "Toshewa",
        "definition": "Maballin da ke hana mutum ya rubuto muku ko ya ga bayananku."
      },
      {
        "term": "Kai rahoto",
        "definition": "Sanar da manhaja ko wasa cewa wani mutum yana nuna hali mara kyau. Manhajar za ta iya daukar mataki a kansa."
      },
      {
        "term": "Cin zarafi a intanet",
        "definition": "Lokacin da wani yake cutar da wani mutum a intanet, sau da yawa akai-akai. Misali: sakonni na mugunta, ba’a, ko hoton da aka yada ba tare da izini ba."
      },
      {
        "term": "Da’irar aminci",
        "definition": "Manya da za ku iya fada musu komai, kamar mahaifi ko mahaifiya, malami ko mai kula da kungiya. Suna nan don su saurare ku, su taimake ku."
      }
    ]
  }
};
