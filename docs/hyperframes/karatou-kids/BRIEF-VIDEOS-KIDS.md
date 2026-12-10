# Karatou Kids — brief de production vidéo HyperFrames (rendu SANS voix)

**À remettre tel quel à HyperFrames / Claude Code sur le poste de production.**
Ce document produit des vidéos **muettes, sous-titrées**, plus un **paquet voix** que
**Aminou** traite ensuite sur son Mac avec **Voice Studio**. **Aucune voix n'est générée sur le
poste de production** : pas de TTS, pas de `hyperframes tts`, pas de `<audio>` dans les compositions.

| | |
| --- | --- |
| Projet | Karatou Kids — espace jeunes 10–18 ans de Karatou Academy |
| Modules | `kids-securite-en-ligne` (10–14 ans) · `kids-ia-et-moi` (13–18 ans) |
| Vidéos | 6 leçons × 3 langues (FR, EN, HA) = 18 vidéos, ~2 min 30 chacune |
| Canvas | 1920 × 1080, 30 i/s |
| Charte | `docs/hyperframes/CONTEXTE-VIDEO.md` (fait foi), **sauf les dérogations « Kids » de la section 3** |
| Source du texte | les fichiers de leçons `src/data/lessons/kids-*/k*.ts` (champs `objective`, `content`, `example`, `practice`, `quiz`) |
| Rendu ici | MP4 **muet** + sous-titres incrustés + `.srt` + **paquet voix** (section 6) |
| Voix | **ailleurs** : Aminou, Voice Studio, Mac (section 7) |

---

## 0. Priorités pour la réunion UNICEF

Rendre **dans cet ordre** et s'arrêter quand le temps manque :

1. `ks1` FR : *Mes informations personnelles, je les garde pour moi* (épisode pilote, script complet en section 5)
2. `ks1` HA (même montage, textes haoussa)
3. `km2` FR : *Demander à l'IA de m'expliquer une leçon, pas de faire mes devoirs*
4. `ks2` FR, `ks3` FR, `km1` FR, `km3` FR
5. Toutes les versions EN, puis les versions HA restantes

Une vidéo pilote réussie (`ks1` FR) vaut mieux que six vidéos bâclées.

---

## 1. Les 6 épisodes

| Épisode | Module | Leçon | Titre FR | Personnage de l'exemple |
| --- | --- | --- | --- | --- |
| `ks1` | kids-securite-en-ligne | 1 | Mes informations personnelles, je les garde pour moi | Aïcha, 12 ans, Maradi (Niger) |
| `ks2` | kids-securite-en-ligne | 2 | Un inconnu me parle en ligne : je dis non, je bloque et j'en parle à un adulte | Moussa, 13 ans, Abidjan (Côte d'Ivoire) |
| `ks3` | kids-securite-en-ligne | 3 | Vrai ou faux ? Je vérifie avant de partager | Awa, 14 ans, Dakar (Sénégal) |
| `km1` | kids-ia-et-moi | 1 | L'IA est déjà dans mon téléphone | Ibrahim, 15 ans, Kano (Nigeria) |
| `km2` | kids-ia-et-moi | 2 | Demander à l'IA de m'expliquer une leçon, pas de faire mes devoirs | Fatouma, 16 ans, Bamako (Mali) |
| `km3` | kids-ia-et-moi | 3 | L'IA peut se tromper : je vérifie et je protège mes données | Wanjiru, 17 ans, Nakuru (Kenya) |

Les fichiers de leçons font foi pour les noms, les règles et les mots du glossaire. **Relire le
fichier de la leçon avant d'écrire son script** : les titres de sections et `practice.title`
s'y trouvent.

---

## 2. Format d'un épisode Kids : 7 beats, ~150 s

Plus court que le format adulte (306 s), parce que l'attention d'un enfant est plus courte.

| Beat | Durée cible | Contenu | Type de plan |
| --- | --- | --- | --- |
| Carte d'ouverture | 3,60 s | Carte présentateur (Aminou), identique à la charte §4 | D |
| B1 Accroche | 15–20 s | Le personnage de `example` et son problème, en une situation | Illustration (voir §3.2) |
| B2 Promesse | 6–8 s | « Dans cette leçon, tu vas… », dérivée de `objective` | B (carte typo) |
| B3 Idées clés | 60–75 s | 3 idées, une par carte, tirées de 3 des 4 sections de `content` | B / C |
| B4 Retour au personnage | 15–20 s | Comment le personnage résout son problème (`example.solution`) | Illustration |
| B5 Question éclair | 10–12 s | Une question, **3 s de silence**, la réponse (reprend un item du `quiz`) | B |
| B6 Récap + à toi | 15–20 s | Carte de rappel (3 règles ≤ 8 mots) puis renvoi : dernière phrase = `practice.title` | B |
| Carte de clôture | 2,40 s | Charte §4.6 ; CTA FR « À toi de jouer : fais l'exercice ! » | D |

