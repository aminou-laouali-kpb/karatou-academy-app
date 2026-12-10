import { Language } from '../../translations';
import { LessonContent } from '../../lessonContent';

// Karatou Kids — module « En sécurité sur Internet » (kids-securite-en-ligne) — leçon ks1
// Trilingue FR / EN / HA. ⚠️ Traductions HA à faire valider par un locuteur natif haoussa.
export const ksLesson1: Record<Language, LessonContent> = {
  "fr": {
    "id": "ks1",
    "lessonNumber": 1,
    "title": "Mes informations personnelles, je les garde pour moi",
    "objective": "À la fin de cette leçon, tu sauras reconnaître tes informations personnelles et les protéger. Tu sauras créer une phrase de passe solide et réfléchir avant de publier une photo. Tu sauras aussi, avec un adulte, régler qui voit tes publications sur le téléphone de la famille.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Ce qu’est une information personnelle",
        "body": "Une information personnelle dit qui tu es ou où te trouver. Ton nom complet, ton adresse et le nom de ton école en font partie. Ton numéro de téléphone aussi. Tes photos, ta position (l’endroit où tu es) et tes mots de passe aussi.\n\nPense à la clé de ta maison. Tu ne la donnes pas à un inconnu dans la rue. Avec elle, il pourrait entrer chez toi. Tes informations personnelles, c’est pareil : elles ouvrent la porte de ta vie.\n\nSur Internet, tu ne vois pas toujours qui lit tes messages. Alors garde ces informations pour toi et ta famille. Si quelqu’un insiste pour les avoir, parles-en à un adulte de confiance."
      },
      {
        "title": "Créer un mot de passe solide et le garder secret",
        "body": "Un bon mot de passe est facile à retenir pour toi. Mais il est difficile à deviner pour les autres. L’astuce : une phrase de passe, faite de plusieurs mots. Par exemple « La-mangue-verte-danse-sous-la-pluie ». N’utilise pas celle-ci : invente la tienne.\n\nÉvite ta date de naissance, ton prénom ou « 123456 ». Ce sont les premiers mots qu’un tricheur essaie. N’utilise pas non plus le même mot de passe partout. Si un seul est découvert, tous les autres tombent avec lui.\n\nTon mot de passe est secret, comme la clé de la maison. Ne le donne à personne, même pas à ton meilleur ami. Une seule exception : ton parent ou l’adulte qui s’occupe de toi."
      },
      {
        "title": "Réfléchir avant de publier une photo",
        "body": "Une photo en dit souvent plus que tu ne crois. On peut y voir l’uniforme de ton école, ta rue ou ta maison. Un inconnu pourrait alors savoir où te trouver.\n\nUne fois partagée, une photo t’échappe. Quelqu’un peut la copier, la garder ou l’envoyer ailleurs. Même si tu l’effaces ensuite, une copie peut rester.\n\nAvant de publier, pose-toi une question : « Est-ce que je suis d’accord que tout le monde la voie ? » Et si un ami est sur la photo, demande-lui d’abord la permission. Lui aussi a le droit de garder son image pour lui."
      },
      {
        "title": "Régler la confidentialité sur le téléphone de la famille",
        "body": "Les applis ont des réglages de confidentialité. Ils décident qui voit tes publications : tout le monde, ou seulement tes proches. Demande à un adulte de les régler avec toi.\n\nSouvent, toute la famille partage le même téléphone. Après usage, déconnecte-toi de tes comptes. Sinon, la personne suivante peut lire tes messages ou publier à ta place.\n\nEnfin, n’accepte pas n’importe quelle demande d’ami. Si tu ne connais pas la personne en vrai, refuse ou demande à un adulte. Si quelque chose te met mal à l’aise, parles-en vite à un parent, un enseignant ou un adulte de confiance. Ce n’est jamais ta faute."
      }
    ],
    "example": {
      "title": "Aïcha, 12 ans, à Maradi : une photo en uniforme à repenser",
      "challenge": "Aïcha a 12 ans et vit à Maradi, au Niger. Elle veut publier dans un groupe une photo d’elle en uniforme, devant son école. Le nom de l’école se lit sur le portail. Dans ce groupe, elle ne connaît pas tout le monde.",
      "solution": "Avant d’envoyer, elle montre la photo à son grand frère Issa. Ensemble, ils repèrent l’uniforme et le nom de l’école. Ils essaient de recadrer, mais l’uniforme se voit encore. Alors ils choisissent une autre photo : son dessin de baobab, sans son visage ni l’école. Issa l’aide aussi à régler l’appli : seuls ses proches verront ses publications.",
      "impact": "Aïcha a partagé sa joie sans dire où elle étudie. Elle a pris l’habitude de regarder le fond d’une photo avant de l’envoyer. Le soir même, elle a expliqué la règle à sa petite sœur."
    },
    "practice": {
      "title": "Trier mes informations et protéger mes comptes",
      "instructions": [
        "Sur une feuille, trace deux colonnes : « Je peux partager » et « Je garde pour moi ». Range dedans : ton plat préféré, ton adresse, ta couleur préférée, ton mot de passe, le nom de ton école, ton sport préféré.",
        "Invente une phrase de passe d’entraînement de quatre mots ou plus. Ce n’est pas ta vraie : écris-la seulement pour t’exercer. Vérifie ensuite qu’elle ne contient ni ta date de naissance ni ton prénom.",
        "Avec un parent ou un adulte de confiance, ouvre une appli du téléphone familial. Regardez ensemble ses réglages de confidentialité : qui peut voir les publications, et qui peut envoyer des messages."
      ],
      "observation": "Tu remarques que beaucoup d’informations vont dans la colonne « Je garde pour moi ». Tu vois qu’une phrase de passe est facile à retenir et difficile à deviner. Et tu sais maintenant où se trouvent les réglages qui décident qui te voit."
    },
    "quiz": [
      {
        "question": "Laquelle de ces informations est personnelle, à garder pour toi ?",
        "options": [
          { "key": "A", "text": "Ta couleur préférée" },
          { "key": "B", "text": "Ton adresse" },
          { "key": "C", "text": "Ton plat préféré" },
          { "key": "D", "text": "Ton animal préféré" }
        ],
        "answer": "B",
        "explanation": "Bravo si tu as choisi B ! Ton adresse dit où tu habites. Comme la clé de la maison, on ne la donne pas à un inconnu."
      },
      {
        "question": "Quel mot de passe est le plus solide ?",
        "options": [
          { "key": "A", "text": "« 123456 »" },
          { "key": "B", "text": "Ta date de naissance" },
          { "key": "C", "text": "Ton prénom" },
          { "key": "D", "text": "Une phrase de passe de plusieurs mots, comme une petite histoire" }
        ],
        "answer": "D",
        "explanation": "C’est juste ! Une phrase de passe est facile à retenir pour toi et difficile à deviner. « 123456 », ton prénom et ta date de naissance se devinent trop vite."
      },
      {
        "question": "Un camarade te demande ton mot de passe « juste pour voir ». Que fais-tu ?",
        "options": [
          { "key": "A", "text": "Je refuse gentiment : mon mot de passe reste secret" },
          { "key": "B", "text": "Je le lui donne, c’est mon ami" },
          { "key": "C", "text": "Je l’écris au tableau de la classe" },
          { "key": "D", "text": "Je lui en donne la moitié" }
        ],
        "answer": "A",
        "explanation": "Exact ! Ton mot de passe se partage seulement avec ton parent. Un vrai ami comprendra."
      },
      {
        "question": "Tu veux publier une photo de toi avec ton amie Fatou. Que fais-tu d’abord ?",
        "options": [
          { "key": "A", "text": "Je la publie vite, avant d’oublier" },
          { "key": "B", "text": "J’ajoute le nom de notre école" },
          { "key": "C", "text": "Je demande la permission à Fatou et je regarde le fond de la photo" },
          { "key": "D", "text": "Je l’envoie à tous mes contacts" }
        ],
        "answer": "C",
        "explanation": "Très bien ! Fatou a le droit de dire oui ou non. Et le fond de la photo peut montrer une école ou une maison."
      },
      {
        "question": "Tu as utilisé le téléphone de la famille pour aller sur ton compte. Que fais-tu à la fin ?",
        "options": [
          { "key": "A", "text": "Je laisse mon compte ouvert" },
          { "key": "B", "text": "Je me déconnecte de mon compte" },
          { "key": "C", "text": "Je donne mon mot de passe à mon petit frère" },
          { "key": "D", "text": "J’accepte toutes les nouvelles demandes d’amis" }
        ],
        "answer": "B",
        "explanation": "Bien joué ! Une fois déconnecté, la personne suivante ne peut ni lire tes messages ni publier à ta place."
      }
    ],
    "reflection": "Quelle information sur toi veux-tu garder pour toi, et à quel adulte de confiance pourrais-tu en parler si quelqu’un insiste pour l’avoir ?",
    "glossary": [
      {
        "term": "Information personnelle",
        "definition": "Ce qui dit qui tu es ou où te trouver. Par exemple ton nom complet, ton adresse ou ton école."
      },
      {
        "term": "Mot de passe",
        "definition": "Un code secret qui ouvre ton compte. C’est comme la clé de ta maison."
      },
      {
        "term": "Phrase de passe",
        "definition": "Un mot de passe fait de plusieurs mots. Il est facile à retenir pour toi et difficile à deviner pour les autres."
      },
      {
        "term": "Localisation",
        "definition": "L’endroit exact où tu te trouves. Ton téléphone peut le montrer sur une carte si cette option est ouverte."
      },
      {
        "term": "Réglages de confidentialité",
        "definition": "Des choix dans une appli. Ils décident qui peut voir tes publications et qui peut t’écrire."
      },
      {
        "term": "Se déconnecter",
        "definition": "Fermer son compte sur un appareil. Ainsi, la personne suivante ne peut pas l’utiliser à ta place."
      }
    ]
  },
  "en": {
    "id": "ks1",
    "lessonNumber": 1,
    "title": "My personal information: I keep it to myself",
    "objective": "By the end of this lesson, you will be able to recognise your personal information and protect it. You will be able to create a strong passphrase and think before posting a photo. You will also be able, with an adult, to choose who sees your posts on the family phone.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "What personal information is",
        "body": "Personal information tells people who you are or where to find you. Your full name, your address and the name of your school are part of it. So is your phone number. Your photos, your location (the place where you are) and your passwords too.\n\nThink of the key to your house. You don’t give it to a stranger in the street. With it, he could get into your home. Your personal information is the same: it opens the door to your life.\n\nOnline, you can’t always see who reads your messages. So keep this information for yourself and your family. If someone keeps asking for it, tell a trusted adult."
      },
      {
        "title": "Creating a strong password and keeping it secret",
        "body": "A good password is easy for you to remember. But it is hard for others to guess. The trick: a passphrase, made of several words. For example “The-green-mango-dances-in-the-rain”. Don’t use this one: make up your own.\n\nAvoid your date of birth, your first name or “123456”. Those are the first words a cheater tries. And don’t use the same password everywhere. If one is found out, all the others fall with it.\n\nYour password is secret, like the key to your house. Don’t give it to anyone, not even your best friend. Only one exception: your parent or the adult who looks after you."
      },
      {
        "title": "Thinking before posting a photo",
        "body": "A photo often says more than you think. People can see your school uniform, your street or your house in it. A stranger could then know where to find you.\n\nOnce shared, a photo is out of your hands. Someone can copy it, keep it or send it somewhere else. Even if you delete it later, a copy may stay.\n\nBefore posting, ask yourself: “Am I happy for everyone to see it?” And if a friend is in the photo, ask for their permission first. They also have the right to keep their picture to themselves."
      },
      {
        "title": "Setting privacy on the family phone",
        "body": "Apps have privacy settings. They decide who sees your posts: everyone, or only people close to you. Ask an adult to set them up with you.\n\nOften, the whole family shares the same phone. After using it, log out of your accounts. If you don’t, the next person can read your messages or post in your name.\n\nFinally, don’t accept just any friend request. If you don’t know the person in real life, say no or ask an adult. If something makes you feel uncomfortable, tell a parent, a teacher or a trusted adult quickly. It is never your fault."
      }
    ],
    "example": {
      "title": "Aïcha, 12, in Maradi: a photo in school uniform to rethink",
      "challenge": "Aïcha is 12 and lives in Maradi, in Niger. She wants to post a photo of herself in her uniform, in front of her school, in a group. The school’s name can be read on the gate. In this group, she doesn’t know everyone.",
      "solution": "Before sending it, she shows the photo to her big brother Issa. Together, they spot the uniform and the school’s name. They try cropping it, but the uniform still shows. So they choose another photo: her drawing of a baobab, without her face or the school. Issa also helps her set up the app: only people close to her will see her posts.",
      "impact": "Aïcha shared her happy moment without saying where she studies. She got into the habit of checking the background of a photo before sending it. That same evening, she explained the rule to her little sister."
    },
    "practice": {
      "title": "Sorting my information and protecting my accounts",
      "instructions": [
        "On a sheet of paper, draw two columns: “I can share” and “I keep to myself”. Put these in them: your favourite dish, your address, your favourite colour, your password, your school’s name, your favourite sport.",
        "Make up a practice passphrase of four words or more. It is not your real one: write it down only to practise. Then check that it contains neither your date of birth nor your first name.",
        "With a parent or a trusted adult, open an app on the family phone. Look at its privacy settings together: who can see the posts, and who can send messages."
      ],
      "observation": "You notice that a lot of information goes in the “I keep to myself” column. You see that a passphrase is easy to remember and hard to guess. And you now know where to find the settings that decide who sees you."
    },
    "quiz": [
      {
        "question": "Which of these is personal information to keep to yourself?",
        "options": [
          { "key": "A", "text": "Your favourite colour" },
          { "key": "B", "text": "Your address" },
          { "key": "C", "text": "Your favourite dish" },
          { "key": "D", "text": "Your favourite animal" }
        ],
        "answer": "B",
        "explanation": "Well done if you chose B! Your address tells people where you live. Like the key to your house, you don’t give it to a stranger."
      },
      {
        "question": "Which password is the strongest?",
        "options": [
          { "key": "A", "text": "“123456”" },
          { "key": "B", "text": "Your date of birth" },
          { "key": "C", "text": "Your first name" },
          { "key": "D", "text": "A passphrase of several words, like a little story" }
        ],
        "answer": "D",
        "explanation": "That’s right! A passphrase is easy for you to remember and hard to guess. “123456”, your first name and your date of birth are guessed too quickly."
      },
      {
        "question": "A classmate asks for your password “just to see”. What do you do?",
        "options": [
          { "key": "A", "text": "I kindly say no: my password stays secret" },
          { "key": "B", "text": "I give it to him, he’s my friend" },
          { "key": "C", "text": "I write it on the classroom board" },
          { "key": "D", "text": "I give him half of it" }
        ],
        "answer": "A",
        "explanation": "Exactly! You only share your password with your parent. A real friend will understand."
      },
      {
        "question": "You want to post a photo of you with your friend Fatou. What do you do first?",
        "options": [
          { "key": "A", "text": "I post it quickly, before I forget" },
          { "key": "B", "text": "I add the name of our school" },
          { "key": "C", "text": "I ask Fatou for permission and I check the background of the photo" },
          { "key": "D", "text": "I send it to all my contacts" }
        ],
        "answer": "C",
        "explanation": "Very good! Fatou has the right to say yes or no. And the background of the photo can show a school or a house."
      },
      {
        "question": "You used the family phone to go on your account. What do you do at the end?",
        "options": [
          { "key": "A", "text": "I leave my account open" },
          { "key": "B", "text": "I log out of my account" },
          { "key": "C", "text": "I give my password to my little brother" },
          { "key": "D", "text": "I accept all the new friend requests" }
        ],
        "answer": "B",
        "explanation": "Well played! Once you are logged out, the next person can’t read your messages or post in your name."
      }
    ],
    "reflection": "Which information about yourself do you want to keep to yourself, and which trusted adult could you talk to if someone keeps asking for it?",
    "glossary": [
      {
        "term": "Personal information",
        "definition": "What tells people who you are or where to find you. For example your full name, your address or your school."
      },
      {
        "term": "Password",
        "definition": "A secret code that opens your account. It is like the key to your house."
      },
      {
        "term": "Passphrase",
        "definition": "A password made of several words. It is easy for you to remember and hard for others to guess."
      },
      {
        "term": "Location",
        "definition": "The exact place where you are. Your phone can show it on a map if this option is switched on."
      },
      {
        "term": "Privacy settings",
        "definition": "Choices inside an app. They decide who can see your posts and who can write to you."
      },
      {
        "term": "Logging out",
        "definition": "Closing your account on a device. That way, the next person can’t use it in your name."
      }
    ]
  },
  "ha": {
    "id": "ks1",
    "lessonNumber": 1,
    "title": "Bayanan kaina na sirri, ina rike su a wurina",
    "objective": "A karshen wannan darasi, za ku san yadda ake gane bayanan kashin kanku da kuma kare su. Za ku san yadda ake yin jumlar sirri mai karfi, da yin tunani kafin wallafa hoto. Za ku kuma san yadda, tare da wani babba, za ku zabi wanda zai ga abin da kuke wallafawa a wayar iyali.",
    "video": {
      "fr": "",
      "en": "",
      "ha": ""
    } /* TODO: URL NotebookLM/YouTube — format https://www.youtube.com/embed/VIDEO_ID */,
    "content": [
      {
        "title": "Mene ne bayanan kashin kai",
        "body": "Bayanan kashin kai suna nuna ko wane ne ku ko inda za a same ku. Cikakken sunanku, adireshinku da sunan makarantarku suna ciki. Lambar wayarku ma tana ciki. Hotunanku, wurin da kuke da kalmomin sirrinku ma suna ciki.\n\nKu yi tunanin makullin gidanku. Ba za ku ba wani bako da ke kan titi ba. Da shi, zai iya shiga gidanku. Bayanan kashin kanku haka suke: suna bude kofar rayuwarku.\n\nA intanet, ba koyaushe kuke ganin wanda ke karanta sakonninku ba. Saboda haka ku rike wadannan bayanai don kanku da iyalinku. Idan wani ya nace yana son su, ku gaya wa babba da kuka amince da shi."
      },
      {
        "title": "Yin kalmar sirri mai karfi da rike ta a asirce",
        "body": "Kalmar sirri mai kyau tana da saukin tunawa a gare ku. Amma tana da wuyar ganewa ga wasu. Dabarar ita ce: jumlar sirri, mai kalmomi da yawa. Misali « Mangwaro-kore-yana-rawa-cikin-ruwan-sama ». Kada ku yi amfani da wannan: ku kirkiri taku.\n\nKu guji ranar haihuwarku, sunanku ko « 123456 ». Su ne kalmomin farko da mai zamba ke gwadawa. Kuma kada ku yi amfani da kalmar sirri guda a ko’ina. Idan aka gano daya, sauran duka za su fadi tare da ita.\n\nKalmar sirrinku asiri ce, kamar makullin gida. Kada ku ba kowa ita, ko da babban abokinku ne. Sai dai mahaifinku, mahaifiyarku ko babban da ke kula da ku."
      },
      {
        "title": "Yin tunani kafin wallafa hoto",
        "body": "Hoto yakan fadi fiye da yadda kuke zato. Ana iya ganin kayan makarantarku, titinku ko gidanku a ciki. Sai wani bako ya san inda zai same ku.\n\nIdan aka raba hoto, ya fita daga hannunku. Wani zai iya kwafe shi, ya ajiye shi ko ya tura shi wani wuri. Ko da kun goge shi daga baya, kwafi na iya zama.\n\nKafin ku wallafa, ku tambayi kanku: « Na yarda kowa ya gan shi? » Idan kuma akwai aboki a cikin hoton, ku nemi izininsa tukuna. Shi ma yana da hakkin rike hotonsa a wurinsa."
      },
      {
        "title": "Saita sirri a wayar iyali",
        "body": "Manhajoji suna da saitunan sirri. Su ne ke zabar wanda zai ga abin da kuke wallafawa: kowa, ko makusantanku kawai. Ku roki wani babba ya saita su tare da ku.\n\nSau da yawa, iyali duka suna amfani da waya daya. Bayan kun gama, ku fita daga asusunku. In ba haka ba, mutum na gaba zai iya karanta sakonninku ko ya wallafa a madadinku.\n\nA karshe, kada ku karbi kowace bukatar abota. Idan ba ku san mutumin a zahiri ba, ku ki ko ku tambayi babba. Idan wani abu ya dame ku, ku fada da wuri ga iyaye, malami ko wani babba da kuka amince da shi. Ba laifinku ba ne ko kadan."
      }
    ],
    "example": {
      "title": "Aïcha, shekara 12, a Maradi: hoton kayan makaranta da ya kamata a sake dubawa",
      "challenge": "Aïcha tana da shekara 12, tana zaune a Maradi, a Nijar. Tana son wallafa hotonta sanye da kayan makaranta, a gaban makarantarta, a cikin wani rukuni. Ana iya karanta sunan makarantar a jikin kofar shiga. A cikin rukunin, ba ta san kowa ba.",
      "solution": "Kafin ta aika, ta nuna hoton ga yayanta Issa. Tare, sun lura da kayan makarantar da sunan makarantar. Sun gwada yanke hoton, amma har yanzu ana ganin kayan makarantar. Sai suka zabi wani hoto: zanen bishiyar kuka da ta yi, ba tare da fuskarta ko makarantar ba. Issa ya kuma taimaka mata ta saita manhajar: makusantanta kawai za su ga abin da take wallafawa.",
      "impact": "Aïcha ta raba farin cikinta ba tare da ta fadi inda take karatu ba. Ta saba duba bayan hoto kafin ta aika shi. A wannan maraicen, ta bayyana wa kanwarta wannan ka’ida."
    },
    "practice": {
      "title": "Rarraba bayanaina da kare asusuna",
      "instructions": [
        "A kan takarda, ku zana layi biyu: « Zan iya rabawa » da « Zan rike wa kaina ». Ku sanya a ciki: abincin da kuka fi so, adireshinku, launin da kuka fi so, kalmar sirrinku, sunan makarantarku, wasan da kuka fi so.",
        "Ku kirkiri jumlar sirri ta gwaji mai kalmomi hudu ko fiye. Ba ta gaske ba ce: ku rubuta ta don motsa jiki kawai. Sannan ku duba cewa babu ranar haihuwarku ko sunanku a ciki.",
        "Tare da mahaifi, mahaifiya ko wani babba da kuka amince da shi, ku bude wata manhaja a wayar iyali. Ku duba saitunan sirrinta tare: wa zai iya ganin abin da ake wallafawa, kuma wa zai iya aiko da sako."
      ],
      "observation": "Za ku lura cewa bayanai da yawa suna shiga layin « Zan rike wa kaina ». Za ku ga cewa jumlar sirri tana da saukin tunawa kuma tana da wuyar ganewa. Kuma yanzu kun san inda saitunan da ke zabar wanda zai gan ku suke."
    },
    "quiz": [
      {
        "question": "Wanne daga cikin wadannan bayani ne na kashin kai da za ku rike wa kanku?",
        "options": [
          { "key": "A", "text": "Launin da kuka fi so" },
          { "key": "B", "text": "Adireshinku" },
          { "key": "C", "text": "Abincin da kuka fi so" },
          { "key": "D", "text": "Dabbar da kuka fi so" }
        ],
        "answer": "B",
        "explanation": "Madalla idan kun zabi B! Adireshinku yana nuna inda kuke zaune. Kamar makullin gida, ba a ba bako shi."
      },
      {
        "question": "Wace kalmar sirri ce ta fi karfi?",
        "options": [
          { "key": "A", "text": "« 123456 »" },
          { "key": "B", "text": "Ranar haihuwarku" },
          { "key": "C", "text": "Sunanku" },
          { "key": "D", "text": "Jumlar sirri mai kalmomi da yawa, kamar karamin labari" }
        ],
        "answer": "D",
        "explanation": "Daidai ne! Jumlar sirri tana da saukin tunawa a gare ku, kuma tana da wuyar ganewa. « 123456 », sunanku da ranar haihuwarku ana gane su da sauri."
      },
      {
        "question": "Wani abokin aji ya tambaye ku kalmar sirrinku « don ya gani kawai ». Me za ku yi?",
        "options": [
          { "key": "A", "text": "Na ki cikin ladabi: kalmar sirrina asiri ce" },
          { "key": "B", "text": "Na ba shi, abokina ne" },
          { "key": "C", "text": "Na rubuta ta a allon aji" },
          { "key": "D", "text": "Na ba shi rabinta" }
        ],
        "answer": "A",
        "explanation": "Daidai! Kalmar sirrinku ana raba ta da iyayenku kawai. Abokin kirki zai fahimta."
      },
      {
        "question": "Kuna son wallafa hotonku tare da kawarku Fatou. Me za ku fara yi?",
        "options": [
          { "key": "A", "text": "Na wallafa shi da sauri, kafin in manta" },
          { "key": "B", "text": "Na kara sunan makarantarmu" },
          { "key": "C", "text": "Na nemi izinin Fatou kuma na duba bayan hoton" },
          { "key": "D", "text": "Na tura shi ga duk abokan huldata" }
        ],
        "answer": "C",
        "explanation": "Da kyau! Fatou tana da hakkin ta ce e ko a’a. Kuma bayan hoton na iya nuna makaranta ko gida."
      },
      {
        "question": "Kun yi amfani da wayar iyali don shiga asusunku. Me za ku yi a karshe?",
        "options": [
          { "key": "A", "text": "Na bar asusuna a bude" },
          { "key": "B", "text": "Na fita daga asusuna" },
          { "key": "C", "text": "Na ba kanina kalmar sirrina" },
          { "key": "D", "text": "Na karbi duk sababbin bukatun abota" }
        ],
        "answer": "B",
        "explanation": "Kun yi nasara! Idan kun fita daga asusunku, mutum na gaba ba zai iya karanta sakonninku ko ya wallafa a madadinku ba."
      }
    ],
    "reflection": "Wane bayani ne game da ku kuke son rike wa kanku, kuma wane babba da kuka amince da shi za ku iya gaya wa idan wani ya nace yana son samunsa?",
    "glossary": [
      {
        "term": "Bayanan kashin kai",
        "definition": "Abubuwan da ke nuna ko wane ne ku ko inda za a same ku. Misali cikakken sunanku, adireshinku ko makarantarku."
      },
      {
        "term": "Kalmar sirri (password)",
        "definition": "Lambar asiri da ke bude asusunku. Kamar makullin gidanku ne."
      },
      {
        "term": "Jumlar sirri (passphrase)",
        "definition": "Kalmar sirri da aka yi da kalmomi da yawa. Tana da saukin tunawa a gare ku, amma tana da wuyar ganewa ga wasu."
      },
      {
        "term": "Wurin da kuke (localisation)",
        "definition": "Ainihin wurin da kuke. Wayarku na iya nuna shi a taswira idan wannan zabin a bude yake."
      },
      {
        "term": "Saitunan sirri",
        "definition": "Zabuka a cikin manhaja. Su ne ke zabar wanda zai iya ganin abin da kuke wallafawa da wanda zai iya rubuta muku."
      },
      {
        "term": "Fita daga asusu",
        "definition": "Rufe asusunku a kan wata na’ura. Ta haka, mutum na gaba ba zai iya amfani da shi a madadinku ba."
      }
    ]
  }
};
