import { Language } from './translations';
import { CONTACT_EMAIL, LegalDoc } from './legalContent';

// Pages demandées par l'App Store et Google Play : /delete-account et /support.
// Les libellés entre guillemets sont ceux de l'app mobile (src/i18n/locales dans le
// dépôt mobile) : à corriger ici si un bouton change de nom là-bas.

/** Lien e-mail à l'objet déjà rempli. */
const mailto = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

const VERIFY_URL = 'https://verify.karatou.academy/verify';
const FORGOT_PASSWORD_URL = 'https://course.karatou.academy/forgot-password';

export const deleteAccountPage: Record<Language, LegalDoc> = {
  fr: {
    title: 'Supprimer votre compte Karatou Academy',
    updated: 'Mise à jour : 31 décembre 2026',
    intro:
      "Cette page concerne l'application mobile Karatou Academy et son site : c'est le même compte. Il y a deux façons de le supprimer. Vous n'avez pas besoin de vous connecter pour nous écrire.",
    sections: [
      {
        heading: "Dans l'application mobile",
        body: [
          "C'est le plus rapide : le compte est supprimé tout de suite. Il faut une connexion Internet.",
          "En mode Enfant (« Mode Kids »), une question réservée aux parents s'affiche avant l'étape 4.",
        ],
        numbered: true,
        list: [
          "Ouvrez l'app Karatou Academy et connectez-vous.",
          "Touchez l'onglet « Profil ».",
          'Tout en bas, touchez « Supprimer mon compte ».',
          'Écrivez « SUPPRIMER » pour confirmer.',
          'Touchez « Supprimer définitivement ».',
        ],
      },
      {
        heading: "Par e-mail, sans l'application",
        body: [
          `Écrivez à ${CONTACT_EMAIL} depuis l'adresse e-mail de votre compte. N'envoyez jamais votre mot de passe. Votre demande est traitée sous 30 jours.`,
          "Utilisez aussi l'e-mail si votre compte gère une organisation (l'app ne peut pas le supprimer), ou si vous voulez effacer seulement une partie de vos données. Pour le compte d'un enfant, c'est le parent ou le tuteur qui écrit.",
        ],
        action: {
          label: 'Écrire pour supprimer mon compte',
          href: mailto('Suppression de mon compte Karatou Academy'),
        },
      },
      {
        heading: 'Ce qui est supprimé',
        body: [
          'La suppression est définitive. Si vous voulez garder une copie de vos certificats, téléchargez-les avant.',
        ],
        list: [
          'Votre profil : nom, adresse e-mail, mot de passe, pays, genre et langue.',
          'Votre apprentissage : leçons, réponses aux quiz, XP, niveau, séries, objectifs, badges, révisions et parcours suivis.',
          'Votre place dans la ligue et les classements.',
          'Vos certificats : leur lien et leur QR code de vérification ne fonctionnent plus.',
          'Vos parrainages, vos demandes d\'alerte sur un cours et le jeton de notification de votre téléphone.',
          "Votre inscription à la lettre d'information, si elle utilise la même adresse e-mail.",
        ],
      },
      {
        heading: 'Ce qui est conservé, et combien de temps',
        body: [
          'Ces données ne sont pas effacées en même temps que le compte. Vos attestations de formation portent votre nom : demandez leur effacement dans votre e-mail.',
        ],
        list: [
          "Sauvegardes et journaux techniques de la base de données : 7 jours, puis ils s'effacent d'eux-mêmes.",
          "Liste d'une organisation que vous avez rejointe, par exemple avec un code de bourse : votre nom et votre adresse e-mail en sont effacés. Il y reste une ligne « Compte supprimé » avec la progression, le nombre de certificats et la date de dernière activité.",
          "Attestations remises après une formation : elles ne sont pas liées au compte et restent vérifiables jusqu'à votre demande d'effacement.",
          "Lettre d'information reçue à une autre adresse : l'inscription continue jusqu'à votre demande d'arrêt.",
          "Mesures d'audience, rapports d'erreur et compteurs techniques : ils ne contiennent ni votre nom ni votre adresse e-mail.",
        ],
      },
    ],
  },
  en: {
    title: 'Delete your Karatou Academy account',
    updated: 'Last updated: December 31, 2026',
    intro:
      'This page is about the Karatou Academy mobile app and its website: they share the same account. There are two ways to delete it. You do not need to sign in to write to us.',
    sections: [
      {
        heading: 'In the mobile app',
        body: [
          'This is the fastest way: the account is deleted right away. You need an internet connection.',
          'In Kids mode, a question for parents appears before step 4.',
        ],
        numbered: true,
        list: [
          'Open the Karatou Academy app and sign in.',
          'Tap the “Profile” tab.',
          'At the very bottom, tap “Delete my account”.',
          'Type “DELETE” to confirm.',
          'Tap “Delete permanently”.',
        ],
      },
      {
        heading: 'By email, without the app',
        body: [
          `Write to ${CONTACT_EMAIL} from your account’s email address. Never send your password. Your request is handled within 30 days.`,
          'Also use email if your account manages an organization (the app cannot delete it), or if you only want to erase part of your data. For a child’s account, the parent or guardian writes to us.',
        ],
        action: {
          label: 'Write to delete my account',
          href: mailto('Delete my Karatou Academy account'),
        },
      },
      {
        heading: 'What is deleted',
        body: ['Deletion is permanent. If you want to keep a copy of your certificates, download them first.'],
        list: [
          'Your profile: name, email address, password, country, gender and language.',
          'Your learning: lessons, quiz answers, XP, level, streaks, goals, badges, reviews and the tracks you follow.',
          'Your place in the league and on leaderboards.',
          'Your certificates: their verification link and QR code stop working.',
          'Your referrals, your course alert requests and your phone’s notification token.',
          'Your newsletter subscription, if it uses the same email address.',
        ],
      },
      {
        heading: 'What is kept, and for how long',
        body: ['This data is not erased together with the account. Your training attestations carry your name: ask for their erasure in your email.'],
        list: [
          'Database backups and technical logs: 7 days, then they are erased automatically.',
          'List of an organization you joined, for example with a scholarship code: your name and email address are erased from it. A “Compte supprimé” (deleted account) line stays, with the progress, the number of certificates and the date of last activity.',
          'Attestations given after a training session: they are not linked to the account and can be verified until you ask us to erase them.',
          'Newsletter received at another address: the subscription continues until you ask us to stop it.',
          'Usage measurements, error reports and technical counters: they contain neither your name nor your email address.',
        ],
      },
    ],
  },
  ha: {
    title: 'Goge asusunku na Karatou Academy',
    updated: 'An sabunta: 31 ga Disamba 2026',
    intro:
      'Wannan shafin ya shafi manhajar waya ta Karatou Academy da shafinta na yanar gizo: asusu ɗaya ne. Akwai hanyoyi biyu na goge shi. Ba sai kun shiga asusunku ba kafin ku rubuto mana.',
    sections: [
      {
        heading: 'A cikin manhajar waya',
        body: [
          'Wannan ce hanya mafi sauri: ana goge asusun nan take. Tana buƙatar intanet.',
          'A yanayin yara (“Yanayin Kids”), ana yi wa iyaye tambaya kafin mataki na 4.',
        ],
        numbered: true,
        list: [
          'Ku buɗe manhajar Karatou Academy ku shiga asusunku.',
          'Ku taɓa shafin “Bayanan kai”.',
          'A can ƙasa, ku taɓa “Goge asusuna”.',
          'Ku rubuta “GOGE” don tabbatarwa.',
          'Ku taɓa “Goge har abada”.',
        ],
      },
      {
        heading: 'Ta imel, ba tare da manhajar ba',
        body: [
          `Ku rubuto zuwa ${CONTACT_EMAIL} daga adireshin imel ɗin asusunku. Kada ku taɓa aiko da kalmar sirrinku. Ana aiwatar da buƙatarku cikin kwana 30.`,
          'Ku yi amfani da imel kuma idan asusunku yana kula da wata ƙungiya (manhajar ba za ta iya goge shi ba), ko idan kuna son a goge wani ɓangare na bayananku kawai. Don asusun yaro, mahaifi ko mai kula ne yake rubutowa.',
        ],
        action: {
          label: 'Ku rubuto don goge asusunku',
          href: mailto('Goge asusuna na Karatou Academy'),
        },
      },
      {
        heading: 'Abin da ake gogewa',
        body: [
          'Gogewar ta har abada ce. Idan kuna son riƙe kwafin takardun shaidarku, ku sauke su tukuna.',
        ],
        list: [
          'Bayananku: suna, adireshin imel, kalmar sirri, ƙasa, jinsi da harshe.',
          'Karatunku: darussa, amsoshin tambayoyi, XP, mataki, jerin kwanaki, buri, lambobin yabo, bita da hanyoyin koyo da kuke bi.',
          'Matsayinku a gasa da jerin gwanaye.',
          'Takardun shaidarku: hanyar haɗinsu da lambar QR ta tabbatarwa ba za su ƙara aiki ba.',
          'Gayyatarku, buƙatunku na a sanar da ku game da wani kwas, da lambar sanarwa ta wayarku.',
          'Rajistarku ta wasiƙar labarai, idan tana amfani da adireshin imel iri ɗaya.',
        ],
      },
      {
        heading: 'Abin da ake ajiyewa, da tsawon lokacinsa',
        body: [
          'Ba a goge waɗannan bayanan tare da asusun. Shaidun horonku suna ɗauke da sunanku: ku nemi a goge su a cikin imel ɗinku.',
        ],
        list: [
          'Kwafin ajiya da bayanan fasaha na rumbun bayanai: kwana 7, sannan su goge da kansu.',
          'Jerin ƙungiyar da kuka shiga, misali da lambar tallafin karatu: ana goge sunanku da adireshin imel ɗinku daga ciki. Layin “Compte supprimé” (asusun da aka goge) ne kawai yake kasancewa, tare da ci gaba, yawan takardun shaida da ranar amfani ta ƙarshe.',
          'Shaidun horo da aka bayar bayan horo: ba su da alaƙa da asusun, kuma ana iya tabbatar da su har sai kun nemi a goge su.',
          'Wasiƙar labarai da ake aikawa zuwa wani adireshi daban: rajistar tana ci gaba har sai kun nemi a dakatar da ita.',
          'Bayanan auna amfani, rahotannin kuskure da ƙididdigar fasaha: ba su ƙunshi sunanku ko adireshin imel ɗinku ba.',
        ],
      },
    ],
  },
};