**Total visé : 140 à 160 s.** Les durées réelles des plans sont fixées par le calcul du §4.

---

## 3. Dérogations « Kids » à la charte adulte

La charte `CONTEXTE-VIDEO.md` s'applique **sauf** ces points, à déclarer dans `BRIEF.md` de chaque épisode :

### 3.1 Ton et langue
- **Tutoiement** en FR (« tu »), « you » en EN, pluriel « ku » en HA (comme les leçons).
- Phrases de **12 mots maximum** à l'oral. Une idée par phrase. Aucun terme technique non expliqué.
- Ton chaleureux, encourageant, **jamais effrayant ni moralisateur**. Sur `ks2` (inconnus en ligne) :
  aucune image ni mot inquiétant. Répéter : « Ce n'est jamais ta faute. »

### 3.2 Images : illustrations, pas de photos d'enfants
- **Interdit : toute photo ou vidéo d'enfant réel**, même floutée (protection de l'enfance).
- Les personnages sont des **illustrations plates** construites en HTML/CSS/SVG dans la composition :
  formes simples (tête ronde, corps arrondi), **sans traits de visage réalistes**, peaux et tenues variées,
  décor suggéré (une cour d'école, un salon, un marché) par aplats. Aucune image téléchargée.
- Le plan de type A (capture réelle ≥ 50 %) **ne s'applique pas** : remplacer par
  **illustration ≥ 40 %**, carte typo ≤ 45 %, schéma animé ≤ 15 %.
- Écrans de téléphone montrés : **maquettes illustrées génériques** (bulles de discussion, boutons
  « Bloquer » / « Signaler »), **jamais une vraie appli, jamais un logo tiers** (WhatsApp, TikTok,
  ChatGPT…). On dit « une appli de discussion », « un assistant IA ».

### 3.3 Couleurs
- Palette Karatou inchangée pour le texte et les fonds.
- **Accent Kids** : vert émeraude `#059669` / `#10B981` et cyan `#0891B2` / `#22D3EE` pour pastilles,
  icônes et bordures des cartes (jamais pour du texte porteur sur fond sombre en dessous de 7:1).
- Les 3 règles de la carte de rappel portent chacune une icône simple (cadenas, main levée, loupe…).

### 3.4 Carte présentateur
- Inchangée (charte §4). Voix off de la carte : FR « Salut ! Je suis Aminou Laouali Abdou. » —
  EN « Hi! I'm Aminou Laouali Abdou. » — HA « Sannu! Ni ne Aminou Laouali Abdou. »
- CTA de clôture (seule apparition de l'or `#FAC55A`) : FR « À toi de jouer : fais l'exercice ! » —
  EN « Your turn: do the exercise! » — HA « Lokacinku ne: ku yi aikin! » *(à faire valider)*.

### 3.5 Mentions
- Épisodes `km1`, `km2`, `km3` (où des assistants IA sont **nommés** à l'oral ou à l'écran) : plan de
  mentions 3,00 s avant la carte de clôture, sans sous-titre : « Les noms d'assistants IA cités sont des
  marques de leurs détenteurs. Karatou Academy n'est affiliée à aucun d'eux. » + mois et année.
- Épisodes `ks*` : pas de plan de mentions.

---

## 4. Rendu SANS voix : comment fixer le temps de chaque plan

Il n'y a pas d'audio pour caler le montage. Le temps vient donc **du texte** :

1. Le script de chaque épisode est découpé en **segments numérotés** `S00`, `S01`, … (un segment =
   un plan ou une partie de plan, 1 à 3 phrases).
2. **Durée d'un segment** = `max(2,5 s ; mots ÷ 2,0 + 1,0 s)`, arrondie au dixième supérieur.
   (2,0 mots/s = débit lent adapté aux enfants ; +1,0 s de respiration.)
   - Langue HA ou EN : recalculer avec **le texte de la langue**, jamais avec la durée FR.
   - Segment « question éclair » : ajouter **3,0 s de silence** après la question.
3. Les durées sont **verrouillées** dans `STORYBOARD.md` et dans `voix-cues.csv` (§6). Elles
   constituent le contrat avec Aminou : sa voix doit tenir dans la fenêtre de chaque segment.
4. **Sous-titres incrustés** (charte §6) : chaque segment produit 1 à 3 répliques, découpées selon les
   règles de la charte (31 signes/ligne, 2 lignes max), réparties dans la fenêtre du segment. Le texte des
   sous-titres = **exactement** le texte que lira la voix (même mots).
5. Dans `BRIEF.md` de chaque épisode : `narration: no` (aucun TTS), et en `## Notes` :
   « Voix ajoutée après rendu par Aminou (Voice Studio, Mac), calée sur voix-cues.csv. »
6. **Pas de `<audio>`** dans `index-*.html`. Le master est rendu muet ; s'il faut une piste audio
   pour la compatibilité, une piste de **silence** AAC 48 kHz mono de la durée du master.

---

## 5. Épisode pilote `ks1` — script FR complet (modèle des 5 autres)

Fichier source : `src/data/lessons/kids-securite-en-ligne/ks1.ts`.
Chaque ligne `Sxx` = un segment. **Texte à l'écran** = ce qui s'affiche en plus des sous-titres.

| Seg. | Beat | Voix (= sous-titres) | Texte à l'écran / image |
| --- | --- | --- | --- |
| S00 | Ouverture | Salut ! Je suis Aminou Laouali Abdou. | Carte présentateur |
| S01 | B1 | Voici Aïcha. Elle a douze ans et elle vit à Maradi, au Niger. | Illustration : Aïcha dans la cour de son école. Bandeau « Aïcha, 12 ans · Maradi » |
| S02 | B1 | Aïcha veut publier une photo d'elle, en uniforme, devant son école. | Illustration : téléphone, photo d'Aïcha devant le portail de l'école |
| S03 | B1 | Bonne idée ? Pas sûr. On va voir pourquoi. | Point d'interrogation qui apparaît |
| S04 | B2 | Dans cette leçon, tu vas apprendre à garder tes informations personnelles pour toi. | Carte promesse, emphase sur « pour toi » |
| S05 | B3 idée 1 | Une information personnelle, c'est ce qui permet de te reconnaître ou de te trouver. | Titre « Mes infos personnelles » |
| S06 | B3 idée 1 | Ton nom complet, ton adresse, ton école, ton numéro, tes photos, ton mot de passe. | 6 pastilles icône + mot, révélées une à une |
| S07 | B3 idée 1 | C'est comme la clé de ta maison. Tu ne la donnes pas à n'importe qui. | Schéma : clé → maison |
| S08 | B3 idée 2 | Ton mot de passe est un secret. | Titre « Un mot de passe secret » + cadenas |
| S09 | B3 idée 2 | Choisis une phrase de plusieurs mots : facile à retenir pour toi, difficile à deviner pour les autres. | Exemple affiché : « La-mangue-verte-danse-sous-la-pluie » + mention « N'utilise pas celle-ci : invente la tienne » (même exemple que la leçon) |
| S10 | B3 idée 2 | Jamais ta date de naissance. Jamais un, deux, trois, quatre, cinq, six. | « 123456 » barré d'une croix + forme |
| S11 | B3 idée 2 | Tu peux le dire à tes parents. À personne d'autre. | Icône parents ✔, icône foule ✘ (doublée d'une forme) |
| S12 | B3 idée 3 | Avant de publier une photo, regarde bien ce qu'elle montre. | Titre « Je réfléchis avant de publier » |
| S13 | B3 idée 3 | L'uniforme, le nom de l'école, ta rue : ça dit où te trouver. | La photo d'Aïcha, 3 zones entourées tour à tour |
| S14 | B3 idée 3 | Et une photo partagée, tu ne peux plus vraiment la reprendre. | Photo qui se multiplie en copies |
| S15 | B4 | Aïcha montre la photo à son grand frère. | Illustration : Aïcha et son frère |
| S16 | B4 | Ensemble, ils choisissent une autre photo, sans l'école derrière. | Nouvelle photo : Aïcha devant un mur fleuri |
| S17 | B4 | Et ils règlent qui peut la voir : seulement la famille. | Réglage illustré « Qui peut voir ? → Ma famille » |
| S18 | B5 | À ton avis : ton pseudo de jeu, c'est une information personnelle ? | Question en grand · **+3,0 s de silence** |
| S19 | B5 | Ça dépend ! S'il contient ton vrai nom ou ton âge, oui. Choisis un pseudo qui ne dit rien de toi. | Réponse + exemple « Aicha2014 » ✘ / « EtoileVerte » ✔ |
| S20 | B6 | Retiens trois règles. | Carte de rappel (gabarit sans sous-titre) |
| S21 | B6 | Je garde mes infos pour moi. Mon mot de passe est secret. Je réfléchis avant de publier. | Les 3 règles révélées au rythme de la voix, tenues ≥ 4 s ensemble |
| S22 | B6 | Maintenant, à toi : trie tes informations et protège tes comptes ! | Titre de l'exercice : « Trier mes informations et protéger mes comptes » (`practice.title`) |
| S23 | Clôture | — | Carte de clôture, CTA or |

Durée estimée avec la règle du §4 : environ 150 s. Les 5 autres épisodes suivent ce modèle :
mêmes beats, 18 à 24 segments, 3 idées clés tirées des sections de `content`, la question éclair
reprise d'un item du `quiz`, et la dernière phrase = `practice.title` du fichier de leçon.

### Notes par épisode
- **ks2** : aucune image d'adulte menaçant ; l'« inconnu » est une simple bulle de discussion grise
  sans visage. Les 4 gestes en 4 cartes avec icônes (main stop, bouton bloquer, capture, adulte).
  Phrase obligatoire : « Ce n'est jamais ta faute. » Jamais de numéro de téléphone à l'écran.
- **ks3** : montrer des **bulles de message fictives** (« L'école est fermée demain ! »), jamais une vraie
  rumeur réelle. Les 4 questions en 4 cartes (qui ? quand ? d'autres sources ? émotion forte ?).
  B6 récapitule le module (une règle par leçon) et annonce le badge.
- **km1** : « chasse à l'IA » dans un téléphone illustré générique (clavier, traduction, filtre photo,
  vidéos proposées). Dire que chaque assistant a un **âge minimum** et qu'on l'utilise avec l'accord d'un
  adulte, sans citer d'âge chiffré.
- **km2** : montrer la consigne RCTF de la leçon **tapée à l'écran** (Rôle, Contexte, Tâche, Format),
  chaque bloc d'une couleur d'accent, texte identique à celui de la leçon (seule duplication admise).
  Contraste « Fais mon exercice » ✘ / « Explique-moi puis interroge-moi » ✔.
- **km3** : l'erreur de date dans l'exposé de Wanjiru (l'assistant se trompe, le manuel dit **1963**).
  Les 3 réflexes : Vérifier · Protéger · Demander à un adulte. B6 récapitule le module et annonce le badge.

---

## 6. Livrables par vidéo (à remettre à Aminou)

Nommage : `<module-slug>_<id>_<lang>_v1` (ex. `kids-securite-en-ligne_ks1_fr_v1`).

```
livraison/<module-slug>_<id>_<lang>_v1/
├── <nom>_muet.mp4          master 1920×1080, 30 i/s, H.264, sous-titres incrustés, SANS voix
├── <nom>_muet-360.mp4      variante 640×360 (charte §11)
├── <nom>.srt               sous-titres (texte = texte de la voix)
├── voix-cues.csv           une ligne par segment (format ci-dessous)
└── VOIX-<id>-<lang>.md     le script à lire, segment par segment (format ci-dessous)
```

### `voix-cues.csv` (séparateur virgule, UTF-8, entête obligatoire)

```
segment,start_s,end_s,max_s,fichier,texte
S00,0.60,3.00,2.40,ks1-fr-S00.wav,"Salut ! Je suis Aminou Laouali Abdou."
S01,3.80,9.30,5.50,ks1-fr-S01.wav,"Voici Aïcha. Elle a douze ans et elle vit à Maradi, au Niger."
…
```

- `start_s` : instant du master où la voix du segment doit **commencer** (secondes, 2 décimales).
- `max_s` : durée maximale de la voix du segment (= fenêtre du segment − 0,5 s de marge).
- `fichier` : nom exact du WAV qu'Aminou doit exporter.
- Les segments sans voix (S23 clôture, plan de mentions) n'apparaissent pas dans le CSV.

### `VOIX-<id>-<lang>.md`

Une fiche lisible pour la séance Voice Studio :

```
## S01 — B1 Accroche — commence à 0:03.80 — 5,5 s maximum — fichier ks1-fr-S01.wav
Voici Aïcha. Elle a douze ans et elle vit à Maradi, au Niger.
Ton : chaleureux, comme un grand frère qui raconte.
```

Indiquer en tête : la voix choisie, le débit visé (lent, ~120 mots/min), la prononciation des noms
(Aïcha « a-ï-cha », Maradi « ma-ra-di », Wanjiru « wan-dji-rou », Nakuru « na-kou-rou »), et
« Karatou » prononcé « ka-ra-tou ».

---

## 7. Côté Aminou (Mac, Voice Studio) — à recopier dans la livraison

1. Pour chaque ligne de `voix-cues.csv`, générer la voix du `texte` dans Voice Studio, **mot pour mot**
   (les sous-titres sont déjà incrustés avec ce texte).
2. Exporter **un WAV par segment**, 48 kHz, mono, nommé exactement comme la colonne `fichier`, dans un
   dossier `voix/` à côté de la vidéo.
3. Si une voix dépasse `max_s` : accélérer légèrement (≤ 10 %) dans Voice Studio. Si ça ne suffit pas,
   **ne pas couper le texte** : renvoyer le segment au poste de production pour allonger le plan.
4. **Haoussa** : si Voice Studio n'a pas de voix haoussa naturelle, faire lire le script par un
   locuteur natif (enregistrement téléphone propre suffit pour la démo), mêmes noms de fichiers.
5. Lancer le script ci-dessous : il pose chaque segment à son `start_s`, normalise le volume et
   produit la vidéo finale avec voix.

### `assembler-voix.sh` (macOS, nécessite `brew install ffmpeg`)

```bash
#!/usr/bin/env bash
# Usage : ./assembler-voix.sh <video_muette.mp4> <voix-cues.csv> <dossier_voix> <sortie.mp4>
set -euo pipefail
VIDEO="$1"; CUES="$2"; VOIX="$3"; OUT="$4"

inputs=(); filters=""; labels=""; n=0
while IFS=, read -r seg start end max fichier texte; do
  [ "$seg" = "segment" ] && continue
  wav="$VOIX/$fichier"
  if [ ! -f "$wav" ]; then echo "MANQUANT : $wav" >&2; exit 1; fi
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$wav")
  if awk "BEGIN{exit !($dur > $max)}"; then
    echo "TROP LONG : $fichier = ${dur}s (max ${max}s)" >&2
  fi
  n=$((n+1))
  inputs+=(-i "$wav")
  ms=$(awk "BEGIN{printf \"%d\", $start*1000}")
  filters+="[$n:a]aresample=48000,aformat=channel_layouts=mono,adelay=${ms}:all=1[a$n];"
  labels+="[a$n]"
done < "$CUES"

filters+="${labels}amix=inputs=$n:normalize=0:dropout_transition=0,loudnorm=I=-16:TP=-1.5:LRA=11[voix]"

ffmpeg -y -i "$VIDEO" "${inputs[@]}" -filter_complex "$filters" \
  -map 0:v -map "[voix]" -c:v copy -c:a aac -b:a 128k -ar 48000 -ac 1 \
  -shortest -movflags +faststart "$OUT"
echo "OK : $OUT"
```

Exemple :

```bash
./assembler-voix.sh kids-securite-en-ligne_ks1_fr_v1_muet.mp4 voix-cues.csv voix/ kids-securite-en-ligne_ks1_fr_v1.mp4
```

Le script s'arrête si un WAV manque et signale tout segment trop long. Pour la variante 640×360,
relancer avec `<nom>_muet-360.mp4` (même CSV, mêmes WAV).

---

## 8. Après la voix : mise en ligne et branchement dans l'app

1. Publier chaque MP4 final sur YouTube en **non répertorié**, compte Karatou Academy, catégorie
   Éducation, **cocher « Conçue pour les enfants »** (obligatoire pour un contenu destiné aux enfants).
2. Ajouter le `.srt` comme piste de sous-titres de la langue.
3. Coller l'URL au format `https://www.youtube.com/embed/<ID>` dans le champ `video` de la leçon
   (`src/data/lessons/kids-*/k*.ts`), langue par langue, et retirer le commentaire `TODO`.

---

## 9. Recette (à cocher avant de livrer à Aminou)

- [ ] Aucune photo d'enfant réel, aucun logo tiers, aucune vraie appli à l'écran
- [ ] Sous-titres = texte exact de `voix-cues.csv`, 31 signes/ligne, 2 lignes max
- [ ] Chaque segment tient sa fenêtre ; la question éclair a ses 3,0 s de silence
- [ ] Carte de rappel : 3 règles ≤ 8 mots, tenues ≥ 4 s ensemble
- [ ] Dernière phrase parlée = `practice.title` de la leçon (mis à l'impératif, tutoiement)
- [ ] Aucun `<audio>` dans les compositions ; master muet ou piste de silence
- [ ] Contrastes ≥ 7:1 sur le texte porteur ; aucun texte < 55 px
- [ ] Textes HA relus par un locuteur natif (ou marqués « à valider » dans la livraison)
- [ ] `voix-cues.csv` testé : `start_s` croissants, aucun chevauchement de fenêtres
