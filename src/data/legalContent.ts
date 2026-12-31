import { Language } from './translations';

// À FAIRE RELIRE PAR UN JURISTE : ces textes décrivent ce que fait le code du site
// et de l'app mobile (vérifié le 31 décembre 2026). Ce n'est pas un avis juridique.
// Le haoussa est à faire relire par un locuteur natif.
//
// À mettre à jour quand un prestataire change : envoi d'e-mails (SMTP dans Supabase
// Auth), mesure d'audience, rapports d'erreur, vidéos, notifications.
//
// Liens : une adresse https ou e-mail est cliquable telle quelle ; une page du site
// s'écrit [libellé](/page). Voir src/lib/linkify.ts.
export const CONTACT_EMAIL = 'contact@karatou.academy';

export interface LegalSection {
  heading: string;
  body: string[];
  /** Liste affichée sous le texte : à puces, ou numérotée pour des étapes. */
  list?: string[];
  numbered?: boolean;
  /** Bouton en fin de section (un lien `mailto:` à l'objet déjà rempli). */
  action?: { label: string; href: string };
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const privacyPolicy: Record<Language, LegalDoc> = {
  fr: {
    title: 'Politique de confidentialité',
    updated: 'Mise à jour : 31 décembre 2026',
    intro:
      "Cette politique concerne le site et l'application mobile Karatou Academy. Elle explique quelles données nous collectons, pourquoi, et quels sont vos droits. En bref : pas de publicité, pas de vente de données, et vous pouvez supprimer votre compte à tout moment.",
    sections: [
      {
        heading: 'Votre compte',
        body: [
          'Pour créer un compte, nous demandons votre nom, votre adresse e-mail, un mot de passe et votre pays. Le genre est facultatif. Nous gardons aussi la langue que vous choisissez.',
          'Votre mot de passe est géré par Supabase Auth, notre service de connexion. Il est enregistré sous une forme protégée : nous ne pouvons pas le lire.',
          'Si vous vous connectez avec Google ou Apple, quand ce choix est proposé, nous recevons votre nom et une adresse e-mail.',
        ],
      },
      {
        heading: 'Votre apprentissage',
        body: [
          'Nous enregistrons ce qui permet de suivre vos progrès : leçons, réponses aux quiz et aux exercices, XP, niveau, séries, objectifs, badges, révisions et parcours suivis.',
          "Nous gardons aussi vos choix de départ (but, niveau, moment préféré), l'heure de votre rappel et votre fuseau horaire. Ils servent à adapter l'app et à compter les jours correctement.",
          'Ce que vous écrivez pour les questions de réflexion reste sur votre téléphone ou dans votre navigateur. Nous ne le recevons pas.',
        ],
      },
      {
        heading: 'Pourquoi nous utilisons ces données',
        body: [
          'Vos données servent à créer et protéger votre compte, à vous donner les cours, à suivre vos progrès, à délivrer vos certificats et à vous aider quand vous nous écrivez.',
          "Le pays et le genre servent aussi à publier des chiffres globaux, comme le nombre d'apprenants par pays. Ces chiffres ne contiennent aucun nom.",
          "Les notifications et la lettre d'information reposent sur votre accord. Vous pouvez le retirer quand vous voulez.",
          "L'équipe de Karatou Academy peut consulter ces données pour faire fonctionner le service.",
        ],
      },
      {
        heading: 'Classement de la semaine',
        body: [
          "Dans l'app, après quelques leçons, vous entrez dans la ligue : un groupe d'apprenants classés selon leurs XP de la semaine. Les autres membres du groupe voient votre prénom, l'initiale de votre nom, votre pays, votre éventuelle photo et vos XP de la semaine.",
          "Si vous faites partie d'une organisation, ses membres voient les mêmes informations dans le classement de l'organisation.",
          'Vous pouvez vous retirer : Profil > Paramètres > « Me masquer des classements ». Il ne reste alors qu\'une ligne anonyme (« Membre ») avec des XP.',
        ],
      },
      {
        heading: 'Certificats et attestations',
        body: [
          "Quand vous terminez un module, un certificat est créé à votre nom. Toute personne qui a son lien, son QR code ou son identifiant peut ouvrir sa page de vérification publique. Cette page montre votre nom, le cours, la date de délivrance, la date de fin de validité et le statut.",
          'Les attestations remises après nos formations sont à part : elles ne sont pas liées à un compte. Leur page de vérification publique montre le nom du participant, les dates et le statut. Pour les préparer, nous recevons la liste des participants : nom et, si elle les contient, adresse e-mail et téléphone.',
        ],
      },
      {
        heading: 'Organisations partenaires et bourses',
        body: [
          "Si vous utilisez un code de bourse, ou si une organisation vous inscrit, l'organisation reçoit votre nom et votre adresse e-mail. Elle voit aussi votre progression, vos résultats, vos certificats et la date de votre dernière activité.",
          'Dans les autres cas, aucune organisation partenaire ne voit vos données.',
        ],
      },
      {
        heading: 'Parrainage',
        body: [
          "Vous pouvez partager un code de parrainage avec vos proches. Si une personne l'utilise, nous gardons le lien entre les deux comptes pour donner les XP prévus. Vous voyez seulement le nombre de personnes invitées, jamais leur nom.",
        ],
      },
      {
        heading: 'Notifications',
        body: [
          "L'app envoie des notifications seulement si vous les acceptez sur votre téléphone. Nous gardons alors un identifiant technique (« jeton de notification »), le type de téléphone (iPhone ou Android) et votre langue. Les messages passent par Expo, puis par Apple ou Google.",
          'Vous pouvez les couper dans Profil > Rappels ou dans les réglages du téléphone. Le jeton est retiré quand vous vous déconnectez. Le rappel quotidien, lui, est envoyé par votre téléphone.',
        ],
      },
      {
        heading: "Mesure d'audience et rapports d'erreur",
        body: [
          "Dans l'app, PostHog, hébergé dans l'Union européenne, nous aide à comprendre ce qui est utilisé : par exemple, une leçon commencée ou terminée. Ces mesures portent un identifiant aléatoire. Elles ne contiennent ni votre nom ni votre adresse e-mail. PostHog reçoit aussi le modèle du téléphone et une zone approximative, déduite de l'adresse IP.",
          "Quand l'app ou le site rencontre une erreur, Sentry peut recevoir un rapport technique : modèle de l'appareil, version du système et de l'app ou du navigateur, erreur rencontrée. Ce rapport ne contient ni votre nom ni votre adresse e-mail.",
          'Sur le site, notre hébergeur Replit peut compter les visites et quelques actions, comme une inscription ou un certificat téléchargé, sans votre nom ni votre adresse e-mail.',
          "En mode Enfant (« Mode Kids » dans l'app), la mesure d'audience est coupée. Seuls les rapports d'erreur restent actifs.",
        ],
      },
      {
        heading: 'Vidéos YouTube',
        body: [
          "Les vidéos des cours sont lues avec les services API de YouTube, qui appartient à Google. Quand une vidéo se charge, Google reçoit votre adresse IP et des informations sur votre appareil. Sa politique de confidentialité s'applique : https://policies.google.com/privacy.",
          "Dans l'app, rien ne se charge depuis YouTube tant que vous n'ouvrez pas une vidéo. La page qui affiche le lecteur est alors hébergée par GitHub. Sur le site, le lecteur se charge dès que vous ouvrez une page ou un onglet qui contient une vidéo.",
        ],
      },
      {
        heading: "Lettre d'information",
        body: [
          `Si vous vous inscrivez à notre lettre d'information, nous gardons votre adresse e-mail et, si vous les donnez, votre nom et votre téléphone. Après une formation, nous pouvons aussi vous y inscrire si vous l'avez accepté. Supprimer votre compte arrête l'inscription faite avec la même adresse. Sinon, pour l'arrêter, écrivez à ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'Hébergeurs et prestataires',
        body: [
          "Nous travaillons avec les entreprises ci-dessous. Comme pour tout service en ligne, elles reçoivent l'adresse IP de votre appareil.",
          "Les échanges sont chiffrés. Des règles d'accès empêchent un apprenant de lire les données privées d'un autre.",
        ],
        list: [
          "Supabase : connexion, base de données et e-mails de compte (confirmation, mot de passe oublié). Les données sont hébergées dans l'Union européenne, région de Paris.",
          'Replit : hébergement du site.',
          "Expo : envoi des notifications et mises à jour de l'app.",
          "Apple et Google : distribution de l'app et transmission des notifications.",
          "PostHog et Sentry : mesure d'audience de l'app et rapports d'erreur.",
          'YouTube (Google) et GitHub : affichage des vidéos.',
        ],
      },
      {
        heading: 'Ce que nous ne faisons pas',
        body: [
          "Nous n'affichons pas de publicité. Nous ne vendons pas vos données. Nous ne collectons aucune donnée de paiement.",
          "Nous n'utilisons pas de cookies publicitaires. Votre navigateur ou votre téléphone garde seulement ce qui sert au service : votre session, votre langue, vos leçons téléchargées et ce qui attend d'être envoyé.",
        ],
      },
      {
        heading: 'Enfants',
        body: [
          "Pour un enfant ou un jeune de moins de 18 ans, un parent ou un tuteur crée le compte et le tient, avec sa propre adresse e-mail. Pour l'enfant, un prénom suffit. Quand le compte est créé par e-mail en mode Enfant, l'app demande l'accord du parent et nous gardons la date de cet accord.",
          "Dans l'app, le mode Enfant (« Mode Kids ») montre seulement les cours pour enfants. Il coupe la ligue, le parrainage et la mesure d'audience. Le nom de l'enfant n'apparaît dans aucun classement.",
          "Dans ce mode, une question réservée aux parents s'affiche avant d'ouvrir une page externe, de partager un certificat, de se déconnecter, de supprimer le compte ou de quitter le mode.",
          "Ce réglage vaut pour un seul téléphone : sur un autre, il faut l'activer de nouveau. Le site n'a pas de mode Enfant.",
          `Un parent ou un tuteur peut demander à voir, corriger ou supprimer les données de son enfant : il écrit à ${CONTACT_EMAIL} depuis l'adresse e-mail du compte. Il peut aussi supprimer le compte dans l'app.`,
        ],
      },
      {
        heading: 'Conservation et suppression',
        body: [
          'Nous gardons vos données tant que votre compte existe.',
          "Vous pouvez supprimer votre compte dans l'app : Profil > « Supprimer mon compte ». Vous pouvez aussi le demander par e-mail. Toutes les étapes sont sur la page [Supprimer mon compte](/delete-account).",
          'La suppression efface aussi vos certificats : leur vérification en ligne ne fonctionne plus.',
          "Dans la liste d'une organisation que vous avez rejointe, votre nom et votre adresse e-mail sont remplacés par « Compte supprimé » ; la ligne garde la progression, le nombre de certificats et la date de dernière activité. Vos attestations de formation, qui ne sont pas liées au compte, restent : nous les effaçons si vous le demandez. Les sauvegardes de la base de données s'effacent au bout de 7 jours.",
        ],
      },
      {
        heading: 'Vos droits et contact',
        body: [
          "Vous pouvez demander à voir, corriger ou supprimer vos données, ou refuser certains usages. Dans l'app, vous pouvez corriger vous-même votre nom, votre pays et votre genre : Profil > « Modifier mon profil ».",
          `Pour toute question ou demande : ${CONTACT_EMAIL}. Nous traitons chaque demande sous 30 jours.`,
          "Vous pouvez aussi saisir l'autorité de protection des données de votre pays. Au Niger, c'est la Haute Autorité de Protection des Données à caractère Personnel (HAPDP).",
          'Si cette politique change, la nouvelle date est indiquée en haut de cette page.',
        ],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 31, 2026',
    intro:
      'This policy covers the Karatou Academy website and mobile app. It explains what data we collect, why, and what your rights are. In short: no ads, no sale of data, and you can delete your account at any time.',
    sections: [
      {
        heading: 'Your account',
        body: [
          'To create an account, we ask for your name, your email address, a password and your country. Gender is optional. We also keep the language you choose.',
          'Your password is handled by Supabase Auth, our sign-in service. It is stored in a protected form: we cannot read it.',
          'If you sign in with Google or Apple, when this option is offered, we receive your name and an email address.',
        ],
      },
      {
        heading: 'Your learning',
        body: [
          'We record what is needed to follow your progress: lessons, answers to quizzes and exercises, XP, level, streaks, goals, badges, reviews and the tracks you follow.',
          'We also keep your starting choices (goal, level, preferred time of day), your reminder time and your time zone. They are used to adapt the app and to count days correctly.',
          'What you write for reflection questions stays on your phone or in your browser. We do not receive it.',
        ],
      },
      {
        heading: 'Why we use this data',
        body: [
          'Your data is used to create and protect your account, give you the courses, follow your progress, issue your certificates and help you when you write to us.',
          'Country and gender are also used to publish overall figures, such as the number of learners per country. These figures contain no names.',
          'Notifications and the newsletter depend on your consent. You can withdraw it whenever you want.',
          'The Karatou Academy team can consult this data to run the service.',
        ],
      },
      {
        heading: 'Weekly leaderboard',
        body: [
          'In the app, after a few lessons, you enter the league: a group of learners ranked by the XP they earned this week. The other members of the group see your first name, the initial of your last name, your country, your photo if there is one, and your XP for the week.',
          'If you belong to an organization, its members see the same information in the organization’s leaderboard.',
          'You can opt out: Profile > Settings > “Hide me from leaderboards”. Only an anonymous line (“Learner”) with XP then remains.',
        ],
      },
      {
        heading: 'Certificates and attestations',
        body: [
          'When you finish a module, a certificate is created in your name. Anyone who has its link, QR code or identifier can open its public verification page. This page shows your name, the course, the issue date, the expiry date and the status.',
          'The attestations given after our training sessions are separate: they are not linked to an account. Their public verification page shows the participant’s name, the dates and the status. To prepare them, we receive the list of participants: name and, if it contains them, email address and phone number.',
        ],
      },
      {
        heading: 'Partner organizations and scholarships',
        body: [
          'If you use a scholarship code, or if an organization enrols you, the organization receives your name and email address. It also sees your progress, your results, your certificates and the date of your last activity.',
          'In all other cases, no partner organization sees your data.',
        ],
      },
      {
        heading: 'Referrals',
        body: [
          'You can share a referral code with people you know. If someone uses it, we keep the link between the two accounts to award the planned XP. You only see how many people you invited, never their names.',
        ],
      },
      {
        heading: 'Notifications',
        body: [
          'The app sends notifications only if you accept them on your phone. We then keep a technical identifier (“notification token”), the type of phone (iPhone or Android) and your language. Messages go through Expo, then through Apple or Google.',
          'You can turn them off in Profile > Reminders or in your phone settings. The token is removed when you sign out. The daily reminder is sent by your phone itself.',
        ],
      },
      {
        heading: 'Usage measurement and error reports',
        body: [
          'In the app, PostHog, hosted in the European Union, helps us understand what is used: for example, a lesson started or finished. These measurements carry a random identifier. They contain neither your name nor your email address. PostHog also receives the phone model and an approximate area, worked out from the IP address.',
          'When the app or the website runs into an error, Sentry may receive a technical report: device model, system and app or browser version, and the error. This report contains neither your name nor your email address.',
          'On the website, our host Replit may count visits and a few actions, such as a sign-up or a downloaded certificate, without your name or your email address.',
          'In Kids mode, usage measurement is turned off. Only error reports stay active.',
        ],
      },
      {
        heading: 'YouTube videos',
        body: [
          'Course videos are played with YouTube API Services. YouTube belongs to Google. When a video loads, Google receives your IP address and information about your device. Its privacy policy applies: https://policies.google.com/privacy.',
          'In the app, nothing loads from YouTube until you open a video. The page that shows the player is then hosted by GitHub. On the website, the player loads as soon as you open a page or tab that contains a video.',
        ],
      },
      {
        heading: 'Newsletter',
        body: [
          `If you subscribe to our newsletter, we keep your email address and, if you give them, your name and phone number. After a training session, we may also subscribe you if you agreed to it. Deleting your account stops the subscription made with the same address. Otherwise, to stop it, write to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'Hosts and service providers',
        body: [
          'We work with the companies below. As with any online service, they receive the IP address of your device.',
          'Data is encrypted in transit. Access rules prevent a learner from reading another learner’s private data.',
        ],
        list: [
          'Supabase: sign-in, database and account emails (confirmation, forgotten password). The data is hosted in the European Union, Paris region.',
          'Replit: website hosting.',
          'Expo: sending notifications and app updates.',
          'Apple and Google: distributing the app and delivering notifications.',
          'PostHog and Sentry: usage measurement for the app, and error reports.',
          'YouTube (Google) and GitHub: showing videos.',
        ],
      },
      {
        heading: 'What we do not do',
        body: [
          'We do not show ads. We do not sell your data. We do not collect any payment data.',
          'We do not use advertising cookies. Your browser or phone only keeps what the service needs: your session, your language, your downloaded lessons and what is waiting to be sent.',
        ],
      },
      {
        heading: 'Children',
        body: [
          'For a child or a young person under 18, a parent or guardian creates the account and manages it, with their own email address. For the child, a first name is enough. When the account is created by email in Kids mode, the app asks for the parent’s consent and we keep the date of that consent.',
          'In the app, Kids mode shows only courses made for children. It turns off the league, referrals and usage measurement. The child’s name does not appear on any leaderboard.',
          'In this mode, a question for parents appears before opening an external page, sharing a certificate, signing out, deleting the account or leaving the mode.',
          'This setting applies to one phone only: on another phone, it must be turned on again. The website has no Kids mode.',
          `A parent or guardian can ask to see, correct or delete their child’s data by writing to ${CONTACT_EMAIL} from the account’s email address. They can also delete the account in the app.`,
        ],
      },
      {
        heading: 'Retention and deletion',
        body: [
          'We keep your data as long as your account exists.',
          'You can delete your account in the app: Profile > “Delete my account”. You can also ask by email. All the steps are on the [Delete my account](/delete-account) page.',
          'Deletion also erases your certificates: they can no longer be verified online.',
          'In the list of an organization you joined, your name and email address are replaced with “Compte supprimé” (deleted account); the line keeps the progress, the number of certificates and the date of last activity. Your training attestations, which are not linked to the account, stay: we erase them if you ask. Database backups are erased after 7 days.',
        ],
      },
      {
        heading: 'Your rights and contact',
        body: [
          'You can ask to see, correct or delete your data, or object to some uses. In the app, you can correct your name, country and gender yourself: Profile > “Edit my profile”.',
          `For any question or request: ${CONTACT_EMAIL}. We handle every request within 30 days.`,
          'You can also contact the data protection authority of your country. In Niger, it is the Haute Autorité de Protection des Données à caractère Personnel (HAPDP).',
          'If this policy changes, the new date is shown at the top of this page.',
        ],
      },
    ],
  },
  ha: {
    title: 'Manufar Sirri',
    updated: 'An sabunta: 31 ga Disamba 2026',
    intro:
      'Wannan manufar ta shafi shafin yanar gizo da manhajar waya ta Karatou Academy. Tana bayyana bayanan da muke tarawa, dalilin tarawa, da haƙƙoƙinku. A taƙaice: babu talla, ba ma sayar da bayanai, kuma kuna iya goge asusunku a kowane lokaci.',
    sections: [
      {
        heading: 'Asusunku',
        body: [
          'Don ƙirƙirar asusu, muna buƙatar sunanku, adireshin imel ɗinku, kalmar sirri da ƙasarku. Bayyana jinsi ba dole ba ne. Muna kuma ajiye harshen da kuka zaɓa.',
          'Supabase Auth, wato sabis ɗinmu na shiga, shi ne yake kula da kalmar sirrinku. Ana ajiye ta a cikin tsari mai kariya: ba za mu iya karanta ta ba.',
          'Idan kun shiga da Google ko Apple, a inda ake ba da wannan zaɓi, muna samun sunanku da adireshin imel.',
        ],
      },
      {
        heading: 'Karatunku',
        body: [
          'Muna adana abin da yake taimakawa wajen bin ci gabanku: darussa, amsoshin tambayoyi da atisaye, XP, mataki, jerin kwanaki, buri, lambobin yabo, bita da hanyoyin koyo da kuke bi.',
          'Muna kuma ajiye zaɓinku na farko (manufa, mataki, lokacin da kuka fi so), lokacin tunatarwa da yankin lokacinku. Suna taimakawa wajen daidaita manhajar da ƙidaya kwanaki yadda ya kamata.',
          'Abin da kuke rubutawa a tambayoyin tunani yana zama a wayarku ko a burauzarku. Ba ma karɓar sa.',
        ],
      },
      {
        heading: 'Dalilin amfani da bayanan',
        body: [
          'Bayananku suna taimakawa wajen ƙirƙira da kare asusunku, ba ku darussa, bin ci gabanku, ba ku takardun shaida, da taimaka muku idan kun rubuto mana.',
          'Ƙasa da jinsi suna kuma taimakawa wajen wallafa alƙaluma na gaba ɗaya, kamar yawan masu koyo a kowace ƙasa. Babu sunan kowa a cikin waɗannan alƙaluman.',
          'Sanarwa da wasiƙar labarai suna dogara da yardarku. Kuna iya janye yardar a duk lokacin da kuke so.',
          "Ma'aikatan Karatou Academy za su iya duba waɗannan bayanai don tafiyar da sabis ɗin.",
        ],
      },
      {
        heading: 'Jerin gwanaye na mako',
        body: [
          'A manhaja, bayan wasu darussa, kuna shiga gasa: rukunin masu koyo da ake jera su bisa XP na mako. Sauran membobin rukunin suna ganin sunanku na farko, harafin farko na sunanku na ƙarshe, ƙasarku, hotonku idan akwai, da XP ɗinku na makon.',
          'Idan kuna cikin wata ƙungiya, membobinta suna ganin waɗannan bayanan a jerin gwanaye na ƙungiyar.',
          'Kuna iya fita daga jerin: Bayanan kai > Saituna > “Ɓoye ni daga jerin gwanaye”. Bayan haka, layi marar suna ne kawai zai rage (“Ɗalibi”) tare da XP.',
        ],
      },
      {
        heading: 'Takardun shaida da shaidun horo',
        body: [
          'Idan kun gama wani kwas, ana ƙirƙirar takardar shaida da sunanku. Duk wanda yake da hanyar haɗinta, lambar QR ko lambar takardar zai iya buɗe shafinta na tabbatarwa. Shafin yana nuna sunanku, sunan kwas, ranar bayarwa, ranar ƙarewa da matsayin takardar.',
          'Shaidun horo da muke bayarwa bayan horo daban suke: ba su da alaƙa da asusu. Shafinsu na tabbatarwa yana nuna sunan mahalarci, ranaku da matsayin shaidar. Don shirya su, muna karɓar jerin mahalarta: suna, da adireshin imel da lambar waya idan suna ciki.',
        ],
      },
      {
        heading: 'Ƙungiyoyin haɗin gwiwa da tallafin karatu',
        body: [
          'Idan kun yi amfani da lambar tallafin karatu, ko wata ƙungiya ta saka ku a jerinta, ƙungiyar tana samun sunanku da adireshin imel ɗinku. Tana kuma ganin ci gabanku, sakamakonku, takardun shaidarku da ranar da kuka yi amfani da sabis ɗin ta ƙarshe.',
          'Idan ba haka ba, babu wata ƙungiyar haɗin gwiwa da ke ganin bayananku.',
        ],
      },
      {
        heading: 'Gayyatar aboki',
        body: [
          'Kuna iya raba lambarku ta gayyata da abokanku. Idan wani ya yi amfani da ita, muna ajiye alaƙar da ke tsakanin asusun biyu don ba da XP ɗin da aka yi alkawari. Kuna ganin yawan waɗanda kuka gayyata kawai, ba sunayensu ba.',
        ],
      },
      {
        heading: 'Sanarwa',
        body: [
          'Manhajar tana aika sanarwa ne kawai idan kun amince a wayarku. A lokacin, muna ajiye lambar fasaha ta sanarwa, irin wayar (iPhone ko Android) da harshenku. Saƙonnin suna bi ta Expo, sannan ta Apple ko Google.',
          'Kuna iya kashe su a Bayanan kai > Tunatarwa, ko a saitunan wayar. Ana cire lambar sanarwar idan kun fita daga asusunku. Tunatarwa ta kullum kuwa, wayarku ce take aika ta.',
        ],
      },
      {
        heading: 'Auna amfani da manhaja da rahotannin kuskure',
        body: [
          'A manhaja, PostHog, wanda sabarsa take a Tarayyar Turai, yana taimaka mana mu fahimci abin da ake amfani da shi: misali, darasin da aka fara ko aka gama. Waɗannan bayanan suna ɗauke da lambar bazata. Ba su ƙunshi sunanku ko adireshin imel ɗinku ba. PostHog yana kuma samun irin wayar da kimanin wurin da kuke, wanda ake ganowa daga adireshin IP.',
          'Idan manhajar ko shafin yanar gizon ya sami matsala, Sentry yana iya karɓar rahoton fasaha: irin na\'urar, sigar tsarinta da ta manhajar ko burauzar, da kuskuren da ya faru. Rahoton ba ya ƙunshe da sunanku ko adireshin imel ɗinku.',
          'A shafin yanar gizo, Replit, inda aka ajiye shafin, zai iya ƙidaya ziyara da wasu ayyuka, kamar buɗe asusu ko sauke takardar shaida, ba tare da sunanku ko adireshin imel ɗinku ba.',
          'A yanayin yara (“Yanayin Kids” a manhaja), ba a auna amfani. Rahotannin kuskure ne kawai suke ci gaba.',
        ],
      },
      {
        heading: 'Bidiyon YouTube',
        body: [
          "Ana kunna bidiyon darussa ta sabis ɗin API na YouTube, mallakar Google. Idan bidiyo ya buɗe, Google yana samun adireshin IP ɗinku da bayanai game da na'urarku. Manufar sirri ta Google ce take aiki: https://policies.google.com/privacy.",
          'A manhaja, ba a ɗauko komai daga YouTube sai kun buɗe bidiyo. A lokacin, shafin da ke nuna bidiyon yana a GitHub. A shafin yanar gizo, bidiyon yana buɗewa da zarar kun shiga shafi ko sashe mai bidiyo.',
        ],
      },
      {
        heading: 'Wasiƙar labarai',
        body: [
          `Idan kun yi rajista don wasiƙar labarai, muna ajiye adireshin imel ɗinku, da sunanku da lambar wayarku idan kun ba da su. Bayan wani horo, muna iya yi muku rajista idan kun yarda. Goge asusunku yana dakatar da rajistar da aka yi da adireshi iri ɗaya. In ba haka ba, don dakatar da ita, ku rubuto zuwa ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'Kamfanonin da muke aiki da su',
        body: [
          "Muna aiki da kamfanonin da ke ƙasa. Kamar kowane sabis na intanet, suna samun adireshin IP na na'urarku.",
          'Ana ɓoye bayanai yayin aikawa. Dokokin shiga suna hana mai koyo karanta bayanan sirri na wani mai koyo.',
        ],
        list: [
          'Supabase: shiga, rumbun bayanai da imel na asusu (tabbatarwa, kalmar sirri da aka manta). Ana ajiye bayanan a Tarayyar Turai, yankin Paris.',
          'Replit: wurin da aka ajiye shafin yanar gizo.',
          'Expo: aika sanarwa da sabunta manhaja.',
          'Apple da Google: rarraba manhaja da isar da sanarwa.',
          'PostHog da Sentry: auna amfani da manhaja da rahotannin kuskure.',
          'YouTube (Google) da GitHub: nuna bidiyo.',
        ],
      },
      {
        heading: 'Abin da ba ma yi',
        body: [
          'Ba ma nuna talla. Ba ma sayar da bayananku. Ba ma karɓar bayanan biyan kuɗi.',
          'Ba ma amfani da kukis na talla. Burauzarku ko wayarku tana ajiye abin da sabis ɗin yake buƙata kawai: shigarku, harshenku, darussan da kuka sauke da abin da yake jiran aikawa.',
        ],
      },
      {
        heading: 'Yara',
        body: [
          'Idan mai koyo yaro ne ko bai kai shekara 18 ba, mahaifi ko mai kula ne yake ƙirƙirar asusun kuma yake kula da shi, da nasa adireshin imel. Ga yaro, suna na farko ya isa. Idan an ƙirƙiri asusun ta imel a yanayin yara, manhajar tana neman yardar mahaifi, kuma muna ajiye ranar wannan yardar.',
          'A manhaja, yanayin yara (“Yanayin Kids”) yana nuna darussan yara kawai. Yana kashe gasa, gayyata da auna amfani. Sunan yaron ba ya bayyana a kowane jerin gwanaye.',
          'A wannan yanayin, ana yi wa iyaye tambaya kafin a buɗe shafin waje, raba takardar shaida, fita daga asusu, goge asusu ko fita daga yanayin.',
          'Wannan saitin na waya ɗaya ne kawai: a wata waya, sai an sake kunna shi. Shafin yanar gizo ba shi da yanayin yara.',
          `Mahaifi ko mai kula zai iya neman ganin bayanan yaronsa, gyara su ko goge su: ya rubuto zuwa ${CONTACT_EMAIL} daga adireshin imel ɗin asusun. Zai kuma iya goge asusun a cikin manhaja.`,
        ],
      },
      {
        heading: 'Tsawon ajiya da gogewa',
        body: [
          'Muna ajiye bayananku muddin asusunku yana nan.',
          'Kuna iya goge asusunku a manhaja: Bayanan kai > “Goge asusuna”. Kuna kuma iya neman haka ta imel. Duk matakan suna shafin [Goge asusuna](/delete-account).',
          'Goge asusu yana goge takardun shaidarku kuma: ba za a ƙara iya tabbatar da su a intanet ba.',
          'A jerin ƙungiyar da kuka shiga, ana maye gurbin sunanku da adireshin imel ɗinku da “Compte supprimé” (asusun da aka goge); layin yana ajiye ci gaba, yawan takardun shaida da ranar amfani ta ƙarshe. Shaidun horonku, waɗanda ba su da alaƙa da asusun, suna kasancewa: muna goge su idan kun nema. Kwafin ajiyar rumbun bayanai yana gogewa bayan kwana 7.',
        ],
      },
      {
        heading: 'Haƙƙoƙinku da tuntuɓa',
        body: [
          'Kuna iya neman ganin bayananku, gyara su, goge su, ko ƙin wasu amfani da su. A manhaja, kuna iya gyara sunanku, ƙasarku da jinsinku da kanku: Bayanan kai > “Gyara bayanan kaina”.',
          `Don kowace tambaya ko buƙata: ${CONTACT_EMAIL}. Muna aiwatar da kowace buƙata cikin kwana 30.`,
          'Kuna kuma iya kai ƙara wurin hukumar kare bayanan sirri ta ƙasarku. A Nijar, ita ce Haute Autorité de Protection des Données à caractère Personnel (HAPDP).',
          'Idan wannan manufar ta canza, za a nuna sabuwar ranar a saman wannan shafin.',
        ],
      },
    ],
  },
};

export const termsOfService: Record<Language, LegalDoc> = {
  fr: {
    title: "Conditions d'utilisation",
    updated: 'Mise à jour : 31 décembre 2026',
    intro:
      "Ces conditions s'appliquent au site et à l'application mobile Karatou Academy. En les utilisant, vous acceptez les conditions suivantes. Merci de les lire attentivement.",
    sections: [
      {
        heading: 'Acceptation',
        body: [
          "L'utilisation du site ou de l'application implique l'acceptation de ces conditions. Si vous n'êtes pas d'accord, n'utilisez pas le service.",
          'Ces conditions peuvent changer. La date en haut de cette page indique la dernière version.',
        ],
      },
      {
        heading: "Âge et comptes d'enfants",
        body: [
          'Si vous avez moins de 18 ans, un parent ou un tuteur doit créer votre compte et en rester responsable.',
          "Le parent ou le tuteur utilise sa propre adresse e-mail, donne son accord et surveille l'utilisation du compte. Dans l'app, nous conseillons le mode Enfant (« Mode Kids »), qui montre seulement les cours pour enfants.",
        ],
      },
      {
        heading: 'Comptes et sécurité',
        body: [
          'Vous êtes responsable de la confidentialité de vos identifiants et de toute activité sur votre compte. Utilisez un mot de passe robuste et signalez tout accès non autorisé.',
          "Le même compte sert sur le site et dans l'app. Vous pouvez le supprimer à tout moment : [Supprimer mon compte](/delete-account).",
        ],
      },
      {
        heading: 'Utilisation acceptable',
        body: [
          "Vous vous engagez à ne pas détourner la plateforme, à ne pas tenter d'accéder à des données d'autres utilisateurs, et à respecter les lois applicables.",
        ],
      },
      {
        heading: 'Application mobile',
        body: [
          "L'app est distribuée par l'App Store (Apple) et Google Play. Leurs propres conditions s'appliquent au téléchargement.",
          'Vous pouvez télécharger des leçons et les suivre sans connexion. Le reste demande Internet : les frais de connexion sont à votre charge.',
          "Nous pouvons mettre l'app à jour pour corriger ou améliorer le service.",
        ],
      },
      {
        heading: 'Vidéos YouTube',
        body: [
          "Les vidéos des cours sont diffusées par YouTube. En les regardant, vous acceptez aussi les conditions d'utilisation de YouTube : https://www.youtube.com/t/terms.",
        ],
      },
      {
        heading: 'Certificats et attestations',
        body: [
          "Les certificats sont émis après validation d'un module et sont vérifiables publiquement par leur identifiant. Un certificat est valable un an. Il peut être révoqué en cas de fraude ou d'erreur.",
          "Un certificat ou une attestation Karatou Academy montre que vous avez suivi un cours ou une formation. Ce n'est pas un diplôme d'État.",
        ],
      },
      {
        heading: 'Propriété intellectuelle',
        body: [
          'Les contenus de cours restent la propriété de Karatou Academy ou de ses partenaires. Ils sont fournis pour votre apprentissage personnel.',
        ],
      },
      {
        heading: 'Responsabilité et contact',
        body: [
          "Le service est fourni « en l'état ». Dans les limites permises par la loi, Karatou Academy ne saurait être tenue responsable des dommages indirects.",
          `Contact : ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  en: {
    title: 'Terms of Service',
    updated: 'Last updated: December 31, 2026',
    intro:
      'These terms apply to the Karatou Academy website and mobile app. By using them, you agree to the following terms. Please read them carefully.',
    sections: [
      {
        heading: 'Acceptance',
        body: [
          'Using the website or the app means you accept these terms. If you do not agree, do not use the service.',
          'These terms may change. The date at the top of this page shows the latest version.',
        ],
      },
      {
        heading: 'Age and children’s accounts',
        body: [
          'If you are under 18, a parent or guardian must create your account and remain responsible for it.',
          'The parent or guardian uses their own email address, gives their consent and watches over how the account is used. In the app, we recommend Kids mode, which shows only courses made for children.',
        ],
      },
      {
        heading: 'Accounts and security',
        body: [
          'You are responsible for keeping your credentials confidential and for all activity on your account. Use a strong password and report any unauthorized access.',
          'The same account works on the website and in the app. You can delete it at any time: [Delete my account](/delete-account).',
        ],
      },
      {
        heading: 'Acceptable use',
        body: [
          'You agree not to misuse the platform, not to attempt to access other users’ data, and to comply with applicable laws.',
        ],
      },
      {
        heading: 'Mobile app',
        body: [
          'The app is distributed by the App Store (Apple) and Google Play. Their own terms apply to the download.',
          'You can download lessons and take them without a connection. Everything else needs the internet: connection costs are yours to pay.',
          'We may update the app to fix or improve the service.',
        ],
      },
      {
        heading: 'YouTube videos',
        body: [
          'Course videos are delivered by YouTube. By watching them, you also agree to the YouTube Terms of Service: https://www.youtube.com/t/terms.',
        ],
      },
      {
        heading: 'Certificates and attestations',
        body: [
          'Certificates are issued after completing a module and are publicly verifiable by their identifier. A certificate is valid for one year. It may be revoked in case of fraud or error.',
          'A Karatou Academy certificate or attestation shows that you followed a course or a training session. It is not a state diploma.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'Course content remains the property of Karatou Academy or its partners. It is provided for your personal learning.',
        ],
      },
      {
        heading: 'Liability and contact',
        body: [
          'The service is provided “as is”. To the extent permitted by law, Karatou Academy is not liable for indirect damages.',
          `Contact: ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
  ha: {
    title: 'Sharuɗɗan Amfani',
    updated: 'An sabunta: 31 ga Disamba 2026',
    intro:
      'Waɗannan sharuɗɗa sun shafi shafin yanar gizo da manhajar waya ta Karatou Academy. Idan kuna amfani da su, kun yarda da sharuɗɗan da ke ƙasa. Da fatan za ku karanta su sosai.',
    sections: [
      {
        heading: 'Amincewa',
        body: [
          'Amfani da shafin ko manhajar yana nufin kun amince da waɗannan sharuɗɗa. Idan ba ku amince ba, kada ku yi amfani da sabis ɗin.',
          'Sharuɗɗan za su iya canzawa. Ranar da ke saman wannan shafin tana nuna sabuwar sigar.',
        ],
      },
      {
        heading: 'Shekaru da asusun yara',
        body: [
          'Idan ba ku kai shekara 18 ba, dole mahaifi ko mai kula ya ƙirƙiri asusunku kuma ya ci gaba da ɗaukar alhakinsa.',
          'Mahaifi ko mai kula yana amfani da nasa adireshin imel, yana ba da yardarsa kuma yana lura da yadda ake amfani da asusun. A manhaja, muna ba da shawarar yanayin yara (“Yanayin Kids”), wanda yake nuna darussan yara kawai.',
        ],
      },
      {
        heading: 'Asusu da tsaro',
        body: [
          'Ku ne kuke da alhakin kiyaye sirrin bayanan shigarku da duk abin da aka yi a asusunku. Ku yi amfani da kalmar sirri mai ƙarfi, kuma ku sanar da mu idan wani ya shiga ba tare da izini ba.',
          'Asusu ɗaya ne a shafin da a manhaja. Kuna iya goge shi a kowane lokaci: [Goge asusuna](/delete-account).',
        ],
      },
      {
        heading: 'Amfani da ya dace',
        body: [
          'Kun yarda ba za ku yi amfani da dandalin ta hanyar da ba ta dace ba, ba za ku yi ƙoƙarin shiga bayanan wasu masu amfani ba, kuma za ku bi dokokin da suka dace.',
        ],
      },
      {
        heading: 'Manhajar waya',
        body: [
          'Ana samun manhajar a App Store (Apple) da Google Play. Nasu sharuɗɗan ne suke aiki lokacin saukewa.',
          'Kuna iya sauke darussa ku yi su ba tare da intanet ba. Sauran ayyuka suna buƙatar intanet: kuɗin intanet yana kanku.',
          'Za mu iya sabunta manhajar don gyara ko inganta sabis ɗin.',
        ],
      },
      {
        heading: 'Bidiyon YouTube',
        body: [
          'Ana nuna bidiyon darussa ta YouTube. Idan kuna kallon su, kun amince kuma da sharuɗɗan amfani na YouTube: https://www.youtube.com/t/terms.',
        ],
      },
      {
        heading: 'Takardun shaida da shaidun horo',
        body: [
          'Ana ba da takardar shaida bayan kammala kwas, kuma kowa zai iya tabbatar da ita ta lambarta. Tana aiki har tsawon shekara ɗaya. Ana iya soke ta idan an sami zamba ko kuskure.',
          'Takardar shaida ko shaidar horo ta Karatou Academy tana nuna cewa kun bi wani kwas ko horo. Ba diflomar gwamnati ba ce.',
        ],
      },
      {
        heading: 'Haƙƙin mallaka',
        body: [
          'Abubuwan da ke cikin darussa mallakar Karatou Academy ne ko abokan haɗin gwiwarta. Ana ba ku su don karatunku na kanku.',
        ],
      },
      {
        heading: 'Alhaki da tuntuɓa',
        body: [
          'Ana ba da sabis ɗin “yadda yake”. A iyakar da doka ta yarda, Karatou Academy ba ta da alhakin asarar da ba ta kai tsaye ba.',
          `Tuntuɓa: ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
};