export const supportPage: Record<Language, LegalDoc> = {
  fr: {
    title: 'Aide et contact',
    updated: 'Mise à jour : 31 décembre 2026',
    intro:
      "Une question sur l'application mobile ou le site Karatou Academy ? Écrivez-nous, ou lisez les réponses aux questions les plus fréquentes.",
    sections: [
      {
        heading: 'Nous contacter',
        body: [
          `Écrivez à ${CONTACT_EMAIL}. Dites-nous quel téléphone vous utilisez et ce que vous voyez à l'écran. N'envoyez jamais votre mot de passe.`,
          "Dans l'app, le même contact se trouve dans Profil > Paramètres > « Nous écrire ».",
        ],
        action: { label: "Écrire à l'équipe", href: mailto('Aide Karatou Academy') },
      },
      {
        heading: "J'ai oublié mon mot de passe",
        body: [
          "Sur l'écran de connexion de l'app, touchez « Mot de passe oublié ? ». Entrez votre adresse e-mail, puis touchez « Envoyer le lien ».",
          'Ouvrez le lien reçu sur le même téléphone et choisissez un nouveau mot de passe. Le lien ne sert qu\'une fois : s\'il ne marche plus, demandez-en un nouveau.',
          `Vous lisez vos e-mails sur un autre appareil ? Demandez le lien depuis cet appareil : ${FORGOT_PASSWORD_URL}.`,
        ],
      },
      {
        heading: "Je n'ai pas reçu l'e-mail de confirmation",
        body: [
          "Regardez d'abord dans les courriers indésirables. Vérifiez aussi que votre adresse e-mail est bien écrite.",
          "Dans l'app, touchez « Renvoyer l'e-mail ». Ce bouton est sur l'écran « Vérifie ta boîte mail ». Il apparaît aussi si vous essayez de vous connecter avant d'avoir confirmé votre adresse. Attendez une minute entre deux envois.",
          'Ouvrez le lien reçu sur le même téléphone, puis connectez-vous.',
        ],
      },
      {
        heading: 'Ma leçon est « En attente de synchronisation »',
        body: [
          'Votre leçon est gardée sur le téléphone. Elle est envoyée toute seule quand la connexion revient.',
          "Pour l'envoyer tout de suite, touchez « Réessayer maintenant » dans Accueil ou Profil. Quand tout est envoyé, le profil affiche « Tout est synchronisé ».",
          "Ne désinstallez pas l'app avant l'envoi : la leçon serait perdue. Si l'app indique qu'une leçon n'a pas pu être enregistrée, refaites-la pour qu'elle compte.",
        ],
      },
      {
        heading: 'Comment suivre les leçons sans connexion ?',
        body: [
          "Quand vous avez Internet, ouvrez un module dans l'app, touchez une leçon, puis « Télécharger le module ». Les leçons s'ouvrent ensuite sans connexion.",
          'Les vidéos ne sont pas téléchargées : elles demandent toujours Internet.',
          'Pour voir ou effacer vos modules téléchargés : Profil > « Téléchargements ».',
        ],
      },
      {
        heading: 'Comment obtenir et faire vérifier un certificat ?',
        body: [
          'Terminez toutes les leçons du module et réussissez leurs quiz, avec une connexion pour envoyer vos résultats. Le certificat apparaît alors dans Profil > « Mes certificats ». Il est valable un an.',
          'Ouvrez le certificat pour le partager ou « Télécharger le PDF ».',
          `Pour le vérifier, il suffit de scanner son QR code, d'ouvrir son lien ou de saisir son identifiant sur ${VERIFY_URL}. Aucun compte n'est nécessaire.`,
        ],
      },
      {
        heading: 'À quoi sert le mode Enfant ?',
        body: [
          "Il s'appelle « Mode Kids » dans l'app. Il montre seulement les cours pour enfants. Il coupe la ligue, le parrainage et la mesure d'audience.",
          'Pour l\'activer : Profil > Paramètres > « Mode Kids » > « Activer le mode Kids ».',
          'Pour en sortir, touchez « Quitter le mode Kids » au même endroit : un adulte doit répondre à une question. Ce réglage vaut pour un seul téléphone.',
        ],
      },
      {
        heading: 'Compte et données personnelles',
        body: [
          'Pour effacer votre compte, suivez les étapes de la page [Supprimer mon compte](/delete-account). Pour savoir ce que nous faisons de vos données, lisez la [politique de confidentialité](/privacy).',
        ],
      },
    ],
  },
  en: {
    title: 'Help and contact',
    updated: 'Last updated: December 31, 2026',
    intro:
      'A question about the Karatou Academy mobile app or website? Write to us, or read the answers to the most common questions.',
    sections: [
      {
        heading: 'Contact us',
        body: [
          `Write to ${CONTACT_EMAIL}. Tell us which phone you use and what you see on the screen. Never send your password.`,
          'In the app, the same contact is in Profile > Settings > “Email us”.',
        ],
        action: { label: 'Write to the team', href: mailto('Karatou Academy help') },
      },
      {
        heading: 'I forgot my password',
        body: [
          'On the app’s sign-in screen, tap “Forgot password?”. Enter your email address, then tap “Send the link”.',
          'Open the link you receive on the same phone and choose a new password. The link works only once: if it no longer works, ask for a new one.',
          `Do you read your email on another device? Ask for the link from that device: ${FORGOT_PASSWORD_URL}.`,
        ],
      },
      {
        heading: 'I did not receive the confirmation email',
        body: [
          'First check your spam folder. Also check that your email address is spelled correctly.',
          'In the app, tap “Resend the email”. This button is on the “Check your inbox” screen. It also appears if you try to sign in before confirming your address. Wait one minute between two emails.',
          'Open the link you receive on the same phone, then sign in.',
        ],
      },
      {
        heading: 'My lesson is “Waiting to sync”',
        body: [
          'Your lesson is kept on the phone. It is sent automatically when the connection comes back.',
          'To send it right away, tap “Retry now” in Home or Profile. When everything has been sent, the profile shows “Everything is synced”.',
          'Do not uninstall the app before it is sent: the lesson would be lost. If the app says a lesson couldn’t be recorded, redo it so that it counts.',
        ],
      },
      {
        heading: 'How do I take lessons without a connection?',
        body: [
          'When you have internet, open a module in the app, tap a lesson, then “Download the module”. The lessons then open without a connection.',
          'Videos are not downloaded: they always need the internet.',
          'To see or delete your downloaded modules: Profile > “Downloads”.',
        ],
      },
      {
        heading: 'How do I get a certificate and have it verified?',
        body: [
          'Finish every lesson in the module and pass their quizzes, with a connection to send your results. The certificate then appears in Profile > “My certificates”. It is valid for one year.',
          'Open the certificate to share it or “Download PDF”.',
          `To verify it, scan its QR code, open its link or enter its identifier on ${VERIFY_URL}. No account is needed.`,
        ],
      },
      {
        heading: 'What is Kids mode for?',
        body: [
          'It shows only courses made for children. It turns off the league, referrals and usage measurement.',
          'To turn it on: Profile > Settings > “Kids mode” > “Turn on Kids mode”.',
          'To leave it, tap “Leave Kids mode” in the same place: an adult must answer a question. This setting applies to one phone only.',
        ],
      },
      {
        heading: 'Account and personal data',
        body: [
          'To erase your account, follow the steps on the [Delete my account](/delete-account) page. To know what we do with your data, read the [privacy policy](/privacy).',
        ],
      },
    ],
  },
  ha: {
    title: 'Taimako da tuntuɓa',
    updated: 'An sabunta: 31 ga Disamba 2026',
    intro:
      'Kuna da tambaya game da manhajar waya ko shafin yanar gizo na Karatou Academy? Ku rubuto mana, ko ku karanta amsoshin tambayoyin da aka fi yi.',
    sections: [
      {
        heading: 'Ku tuntuɓe mu',
        body: [
          `Ku rubuto zuwa ${CONTACT_EMAIL}. Ku faɗa mana irin wayar da kuke amfani da ita da abin da kuke gani a allo. Kada ku taɓa aiko da kalmar sirrinku.`,
          'A manhaja, ana samun wannan hanyar tuntuɓa a Bayanan kai > Saituna > “Rubuto mana”.',
        ],
        action: { label: 'Ku rubuto wa ma\'aikatanmu', href: mailto('Taimako Karatou Academy') },
      },
      {
        heading: 'Na manta kalmar sirrina',
        body: [
          'A shafin shiga na manhaja, ku taɓa “Ka manta kalmar sirri?”. Ku shigar da adireshin imel ɗinku, sannan ku taɓa “Aika hanyar”.',
          'Ku buɗe hanyar da kuka samu a wannan wayar, ku zaɓi sabuwar kalmar sirri. Hanyar tana aiki sau ɗaya kawai: idan ta daina aiki, ku nemi sabuwa.',
          `Kuna karanta imel ɗinku a wata na'ura? Ku nemi hanyar daga waccan na'urar: ${FORGOT_PASSWORD_URL}.`,
        ],
      },
      {
        heading: 'Ban sami imel na tabbatarwa ba',
        body: [
          'Da farko, ku duba cikin saƙonnin banza. Ku kuma tabbatar kun rubuta adireshin imel ɗinku daidai.',
          'A manhaja, ku taɓa “Sake aika imel”. Wannan maɓallin yana shafin “Duba akwatin imel ɗinka”. Yana kuma bayyana idan kun yi ƙoƙarin shiga kafin ku tabbatar da adireshinku. Ku jira minti ɗaya kafin ku sake aikawa.',
          'Ku buɗe hanyar da kuka samu a wannan wayar, sannan ku shiga.',
        ],
      },
      {
        heading: 'Darasina “Ana jiran daidaitawa”',
        body: [
          'Darasinku yana ajiye a wayar. Ana aika shi da kansa idan intanet ta dawo.',
          'Don aika shi nan take, ku taɓa “Sake gwadawa yanzu” a Gida ko a Bayanan kai. Idan an aika komai, shafin Bayanan kai yana nuna “An daidaita komai”.',
          'Kada ku cire manhajar kafin a aika: za a rasa darasin. Idan manhajar ta ce ba a iya adana wani darasi ba, ku sake yinsa don a ƙirga shi.',
        ],
      },
      {
        heading: 'Yaya zan yi darussa ba tare da intanet ba?',
        body: [
          'Idan kuna da intanet, ku buɗe wani kwas a manhaja, ku taɓa darasi, sannan ku taɓa “Sauke wannan kwas”. Bayan haka, darussan suna buɗewa ba tare da intanet ba.',
          'Ba a sauke bidiyo: kullum suna buƙatar intanet.',
          'Don ganin kwasa-kwasan da kuka sauke ko goge su: Bayanan kai > “Abubuwan da aka sauke”.',
        ],
      },
      {
        heading: 'Yaya zan sami takardar shaida, kuma yaya ake tabbatar da ita?',
        body: [
          'Ku gama dukkan darussan kwas ɗin kuma ku ci tambayoyinsu, tare da intanet don aika sakamakonku. Sannan takardar shaidar ta bayyana a Bayanan kai > “Takardun shaidata”. Tana aiki har tsawon shekara ɗaya.',
          'Ku buɗe takardar shaidar don raba ta ko don “Sauke PDF”.',
          `Don tabbatar da ita, a duba lambar QR ɗinta, a buɗe hanyar haɗinta, ko a shigar da lambarta a ${VERIFY_URL}. Ba a buƙatar asusu.`,
        ],
      },
      {
        heading: 'Mene ne amfanin yanayin yara?',
        body: [
          'Sunansa “Yanayin Kids” a manhaja. Yana nuna darussan yara kawai. Yana kashe gasa, gayyata da auna amfani.',
          'Don kunna shi: Bayanan kai > Saituna > “Yanayin Kids” > “Kunna yanayin Kids”.',
          'Don fita, ku taɓa “Fita daga yanayin Kids” a wurin: dole babban mutum ya amsa tambaya. Wannan saitin na waya ɗaya ne kawai.',
        ],
      },
      {
        heading: 'Asusu da bayanan sirri',
        body: [
          'Don goge asusunku, ku bi matakan da ke shafin [Goge asusuna](/delete-account). Don sanin abin da muke yi da bayananku, ku karanta [manufar sirri](/privacy).',
        ],
      },
    ],
  },
};
