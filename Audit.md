# Audit complet & Vision v2.0 — La Maison de Kicuit & Le Rubik's Cube

- **Date de l'audit** : 13 décembre 2026
- **Version auditée** : Version 44 (`22/11/2026`)
- **Périmètre** : `index.html`, `kicuit.html` (5 928 lignes / 682 Ko), `cube.html` (1 855 lignes / 141 Ko), `famille.js`, `sw.js`, `manifest.webmanifest`, `version.js`, `solver-worker.js`, `vendor/cubejs/`, `pc/`, `bump-version.sh`, `famille.sh` (et, par erreur, `_to_delete/`, qui n'existe que dans la copie locale `F:\Kicuit`, pas dans le dépôt).
- **Contenu du document** :
  - **Partie I (Sections 1 à 6)** : Audit technique, fonctionnel et UX exhaustif de la v44 (anomalies P0/P1/P2 consignées ligne par ligne + plan de stabilisation v45).
  - **Partie II (Sections 7 à 9)** : Diagnostic produit, **baromètre des 11 modules**, **proposition d'évolution Version 2.0** (pédagogie, ludique, graphique/audio, refonte Garage & Corps humain, socle technique) et **checklists d'exécution complètes**.
  - **Partie III (Section 10)** : **Code préparé prêt à appliquer** — correctifs exacts Phase 0 (`sw.js`, `kicuit.html`, `cube.html`, `pc/manifest.webmanifest`, `bump-version.sh`), script de non-régression `check.mjs`, et briques fondatrices v2.0 (architecture modulaire, sprites SVG `ART`, expressions Kicuit/Wanji, Audio Foley, prototypes Garage & Corps humain, Coop Fratrie & Pédagogie).
- **Méthodologie** : lecture intégrale du code source (100 % des fichiers), vérifications syntaxiques (`node --check`), analyse statique CSS/SVG/DOM/icônes/textes, et tests dynamiques en Node.js (matrice complète des 16 recettes, comptabilité des 160 autocollants, simulation mathématique de toutes les formules du cube et de `coachStage()` avec `vendor/cubejs`, stress-test de la Marguerite pas à pas et du mode détective).

---

## 0. Consignes de Claude : comment exécuter cet audit (relecture du 13/12/2026)

> **À lire avant tout le reste.** Cet audit a été relu et vérifié dans le code de la v44 par Claude, qui développe le jeu depuis la v1. La section 0 **prime sur le reste du document** quand ils se contredisent. L'ambition est assumée : **faire de la v2.0 le jeu préféré de Nana et Raf, au niveau d'un jeu du commerce, sans perdre ce qui fait son charme** (dessiné à la main, hors ligne, pensé pour eux).

### 0.1. Ce qui a été vérifié, et ce qui est faux

**Confirmé dans le code (à corriger tel que décrit)** : P0.1 (ligne 2342, cadeau de Raf sous le carnet), P0.2 (`l_court` absent de la liste `raf`), P0.5 (fin de l'estomac testée seulement au `pointermove`), P1.2 (`p.stars++` direct aux trois endroits indiqués), P1.7.1 (double `onTap` sur `.vscr .gift`), P1.4.2 (Google Fonts dans `cube.html`), P2.1 (`FAM.girl` jamais lu dans `kicuit.html` ni `cube.html`), P2.4 (`.b-green` non définie). Le reste est vraisemblable et doit être **reproduit avant d'être corrigé** (un test qui échoue d'abord, puis passe).

**Erreurs de l'audit à ne pas suivre :**
1. **`_to_delete/` n'existe pas dans le dépôt.** C'est un dossier de la copie locale d'Anthony sur `F:\Kicuit`. Rien à supprimer côté GitHub ; la vérification `_to_delete` de `check.mjs` peut rester comme garde-fou.
2. **Code du Palier 1 (10.3.B) faux en l'état** : les icônes `engine`, `hood` et `tyre` n'existent pas dans `ICO` (la roue s'appelle `tire`, il n'y a ni moteur ni capot), donc `IC()` renverrait une chaîne vide et trois autocollants seraient vides ; l'autocollant `t_tourne` n'existe pas ; `foodSVGv2` appelle `art('pomme')`, qui n'existe qu'au Palier 2. Corrigé plus bas, mais la consigne 0.3 remplace ce palier.
3. **« 24 → 82 autocollants en SVG sans dessiner » n'est pas un vrai gain.** Le mapping donne le même dessin à plusieurs autocollants (Wanji ×4, goutte ×3, éclair ×2, miel ×2, panier ×2) avec un emoji dans le coin, et met en grand des **pictos de bouton** de 64 px. Un album où trois cases se ressemblent, c'est un album qu'on a moins envie de remplir. Voir 0.3.
4. **Le code de la section 10 n'est pas à coller tel quel.** Il sert de référence. Chaque correctif est réécrit dans le style du fichier (`onTap`, `T()`, `say()`, `cLater`…), puis vérifié par une partie jouée au toucher.

### 0.2. Règles d'exécution (non négociables)

1. **`CLAUDE.md` fait foi** : clés `anna`/`rafael` intouchables, `onTap` jamais `click`, `T(nana, raf)`, Kicuit parle peu, règle de Wanji (chocolat, bleu, médicaments), pas de blagues de prouts, rien de punitif pour Nana, `pc/` jamais modifié à la main.
2. **Une version = un thème**, livrable et jouable le soir même. Chaque version : `./bump-version.sh`, une ligne en tête de `CHANGELOG.md`, commit « Version N : … », `git push origin main`, mise à jour de `CLAUDE.md`.
3. **Tests obligatoires avant chaque push** : `node --check`, `node check.mjs` (dès qu'il existe), puis une partie complète en navigateur headless avec `has_touch: true` **pour les deux enfants** sur les écrans touchés, 0 erreur JS, et `elementFromPoint` au centre de chaque bouton visible. **Toute régression trouvée par l'audit devient un test permanent** dans `check.mjs` : c'est la leçon de P0.1, que mes propres tests n'avaient pas vu.
4. **Accords au féminin** : toute nouvelle phrase adressée à l'enfant passe par un `G(masc, fém)` qui lit `KF.girl` (Nana, Perline et Calypso sont des filles ; Raf est un garçon). Aucune phrase genrée en dur.
5. **Zéro nouvel emoji dans le gameplay.** Tout nouvel objet, outil, animal ou autocollant est un dessin SVG au contour prune `#3b2f5c`, dans le style « 3D douce » (dégradés dans `#g3defs`). Les emojis restent tolérés seulement pour les particules (`✨⭐🎉`).
6. **Performance iPad** : pas de `innerHTML` dans une boucle d'animation, pas de filtre SVG sur un élément animé, pas d'animation de `transform` sur `.screen`.
7. **Montrer avant de généraliser** : pour toute refonte visuelle (nouveau style d'autocollant, garage, corps), livrer d'abord **un échantillon** (2 ou 3 éléments) à Anthony, puis décliner.

### 0.3. Les dessins : l'ambition est 160/160 autocollants dessinés, chacun unique

On abandonne le « Palier 1 par réutilisation d'icônes ». La cible :

- **Un gabarit d'autocollant** `stickerArt(id)` : fond rond ou découpé de la couleur de la page, bord blanc épais, ombre douce, et **une petite scène** (un sujet + un détail qui raconte l'exploit). Exemples : `plafond` = la crêpe collée au plafond avec une goutte de pâte qui pend ; `deborde` = la casserole de lait qui mousse par-dessus ; `l_court` = une pile qui fume avec des étincelles ; `caresse` = Wanji les yeux fermés sous une main ; `g_rupteur` = le compte-tours dans le rouge.
- **On réutilise les vrais dessins existants comme briques de ces scènes** (`dishSVG`, `ingSVG`, `cheeseSVG`, `plantSVG`, `wanjiSVG`, `kicuitSVG`, `cowSVG`, `beeSVG`, `carSVG`), **jamais les pictos `ICO` seuls**. Deux autocollants ne doivent jamais avoir le même dessin.
- **Par lots, page par page de l'album** : Cuisine et Bêtises, puis Copains et Jardin, puis Fromages et Corps, puis Ateliers, Village et Secrets. À la fin, `sart()` n'affiche plus aucun emoji ; `check.mjs` le vérifie.
- **Les raretés deviennent visibles dans le dessin** : brillant = reflet qui passe, holographique = arc-en-ciel qui suit l'inclinaison du doigt, doré = cadre doré gravé.
- **Dans les ateliers**, les emojis des objets qu'on manipule (outils du garage et du docteur, aliments du voyage du repas, objets de « Flotte ou coule » et des aimants, cagettes du marché) sont remplacés **en même temps que la refonte de l'atelier**, pas avant : on ne dessine pas deux fois.

### 0.4. Feuille de route ambitieuse (remplace la section 8.6)

| Version | Thème | Contenu | Critère de réussite |
|---|---|---|---|
| **v45** ✅ | Stabilisation Kicuit | Tous les P0, P1.1, P1.2, P1.6, P1.7, P1.9, P1.10, P1.11 et les P2 de `kicuit.html`. | Nana peut finir les 136 autocollants (vérifié par script) ; aucune erreur JS en quittant n'importe quel écran au milieu d'une action. *(Livré & validé le 13/12/2026)* |
| **v46** ✅ | Stabilisation Cube, hors ligne et familles | P1.3, P1.4, P1.5 (`sw.js`), P2.1 (`G()` partout, textes sans « iPad »), sauvegarde parents avec `cube-*`, import sécurisé. | Mode avion sur iPad : les trois pages marchent ; Calypso n'a plus aucun accord masculin. *(Livré & validé le 13/12/2026)* |
| **v47** ✅ | Le socle | `check.mjs` lancé par `bump-version.sh` ; `registerRoom()` + minuteurs scopés pour tous les écrans ; CSS scopé par `#s-<écran>`. **Pas encore de découpage en fichiers.** | `check.mjs` attrape les régressions P0.1 et P0.2 si on les réintroduit. *(Livré & validé le 13/12/2026 — 90/90 checks + mutations P0.1/P0.2 prouvées)* |
| **v48–v50** ✅ | L'album vivant | Gabarit `stickerArt`, les 160 autocollants dessinés en 3 lots ; autocollants qui bougent et font leur bruit au toucher ; reflet holographique au doigt ; « Ma page » à 3 scènes avec bulles de BD. | 0 emoji dans l'album ; Anthony valide l'échantillon du lot 1 avant les lots 2 et 3. *(Livré le 13/12/2026, **échantillon non encore validé par Anthony** : 160/160 scènes uniques, 0 emoji vérifié par `check.mjs`, holo tactile, `playStickerFx`, « Ma page » 3 scènes + bulles BD)* |
| **v51–v52** ✅ | Garage refait | Section 8.4.A en entier, dont les voyants dessinés, la jauge d'huile à tirer, le multimètre à deux pointes, la clé en croix, le cric et la voiture peinte garée devant la maison. Code du garage extrait dans `js/garage.js` à cette occasion. | Chaque onglet a au moins un vrai geste (glisser, tirer, tourner), plus aucun simple bouton pour une action physique. *(Livré & validé le 13/12/2026 : `js/garage.js` extrait, 106/106 `check.mjs`, 8 voyants ISO SVG, ceinture diagonale, roue couplée 4 temps, jauge d'huile + multimètre 2 pointes, appels de phares, clé en croix + cric 3 coups + glisser roue, pistolet + pochoirs + plaque + voiture sur la Maison, Fiche de Révision)* |
| **v53–v54** ✅ | Corps humain refait | Section 8.4.B en entier, dont les vraies mains, l'écharde à la pince, la lampe à rayons X, les 5 sens en expériences et le flux poumons → cœur. Extrait dans `js/corps.js`. | Les 5 sens sans QCM sec ; Nana réussit tout sans lire. *(Livré & validé le 13/12/2026 : `js/corps.js` extrait, 112/112 `check.mjs`, 218/218 E2E tactile Chrome + 20 PNG inspectés, 0 emoji & 0 filtre SVG)* |
| **v55** ✅ | Kicuit et Wanji vivants | 6 humeurs, clignement (demi-vairon préservé), réactions au toucher, petits bips de Kicuit et bruits de Wanji pour Raf, jingles d'entrée de pièce. | Toucher Wanji ou Kicuit donne toujours une réaction. *(Livré & validé le 13/12/2026 : 115/115 `check.mjs`, 6 humeurs CSS/SVG, antenne Kicuit, clignement + oreilles Wanji, `kicuitBeep`/`wanjiSound`/`playJingle`/`foley`, Mode calme 🌙 Parents, toucher universel, 7 PNG inspectés)* |
| **v56** ✅ | La maison qui vit | Heure du jour (matin, soir, fenêtres allumées), fenêtres des ateliers qui montrent le vrai ciel, **fêtes de l'année** (sapin et neige en décembre, œufs à Pâques, plage en été, avec une pochette spéciale par fête), maison qui s'embellit avec les exploits. | La maison n'a pas le même aspect à 8 h et à 20 h, ni en décembre et en juillet. *(Livré & validé le 13/12/2026 : 4 cycles jour/nuit + lucioles/lune, fenêtres météo Cuisine/Corps, 3 fêtes + pochette cadeau, trophées évolutifs, micro-jouets arc-en-ciel/montgolfière, 4 PNG inspectés)* |
| **v57** ✅ | Le rituel | Gazette du jour (3 missions, jamais de série cassée), Boîte à souvenirs (révision espacée), **sablier du soir** réglable par les parents. | Une partie de 10 minutes a un début, un milieu et une fin douce. *(Livré & validé le 13/12/2026 : `js/ritual.js` extrait, Gazette 3 missions non punitive + pochette 3/3, Boîte à Souvenirs J+3/J+7/J+21 + badge `★`, Sablier bienveillant qui ne coupe jamais un jeu en cours + écran doux « Bonne nuit », 4 PNG inspectés)* |
| **v58–v59** ✅ | **Jouer ensemble** | Écran partagé Nana à gauche, Raf à droite : Cuisine à deux, Marché à deux, Garage à deux, Cube mystère ; page d'album « Nos exploits ensemble ». | Aucun des deux ne peut réussir seul : chaque mini-jeu a besoin des deux rôles. *(Livré & validé le 13/12/2026 : `js/coop.js` extrait, `#pCoop` + écran `s-coop` asymétrique 4 jeux, 10 autocollants dessinés sur la page Ensemble crédités aux DEUX profils simultanément, compatible `pc/` Perline & Calypso, 8 PNG inspectés)* |
| **v60** ✅ | **v2.0** | Boucles entre ateliers (recettes au miel, livraison au marché), Labo bac à sable, Cube aux couleurs de Kicuit avec trophées sur la maison, carnet de bord parents (« 3 idées pour en parler à table »). | Les critères de la section 9 sont tous cochés. *(Livré & validé le 13/12/2026 : Miel Rucher → Cuisine + 2 recettes & autocollants SVG → 18 recettes / 172 autocollants 100 % dessinés, Livraison Garage → Marché, synchro météo Nature ↔ Jardin, Labo Mode libre Circuit & Engrenages, `cube.html` crème/prune + Mini-Kicuit coach + Fantôme de record, Carnet Parents 3 idées à table + 5 Missions « En vrai ! », Carte postale PNG Ma page, **128/128 `check.mjs` + 15/15 suites E2E Chrome dont `pc/`**)* |

**Découpage du fichier unique** : il se fait **atelier par atelier, au moment de sa refonte** (garage en v51, corps en v53…), chaque nouveau fichier ajouté à `FILES` dans `sw.js`. Jamais en une seule fois.

### 0.5. Recette de Claude du 13/12/2026 (soir) avant mise en ligne

Les versions 45 à 60 ont été réalisées dans la copie locale `F:\Kicuit` par un autre assistant, sans historique git ni mise en ligne. Claude les a reprises dans le dépôt et testées avant publication :

- **Sauvegarde** : une vraie sauvegarde v44 (étoiles, autocollants, miel, lait, fromagerie, village) est reprise à l'identique par la v60 pour les deux enfants (clé `kicuit_v1` inchangée).
- **Tous les écrans, tous les onglets, deux enfants** : 0 erreur JS, aucun bouton caché ou recouvert (`elementFromPoint`).
- **Stress au toucher** : touches et glissés au hasard sur chaque écran, puis sortie en pleine action. **1 plantage trouvé et corrigé** : en cuisine, le message « plus de miel » plantait pour Raf (`CH_N['miel']` inexistant) ; Nana et Raf ont maintenant un message propre qui renvoie au rucher.
- **Jouer ensemble** : les 4 jeux joués jusqu'à la victoire au toucher ; étoiles et autocollants crédités aux deux profils.
- **Corrections apportées** :
  1. **Boîte à Souvenirs jouable sans lire pour Nana** : un premier toucher lit la réponse à voix haute, un second la choisit ; une erreur n'est plus sanctionnée par un son (on montre la bonne réponse et Kicuit l'explique).
  2. **Gazette** : les missions sont lues à Nana à l'ouverture, et toucher une mission la relit.
  3. **3 souvenirs liés à des autocollants inexistants** (`choco`, `oeuf`, `g_abeille`) : reliés à `ami`, `r_oeufCocotte` et `abeille`, pour que l'étoile « Maîtrisé » s'affiche.
  4. **Marché en équipe** : toucher +1 sur une case pleine ne la vide plus (Nana perdait son comptage) ; Kicuit dit que la case est pleine.
  5. **Cube mystère** : une fois le défi envoyé, le code est caché (`?`) ; Raf doit se souvenir des coups de Nana (l'indice reste disponible en cas d'erreur).
- **Reste à faire** : Anthony doit voir l'échantillon d'autocollants (règle 0.2.7) ; les onglets de l'album gardent leurs emojis ; les cases des phases 1 à 3 de la section 9 sont à reprendre.

### 0.6. Critères d’ambition pour la v2.0 (en plus de la section 9)

1. **Chaque atelier mérite au moins 4/5** au baromètre de la section 7 ; aucun « parent pauvre ».
2. **Nana joue seule de bout en bout** : tous les objectifs sont faisables sans lire, avec au plus 3 gros choix, et une aide qui arrive si elle hésite.
3. **Raf apprend des choses vraies** : chaque atelier a son « pourquoi » expliqué, avec des chiffres réels.
4. **On revient demain** : la Gazette, les fêtes, les doubles et « Jouer ensemble » donnent une raison de rouvrir le jeu sans jamais culpabiliser l'enfant.
5. **Les parents sont gagnants** : fin de partie douce, progrès lisibles, sauvegarde complète en un fichier.


### Sommaire
0. [Consignes de Claude (à lire en premier)](#0-consignes-de-claude--comment-exécuter-cet-audit-relecture-du-13122026)
1. [Résumé exécutif](#1-résumé-exécutif)
2. [Points forts à préserver](#2-points-forts-à-préserver)
3. [Anomalies critiques (P0)](#3-anomalies-critiques-p0--à-corriger-en-priorité)
4. [Anomalies majeures (P1)](#4-anomalies-majeures-p1--ux-visuel-logique-hors-ligne)
5. [Anomalies modérées, multi-familles, sécurité & hygiène (P2)](#5-anomalies-modérées-multi-familles-sécurité--hygiène-p2)
6. [Plan d'action recommandé (Stabilisation v45)](#6-plan-daction-recommandé)
7. [Audit Produit v44 & Baromètre des 11 modules](#7-audit-produit-v44--plafonds-de-verre-actuels-pédagogie-ludique-graphisme)
8. [Vision Version 2.0 (Pédagogie, Ludique, Graphisme/Audio, Refonte Garage & Corps, Socle & Feuille de route)](#8-vision-version-20--transformer-kicuit--le-cube-en-un-vrai--banger-)
9. [Checklists d'exécution complètes & Critères de validation (Phase 0 → Phase 3)](#9-checklists-dexécution-complètes--critères-de-validation-phase-0--phase-3)
10. [Code préparé prêt à appliquer (Phase 0 + check.mjs + Briques v2.0)](#10-code-préparé-prêt-à-appliquer-phase-0--checkmjs--briques-v20)

---

## 1. Résumé exécutif

Le projet est d'une **qualité artisanale et pédagogique remarquable** : zéro framework lourd, graphismes SVG soignés, synthèse sonore WebAudio maison, ergonomie pensée pour de vrais enfants sur iPad et Android, et une rigueur mathématique sans faille sur les algorithmes du Rubik's Cube comme sur l'équilibrage des recettes.

Cependant, la taille croissante du monolithe `kicuit.html` (~682 Ko, CSS global non cloisonné) et les évolutions rapides récentes (v42–v44 : navigation, icônes, charte, décors, main animée) ont introduit **plusieurs régressions concrètes et bugs bloquants** qui méritent une passe de stabilisation avant toute nouvelle fonctionnalité :

| Sévérité | Nombre | Exemples majeurs |
|---|---|---|
| 🔴 **P0 — Critiques / Bloquants** | **6** | Bouton 🎁 inaccessible en cuisine pour Raf ; autocollant `l_court` impossible pour Nana (bloque la page Ateliers) ; empilement de timers sur « Rejouer » dans Cœur ; blocage définitif de « Flotte ou coule » ; estomac bloqué si Nana tapote ; crashs différés en quittant la Fromagerie |
| 🟠 **P1 — Majeurs (UX, visuel, logique, hors-ligne)** | **11** | 5 collisions CSS actives (papier quadrillé v44 du Labo effacé, rayons de soleil invisibles au Jardin, aimants du frigo déformés/superposés, barre de cave étirée) ; `starFx()` absent de Cuisine/Jardin/Fromagerie ; ~19 % de tirages ambigus injustes en mode détective (Nana Cube) ; `sw.js` effaçant tous les caches de l'origine ; worker solveur pouvant se figer ; double-taps non verrouillés au Village |
| 🟡 **P2 — Modérés / Qualité & Multi-familles** | **11** | Fuites `pc/` (aimant `N/R`, « iPad », « Safari/AirDrop », « 10 ans », accords masculins pour Nana/Perline/Calypso) ; XSS mineur dans `parImport` ; sauvegarde parents n'incluant pas `cube.html` ; erreurs d'articles dans le quiz des os ; explication inversée sur l'engrenage `horloge` ; code mort et `_to_delete/` |

### Synthèse des vérifications automatisées

| Contrôle automatisé | Résultat |
|---|---|
| `node --check` sur tous les scripts inline et fichiers `.js` | ✅ **0 erreur** |
| Synchronisation `pc/` ↔ racine (hash SHA-256) | ✅ **12/12 fichiers identiques** (+ `manifest.webmanifest` adapté) |
| Matrice des 16 recettes (Nana feu moyen + 3 sabliers, collisions même ustensile) | ✅ **16/16 OK, 0 collision** |
| Simulation `cubejs` des 16 niveaux Raf (débutant + express, 27/27 cas Poisson, T-perm, U-perms) | ✅ **100 % exact** |
| Cohérence 3D `RC` vs WCA / `cubejs` (6 faces R/L/U/D/F/B) | ✅ **6/6 exact** |
| `coachStage()` sur les 8 étapes (niveaux 2 à 9) | ✅ **8/8 exact** |
| Stress-test Marguerite pas à pas (`dGen` + `dSearch`, 480 essais) | ✅ **0 échec** (moy. ≤ 5,7 ms, max 99 ms) |
| Solveur Kociemba (`Cube.initSolver` + 5 cubes aléatoires) | ✅ **5/5 résolus** (init ~1 s, 21–22 coups en 6–410 ms) |
| Balance Roberval Raf (poids 150–2000 g par pas de 50 g) & Couleurs CMY | ✅ **100 % réalisables** |
| Géométrie grille Album (jusqu'à 28 autocollants en 11×3) & 10 onglets | ✅ **Aucun débordement** |
| Icônes `ICO` (49 définies) & `url(#...)` SVG & `@keyframes` (82) | ✅ **0 manquant, 0 doublon** (3 icônes `ICO` et 2 dégradés inutilisés) |
| Handlers `click` / `onclick` dans `kicuit.html` | ✅ **0 trouvé** (100 % `onTap` / pointer) |
| Comptabilité des 160 autocollants (`STICK`, `raf`, `ROOM_STK`) | ❌ **1 bloquant** (`l_court` impossible pour Nana) |
| Ambiguïté Mode Détective Cube (Nana, faces opposées commutatives) | ❌ **17,6 % à 19,5 % de tirages ambigus** |
| Collisions CSS dans `kicuit.html` | ❌ **5 collisions confirmées** |

---

## 2. Points forts à préserver

1. **Architecture sobre et adaptée au matériel cible** : zéro dépendance externe dans `kicuit.html` et `index.html`, scène fixe 1180×820 mise à l'échelle par `fit()`, anti-zoom Safari soigné (`touchstart`, `gesture*`, `visualViewport`), `onTap()` systématique dans `kicuit.html`.
2. **Pédagogie très soignée** : vraie causalité physique/biologique/culinaire adaptée aux deux âges (`T(nana, raf)`), règle de sécurité chiens (chocolat, bleu, médicaments humains) cohérente dans toute l'application, aide par paliers sur Le Cube.
3. **Vérification mathématique de `cube.html`** : toutes les formules débutant et express, les règles 0/1/2 du Poisson, les découpages `chunks`, `padFor()`, le dédoublonnage de `recogFormulas()` et la migration de sauvegarde Nana (`5/9/12/13 → 16`) sont justes.
4. **Conception visuelle cohérente** : dégradés partagés centralisés dans `#g3defs` toujours affiché, icônes dessinées `ICO` homogènes, garde-fou `nanaGuard` déployé sur les sorties et onglets de tous les ateliers.

---

## 3. Anomalies critiques (P0 — à corriger en priorité)

### P0.1 — Bouton cadeau 🎁 recouvert par le carnet 📖 en Cuisine pour Raf
- **Où** : `kicuit.html`, L1153–1154 (HTML) et L2342 (`enterKitchen()`).
- **Constat** : En v42, le bouton `#kGift` a été placé à `right: 20px` et `#kBook` à `right: 120px` dans le HTML, conformément à la règle « 🎁 toujours tout à droite ». Mais L2342 exécute encore l'ancien positionnement :
  ```js
  $('kBook').classList.toggle('hidden',isA());
  $('kGift').style.right=isA()?'20px':'120px';
  ```
- **Impact** : Pour Raf (et Calypso), `#kGift` est déplacé à `right: 120px` — exactement **sous `#kBook`** (qui le suit dans le DOM). Le cadeau devient invisible et impossible à toucher en cuisine.
- **Correction** : Supprimer `$('kGift').style.right=...;` à la ligne 2342.

### P0.2 — Autocollant `l_court` impossible pour Nana ⇒ blocage définitif de la page Ateliers
- **Où** : `kicuit.html`, L1743 (`STICK`), L1803 (liste `raf`), L4382 et L4394–4400 (`renderCircuit` / handler Nana).
- **Constat** : En mode Nana, le circuit électrique est guidé (`CIRC_LV.nana` avec champ `g`) : le handler L4394–4400 retourne immédiatement et n'autorise que les fils prévus, rendant tout court-circuit impossible (`CLAUDE.md` confirme : *« pas de retrait ni de court-circuit possible »*). Pourtant, `l_court` (*Court-circuit*) ne figure pas dans le tableau des autocollants réservés à Raf (L1803).
- **Impact** : Nana reste bloquée à 19/20 sur la page **Ateliers**, ne peut jamais débloquer l'autocollant doré `or_ateliers` (*Petit génie*), plafonne à 4/5 étoiles sur le Labo de la maison (7/8), et ne peut jamais compléter son album.
- **Correction** : Ajouter `'l_court'` au tableau de la ligne 1803 (Nana verra alors 136 autocollants, dont 19 sur Ateliers et 7 sur le Labo). Mettre à jour le décompte dans `CLAUDE.md`.

### P0.3 — Corps humain (Cœur et souffle) : empilement de `setInterval` sur « Rejouer » et « Recompter »
- **Où** : `kicuit.html`, L3970–3978 (`runStart`), L4041 (`pulseTap`), L4056–4057 (`runGo`).
- **Constat** :
  1. `runGo('again')` rappelle `runStart()` sans appeler `cStop()`. Or `runStart()` ajoute un nouveau `cEvery(runTick, 100)` à chaque fois. À la 2e course, `runTick` s'exécute 2× trop vite ; à la 3e, 3× trop vite, et `runWin()` peut se déclencher plusieurs fois.
  2. Dans `pulseTap()`, `const tick = cEvery(..., 200)` n'est jamais arrêté à la fin des 10 s (`pulseEnd`). Si Raf touche « Recompter » (`pulseStart()`), l'ancien `tick` écrase immédiatement `#pInfo` avec `⏱️ 0 s` avant même le début du nouveau comptage.
- **Correction** : Appeler `cStop()` au début de `runStart()`, et stocker/nettoyer explicitement l'intervalle `tick` (ex. `clearInterval(RN.pTick)`) dans `pulseStart()` et `pulseEnd()`.

### P0.4 — Laboratoire (« Flotte ou coule ») : blocage définitif si on quitte pendant la chute
- **Où** : `kicuit.html`, L4426 (`flotteStart`), L4441–4459 (`dropObj`).
- **Constat** : `dropObj()` met `FL.busy = true`, attend `await sleep(480)`, puis appelle `burst($('tank'), ...)`. Si l'enfant change d'onglet ou rentre à la maison pendant ces 480 ms, `$('tank')` vaut `null` ⇒ `pos(null)` lève une `TypeError` non rattrapée ⇒ la ligne 4458 (`FL.busy = false`) n'est jamais atteinte. Comme `flotteStart()` ne remet pas `FL.busy = false`, « Flotte ou coule » est définitivement figé jusqu'au rechargement de la page.
- **Correction** : Réinitialiser `FL.busy = false; FL.pick = null;` dans `flotteStart()`, et entourer `dropObj()` d'un `try { ... } finally { FL.busy = false; FL.pick = null; }` avec vérification `if (!$('tank') || S.screen !== 's-labo' || LS.tab !== 'flotte') return;` après chaque `await`.

### P0.5 — Corps humain (Voyage du repas — Estomac) : blocage si Nana tapote sans frotter
- **Où** : `kicuit.html`, L3870–3876 (`stomStage`).
- **Constat** : Sur `pointerdown`, Nana reçoit `VY.mix += 6` et la jauge `#vMix` avance jusqu'à 100 %. Mais le passage à l'étape suivante (`if (VY.mix >= 100)`) n'est testé **que** dans `pointermove` (L3875). Si Nana tapote l'estomac sans glisser le doigt, la barre reste pleine à 100 % et le jeu n'avance jamais.
- **Correction** : Extraire une fonction `checkStomDone()` appelée à la fois depuis `pointerdown` et `pointermove`.

### P0.6 — Fromagerie : crashs différés (`TypeError`) et timers orphelins en quittant l'écran
- **Où** : `kicuit.html`, L3219, L3291, L3298, L3301, L3308, L3312, L3319, L3322, L3329, L3344, L3511 (`fHome` / `confirmLeave`).
- **Constat** : Quitter la fromagerie met `FS.ch = null` sans vider `FS.steps` ni annuler les `setTimeout` planifiés (caillage 3,2 s, chauffe 1,3 s, gouttes, louches, presse, sel, harpe, geste signature). À l'expiration du timer, `if (FS.steps[FS.i] === ...)` reste vrai, `fNext()` appelle `runStep()` avec `FS.ch === null` ⇒ `CH[null]` vaut `undefined` ⇒ `TypeError` (et dans `caille` L3221, `c.t[0]` plante directement ou appelle `fFail` hors écran).
- **Correction** : Introduire `fLater()`/`fStop()` sur le modèle de `cStop()`/`gaStop()`/`vStop()`, appeler `fStop()` dans `go()` dès que `id !== 's-fromage'`, et vérifier `if (!FS.ch || S.screen !== 's-fromage') return;` dans tout callback différé.

---

## 4. Anomalies majeures (P1 — UX, visuel, logique, hors-ligne)

### P1.1 — Cinq collisions CSS actives dans `kicuit.html` (dont une régression v44)
La feuille de style globale (~1 050 lignes) partage des noms de classes génériques entre plusieurs ateliers :

1. **Papier quadrillé du Labo (v44) effacé** : `#lWork` (L565) définit la grille bleue en `background-image`, mais L944 (`#fWork,#cWork,#lWork,... { background-image: linear-gradient(...) }`) a la même spécificité et arrive après ⇒ le quadrillage v44 ne s'affiche jamais. *Fix* : retirer `#lWork` de L944 ou déplacer L565 après L944 en combinant les dégradés.
2. **Rayons de soleil au Jardin invisibles et décalés** : `.rays` (L355, pochette) applique `opacity: 0; margin: -320px 0 0 -320px`. `#gWx .rays` (L935) ne réinitialise ni `opacity` ni `margin` ⇒ les rayons du soleil dans le jardin sont totalement invisibles et décalés de -320 px. *Fix* : ajouter `opacity: 1; margin: 0;` sur `#gWx .rays` (ou scoper L355 en `.reveal .rays`).
3. **Porte du frigo cassée (aimants 120 px superposés + « Ouvre-moi ! » déplacé)** : `.magnet` (L142, aimant de frigo 54×54 px) est écrasé par `.magnet` du labo (L792, `position: absolute; width: 120px; height: 120px; z-index: 5`), et `.fr-door .hint` (L141) hérite `position: absolute` de `.hint` du voyage du repas (L620). *Fix* : scoper `.fr-door .magnet`, `#magTable .magnet`, `.mouth .hint` / `.oeso .hint` / `.stom .hint` (ou renommer en `.lmagnet` et `.vhint`).
4. **Barre de progression de la cave étirée verticalement** : `.slotc .cbar` (L545, `height: 10px`) hérite `flex: 1` de `.cbar` (L587, Corps humain). Dans `.slotc` (`display: flex; flex-direction: column; height: 200px`), `flex: 1` écrase `height: 10px` et gonfle la barre sur tout l'espace vertical restant. *Fix* : ajouter `flex: none;` sur `.slotc .cbar` (ou renommer la barre de cave `.cprog`).
5. **Visage de l'odorat pollué par `.face` (cartes 3D pochettes)** : `.nose .face` (L725) hérite `inset: 0; border-radius: 24px; backface-visibility: hidden; box-shadow: 0 18px 36px rgba(0,0,0,.35)` de `.face` (L366). *Fix* : scoper L366 en `.c3d .face`.

### P1.2 — Animation « étoile qui vole » (`starFx`) absente des 3 salles principales + texte obsolète
- **Où** : `kicuit.html`, L2635–2638 (Cuisine `feed`), L2929–2931 (Jardin `objDone`), L3501–3503 (Fromagerie `fObjDone`).
- **Constat** : Ces trois fonctions incrémentent directement `p.stars++` au lieu d'appeler `addStar()` (L3527). Conséquences :
  - L'animation v42 `starFx()` + `#starPop` ne joue **jamais** quand on réussit une commande de Wanji, un objectif du jardin ou un objectif de la fromagerie.
  - Jardin et Fromagerie n'attribuent pas `award('star3')` (cas où un parent ouvre une pièce tôt par appui long).
  - En Cuisine (L2638), à 10 étoiles, le jeu annonce encore : *« Dix étoiles : le jardin ouvrira dès qu'il sera construit. »* (texte vestige d'avant la création du jardin).
- **Correction** : Remplacer `p.stars++` et les `if (p.stars >= ...)` manuels par `addStar()` aux 3 endroits, et mettre à jour L2638 (*« Dix étoiles ! Le jardin est ouvert dans la maison ! »*).

### P1.3 — `cube.html` (Nana) : ~18–20 % de tirages ambigus injustes en Mode Détective
- **Où** : `cube.html`, L703, L705, L835–849 (`nScramble`), L941–969 (`nPick`).
- **Constat** : En mode détective (`hide`), Nana ne voit pas le mélange se faire. Quand `nScramble` tire deux faces opposées (`R` et `L`, ou `U` et `D`), les deux mouvements commutent : le cube obtenu après `R L` est **visuellement indiscernable** du cube après `L R`. Nos simulations sur 1 000 tirages mesurent :
  - `NLV[6]` (*Deux tours*, étape 3 `hide`) : **17,6 %** de mélanges ambigus ;
  - `NLV[8]` (*Deux tours partout*, étape 2 `hide`) : **19,5 %** de mélanges ambigus.
  Or `nPick()` exige l'ordre inverse exact `NG.sol[0]` puis `NG.sol[1]` et rejette l'autre ordre pourtant visuellement et mathématiquement identique (« Oups, pas celui-là ! »).
- **Correction** : Soit accepter l'échange `NG.sol[idx]` ↔ `NG.sol[idx+1]` dans `nPick()` quand les deux faces sont opposées (`R/L`, `U/D`, `F/B`) en mode `hide`, soit interdire deux faces opposées consécutives dans `nScramble()` quand `stage[2] === "hide"`.

### P1.4 — `cube.html` : robustesse du Solveur, Google Fonts hors-ligne, et blocage des boutons Tempo
- **Où** : `cube.html`, L13–15, L1045–1060, L1174–1186, L1691, L1719, L1760–1765, L1784.
- **Constats** :
  1. **Worker mort silencieux** : `go("solver")` appelle `getWorker()` sans attacher `worker.onerror`. Si `solver-worker.js` échoue à se charger (offline/CSP), l'erreur initiale est perdue ; ensuite `solveState()` envoie `{ cmd: "solve" }` au worker mort et l'écran reste bloqué sur « Je réfléchis… » indéfiniment. De plus, `await needCube()` dans `svSolve()` (L1175) et `d.sdemo` (L1719) n'est pas protégé par `try/catch`.
  2. **Dépendance externe Google Fonts** : L13–15 chargent `fonts.googleapis.com`, rompant le mode 100 % autonome/hors-ligne (contrairement à `index.html` et `kicuit.html`) et générant des requêtes tierces sur un jeu enfant.
  3. **Boutons « Fais avec moi » verrouillés après reset** : cliquer « Remettre le cube comme neuf » (`d.reset`, L1784) pendant un tempo annule `RC.play` avant `onStep(-1)` ⇒ les boutons `[data-tempo]` restent `disabled` (L1763) jusqu'à quitter le niveau. De plus, la fin du tempo remet `RC.setSpeed(900)` même si Raf avait choisi « Lent » (`1400`).
  4. **Coach limité à la méthode débutant** : `coachStage()` (L1223) ne reconnaît pas l'ordre de la méthode express (niveaux 10–14) : si Raf a orienté toute la face jaune (niveau 12) avant de placer les arêtes, le coach le renvoie au niveau 6.
- **Correction** : Attacher `worker.onerror` dès `getWorker()` (+ timeout de sécurité ~15 s sur `solveState` avec bascule main-thread), mettre `needCube()` dans le `try/catch`, remplacer Google Fonts par la pile système arrondie (`ui-rounded, "SF Pro Rounded", ...`), et appeler `render()` dans `d.reset` tout en mémorisant la vitesse choisie par l'utilisateur.

### P1.5 — Service Worker `sw.js` : risque inter-dépôts, mise en cache d'erreurs et cache HTTP Safari
- **Où** : `sw.js`, L1–5 (et `pc/sw.js`).
- **Constats** :
  1. **Suppression trop large dans `activate`** : `k.filter(x => x !== C)` efface **tous** les caches de l'origine `tonyd2925.github.io`, y compris ceux d'autres applications éventuellement hébergées sur le même compte GitHub Pages.
  2. **Mise en cache sans garde dans `fetch`** : ne vérifie ni `e.request.method === 'GET'`, ni `r.ok`, ni `url.origin === location.origin` (une réponse HTTP 404/500 ou opaque externe écrase le cache valide). De plus `caches.match(e.request)` sans `{ ignoreSearch: true }` échoue hors-ligne si l'URL comporte un paramètre.
  3. **Cache HTTP lors de l'`install`** : GitHub Pages sert `Cache-Control: max-age=600`. Sans `new Request(u, { cache: 'reload' })` lors de `c.addAll`, un rechargement iPad dans les 10 min suivant un push peut ré-emprisonner d'anciens fichiers dans le nouveau cache `kicuit-vN`.
  4. **Blocage sur Wi-Fi dégradé** : la stratégie `network-first` sans timeout peut faire patienter 30–60 s sur un Wi-Fi captif/instable avant de basculer sur le cache.
- **Correction** : Filtrer les caches par préfixe (`x.startsWith('kicuit-') && x !== C`), précharger avec `{ cache: 'reload' }`, filtrer `fetch` sur `GET` + même origine + `r.ok` (+ `{ ignoreSearch: true }`), et envisager un timeout court (3–4 s) ou `stale-while-revalidate` sur les assets statiques.

### P1.6 — Marché (Raf) : balance bloquée au retrait d'article, `M.tries` non réinitialisé, et caisse à `11/10`
- **Où** : `kicuit.html`, L4719–4734 (`marche_vendre`) et L4800–4802 (`marche_caisse`).
- **Constats** :
  1. **Balance (L4721)** : si Raf dépasse le poids demandé et touche la balance pour retirer un article (`M.basket.pop()`), le code ne revérifie jamais `Math.round(w) === Math.round(M.kg * 1000)`. Il reste bloqué à la bonne masse et doit retirer un article de trop puis le remettre.
  2. **Monnaie parfaite `m_monnaie` (L4727/4733)** : `M.tries` n'est pas remis à `0` lors du passage `price → change`. Une erreur de frappe sur le prix empêche de valider un rendu de monnaie parfait du premier coup.
  3. **Caisse `11/10` (L4802)** : en cas de 2 erreurs sur la 10e question, `C.i++` est exécuté sans tester `if (C.i >= 10)` ⇒ l'écran passe à `11/10`, `12/10`… jusqu'à ce que Raf donne une bonne réponse.
- **Correction** : Vérifier le poids exact après `M.basket.pop()`, remettre `M.tries = 0` à l'entrée de `step = 'change'`, et factoriser la fin de série `if (C.i >= 10)` pour les réponses justes et fausses.

### P1.7 — Village : boutons cadeau 🎁 doublement branchés & rafale de bugs anti-double-tap
- **Où** : `kicuit.html`, L1829 vs L4618 (`.vscr .gift`), et L3753, L4796, L4850, L4888–4893, L5000–5020, L5035–5037, L5068–5070, L5549, L5683.
- **Constats** :
  1. **Double écouteur `.gift`** : L1829 branche `onTap` sur tous les `.gift`, puis L4618 rebranche `onTap` sur `.vscr .gift` ⇒ dans tout le village, ouvrir le cadeau exécute `openPacks()` **deux fois** (son, voix et geste doublés).
  2. **Absence de verrou (`lock`/`busy`) pendant les transitions `vLater`/`cLater`/`gaLater`** :
     - `nature_saisons` (Nana L5000–5002) : retaper pendant 1,5 s après la 4e saison accède à `SEAS[undefined].good` ⇒ **`TypeError` non gérée**. Même absence de verrou pour Raf (L5016–5020, délai 4,2 s).
     - `ruche_ruche` (Raf `roles`, L4891–4893) : retaper pendant 1,2 s après la 5e question lit `ROLES[5].a` ⇒ **`TypeError` non gérée**. Même absence de verrou sur `quiz` (L4888).
     - `nature_meteo` (Nana L5035), `nature_eco` (Nana L5068), `marche_caisse` (Nana L4796), `ruche_butiner` (`danceTap` L4850), Corps `squelette` quiz (L3753), Garage `hoodTab` (L5549) et `tyreTab` (L5683) : tapoter plusieurs fois la bonne réponse pendant le délai incrémente le score autant de fois (validation instantanée d'un jeu entier en un seul tour).
- **Correction** : Supprimer L4618, et poser un drapeau `busy`/`lock` avant chaque `vLater`/`cLater`/`gaLater` (remis à `0` au redraw suivant).

### P1.8 — Rucher : performances 60 FPS (`innerHTML` de 15 SVG) et race sur `ruche_butiner`
- **Où** : `kicuit.html`, L4831 (`ruche_butiner`) et L4868–4870 (`ruche_ruche`).
- **Constats** :
  1. `animBees()` recrée `g.innerHTML` avec **15 `<svg>` imbriqués 60 fois par seconde** dans `requestAnimationFrame` : surconsommation CPU/batterie sur iPad et destruction permanente du nœud DOM `[data-q="1"]` (la reine) pendant les gestes tactiles.
  2. Dans `ruche_butiner` (L4831), le `vLater(..., 2500)` qui transforme une fleur en fruit appelle `draw()` sans vérifier `R.phase === 'fleurs'` : il peut écraser l'écran de la danse frétillante (Raf) ou téléporter l'abeille en arrière si l'enfant a cliqué une autre fleur entre-temps.
- **Correction** : Créer les `<g>` des abeilles une seule fois et mettre à jour leur attribut `transform` dans `vRaf` ; garder L4831 par `if (R.phase !== 'fleurs') return;` et ne mettre à jour que le `<span>` de la fleur concernée.

### P1.9 — Navigation `go()`, `z-index` de `#bubble` sous les modales, et double main sur les pochettes
- **Où** : `kicuit.html`, L54 vs L245/L322, L1847–1850, L2056–2065, L3533.
- **Constats** :
  1. **`#bubble` masquée par les modales** : `#bubble` est en `z-index: 30`, tandis que `.modal` est en `z-index: 60` et `#packM` en `z-index: 85`. Quand une modale appelle `say()` (garde-robe, cave, familles de fromages, bouquet, pochette), la bulle de Kicuit reste grisée **derrière** le voile sombre et ne peut plus être touchée pour réécouter la consigne.
  2. **Nettoyage incomplet dans `go()`** : `go()` n'appelle pas `leaveGarden()`, ne coupe pas `FS.timer`/`FS.ch`, et ne referme pas les modales ouvertes (ex. si l'enfant clique 🎁 → « Coller dans l'album » depuis le jardin, la fromagerie ou la cuisine pendant une cuisson).
  3. **Double main sur la pochette** : `openPacks()` affiche à la fois l'ancien emoji `.swipeh` (`👆`, L1847) **et** la nouvelle main SVG v44 `gesture()` (L1850).
  4. **Main fantôme dans `gesture()`** : L3533 vérifie `el.isConnected` mais pas la visibilité (`el.offsetParent !== null` ou `r.width > 0`). Si une modale se ferme dans les 700 ms, la main s'anime en haut à gauche de la scène.
- **Correction** : Passer `#bubble` au-dessus des modales (ou afficher le texte dans la modale et monter `#bubble` à `z-index: 88` quand pertinent sans masquer le haut des cartes), compléter `go()` (fermer `.modal:not(#packM)`, stopper Jardin/Fromagerie), retirer `.swipeh` de la pochette, et tester `el.getBoundingClientRect().width > 0` dans `gesture()`.

### P1.10 — Fromagerie : 4 bugs fonctionnels discrets
- **Où** : `kicuit.html`, L3126, L3260, L3375, L3428–3435, L3482.
- **Constats** :
  1. **Éponge jamais affichée (L3375)** : `it.care = null;` est exécuté **avant** `burst(cb, [it.care === 'frotter' ? '🧽' : '✨'], ...)` ⇒ `it.care === 'frotter'` est toujours faux.
  2. **Règle du bleu en cave (L3429)** : `wanjiCheese` teste `FS.flore === 'bleue'` (état global temporaire, non sauvegardé dans l'objet `it` de la cave) et ne désactive pas `#fKeep` pendant l'animation de dégustation.
  3. **Objectif sur fromage verrouillé (L3482)** : pour Raf, `fNewObj()` utilise `lim = fr + 1` alors que `chUnlocked()` verrouille dès l'indice `fr` (pour `reblochon`, `bleu`, `emmental`, `comte`) ⇒ peut demander un emmental ou un comté encore cadenassé.
  4. **IDs dupliqués** : `<clipPath id="sq">` dans `seauSVG()` (L3126) existe en double simultanément dans `#fMilk` et `#tSeau` pendant la traite (risque de rendu WebKit), et `id="fCaveGo"` (L3260) est dupliqué sur les deux boutons de cave.
  5. **Boutons sur `pointerdown`** : L3284 gère tous les boutons d'étapes de la fromagerie sur `pointerdown` au lieu de `onTap`, rendant les frôlements involontaires sur iPad immédiatement actifs.

### P1.11 — Synthèse vocale `speak()` : chevauchement de `setTimeout`
- **Où** : `kicuit.html`, L1374–1383 et L1392.
- **Constat** : `setTimeout(() => speechSynthesis.speak(u), 70)` n'est pas mémorisé ni annulé via `clearTimeout`. Deux appels à `say()` en moins de 70 ms font partir la première phrase **après** le `cancel()` de la seconde. De plus, toucher `#bubble` (L1392) appelle `speak(lastSay)` sans `immediate = true` (moins fiable pour réveiller Safari iOS sur un geste utilisateur).
- **Correction** : Stocker le timer (`clearTimeout(speakTimer); speakTimer = setTimeout(...)`) et passer `speak(lastSay, true)` sur le tap de `#bubble`.

---

## 5. Anomalies modérées, multi-familles, sécurité & hygiène (P2)

### P2.1 — Multi-familles (`pc/` : Perline & Calypso sur Android) et accords de genre
Le mécanisme `famille.js` / `pc/` est très astucieux, mais plusieurs détails « fuitent » l'origine Nana/Raf/iPad :

| Fichier & ligne | Texte actuel | Problème |
|---|---|---|
| `kicuit.html` L2343 | `$('frMag').textContent = isA() ? 'N' : 'R'` | Affiche `N` et `R` au lieu de `P` et `C` (`KF.a[0]` / `KF.r[0]`) |
| `kicuit.html` L1070 | *« Tourne l'iPad à l'horizontale ! »* | Fait référence à l'iPad sur les tablettes Android de `pc/` (*« Tourne la tablette »*) |
| `kicuit.html` L5802 | *« Safari peut effacer… (Fichiers, AirDrop…) »* | Vocabulaire uniquement iOS dans l'espace parents de `pc/` |
| `kicuit.html` L4049 | *« Au repos, un enfant de 10 ans est entre 70 et 110. »* | Mentionne « 10 ans » alors que `KF.ages === 0` masque les âges pour `pc/` |
| `kicuit.html` L5002 | *« Bien habillé ! »* (Nana Saisons) | Masculin pour Nana et Perline (enfreint la règle `CLAUDE.md` L165) |
| `cube.html` L922 | *« Trop fort ! »* (Nana) | Forme masculine (ou préférer *« Trop bien ! »* / *« Super fort(e) ! »*) |
| `kicuit.html` L2671, L4801, L4917 | *« vrai chef »*, *« champion du calcul »*, *« Piqué ! »* | `FAM.girl` (défini dans `famille.js` L5) n'est **jamais lu** ni dans `kicuit.html` ni dans `cube.html` ⇒ accords masculins pour Calypso |
| `cube.html` L1126, L1159, L1171, L1315, L1470, L1530, L1565 | *« Prêt ? »*, *« Tu t'es trompé ? »*, *« Sûr ? »*, *« Bloqué ? »*, *« vrai speedcubeur »* | Même oubli de `FAM.girl` pour Calypso (et certains écrans du solveur visibles aussi par Nana/Perline) |
| `pc/manifest.webmanifest` | `"orientation": "landscape"`, pas de `purpose: "maskable"` | Sur Android PWA installé, `"orientation": "landscape"` force le paysage même sur `cube.html` (conçu en colonne portrait) et l'icône risque d'être rognée |

### P2.2 — Sécurité et fiabilité des sauvegardes (Espace parents)
- **XSS DOM sur import JSON (`kicuit.html` L5828)** : `$('parMsg').innerHTML` interpole directement `d[k].stars` sans conversion numérique (`Number(d[k].stars) || 0`). De plus, `parImport` ne vérifie pas que `d.anna` et `d.rafael` sont bien des objets simples (et non des tableaux ou primitives).
- **Sauvegarde incomplète** : l'export JSON de l'espace parents sauvegarde `DBKEY` (`kicuit_v1` / `kicuit_pc_v1`), mais **n'inclut pas** la progression de `cube.html` (`cube-nana-v1`, `cube-rafael-v1`, `cube-pc-petit-v1`, `cube-pc-grand-v1`). Si Safari purge le `localStorage`, tout le progrès du Cube est perdu malgré la sauvegarde parentale.
- **Déclenchement `<input type="file">` après maintien 3 s (`kicuit.html` L5812)** : sur iOS Safari, appeler `$('parFile').click()` dans un `pointerup` après 3 s de maintien peut être bloqué par la politique d'activation utilisateur. Mieux vaut que le maintien de 3 s déverrouille un bouton (ou un `<label for="parFile">`) cliqué directement ensuite.
- **Tableau « Voir les progrès » (`kicuit.html` L5791)** : ne mentionne pas `tray.length` (autocollants déjà déballés mais pas encore collés dans l'album), pouvant donner l'impression qu'une pochette ouverte a disparu.
- **Migrations de schéma `G_()` / `F_()` (`kicuit.html` L2688, L3086)** : `Object.assign` est superficiel et le drapeau `_ok: 1` est enregistré dans `localStorage`, ce qui empêchera l'initialisation de futurs sous-champs si `gBlank()` ou `fBlank()` évoluent.

### P2.3 — Erreurs de français et petites incohérences pédagogiques/fonctionnelles
- **Quiz des os (`kicuit.html` L3752)** : génère *« touche **le mâchoire** »*, *« touche **le colonne vertébrale** »* et *« touche **le humérus** »*. Ajouter un article explicite par os.
- **Engrenages du Labo (`kicuit.html` L4577)** : au niveau 3 de Raf (`horloge`, `dir: -1`), la solution utilise **2 roues intermédiaires** (3 inversions), mais le message de bravo affiche *« Avec une roue au milieu, le sens s'inverse deux fois »* (ce qui décrit le mauvais chemin).
- **Circuit en série (`kicuit.html` L4356)** : le niveau 3 de Raf (*« deux ampoules en série, une seule boucle »*) accepte aussi un branchement en parallèle.
- **Cuisine (`#bowl` L2365–2374)** : retirer deux ingrédients en moins de 380 ms décale les indices `S.k.bowl` avant le `renderBowl()` et peut supprimer le mauvais ingrédient ; par ailleurs `.gift` reste actif pendant `cooking`/`feeding`.
- **Jardin (`openBouquet` L3028 & `harvest` L2996–2997)** : `.vase` sans `flex-wrap: wrap` déborde de la modale dès ~11 fleurs cueillies ; récolter des pommes de terre appelle `award('j_pdt')` (absent de `STICK`) et ne précise pas qu'elles vont au frigo.
- **Garage** : dans `hoodTab` (L5560), cliquer plusieurs fois « Attendre » empile des intervalles `gaEvery` ; dans `startTab` (L5276), le pivot SVG initial de `#gaFuelN` est `(345, 345)` au lieu de `(345, 350)` ; dans `hoodTab` (L5544/L5562), le texte demande à Raf de poser « pince rouge sur +, noire sur − » mais il n'y a qu'un bouton unique `📟 Mesurer` ; dans `lumTab` (L5632), le clignotant réécrit **tout** `$('gaLum').innerHTML` toutes les 380 ms, ce qui réinitialise en boucle l'animation SMIL de l'essuie-glace arrière.
- **Corps humain** : dans `oesoPush` (L3858), `r.animate([{rx:44},{rx:22},{rx:44}])` anime l'attribut SVG `rx` via WAAPI (support inconsistant sur Safari, préférer `transform: scaleX(...)`) ; dans `gutStage` (L3908), le filtre `<filter id="glowN"><feGaussianBlur/></filter>` appliqué à des bulles animées à 60 FPS contredit la règle perfs iPad de `CLAUDE.md` ; dans `cupsStart` (L4195–4196), la croquette `🦴` et `〰️` s'affichent dans le bouton et Wanji glisse immédiatement sous le bon bol ; dans `patientHTML` (L4245), l'épine de Wanji est un emoji cactus `🌵` ; dans `handsGame` (L4312), les mains à laver sont deux simples ovales beiges sans doigts.
- **Tuyaux (`tuyaux_course`, Nana L5193)** : en état `stuck`, si l'eau boucle vers une case déjà remplie, la rotation sur `F.c2` ne vérifie pas `K.wet` et peut casser le tuyau déjà mouillé.
- **Voix sur `cube.html` (L746–748)** : contrairement à `kicuit.html`, `cube.html` ne sélectionne pas explicitement une voix `fr-FR` locale (`pickVoice()`), ce qui peut provoquer une voix de repli moins naturelle sur Android/iPad.

### P2.4 — Hygiène du dépôt, accessibilité et dette technique
- **Dossier `_to_delete/git-incomplet/`** *(correction de Claude : ce dossier n'est que dans la copie locale `F:\Kicuit`, il n'existe pas dans le dépôt ni sur GitHub Pages ; rien à faire côté site)* : contient un dossier `.git` incomplet (`config` avec l'URL du dépôt, `hooks/`, etc.). À supprimer avant tout déploiement sur GitHub Pages (qui sert la racine de `main`).
- **Code mort identifié dans `kicuit.html`** :
  - Recettes/fromages retirés : `ING.montdor`, `ING.cancoillotte` (L1574–1575), `DISH.pdtCancoillotte` (L1599), `#fGoat`/`#fSheep` (L1201–1202, L471–472), `UNLOCKS_F = []` (L3088), gestes `fondre`/`rouler`/`presser`/`raie`/`sangle` dans `runSign` (L3269–3273, L3331, L3386, L501–502).
  - Ancien Garage « voiture qui roule » : ~25 lignes mortes dans `carSVG()`/`bodyPath()` (L5724–5739) pour `kart`, `camion`, roues `velo`/`tt`/`monster` et moteurs `pedales`/`petit`/`gros`/`fusee` qui ne sont plus sélectionnables.
  - Divers : `banner0()` (L2085), `const names = {...}` inutilisé (L2243), `.fcard .fc` redéfini 6 lignes plus bas (L508 vs L514), `c.g[0]>=7?'gros':'gros'` (L3295), `SND.eau&&0` (L4967), `.replace(x, x)` sans effet (L4797 & L5037), classe `.b-green` inexistante (L5805), 2 dégradés inutilisés dans `#g3defs` (`w3Coat`, `w3CoatD`), 3 icônes inutilisées dans `ICO` (`garage`, `play`, `star`), et `chUnlocked()` L3093 redondante avec L3094.
- **Accessibilité & cibles tactiles** :
  - Dans `kicuit.html`, seuls `#homeBtn` et quelques éléments ont un `aria-label` ; tous les autres `.iconbtn` remplis par `IC(...)` (SVG `aria-hidden="true"`) n'ont plus d'intitulé accessible.
  - Dans `cube.html`, les boutons `.link` (*Autre mélange*, *Je ne sais plus*, *Vider cette face*) ont une hauteur inférieure aux 44 px garantis sur les autres contrôles (L308).
- **Portabilité script** : `bump-version.sh` (L10) utilise `sed -i` (GNU), qui échoue sous macOS (`BSD sed` exige `sed -i ''`).
- **Maintenabilité** : à près de 6 000 lignes dans un fichier unique, les collisions CSS et les oublis de nettoyage entre ateliers deviennent structurellement probables. Sans introduire de bundler, séparer les modules (`kicuit.css`, `core.js`, `cuisine.js`, `jardin.js`, `fromage.js`, `corps.js`, `labo.js`, `garage.js`, `village.js` — tous listés dans `sw.js`) et ajouter un script `check.mjs` lancé avant `./bump-version.sh` réduirait drastiquement le risque de régression.

---

## 6. Plan d'action recommandé

### Étape 1 — Correctifs rapides à fort impact (< 1 h)
1. Supprimer `$('kGift').style.right=...;` (`kicuit.html` L2342) → répare le cadeau de Raf en cuisine.
2. Ajouter `'l_court'` à la liste `raf` (`kicuit.html` L1803) → débloque la complétion Ateliers / Labo de Nana.
3. Corriger les **5 collisions CSS** (`#lWork` quadrillé, `#gWx .rays`, `.magnet`/`.hint` du frigo, `.slotc .cbar`, `.c3d .face`) et retirer `.swipeh` de la pochette.
4. Remplacer `p.stars++` par `addStar()` en Cuisine, Jardin et Fromagerie + corriger le texte « dès qu'il sera construit » (L2638).
5. Corriger `runStart()` (`cStop()`), `pulseTap()` (`clearInterval`), `flotteStart()`/`dropObj()` (`try/finally` + reset `FL.busy`), et `stomStage()` (tester `VY.mix >= 100` sur `pointerdown`).
6. Supprimer le double branchement `.vscr .gift` (L4618). *(Le dossier `_to_delete/` n'est pas dans le dépôt.)*

### Étape 2 — Fiabilisation gameplay, Cube & Hors-ligne (2–3 h)
1. Ajouter `fLater()`/`fStop()` en Fromagerie + compléter `go()` (fermeture des modales, arrêt Jardin/Fromagerie) + corriger `fCaveIn` (L3375), `seauSVG` (`clipPath` unique) et `fNewObj` (`lim = fr`).
2. Poser un verrou `lock`/`busy` sur toutes les transitions différées du Village (`saisons`, `meteo`, `eco`, `caisse`, `ruche`), du quiz squelette et du Garage, et corriger les 3 bugs du Marché (balance retrait, `M.tries`, caisse `11/10`).
3. Dans `cube.html` : supprimer l'ambiguïté des faces opposées en mode détective (Nana), durcir `getWorker()`/`solveState()`/`needCube()`, débloquer les boutons tempo après `d.reset`, et retirer la dépendance Google Fonts.
4. Durcir `sw.js` (préfixe `kicuit-`, `{ cache: 'reload' }` à l'installation, filtrage `GET` + même origine + `r.ok` + `{ ignoreSearch: true }`).
5. Optimiser `animBees()` dans le Rucher (mise à jour `transform` sans reconstruire `innerHTML` à 60 FPS) et corriger `speak()` (`clearTimeout` + `immediate = true` sur `#bubble`).

### Étape 3 — Finitions multi-familles, sécurité & outillage (1–2 h)
1. Exploiter `FAM.girl` / `KF` pour les accords de genre (Nana/Perline/Calypso), corriger l'aimant du frigo (`KF.a[0]`/`KF.r[0]`), neutraliser « iPad / Safari / AirDrop / 10 ans », et corriger les 3 articles du quiz des os + le texte de l'engrenage `horloge`.
2. Assainir `parImport()` (éviter `innerHTML` sur les données importées, valider le schéma), inclure les clés `cube-*` dans l'export/import parental, et fiabiliser le déclenchement `<input type="file">` sur iOS Safari.
3. Nettoyer le code mort (`montdor`/`cancoillotte`/animaux retirés/dégradés inutilisés) et ajouter un script de vérification automatisée (`node check.mjs`) exécuté avant chaque `./bump-version.sh` :
   - `node --check` sur tous les scripts ;
   - vérif. des 16 recettes + 160 autocollants (`raf` vs accessibilité Nana) + `ICO` + collisions CSS ;
   - simulation `cubejs` des formules et de `coachStage()` ;
   - vérif. de parité `pc/` ↔ racine.

---

## 7. Audit Produit v44 : plafonds de verre actuels (Pédagogie, Ludique, Graphisme)

Au-delà des bugs techniques (Sections 3 à 5), la v44 est déjà une **excellente collection d'ateliers éducatifs**, mais elle atteint aujourd'hui 6 plafonds structurels qui l'empêchent de passer dans la catégorie des **jeux inoubliables** (niveau *Toca Boca*, *Sago Mini*, *DragonBox*, *Animal Crossing* en version familiale 100 % hors-ligne) :

| Dimension | Ce qui fonctionne déjà très bien (v44) | Plafond de verre actuel |
|---|---|---|
| **Pédagogie** | Vraie causalité physique/culinaire/biologique, double niveau `T(nana, raf)` remarquable, règle sécurité chien exemplaire, révision du jour dans `cube.html`. | **Ateliers en silos** : pas de révision espacée dans `kicuit.html`, peu de démarche scientifique explicite (Hypothèse → Test → Loi) hors *Flotte ou coule*, zéro passerelle vers la **vraie vie** (contrairement au Cube), et espace parents réduit à des compteurs bruts. |
| **Ludique / Rétention** | Album d'autocollants ultra-motivant, pochettes à déchirer, commandes de Wanji, secrets rigolos. | **Rejouabilité inégale** : une fois les étoiles « première fois » obtenues (Corps, Labo, Garage, Nature), peu de raisons d'y revenir ; pas de **rituel court du jour**, aucune **activité coopérative fratrie** (5 ans + 10 ans ensemble sur la même tablette), et la Maison reste visuellement figée malgré les exploits. |
| **Graphisme & DA** | Style SVG « 3D douce » contour prune `#3b2f5c` superbe (maison, Kicuit, Wanji, icônes `ICO` v43, décors v44). | **Hétérogénéité visuelle** : mélange permanent entre SVG artisanaux et **emojis système** (🍎🧀🐝🔧) dont le rendu varie fortement entre iPadOS et Android (`pc/`) ; Kicuit et Wanji manquent d'expressions émotionnelles dynamiques ; pas d'atmosphère vivante (heure du jour / météo visible depuis les pièces) ; `cube.html` a une DA encore déconnectée de Kicuit. |
| **Audio & Game Feel** | Bruitages réalistes WebAudio (`SND`), voix fr-FR bien dosée pour Nana. | **Silences plats pour Raf** : quand la voix TTS est coupée, les interactions manquent de réactions sonores tendres (petits sons robotiques de Kicuit, réactions de Wanji, signatures musicales courtes d'entrée de pièce, sons différenciés par matière bois/métal/papier). |
| **Passerelle Kicuit ↔ Cube** | Deux pages propres reliées par `index.html`. | **Deux univers séparés** : réussites du Cube invisibles dans la Maison et l'Album, sauvegardes disjointes (oubliées de l'export parental). |
| **Architecture** | Zéro dépendance, instantané, 100 % hors-ligne. | **Monolithe saturé** (`kicuit.html` à ~6 000 lignes) : chaque ajout crée des collisions CSS et des oublis de nettoyage entre écrans. |

> **Garde-fous respectés pour la v2.0** (conformes aux choix de `CLAUDE.md`) : on reste en **100 % SVG dessiné contour prune + vanilla JS/CSS/WebAudio hors-ligne** (pas d'images 2.5D IA, pas de frameworks lourds, pas de canvas particules permanent, pas de filtres SVG coûteux sur mascottes, pas de zoom caméra dans `go()`, pas de voiture qui roule au garage, pas d'humour scato, Kicuit toujours concis, zéro *dark pattern* addictif).

### Baromètre honnête des 11 modules actuels (v44)

Tous les ateliers ne sont clairement **pas au même niveau de finition**. La Maison, l'Album, Le Cube, la Cuisine, le Jardin et la Fromagerie placent la barre très haut ; à l'inverse, **le Garage (« la voiture »)** et **le Corps humain** accusent un vrai décrochage visuel et interactif (et dans une moindre mesure le Labo et Marché/Nature) :

| Module / Atelier | Note v44 | Verdict franc | Priorité v2.0 |
|---|---|---|---|
| **La Maison (`hubSVG`) & Album** | ⭐⭐⭐⭐½ | **La référence à atteindre partout** : vrai charme illustré SVG, progression claire, pochettes très réussies. | Enrichir (maison évolutive, stickers vivants, cycle jour/soir). |
| **Le Cube (`cube.html`)** | ⭐⭐⭐⭐½ | **Pépite pédagogique & mathématique**. Manque surtout l'unité DA avec Kicuit + 3 finitions (mode détective, worker, coach express). | Unification DA + passerelle Kicuit. |
| **Cuisine & Jardin** | ⭐⭐⭐⭐ | **Meilleures boucles ludiques** : vrais gestes physiques, humour, liens inter-ateliers. Gâchés par les emojis d'ingrédients et quelques bugs P0/P1. | Sprites SVG `ART` + chaînes recettes/marché. |
| **Fromagerie** | ⭐⭐⭐⭐ | **Superbe progression pédagogique** (eau % → dureté) et bons gestes. À fiabiliser (P0.6, P1.10) et habiller un peu plus. | Stabilisation + finitions visuelles. |
| **Village — Rucher & Tuyaux** | ⭐⭐⭐½ | Concepts malins (danse frétillante, extracteur, Pipe Mania), mais décors encore nus et perf abeilles à corriger (P1.8). | Décors illustrés + sprites SVG. |
| **Laboratoire** | ⭐⭐⭐ | Très bonnes idées (circuits, CMY/RGB, engrenages), mais rendu « tableau scolaire plat » (quadrillage v44 cassé par P1.1), emojis partout, faible rejouabilité. | Réparer DA + démarche scientifique & défis. |
| **Village — Marché & Nature** | ⭐⭐⭐ | Bons contenus maths/sciences, mais trop de QCM/boutons plats et visuels minimalistes (météo, chaînes alimentaires). | Décors vivants + expériences interactives + Coop Marché. |
| **Corps humain** | ⭐⭐ | **Pas au niveau** : 4 des 5 sens réduits à des QCM emojis, mains en « 2 ovales beiges » (L4312), coureur en bonhomme bâton (L3958) face à un Wanji figé, `🌵` pour l'épine (L4245), Docteur Kicuit réduit à cliquer des boutons sauf dents/mains. | **Refonte majeure v2.0** (voir Section 8.4). |
| **Garage (« la voiture »)** | ⭐⭐ | **Pas au niveau** (malgré l'excellent moteur 4 temps !) : capot en 6 rectangles plats + emojis (L5518), voltmètre en 1 clic sans pinces (L5544), tableau de bord/lumières schématiques, pneu sans clé animée, peinture orpheline avec code mort de l'ancien jeu (L5725). | **Refonte majeure v2.0** (voir Section 8.4). |

---

## 8. Vision Version 2.0 — Transformer Kicuit & Le Cube en un vrai « Banger »

L'ambition de la v2.0 n'est pas d'empiler 5 nouvelles pièces, mais de **sublimer l'existant** en reliant les 10 ateliers dans un **monde vivant, réactif, coopératif et artistiquement unifié**.

### 8.1. Couche Pédagogique v2.0 — Apprendre en profondeur sans jamais « faire école »

#### 1. « La Boîte à Souvenirs » : répétition espacée ludique dans Kicuit
Transposer la brillante idée de la *Révision du jour ☀️* de `cube.html` dans la Maison de Kicuit :
- Chaque notion découverte (ex. *pourquoi le bleu est interdit à Wanji*, *un métal non magnétique*, *l'étape de condensation*, *quel os protège le cerveau*, *à quoi sert la présure*) est mémorisée avec une date de dernière réussite.
- Kicuit propose de temps en temps (dans le rituel du jour ou en touchant sa boîte à souvenirs) **3 micro-questions visuelles ultra-courtes** (30 secondes, zéro pression) choisies parmi les notions vues il y a 3 jours, 1 semaine ou 1 mois.
- Récompense : une **étincelle dorée** sur l'autocollant correspondant dans l'Album (« Maîtrisé ! »).

#### 2. Vraie démarche scientifique pour Raf (10 ans) & « Carnet de Savant »
Étendre la mécanique d'hypothèse (`L.pred` de *Flotte ou coule*) à tous les ateliers scientifiques et techniques :
- **Boucle Hypothèse → Expérience → Observation → Règle** :
  - *Labo* : avant de fermer l'interrupteur ou de lancer les engrenages, Raf prédit « Quelles ampoules vont s'allumer ? » ou « Dans quel sens tournera la dernière roue ? ».
  - *Fromagerie / Cuisine* : avant de modifier la température ou la durée d'affinage, prédire la texture ou le défaut attendu.
  - *Nature* : dans la prairie sans renards (`SIM`), ajuster 2 paramètres (herbe / lapins / renards) et observer la courbe simplifiée sur 4 saisons.
- **Le Carnet de Savant (à côté du Carnet de recettes)** : un vrai herbier / cahier illustré à spirales qui se remplit automatiquement avec des **fiches visuelles de 2 lignes** (« Ce que j'ai prouvé ») + schémas SVG interactifs (cycle de l'eau, 4 temps du moteur, échelle des fromages, pyramide alimentaire, circuits série/parallèle).

#### 3. Étayage adaptatif (Scaffolding) pour Nana (5 ans)
Aujourd'hui, Nana reste au même niveau de guidage même après avoir réussi 10 fois un geste.
- **Autonomie progressive douce** : après 3 réussites d'une même tâche (ex. circuit électrique, pesée de la balance, nettoyage des dents, tri des saisons), l'indice lumineux attend 4 secondes avant de s'allumer : Nana a la fierté de trouver **toute seule**, tout en gardant le filet de sécurité si elle hésite.
- **Éveil pré-lecture, logique & numération intégré naturellement** :
  - Au *Marché* : reconnaissance de petites quantités par groupement visuel (constellations de dés / boîtes de 5 et 10) plutôt que simple comptage 1 par 1.
  - Dans *Tuyaux* et *Cube Nana* : renforcer le vocabulaire spatial explicite (gauche/droite, haut/bas, avant/après, « le contraire »).
  - Dans l'*Album* : option discrète « Écouter les syllabes » sur les mots des autocollants pour Nana (ex. `CA-ROT-TE`, `FROM-AGE`) si elle touche le titre du sticker — zéro contrainte, pur plaisir de découverte à 5–6 ans.

#### 4. Pont Écran → Vraie Vie : « Les Missions dans la Vraie Maison »
S'inspirer du coup de génie *« Sur ton vrai cube »* de `cube.html` pour relier le jeu au monde réel :
- Un petit panneau **« En vrai ! »** (validable uniquement par un parent ou en duo parent-enfant) propose des mini-défis concrets liés aux ateliers déjà ouverts :
  - *Cuisine* : « Casse un œuf ou mesure 200 g de farine avec papa/maman ».
  - *Corps* : « Pose ta main sur ton cœur avant et après 10 sauts ».
  - *Jardin / Nature* : « Repère un nuage dehors et devine s'il annonce la pluie » / « Trouve une abeille ou une coccinelle sans la déranger ».
  - *Fromagerie* : « Goûte un fromage à pâte molle et un à pâte dure et compare leur dureté ».
  - *Garage* : « Regarde où est la valve du pneu sur la vraie voiture (ou sur ton vélo) ».
- Validation parentale (maintien 2 s) → **pochette spéciale « Explorateur du Vrai Monde »** avec autocollants uniques !

#### 5. Passerelle & montée en gamme de `cube.html`
- **Coach compatible Méthode Express** : mettre à jour `coachStage()` pour reconnaître OLL-croix / Sune / T-perm / U-perm et guider Raf aussi sur ses niveaux 10–14.
- **Mode « Fantôme de record »** : pendant les défis chronométrés de Raf, afficher en temps réel l'avance/retard par étape (`S.splits`) face à sa propre meilleure manche (jamais de classement contre d'autres, uniquement progresser contre soi-même).
- **Mini-jeu « Repérage éclair » (Raf, 10–15 s)** : flash d'un cube 3D pendant 2 s → identifier quel cas du Poisson (0/1/2 coins) ou quel mouvement aligne les phares (développe le *lookahead* des vrais cubeurs).
- **Lien avec la Maison** : chaque palier franchi dans `cube.html` (ex. 4/8/16 jeux Nana, méthode débutant / express / sub-2 min Raf) débloque un **trophée Rubik's Cube animé** sur l'étagère de la Maison de Kicuit + 3 autocollants bonus dans l'Album.

#### 6. Espace Parents v2.0 : « Carnet de Bord & Rituel de Fin Doux »
- **Vue pédagogique claire** (au lieu d'une simple liste de chiffres) :
  - « Cette semaine » : ateliers visités, notions découvertes, progression Cube.
  - **« 3 idées pour en parler à table »** générées automatiquement à partir des dernières activités jouées (ex. *« Nana a découvert pourquoi on ne chasse pas les abeilles : demandez-lui ce qu'elles fabriquent avec le nectar ! »* / *« Raf a réussi le moteur 4 temps : demandez-lui quel temps fait tourner les roues ! »*).
- **Sablier bienveillant (optionnel, réglable par le parent : 15 / 20 / 30 min)** :
  - 2 minutes avant la fin, le ciel de la maison passe en **crépuscule doux**, Wanji bâille et se couche dans son panier, et Kicuit annonce gentiment *« Encore un dernier plat / une dernière mission, et on fait dodo ! »*.
  - À la fin de l'action en cours (jamais en coupant brutalement un jeu !), Kicuit met son bonnet de nuit et s'endort jusqu'à la prochaine fois. **Énorme valeur pour les parents** : fin de session apaisée, sans crise.

---

### 8.2. Couche Ludique & Game Design v2.0 — Un écosystème vivant & jouable à deux

#### 1. Un Monde Vraiment Interconnecté (Boucles croisées entre ateliers)
Aujourd'hui seuls Jardin→Frigo, Fromagerie→Frigo et Rucher→Marché communiquent. En v2.0, **toutes les pièces se répondent** :
- **Chaîne Gastronomique complète** :
  - *Jardin* (fraises, tomates, blé→farine, patates, herbes) + *Rucher* (miel) + *Fromagerie* (lait, camembert, comté, reblochon) → **Cuisine** (nouvelles recettes signature : *tartines chaudes miel-fromage*, *tarte aux fraises du jardin*, *gratin complet*, *gâteau au miel*) → **Étal du Marché** où les clients achètent les plats et paniers préparés par l'enfant !
- **Chaîne Ingénierie & Village** :
  - *Labo* : réussir le circuit de la lampe illumine la **guirlande du Jardin et de la Maison** ; réussir les engrenages accélère le **moulin à farine du Jardin**.
  - *Garage* : une petite « révision rapide » (pression des pneus + phares + essence) permet de faire la **tournée de livraison** des fromages et pots de miel au Marché (animation sur la carte du village, sans jeu de conduite).
  - *Nature* : la météo mesurée à la station du Village devient la météo synchronisée du Jardin, et les fleurs pollinisées au Rucher augmentent les récoltes de fraises du Jardin.

#### 2. Le Rituel du Matin : « La Gazette de Kicuit » (3 missions douces)
À l'ouverture du jeu, un petit journal illustré (1 touche pour ouvrir, jamais obligatoire) présente **3 missions courtes du jour** adaptées à l'âge et à ce qui est débloqué :
1. **Une commande gourmande ou récolte** (ex. *« Wanji rêve d'une crêpe aux fraises du jardin »*).
2. **Une mission d'atelier** (ex. *« Vérifie les feux de la voiture avant la pluie »* ou *« Soigne 1 patient chez Docteur Kicuit »*).
3. **Un clin d'œil malin / révision** (ex. *« 3 cartes dans la Boîte à Souvenirs »* ou *« 1 défi sur Le Cube »*).
- **Philosophie bienveillante** : **aucune punition si on manque un jour** (pas de *streak* cassé). Chaque mission tamponne un joli timbre sur la Gazette ; 3 timbres = une **Pochette Dorée de la Gazette** !

#### 3. Le « Killer Feature » Familial : Mode Coop Fratrie (5 ans + 10 ans sur la même tablette !)
C'est l'évolution qui transforme un jeu solo en **souvenir d'enfance partagé** entre Nana & Raf (et Perline & Calypso). Un 3e bouton sur « Qui joue ? » : **« Jouer ensemble ! »** avec **4 mini-jeux asymétriques** où le petit (côté gauche, gros boutons guidés) et le grand (côté droit, précision/calcul) ont chacun un rôle indispensable :
1. **Service Express en Cuisine (Duo)** : Nana choisit les bons ingrédients et retourne la crêpe/remue la casserole ; Raf règle le four, surveille la minuterie et sert la commande de Wanji avant que le client suivant n'arrive.
2. **Marché en Équipe (Duo)** : Nana écoute le client et remplit la cagette avec les bons fruits/légumes ; Raf pèse, calcule le total et rend la monnaie.
3. **Garage Chrono (Duo)** : Nana passe le bon outil qui s'allume et gonfle le pneu ; Raf vérifie l'huile, serre les boulons en étoile et contrôle les 2,2 bars.
4. **Cube Mystère (Duo)** : Nana fait 2 ou 3 mouvements secrets sur le cube 3D (ou vrai cube), puis Raf doit les deviner / réparer — ou inversement, Raf prépare une petite figure que Nana reproduit pas à pas.
- Récompense : une page dédiée **« Nos Exploits Ensemble »** (10 autocollants coop partagés sur les deux profils !).

#### 4. Une Maison qui s'embellit à chaque exploit (Méta-progression tangible)
Au lieu de simples étoiles sous les bandeaux, la **Maison de Kicuit (`hubSVG`) devient le trophée vivant** des enfants :
- Récoltes du Jardin → fleurs colorées aux rebords des fenêtres, épouvantail visible dans la cour, tournesol géant.
- Labo → guirlande lumineuse sous l'avant-toit + petit panneau solaire sur le toit.
- Rucher → ruche peinte près du pommier avec 2 abeilles calmes.
- Fromagerie → panneau bois sculpté « Fromagerie » et petit banc à lait devant la grange.
- Nature → girouette coq qui tourne au vent sur le toit et pluviomètre au jardin.
- Garage → la voiture repeinte par l'enfant (`P().car.col`) est **vraiment garée** devant le garage avec sa couleur !
- Le Cube → un petit cube brillant posé sur le rebord de la fenêtre du salon.
- **Micro-jouets sur la Maison** : toucher la cloche la fait sonner, toucher Wanji permet de lui lancer une carotte, toucher les nuages fait passer un arc-en-ciel, toucher la montgolfière la fait klaxonner gentiment.

#### 5. L'Album 2.0 : « Le Grimoire Vivant »
Les autocollants sont déjà la star du jeu — en v2.0, on pousse leur qualité au niveau d'un jeu collector :
- **Autocollants vivants au toucher** : dans l'Album, toucher n'importe quel autocollant collé joue une **micro-animation** (saut, scintillement, rotation), son **bruitage** (ex. *meuh* pour Marguerite, *vroum* pour le rupteur, *pop* pour le fromage à trous) et un **petit fait rigolo** lu à Nana / affiché à Raf.
- **Déballage de pochette encore plus tactile** : résistance légère quand on tire la languette de déchirement, son de papier froissé progressif synchronisé avec `--t`, suspense renforcé sur les cartes brillantes/holographiques (inclinaison 3D douce au glissement du doigt sur la carte holographique, reflet qui suit le doigt !).
- **Studio « Ma Page » amélioré** :
  - 3 scènes sauvegardables (au lieu d'1 seule page), avec fonds légèrement animés (lucioles en forêt, étoiles qui scintillent dans l'espace, vagues lentes à la plage, salon de Kicuit).
  - Ajout de **bulles de BD simples** (« Miam ! », « Wouf ! », « Eurêka ! ») et d'accessoires à poser sur la scène.
  - **Export « Carte Postale » (PNG)** via Canvas 100 % local (menu Partager iPad / téléchargement Android) pour imprimer les scènes des enfants ou les envoyer à la famille !

---

### 8.3. Couche Graphique, Motion & Audio v2.0 — Qualité « Livre Illustré Animé » (100 % SVG, 60 FPS)

Tout en restant fidèle à la ligne choisie par Anthony (**SVG dessiné contour prune `#3b2f5c`, style 3D douce, zéro PNG IA, léger sur iPad Safari & Android**), 6 chantiers visuels et sonores font faire un bond spectaculaire au ressenti global :

#### 1. Unité Artistique Pragmatique : stratégie SVG en 3 paliers (pas de « tout redessiner d'un coup »)
Remplacer brutalement les **253 emojis uniques** des 7 salles et les **136 autocollants en emoji** (sur 160) d'un seul coup serait un chantier énorme et inutile. La bonne nouvelle mesurée directement dans `kicuit.html` : **une grande partie est déjà dessinée en SVG**, mais sous-utilisée hors de son atelier d'origine !

| Inventaire réel `kicuit.html` (v44) | Déjà en SVG aujourd'hui | Réutilisable immédiatement (0 dessin) |
|---|---|---|
| **Ingrédients (`ING`)** | **12/12 actifs** (`ingSVG` L1560–1579) | À réutiliser dans Jardin (`cropIcon`), Voyage du repas, Marché, Labo et Autocollants |
| **Plats (`DISH`) & Fromages (`CH`)** | **17/17 plats** (`dishSVG`) & **7/7 fromages** (`cheeseSVG`) | Déjà utilisés en Cuisine/Fromagerie et sur 23 autocollants — réutilisables en badges composés |
| **Icônes (`ICO`, v43) & Mascottes** | **49 icônes** `#3b2f5c` + `kicuitSVG`, `wanjiSVG`, `cowSVG`, `teddySVG`, `beeSVG`, `HIVE`, `plantSVG`, `RADIS`, `FLOWER`, `carSVG` | Couvrent directement **+58 autocollants** sans dessiner un seul nouveau SVG ! |
| **Autocollants (`STICK`, 160 total)** | **24/160** (16 plats + 7 fromages + 1 radis) | **→ ~82/160 dès le Palier 1** (0 dessin), puis **~120/160 au Palier 2** (~25 nouveaux SVG) |

**Plan réaliste en 3 paliers** :
- **Palier 1 — Réutilisation pure (0 nouveau dessin, ~1 h)** : brancher le mapping `STICK_REUSE` + `badgeSVG()` (Section 10.3.B) sur `sart()` et réutiliser `ingSVG`/`dishSVG`/`cheeseSVG`/`IC()`/`plantSVG` dans `cropIcon`, *Voyage du repas*, *Marché* et *Labo*. Les autocollants passent de **24 à ~82/160 en SVG** et **aucun ingrédient ni fromage n'est à redessiner**.
- **Palier 2 — Les ~25 dessins qui font 80 % du rendu (1 session)** : ne dessiner que les **gros emojis qui cassent l'immersion** — voyants ISO & outils du **Garage** (8), vraies mains + écharde + outils de **Docteur Kicuit** (6), et les ~11 objets/aliments récurrents sans SVG (`pomme`, `carotte`, `pain`, `bonbon`, `glacon`, `cactus`, `caillou`, `eponge`, `bois`, `clou`, `couronne`). Grâce aux badges composés, on atteint **~120/160 autocollants en SVG** et des ateliers Garage/Corps/Labo visuellement homogènes sur iPad **et** Android (`pc/`).
- **Palier 3 — Finition au fil de l'eau (jamais bloquante)** : **garder volontairement les emojis** là où ils fonctionnent très bien (particules `✨⭐🎉`, labels de boutons `🔄✅`, petits détails secondaires) et ne convertir les ~35–40 derniers autocollants que progressivement, au rythme des mises à jour.

> **Consigne de Claude :** ce plan en paliers est **remplacé par la section 0.3** (chaque autocollant devient une petite scène unique, cible atteinte en v48–v60).

#### 2. Système d'expressions & langage corporel de Kicuit et Wanji
Des personnages vivants multiplient l'attachement affectif :
- **6 humeurs SVG modulaires** (`idle`, `happy`, `proud`, `curious`, `oops`, `alert`) implémentées par simple classe CSS sur des calques `<g>` existants (coût CPU quasi nul, zéro reflow) :
  - *Kicuit* : forme des yeux LED (`^ ^` joyeux, `o o` surpris, `?` curieux, lunettes de vitesse dans le Cube), antenne qui pulse doucement en jaune/vert/rouge selon la situation, toque qui rebondit légèrement lors des réussites.
  - *Wanji* : clignement d'yeux naturel (en préservant son œil droit demi-vairon !), oreilles qui se couchent légèrement devant le munster ou s'il y a du tonnerre, langue joyeuse devant une carotte ou du comté, bâillement en mode crépuscule, queue qui frétille à une vitesse liée à son enthousiasme.
- **Micro-interaction universelle** : toucher Kicuit ou Wanji n'importe où déclenche une petite réaction tendre (chatouille, petit saut, cœur discret, réplique drôle).

#### 3. Atmosphère Vivante : Heure du Jour & Fenêtre Ouverte sur le Dehors
- **Cycle lumineux calé sur l'horloge locale** (avec un petit bouton discret soleil/lune pour tester ou forcer le jour) :
  - *Matin (6 h–11 h)* : ciel frais bleu-pêche, rosée douce.
  - *Journée (11 h–17 h)* : palette lumineuse actuelle.
  - *Fin d'après-midi (17 h–20 h)* : lumière dorée chaude, ombres allongées.
  - *Soirée calme (20 h+)* : bleu nuit velouté, **fenêtres de la maison allumées en ambre chaud**, lune souriante, 5–6 lucioles en CSS pur.
- **Continuité spatiale** : dans la Cuisine, la Fromagerie et le Corps/Labo, la petite fenêtre du décor `roomBgSVG()` reflète **le vrai ciel et la vraie météo actuelle** (soleil, pluie qui glisse sur la vitre, nuages, crépuscule) — détail magique qui donne l'impression d'être dans une vraie maison !

#### 4. Harmonisation des décors & refonte DA de `cube.html`
- **Tous les lieux au niveau de `hubSVG()` / `roomBgSVG()`** :
  - Habiller les 4 lieux du Village (auvent rayé du Marché, clairière ensoleillée du Rucher, observatoire bois/colline de la Nature, mur en briques/fontaine des Tuyaux) avec le même langage graphique que les ateliers v44.
  - Utiliser une **palette chromatique de signature par pièce** cohérente dans les boutons, onglets et cadres (ex. Cuisine terracotta/miel, Jardin sauge/soleil, Fromagerie crème/bois, Corps corail doux/bleu clair, Labo bleu cahier/citron, Garage bleu pétrole/orange mécanique).
- **Unifier `cube.html` avec la DA Kicuit** :
  - Remplacer Google Fonts par la police arrondie locale (`ui-rounded`), adopter le fond crème chaleureux, les cartes arrondies à relief doux et les boutons de la charte Kicuit.
  - Intégrer un **mini-Kicuit coach** en coin d'écran (avec casquette/chrono pour Raf, souriant pour Nana) et un rendu des autocollants du cube 3D légèrement biseauté/brillant + flèches directionnelles courbes plus lisibles.

#### 5. Game Feel & Micro-Animations Tactiles (sans lourdeur)
- **Anticiper et récompenser chaque toucher** : léger enfoncement sur `pointerdown`, rebond élastique subtil (`cubic-bezier(.34, 1.56, .64, 1)`) au relâchement.
- **Effets physiques courts et propres** :
  - *Cuisine* : vapeur qui monte au-dessus de la poêle/casserole selon la chaleur, beurre qui grésille, nuage de farine discret quand on verse.
  - *Fromagerie* : gouttes de petit-lait qui tombent en cadence à l'égouttage, brillance de l'eau quand on frotte le munster.
  - *Labo* : reflets animés sur l'eau de l'aquarium et ondulation de surface quand un objet tombe dans *Flotte ou coule*.
  - *Album* : l'autocollant tenu au doigt s'incline légèrement selon la vitesse de glissement (`rotate(clamp(-8deg, dx*0.4, 8deg))`) et « claque » avec une onde douce en se collant !
- **Aération visuelle** : simplifier les écrans les plus chargés (Marché Raf, Fromagerie, Corps) en regroupant les contrôles secondaires dans des zones plus respirantes, avec des contrastes WCAG AA partout.

#### 6. Identité Sonore & Foley v2.0 (WebAudio 100 % hors-ligne)
- **Micro-jingles de lieu (1–1,5 s)** : 3–4 notes chaleureuses en synthèse douce à l'entrée de chaque pièce (marimba en Cuisine, oiseau/flûte au Jardin, clochette alpine en Fromagerie, arpège cristallin au Labo, accordéon/cloche au Village, petit riff mécanique au Garage).
- **Foley par matériau** : distinguer le *toc* bois (jardin, fromagerie), le *tink* verre/métal (labo, garage), le *froufrou* papier (album, carnet, pochette) et le *pop* bulle (interfaces).
- **Voix affective non-verbale** : petits *bips chantants* de Kicuit (curieux, bravo, ohlala) et petits sons de Wanji (reniflement, wouf joyeux, bâillement) — rendent le jeu vivant et chaleureux même pour Raf sans synthèse vocale intrusive.
- **Interrupteur « Mode calme 🌙 »** : coupe les jingles et réduit les effets sonores de 50 % pour les sessions tranquilles.

---

### 8.4. Refonte ciblée des ateliers « pas encore au niveau » (Garage, Corps humain, Labo & Village)

Corriger les bugs ne suffira pas à mettre le **Garage** et le **Corps humain** au niveau de la Cuisine, du Jardin ou du Cube : ils méritent une **refonte ludique et visuelle ciblée** en v2.0.

#### A. Refonte du Garage (« L'Atelier Mécanique de Kicuit » — passer de 2/5 à 5/5)
L'idée d'Anthony (vraie mécanique : démarrer, 4 temps, révision, lumières, crevaison, sans jeu de conduite arcade) est **excellente** ; il faut maintenant l'habiller et la rendre tactile :
1. **Un fil conducteur optionnel : « Fiche de Révision / Contrôle Technique »** :
   - Garder l'accès libre aux 6 ateliers, mais ajouter un mode **« Préparer la voiture pour livrer au Marché »** qui enchaîne un vrai petit diagnostic (vérifier voyants → ouvrir capot → gonfler/changer pneu → tester feux → tampon vert **« Prête ! ✅ »**).
2. **Tableau de bord (« Démarrer »)** :
   - Redessiner un **vrai cockpit illustré** contour `#3b2f5c` : volant complet avec blason Kicuit, **vrais voyants ISO en SVG** (batterie, burette d'huile, ceinture, carburant, moteur — zéro emoji `🧑‍✈️🛢️`), pare-brise donnant sur une vraie cour illustrée avec la météo actuelle et des gouttes de pluie réellement essuyées sur la trajectoire des balais.
   - Remplacer les simples clics par 2 gestes forts : **tirer la ceinture en diagonale** jusqu'au clic, et **tourner la clé / maintenir START** avec vibration sonore et tremblement discret du tableau de bord.
3. **Sous le capot (« Révision »)** :
   - Remplacer les 6 rectangles gris de `hoodSVG()` (L5518) par un **vrai moteur vu du dessus illustré** (capot maintenu par sa béquille, durites, courroie, batterie 3D douce, radiateur à ailettes).
   - Remplacer les boutons plats par de **vrais gestes de mécano** : **tirer la jauge d'huile vers le haut** pour lire le niveau entre MIN et MAX, **pencher le bidon bleu** pour verser le lave-glace, et pour Raf un **vrai multimètre** dont on pose la pointe rouge sur `+` et la noire sur `−` pour voir l'écran afficher `12,6 V`.
4. **Moteur 4 temps (déjà la meilleure mécanique du garage → niveau musée des sciences)** :
   - Habiller `engSVG()` (L5451) avec le style SVG `#3b2f5c` : soupapes avec ressorts, segments de piston, vraie bougie avec arc électrique SVG (fini `⚡`), et une **petite roue reliée au vilebrequin** en bas pour visualiser concrètement comment le va-et-vient du piston fait tourner les roues.
5. **Pneu crevé (gestes d'outils réels)** :
   - **Tourner la clé en croix** d'un quart de tour sur chaque boulon (qui se dévisse visuellement), **pomper le cric** (3 coups qui lèvent progressivement la caisse avec suspension), **glisser** la roue crevée hors du moyeu puis glisser la roue de secours en place, et pour Raf de vraies bulles de savon SVG qui grossissent au-dessus du clou.
6. **Lumières (« Code de la route illustré »)** :
   - Redessiner la voiture vue de ¾ arrière dans une vraie scène (route de campagne, feu tricolore, brume en couches translucides), avec **un rétroviseur ou voiture en face qui fait des appels de phares** si Raf l'éblouit en feux de route ! Remplacer la réécriture complète `innerHTML` toutes les 380 ms (L5632) par un simple `classList.toggle('on')` sur les groupes `<g>` des clignotants.
7. **Peinture & Customisation (connectée à la Maison)** :
   - Supprimer le code mort (`kart`/`camion`/`fusee`, L5725), ajouter un **vrai pistolet à peinture qui suit le doigt** avec brume douce, des **pochoirs** (bandes course, étoiles, empreintes de Wanji, fleurs), une plaque personnalisée (`NANA` / `RAF` / `PERLINE` / `CALYPSO`), et **garer cette voiture personnalisée devant le garage sur la Maison (`hubSVG`)** !

#### B. Refonte du Corps humain (« Le Labo & Cabinet du Corps » — passer de 2/5 à 5/5)
Le fond pédagogique est superbe, mais le visuel et les interactions doivent rattraper la Cuisine et le Jardin :
1. **Le Squelette (« Rayons X & Puzzle »)** :
   - Dessiner une **silhouette douce semi-transparente** autour du squelette pour situer les os dans le corps, avec une **loupe/lampe Radio X** qu'on glisse sur le corps pour révéler les os avant de les placer !
   - Redessiner `boneSVG()` (L3599) en vrai style livre illustré `#3b2f5c` (crâne amical, cage thoracique nette, mains/pieds, points d'articulation coude/genou/épaule qui s'illuminent).
2. **Le Voyage du Repas (continu et sans emojis)** :
   - Remplacer tous les emojis d'aliments/nutriments par des sprites SVG `ART` qui se transforment visuellement à chaque organe (morceau entier → bouchée mâchée → bouillie dorée → billes de nutriments).
   - **Œsophage** : vraie onde péristaltique fluide (`scaleX` CSS, compatible Safari) qui accompagne le glissement du doigt.
   - **Estomac** : niveau de suc gastrique qui ondule au malaxage et dissout progressivement les morceaux.
   - **Intestins** : supprimer le filtre `feGaussianBlur` (L3908), dessiner des **villosités ondulantes** et de mignonnes **bactéries amies SVG** qui croquent les fibres vertes (et remplacer le gros emoji `🚽` final par une conclusion illustrée drôle et propre).
3. **Cœur et Souffle (course vivante + circuit O₂ visible)** :
   - Remplacer le bonhomme bâton `legsSVG()` (L3958) par un **vrai petit coureur SVG articulé** assorti à l'avatar, et **animer les pattes et les oreilles de Wanji** qui galope puis s'arrête renifler une vraie fleur SVG !
   - Dans la vue thoracique, relier visuellement **Poumons → Cœur → Sang** : chaque inspiration envoie des petites billes bleues/rouges d'oxygène qui traversent le cœur au rythme réel des battements (l'enfant *voit* pourquoi respirer aide le cœur et les muscles !).
   - Pouls : ajouter un **tracé ECG vivant** qui bippe en rythme et ralentit visuellement pendant la sieste (avec Wanji roulé en boule qui dort).
4. **Les 5 Sens (remplacer les QCM plats par 5 vraies expériences sensorielles)** :
   - **La Vue** : remplacer la rangée d'emojis `🍓🍊🍋` par une **vraie scène du jardin** où Wanji cherche sa balle rouge perdue dans l'herbe verte vs sa balle bleue (démonstration immédiate de la vision canine !) + 1 mini-illusion d'optique bonus pour Raf.
   - **Le Toucher** : transformer la boîte mystère en **vraie exploration tactile** : on glisse le doigt dans la boîte et des **retours visuels abstraits + sons de matière** apparaissent autour de la main (glacé/cristaux, rugueux/grattement, piquant/aïe, mou/squish, chaud + léchouille de Wanji) — on ne révèle plus la réponse par une phrase évidente avant d'avoir tâté !
   - **Le Goût** : un **visage expressif illustré** goûte vraiment l'aliment (grimace acide, sourire sucré, frisson amer) ; pour Raf, toucher différents endroits de la langue prouve interactivement que la « carte de la langue » est une légende.
   - **L'Odorat** : un vrai jeu de **pistage de Wanji** entre 3 buissons/bols (volutes d'odeur subtiles, sans afficher directement `🦴` dans le DOM ni téléporter Wanji avant que l'enfant cherche).
   - **L'Ouïe** : visualiser en direct l'**onde sonore** (lente = grave, serrée = aigu) et un **tympan SVG qui vibre** sur chaque bruit `SND`.
5. **Docteur Kicuit (vrais gestes de soin & vraies mains)** :
   - Redessiner `handsGame()` (L4312) avec **deux vraies mains illustrées à 5 doigts** (paumes, espaces entre les doigts et ongles) au lieu de 2 ovales beiges.
   - Remplacer les simples clics de boutons par de **vrais micro-gestes sur le patient** : rincer la terre sur le genou avec le jet d'eau puis **glisser le pansement** sur la plaie ; approcher le **thermomètre** du front de Nounours ; **saisir et tirer une vraie écharde SVG** de la patte de Wanji avec la pince (fini le cactus `🌵` !).

#### C. Mise à niveau rapide du Labo & du Village (de 3/5 à 4,5/5)
- **Labo** : réparer le papier quadrillé v44 (P1.1), remplacer les objets emojis (*Flotte ou coule*, *Aimants*) par les sprites SVG `ART`, ajouter des **étincelles/vagues d'eau SVG** et un mode **Bac à sable libre** (construire son propre circuit ou train d'engrenages une fois les niveaux finis).
- **Village (Marché, Rucher, Nature, Tuyaux)** : habiller les 4 lieux avec un vrai décor illustré (`roomBgSVG`), optimiser le Rucher (P1.8), et rendre **Nature** plus expérimental (ex. faire varier la température pour voir la pluie devenir neige/grêle en direct, équilibrer la prairie loups/renards/lapins/herbe sur 4 saisons).

---

### 8.5. Socle Technique v2.0 (Pour construire vite sans régressions)

Passer en v2.0 dans un fichier unique de 8 000+ lignes serait risqué. Sans ajouter le moindre outil de build (toujours 100 % compatible GitHub Pages statique + `sw.js` + `pc/`), 4 améliorations suffisent :

1. **Modularisation native propre (sans bundler)** :
   - `css/base.css` (charte, composants communs, mascottes) + règles **strictement scopées** par écran (`#s-labo ...`, `#s-fromage ...`, `#s-village ...`) → fin définitive des collisions CSS.
   - `js/art.js` (sprites SVG `ART` + `ICO` + expressions Kicuit/Wanji), `js/audio.js` (`SND` + Foley + jingles), `js/core.js` (sauvegarde v2, navigation, album, gazette, parents), et **1 module par atelier** (`cuisine.js`, `jardin.js`, `fromage.js`, `corps.js`, `labo.js`, `garage.js`, `village.js`, `coop.js`), tous préchargés dans `sw.js`.
2. **Cycle de vie d'écran unifié (`registerRoom`)** :
   - Chaque écran/atelier enregistre `{ enter, leave }` et utilise un gestionnaire de timers scopé `room.later()`, `room.every()`, `room.raf()` que `go()` nettoie **automatiquement** au changement d'écran ou d'onglet → élimine structurellement toute une famille de bugs (P0.3, P0.4, P0.6, P1.8, P1.9).
3. **Sauvegarde unifiée `kicuit_v2` avec migration sans perte** :
   - Au premier chargement v2, lecture automatique de `kicuit_v1` (`kicuit_pc_v1`) **et** des clés `cube-*` pour migrer sans rien perdre (ni une étoile, ni un autocollant, ni un record Cube).
   - Export/import parental unique incluant Kicuit + Cube + Pages libres + Missions Vraie Vie, avec validation de schéma stricte.
4. **Filet de sécurité automatisé (`check.mjs` + tests Playwright tactiles)** :
   - Lancé systématiquement avant `./bump-version.sh` : vérification syntaxique, recettes Nana/Raf, 100 % autocollants atteignables par profil, simulation `cubejs`, détection de collisions CSS et de clés multi-familles (`FAM.girl`/`KF`), parité `pc/`, et parcours tactile automatisé (`has_touch: true` + `elementFromPoint`).

---

### 8.6. Feuille de route v2.0 recommandée (Impact / Effort)

> **Consigne de Claude :** cette feuille de route est **remplacée par la section 0.4**.

| Phase | Contenu clé | Valeur perçue par les enfants & parents | Effort estimé |
|---|---|---|---|
| **Phase 0 — v1.5 (Stabilisation)** | Tous les P0 (6) + P1 (11) + correctifs P2 critiques (`pc/`, sécurité export, `sw.js`, `_to_delete/`). | Zéro blocage, retour du papier quadrillé/soleil/cadeau Raf, Cube détective juste. | 1 week-end (4–6 h) |
| **Phase 1 — v2.0 Alpha (Socle & DA)** | Découpage modulaire + CSS scopé + `registerRoom()`, **SVG Palier 1 (réutilisation des `ING`/`DISH`/`CH`/`ICO` existants : 24→~82 autocollants SVG à 0 dessin)** + 6 expressions Kicuit/Wanji, cycle heure du jour & fenêtres vivantes, unifier DA + sauvegarde `cube.html`, Foley & micro-jingles WebAudio. | **Effet « Waouh ! » visuel et sonore immédiat** sur iPad comme sur Android `pc/` sans chantier graphique démesuré. | 2–3 sessions |
| **Phase 2 — v2.0 Beta (Refonte Garage & Corps + Monde Vivant)** | **Refonte complète Garage & Corps humain** (Section 8.4 : vrais gestes d'outils/soins, 5 sens tactiles, mains à 5 doigts, Wanji animé, voiture peinte garée devant la maison) + mise à niveau Labo/Village + Maison évolutive + Album 2.0 interactif (stickers vivants + Studio 3 pages + Carte Postale PNG). | **Niveau homogène 5/5 sur toute la maison** : plus aucun atelier « parent pauvre ». | 3–4 sessions |
| **Phase 3 — v2.0 Release (Famille, Boucles & Pédagogie)** | **Mode Coop Fratrie** (4 mini-jeux asymétriques 5 ans + 10 ans sur la même tablette), Gazette de Kicuit (3 missions du jour) & Boîte à Souvenirs (révision espacée), boucles inter-ateliers complètes, Missions « Dans la vraie maison », Carnet de Savant (Raf) + étayage adaptatif (Nana), Coach Express + Fantôme (`cube.html`), Carnet de Bord Parents + Sablier bienveillant du soir. | **Le vrai « Banger » familial** : apprentissage durable, jeu partagé entre frère/sœur et fin de tablette apaisée. | 3–4 sessions |

---

## 9. Checklists d'exécution complètes & Critères de validation (Phase 0 → Phase 3)

Cette section sert de **feuille de suivi opérationnelle** pour exécuter tout le plan sans rien oublier.

### Phase 0 — Stabilisation (v45, v46 & socle v47) ✅
- [x] **P0.1** : Supprimer `$('kGift').style.right=...;` (`kicuit.html` L2342) pour débloquer le cadeau 🎁 de Raf en Cuisine.
- [x] **P0.2** : Ajouter `'l_court'` à la liste `raf` (`kicuit.html` L1803) et mettre à jour le décompte Nana (`136`) dans `CLAUDE.md`.
- [x] **P0.3** : Appeler `cStop()` en début de `runStart()` et nettoyer l'intervalle `tick` dans `pulseStart()`/`pulseEnd()`.
- [x] **P0.4** : Réinitialiser `FL.busy = false; FL.pick = null;` dans `flotteStart()` et protéger `dropObj()` (`try/finally` + vérif écran).
- [x] **P0.5** : Extraire `checkStomDone()` dans `stomStage()` et l'appeler depuis `pointerdown` et `pointermove`.
- [x] **P0.6** : Créer `fLater()`/`fStop()` pour la Fromagerie et les appeler dans `go()`.
- [x] **P1.1** : Résoudre les **5 collisions CSS** (`#lWork` quadrillé, `#gWx .rays`, `.magnet`/`.hint` frigo, `.slotc .cbar`, `.c3d .face`) + scoper le CSS par `#s-<écran>` (v47).
- [x] **P1.2** : Remplacer `p.stars++` par `addStar()` en Cuisine, Jardin et Fromagerie + corriger le texte L2638.
- [x] **P1.3** : Supprimer l'ambiguïté des faces opposées commutatives (`R/L`, `U/D`, `F/B`) en mode détective `hide` dans `cube.html`.
- [x] **P1.4** : Durcir `cube.html` (`worker.onerror` + fallback timeout, `try/catch` sur `needCube()`, fin de Google Fonts, déblocage `[data-tempo]` après `d.reset` + préservation vitesse, `coachStage()` compatible méthode express).
- [x] **P1.5** : Durcir `sw.js` (préfixe `kicuit-`, `{ cache: 'reload' }`, filtre `GET` + même origine + `r.ok` + `{ ignoreSearch: true }` + timeout 4 s).
- [x] **P1.6** : Corriger les 3 bugs du Marché (re-test balance après retrait, reset `M.tries` avant `change`, fin de série `C.i >= 10`).
- [x] **P1.7** : Supprimer le double branchement `.vscr .gift` (L4618) et verrouiller (`lock`/`busy`) toutes les transitions différées (Village, quiz squelette, Garage).
- [x] **P1.8** : Optimiser `animBees()` (MAJ `transform` sans reconstruire `innerHTML` à 60 FPS), clignotants garage par classe CSS, et garder `ruche_butiner` sur `R.phase === 'fleurs'`.
- [x] **P1.9** : Corriger `z-index` de `#bubble`, nettoyer Jardin/Fromagerie/modales dans `go()`, supprimer `.swipeh` de la pochette, vérifier la visibilité dans `gesture()`.
- [x] **P1.10** : Corriger les 5 bugs Fromagerie (`it.care` avant `burst`, stockage flore sur objet cave, `lim = fr`, IDs uniques `sq`/`fCaveGo`, `onTap`).
- [x] **P1.11** : Annuler le timer `speak()` via `clearTimeout` et passer `immediate = true` sur `#bubble`.
- [x] **P2.1–P2.4 + Socle v47** : Corriger `pc/` (`KF.a[0]/KF.r[0]`, `G(masc, fém)` partout, textes iPad/Safari/10 ans, `pc/manifest.webmanifest`), assainir `parImport()` + inclure `cube-*` dans la sauvegarde parents + fiabiliser `<label for="parFile">` iOS, corriger les 3 articles du quiz des os + texte engrenage `horloge` + pivot `#gaFuelN` + `wait` Garage + `oesoPush` `scaleX` + retirer `feGaussianBlur` de `gutStage` + nettoyer le code mort + ajouter `node check.mjs` dans `bump-version.sh` + `registerRoom()` sur les 15 écrans.

> **Note de Claude (26/12/2026, version 69) :** cases revérifiées une par une dans le code. Une case cochée est faite ; une case vide dit ce qu'il reste.

### Phase 1 — v2.0 Alpha : Socle, Unité DA & Identité Sonore
- [ ] **Architecture sans bundler** : découper `kicuit.html` en `css/` (règles strictement scopées par `#s-<ecran>`) + `js/` (`art.js`, `audio.js`, `core.js`, 1 fichier par atelier) + registre `registerRoom(id, { enter, leave })` nettoyant automatiquement timers/audio/modales ; lister tous les fichiers dans `sw.js`. **→ Reste (vérifié le 26/12/2026) :** registre `registerRoom` et 6 ateliers sortis dans `js/` ; la cuisine, le jardin, la fromagerie, le labo, l'album et le CSS sont encore dans `kicuit.html`.
- [ ] **Sauvegarde unifiée `kicuit_v2`** : migration automatique sans perte depuis `kicuit_v1` / `kicuit_pc_v1` + `cube-*` (préserver strictement les clés `anna`/`rafael`). **→ Reste (vérifié le 26/12/2026) :** pas faite, et pas nécessaire : la sauvegarde parents regroupe déjà Kicuit et le Cube dans un seul fichier.
- [x] **SVG Palier 1 — Réutilisation existante (0 nouveau dessin)** : brancher `STICK_REUSE` + `badgeSVG()` sur `sart()` (passe les autocollants de 24 à ~82/160 en SVG sans rien redessiner) et réutiliser `ingSVG`/`dishSVG`/`cheeseSVG`/`IC()`/`plantSVG` dans `cropIcon`, *Voyage du repas*, *Marché* et *Labo*.
- [x] **SVG Palier 2 — Top ~25 nouveaux `<symbol>` ciblés** : dessiner uniquement les gros visuels à fort impact (voyants ISO + outils Garage, mains 5 doigts + écharde + outils Docteur Kicuit, ~11 objets/aliments manquants) pour monter à ~120/160 autocollants SVG ; conserver les emojis sur les particules (`✨⭐🎉`) et labels secondaires.
- [x] **Kicuit & Wanji vivants** : implémenter les 6 humeurs modulaires (`idle`, `happy`, `proud`, `curious`, `oops`, `alert`), clignement naturel (œil droit demi-vairon préservé), animations de toque/antenne/queue et réactions au toucher.
- [ ] **Atmosphère & Fenêtres vivantes** : cycle lumineux matin/jour/fin d'après-midi/soirée calme (fenêtres ambre + lucioles CSS), météo et ciel synchronisés dans les fenêtres des ateliers (`roomBgSVG`). **→ Reste (vérifié le 26/12/2026) :** tout est fait sauf les lucioles.
- [ ] **Unification `cube.html`** : charte crème/prune Kicuit, police système arrondie, mini-Kicuit coach, stickers 3D biseautés, et sélection explicite de voix `fr-FR`. **→ Reste (vérifié le 26/12/2026) :** tout est fait sauf les stickers 3D biseautés.
- [x] **Audio & Foley v2.0** : micro-jingles d'entrée par pièce (1–1,5 s), Foley différencié bois/métal/verre/papier, petits bips affectifs de Kicuit & réactions Wanji (actifs même sans TTS pour Raf), interrupteur Mode calme 🌙.

### Phase 2 — v2.0 Beta : Refonte Garage & Corps humain + Monde & Album 2.0
- [x] **Refonte complète du Garage** :
  - [x] Mode optionnel « Fiche de révision / Contrôle Technique » avant livraison au Marché.
  - [x] Nouveau tableau de bord illustré `#3b2f5c` avec voyants ISO SVG, ceinture à tirer en diagonale, clé/START animé, pluie essuyée sur trajectoire réelle.
  - [x] Nouveau compartiment moteur illustré avec vrais gestes : jauge d'huile à tirer, bidon lave-glace à pencher, vrai multimètre à 2 pointes (`+` et `−` → `12,6 V`) pour Raf.
  - [x] Moteur 4 temps sublimé (soupapes/ressorts, bougie + arc SVG, roue couplée au vilebrequin).
  - [x] Pneu crevé tactile : clé en croix qui tourne sur chaque boulon, cric à pomper (3 coups), glisser-déposer des roues, bulles de savon SVG sur la fuite.
  - [x] Lumières ¾ arrière dans de vraies scènes + appel de phares si éblouissement + clignotant par classe CSS (fini la réécriture `innerHTML` 380 ms).
  - [x] Peinture avec pistolet animé, pochoirs, plaque prénom, suppression du code mort `kart`/`camion`/`fusee`, et **voiture peinte garée devant le garage sur `hubSVG()`**.
- [x] **Refonte complète du Corps humain** :
  - [x] Squelette redessiné `#3b2f5c` sur silhouette douce + **lampe Radio X** glissable + quiz corrigé / « Qui protège quoi ? » (Raf).
  - [x] Voyage du repas 100 % SVG `ART` : transformation visuelle progressive, onde péristaltique fluide (`scaleX`), suc gastrique animé, villosités + bactéries amies SVG (zéro `feGaussianBlur`).
  - [x] Cœur et souffle : vrai coureur SVG articulé + **Wanji qui galope** (pattes/oreilles animées), flux visuel Poumons → Cœur → O₂, tracé ECG vivant et sieste illustrée.
  - [x] 5 Sens sensoriels (fini les QCM plats) : scène du jardin « balle rouge dans l'herbe » (Vue), boîte mystère tactile à sons/particules de matière (Toucher), visage expressif + langue interactive (Goût), vrai pistage de Wanji sans spoiler (Odorat), onde sonore + tympan vibrant (Ouïe).
  - [x] Docteur Kicuit : **vraies mains à 5 doigts** pour le lavage, vrais gestes sur patient (jet d'eau + pansement à glisser, thermomètre au front, vraie écharde SVG à tirer à la pince).
- [x] **Mise à niveau Labo & Village** : décors illustrés des 4 lieux du Village, sprites SVG `ART`, mode Bac à sable Labo (circuit / engrenages libres), expériences météo/prairie enrichies dans Nature.
- [ ] **Maison évolutive & Micro-jouets** : trophées visuels sur `hubSVG()` (fleurs, guirlande Labo, girouette Nature, ruche, panneau Fromagerie, voiture peinte, trophée Cube) + interactions cliquables (cloche, carotte à Wanji, arc-en-ciel). **→ Reste (vérifié le 26/12/2026) :** tout est fait sauf le panneau de la Fromagerie et la cloche.
- [ ] **Album 2.0 « Grimoire Vivant »** : autocollants animés + bruitage + fait amusant au toucher, déchirement pochette plus tactile + inclinaison holo au doigt, Studio « Ma Page » à 3 scènes + bulles BD + **export Carte Postale PNG** 100 % local. **→ Reste (vérifié le 26/12/2026) :** tout est fait sauf le « fait amusant » au toucher d'un autocollant.

### Phase 3 — v2.0 Release : Famille, Boucles & Pédagogie avancée
- [x] **Mode Coop Fratrie (« Jouer ensemble ! »)** : 4 mini-jeux asymétriques 5 ans + 10 ans (Cuisine Duo, Marché Duo, Garage Chrono Duo, Cube Mystère Duo) + page d'album « Nos Exploits Ensemble » (10 stickers partagés).
- [ ] **Chaînes inter-ateliers complètes** : recettes signature liées (miel, fraises, fromages, jardin) vendables au Marché, Labo alimentant guirlande/moulin, Garage validant la livraison, Nature synchronisée avec Jardin/Rucher. **→ Reste (vérifié le 26/12/2026) :** le miel, les recettes liées, la livraison du garage et la météo commune sont faits ; vendre tous les produits au marché est fait (v70) ; le lien Labo → moulin ne l'est pas.
- [x] **La Gazette de Kicuit** : 3 missions douces du jour adaptées à l'âge (zéro *streak* punitif) + Pochette Dorée tous les 3 timbres.
- [x] **Boîte à Souvenirs (Révision espacée Kicuit)** : 3 micro-questions visuelles issues des notions vues à J+3 / J+7 / J+30 + étincelle dorée « Maîtrisé » sur l'autocollant.
- [ ] **Pédagogie différenciée v2.0** : démarche Hypothèse→Test→Règle + **Carnet de Savant** (Raf) ; étayage adaptatif 4 s + groupements 5/10 + syllabes optionnelles sur l'Album (Nana). **→ Reste (vérifié le 26/12/2026) :** prédictions de Raf faites (flotte, pupille) ; Carnet de savant fait en v71 ; paquets de 5 et 10 faits en v72 ; pas de syllabes.
- [x] **Missions « Dans la vraie maison »** : défis réels validés par un parent (maintien 2 s) + pochette « Explorateur du Vrai Monde ».
- [ ] **Cube v2.0** : Coach compatible Méthode Express (OLL/PLL 2-look), mode Fantôme contre son record par étape, mini-jeu « Repérage éclair », et trophée/autocollants synchronisés dans la Maison. **→ Reste (vérifié le 26/12/2026) :** tout est fait sauf le mini-jeu « Repérage éclair ».
- [ ] **Carnet de Bord Parents & Sablier bienveillant** : synthèse hebdomadaire, « 3 idées pour en parler à table », et minuteur doux de fin de séance (crépuscule + Wanji qui bâille + Kicuit bonnet de nuit, jamais en coupant un jeu en cours). **→ Reste (vérifié le 26/12/2026) :** tout est fait sauf la synthèse de la semaine et Wanji qui bâille.

---

### Critères d'acceptation globaux (« Definition of Done »)
Avant tout `./bump-version.sh` et `git push origin main` :
1. **Zéro régression automatique (`node check.mjs`)** : `node --check` à 0 erreur, 100 % recettes Nana réussissables au feu moyen, 100 % autocollants non-`raf` atteignables par Nana, 0 collision CSS, 0 ID/icône/dégradé manquant, formules & `coachStage()` validés par `cubejs`, parité SHA-256 `pc/` ↔ racine.
2. **Test tactile réel (`has_touch: true`)** : tous les parcours clés (Nana, Raf, Perline, Calypso, Coop) vérifiés avec `elementFromPoint` (aucun bouton rogné, caché ou bloqué par une modale/bulle), zéro `click` réintroduit dans Kicuit, zéro zoom Safari.
3. **Performance & Hors-ligne** : fonctionnement 100 % hors-ligne (mode avion) sur iPad Safari et Android PWA (`pc/`), zéro requête tierce externe, 60 FPS fluides (zéro `innerHTML` dans `requestAnimationFrame`, zéro filtre SVG flou sur éléments animés).
4. **Invariants métier & sauvegardes** : préservation totale des clés `anna`/`rafael` et des sauvegardes existantes, règle Wanji respectée partout (jamais de chocolat, de bleu ni de médicament humain), accords de genre justes pour les 4 profils, Kicuit toujours concis.

---

## 10. Code préparé prêt à appliquer (Phase 0 + `check.mjs` + Briques v2.0)

> **Consigne de Claude :** ce code est une **référence, pas un correctif à coller**. Les erreurs connues sont annotées « CORRECTION Claude ».

Tous les extraits ci-dessous reprennent les **identifiants, variables et signatures réels** de `sw.js`, `kicuit.html`, `cube.html`, `famille.js` et `pc/manifest.webmanifest`.

---

### 10.1. Correctifs exacts Phase 0 (Stabilisation v45)

#### A. `sw.js` complet (P1.5 — préfixe `kicuit-`, `{ cache: 'reload' }`, timeout réseau 4 s, filtre strict)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Cache lors de l'`install`** : avant, `c.addAll(FILES)` pouvait relire le cache HTTP 10 min de GitHub Pages et enfermer de vieux fichiers dans la nouvelle version → désormais chaque fichier est récupéré avec `{ cache: 'reload' }` et vérifié (`r.ok`).
> - **Nettoyage dans `activate`** : avant, `k.filter(x => x !== C)` supprimait *tous* les caches du domaine `tonyd2925.github.io` → désormais seul le préfixe `kicuit-` est purgé.
> - **Fiabilité `fetch` hors-ligne / Wi-Fi lent** : avant, toutes les requêtes (même 404/500 ou externes) étaient mises en cache sans timeout → désormais on filtre sur `GET` + même origine + `r.ok`, on coupe le réseau après **4 s** (`AbortController`) pour basculer vite sur le cache, et on lit le cache avec `{ ignoreSearch: true }` (compatible URLs avec `?param`).

```js
const C='kicuit-v44';
const FILES=['./','./index.html','./version.js','./famille.js','./kicuit.html','./cube.html','./solver-worker.js','./vendor/cubejs/cube.js','./vendor/cubejs/solve.js','./manifest.webmanifest','./icon-180.png','./icon-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(C).then(c=>Promise.all(
      FILES.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{
        if(!r.ok)throw new Error('HTTP '+r.status+' '+u);
        return c.put(u,r);
      }))
    ))
  );
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(ks=>Promise.all(
      ks.filter(k=>k.startsWith('kicuit-')&&k!==C).map(k=>caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const ctrl=typeof AbortController!=='undefined'?new AbortController():null;
    const t=ctrl?setTimeout(()=>ctrl.abort(),4000):null;
    try{
      const r=await fetch(req,ctrl?{signal:ctrl.signal}:undefined);
      if(t)clearTimeout(t);
      if(r&&r.ok&&r.type==='basic'){
        const cp=r.clone();
        caches.open(C).then(c=>c.put(req,cp)).catch(()=>{});
      }
      return r;
    }catch(_){
      if(t)clearTimeout(t);
      const cached=await caches.match(req,{ignoreSearch:true});
      return cached||caches.match('./index.html');
    }
  })());
});
```

#### B. `pc/manifest.webmanifest` & `bump-version.sh` (P2.1, P2.4 — portable macOS/Linux/Git Bash + lance `check.mjs`)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **`pc/manifest.webmanifest`** : avant, `"orientation": "landscape"` bloquait `cube.html` en paysage sur Android PWA et l'icône n'était pas `maskable` → passe à `"orientation": "any"` + `"purpose": "any maskable"` (Kicuit gère déjà son écran `#rotate` en CSS, et le Cube redevient confortable en portrait).
> - **`bump-version.sh`** : avant, `sed -i` cassait sur macOS (BSD `sed`) et rien ne vérifiait les régressions avant de déployer → utilise un fichier temporaire portable `sw.js.tmp` et lance automatiquement `node check.mjs` avant tout bump/sync `pc/`.

```json
{
  "name": "Kicuit · Perline et Calypso",
  "short_name": "Kicuit",
  "start_url": "./",
  "display": "standalone",
  "orientation": "any",
  "background_color": "#ffb487",
  "theme_color": "#2b2350",
  "icons": [
    {"src": "icon-180.png", "sizes": "180x180", "type": "image/png", "purpose": "any maskable"},
    {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any maskable"}
  ]
}
```

```sh
#!/bin/sh
# Vérifie la non-régression, incrémente la version et synchronise pc/.
set -e
cd "$(dirname "$0")"
if [ -f check.mjs ]; then
  node check.mjs
fi
N=$(sed -n "s/^const C='kicuit-v\([0-9]*\)';/\1/p" sw.js)
N=$((N + 1))
D=$(TZ=Europe/Paris date +%d/%m/%Y)
sed "s/^const C='kicuit-v[0-9]*';/const C='kicuit-v$N';/" sw.js > sw.js.tmp && mv sw.js.tmp sw.js
printf 'window.KICUIT_VERSION = "Version %s · %s";\n' "$N" "$D" > version.js
./famille.sh
echo "v$N"
```

#### C. Correctifs CSS dans `kicuit.html` (P1.1 les 5 collisions + P1.9 `#bubble` + `.b-green`)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Porte du frigo réparée** : avant, `.magnet` du Labo (120×120 `position: absolute`) et `.hint` du Voyage écrasaient l'aimant prénom et le « Ouvre-moi ! » du frigo → les sélecteurs sont scopés (`.fr-door .magnet`, `#magTable .magnet`, `.fr-door .hint`).
> - **Rayons de soleil au Jardin & Visage de l'odorat réparés** : avant, `.rays` (opacité 0, marge `-320 px`) et `.face` (cartes 3D) fuyaient hors des pochettes → scopés en `.reveal .rays` et `.c3d .face`, et `#gWx .rays` retrouve `opacity: 1; margin: 0`.
> - **Cave à fromages & Papier quadrillé du Labo (v44) restaurés** : `.slotc .cbar` reçoit `flex: none` (fini la barre étirée verticalement), et `#lWork` est retiré de L944 pour que le quadrillage bleu v44 s'affiche enfin.
> - **Modales, bouton Parents & bouquet** : `#bubble` passe à `z-index: 88` (toujours lisible et cliquable), `.btn.b-green` est enfin défini, et `.vase` passe en `flex-wrap: wrap` pour ne plus déborder au-delà de 11 fleurs.

```css
/* 1. Frigo : scoper .magnet et .hint pour éviter collision Labo (L792) et Voyage (L620) */
.fr-door .hint{position:static;font-size:24px;font-weight:900;color:#7d8aa6;animation:pulse 1.6s infinite}
.fr-door .magnet{position:static;width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:28px;color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.15);cursor:default;filter:none;z-index:auto}

/* 2. Labo : scoper l'aimant déplaçable */
#magTable .magnet{position:absolute;width:120px;height:120px;touch-action:none;cursor:grab;z-index:5;filter:drop-shadow(0 8px 8px rgba(0,0,0,.25))}
#magTable .magnet svg{width:120px;height:120px}

/* 3. Pochette : scoper .rays et .face (évite collision Jardin L935 et Odorat L725) */
.reveal .rays{position:absolute;left:50%;top:190px;width:640px;height:640px;margin:-320px 0 0 -320px;background:repeating-conic-gradient(var(--ray,rgba(255,214,90,.5)) 0 12deg,transparent 12deg 24deg);border-radius:50%;animation:spin 8s linear infinite;-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%);opacity:0;transition:opacity .5s}
.c3d .face{position:absolute;inset:0;border-radius:24px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 36px rgba(0,0,0,.35)}

/* 4. Jardin : restaurer la visibilité des rayons du soleil (L935) */
#gWx .rays{position:absolute;left:800px;top:70px;width:160px;height:160px;margin:0;opacity:1;border-radius:50%;background:repeating-conic-gradient(rgba(255,225,90,.45) 0 10deg,transparent 10deg 25deg);animation:spin 12s linear infinite;-webkit-mask:radial-gradient(circle,transparent 30%,#000 32%,transparent 70%);mask:radial-gradient(circle,transparent 30%,#000 32%,transparent 70%)}

/* 5. Fromagerie cave : empêcher .cbar { flex:1 } d'étirer la barre (L545) */
.slotc .cbar{flex:none;width:150px;height:10px;border-radius:5px;background:rgba(255,255,255,.25);overflow:hidden;margin-top:4px}

/* 6. Labo papier quadrillé v44 : retirer #lWork de L944 et combiner le dégradé (L565/L944) */
#fWork,#cWork,#gaPanel,#gInv,#gObj,#fObj,#order,#bubble,.dres,.lnum,.cfact,.dcase{background-image:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,0) 30%,rgba(43,35,80,.03))}
#lWork{background-image:linear-gradient(rgba(76,141,255,.08) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(76,141,255,.08) 1.5px,transparent 1.5px);background-size:30px 30px}

/* 7. #bubble cliquable au-dessus des modales informatives + bouton vert parents + vase multi-lignes */
#bubble{z-index:88}
.btn.b-green{background:linear-gradient(#67d97b,#35ab4b);color:#fff;box-shadow:0 7px 0 #268238}
.vase{flex-wrap:wrap;max-height:240px;overflow-y:auto}
```

#### D. Correctifs JS dans `kicuit.html` (P0.1 → P0.6, P1.2, P1.6–P1.11, P2.1–P2.3)

**1. Helper multi-familles / genre + synthèse vocale sans race condition (L1372–1392)**

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Accords de genre (`isGirl()` / `G(m, f)`)** : avant, `FAM.girl` défini dans `famille.js` n'était jamais lu ⇒ Calypso recevait des textes masculins (*champion*, *vrai chef*) → `G('champion', 'championne')` accorde automatiquement pour Nana, Perline et Calypso.
> - **Voix sans chevauchement (`speakTimer`)** : avant, deux appels à `say()` en moins de 70 ms faisaient partir l'ancienne phrase *après* l'annulation de la nouvelle → le `setTimeout` est mémorisé et annulé proprement ; toucher `#bubble` passe `immediate = true` pour réveiller la voix Safari iOS de manière fiable.

```js
/* Accord de genre automatique (Nana, Perline et Calypso = féminin ; Raf = masculin) */
const isGirl=()=>isA()||!!KF.girl;
const G=(m,f)=>isGirl()?f:m;

let talkTimer=null,speakTimer=null;
function speak(text,immediate){
  clearTimeout(talkTimer);clearTimeout(speakTimer);talking(true);
  const clean=text.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B06}\u{2194}-\u{21FF}]/gu,'').replace(/°C/g,' degrés').replace(/–/g,' à ');
  talkTimer=setTimeout(()=>talking(false),Math.min(6000,600+clean.length*55));
  if(!DB.voice||!('speechSynthesis' in window))return;
  const u=new SpeechSynthesisUtterance(clean);u.lang='fr-FR';if(VOICE)u.voice=VOICE;u.rate=isA()?.95:1.03;u.pitch=1.25;
  u.onend=u.onerror=()=>talking(false);
  speechSynthesis.cancel();
  if(immediate)speechSynthesis.speak(u);else speakTimer=setTimeout(()=>speechSynthesis.speak(u),70);
}
onTap($('bubble'),()=>lastSay&&speak(lastSay,true));
```

**2. Autocollants `raf` (`l_court`), pochette sans double main, `go()` et `gesture()` (L1803, L1847, L2056, L3530)**

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Complétion de l'Album débloquée pour Nana** : avant, `l_court` (*Court-circuit*) était compté pour Nana alors que son circuit guidé rend tout court-circuit impossible → ajouté au tableau `raf` (Nana peut désormais finir Ateliers et gagner `or_ateliers`).
> - **Pochette propre** : retrait de l'ancien emoji `.swipeh` qui s'affichait en double avec la main SVG v44 `gesture()`.
> - **Navigation `go()` étanche & `gesture()` sûr** : avant, changer d'écran via 🎁 laissait tourner Jardin/Fromagerie et gardait d'anciennes modales ouvertes, et `gesture()` animait une main en haut à gauche sur les éléments cachés → `go()` coupe tous les ateliers + modales, et `gesture()` vérifie `width > 0 && height > 0`.

```js
/* L1803 — ajouter 'l_court' aux autocollants réservés à Raf */
['f_poilu','r_tartiflette','r_gratinComte','c_os','c_fibres','c_cote','l_court','l_serie','l_led','l_predict','l_engrenages','g_bougie','g_etoile','g_gazole','m_calcul','m_monnaie','u_cellules','u_danse','u_pique','u_pesticide','n_neige','n_axe','n_station','n_equilibre']
  .forEach(id=>{const s=STICK.find(x=>x.id===id);if(s)s.raf=1;});

/* L1847 — dans openPacks(), retirer <div class="swipeh">👆</div> (remplacé par gesture()) */

/* L2056 — navigation propre : ferme les modales et arrête TOUS les ateliers */
function go(id){
  if(id!=='s-corps')try{cStop()}catch(_){}
  if(id!=='s-garage')try{gaStop()}catch(_){}
  if(id!=='s-garden')try{leaveGarden()}catch(_){}
  if(id!=='s-fromage')try{fStop()}catch(_){}
  try{vStop()}catch(_){}
  try{hideGAsk()}catch(_){}
  document.querySelectorAll('.modal:not(#packM)').forEach(m=>m.classList.add('hidden'));
  document.querySelectorAll('.ghand').forEach(x=>x.remove());
  $('bubble').classList.toggle('wide',/^s-(marche|ruche|nature|tuyaux|village)$/.test(id));
  S.screen=id;document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));
  $('bubble').style.display=(id==='s-start'||id==='s-profile')?'none':'flex';
}

/* L3533 — dans gesture(), vérifier la visibilité réelle avant d'animer la main */
const rEl=el.getBoundingClientRect();
if(!el.isConnected||S.screen!==scr||rEl.width<=0||rEl.height<=0)return;
```

**3. Cuisine, Jardin, Fromagerie : `kGift` Raf, aimant multi-famille, `addStar()`, `fLater()`/`fStop()` (L2340, L2635, L2929, L3126, L3375, L3429, L3482, L3501)**

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Bouton 🎁 de Raf visible en Cuisine (P0.1)** : suppression de la ligne qui ramenait `#kGift` à `right: 120px` sous `#kBook`, et affichage dynamique de la 1re lettre du prénom (`P`/`C` dans `pc/`, `N`/`R` à la racine).
> - **Étoile volante `starFx()` rétablie partout (P1.2)** : remplacement de `p.stars++` par `addStar()` dans Cuisine, Jardin et Fromagerie + mise à jour du vieux texte *« ouvrira dès qu'il sera construit »*.
> - **Fromagerie sans crash différé (P0.6 & P1.10)** : tous les `setTimeout` passent par `fLater()`/`fStop()` (fini les `TypeError` sur `CH[null]` en quittant), ID `clipPath` unique dans `seauSVG()`, soin mémorisé avant remise à `null` (l'éponge 🧽 réapparaît), flore stockée sur l'objet de cave, et `lim = fr` pour ne jamais demander un fromage verrouillé à Raf.

```js
/* L2340 — enterKitchen() : ne plus écraser #kGift.style.right + lettre prénom famille */
function enterKitchen(){
  go('s-kitchen');
  $('kBook').classList.toggle('hidden',isA());
  $('frMag').textContent=(isA()?KF.a:KF.r)[0].toUpperCase();
  $('frMag').style.background=isA()?'#ff7fa8':'#4c8dff';
  if(['cooking','feeding','clean'].includes(S.k.phase)){updGift();return;}
  renderFridge();updFridge();updVase();
  kReset();if(!S.k.order)newOrder();
  const R=RECIPES[S.k.order];
  say(T(`Wanji voudrait ${R.art} !`,`Commande du jour : ${R.n.toLowerCase()}. Trouve les ingrédients, l'ustensile et la bonne cuisson.`));
}

/* L2635 (Cuisine feed), L2929 (Jardin objDone), L3501 (Fromagerie fObjDone) */
/* Remplacer `p.stars++;saveDB();...if(p.stars>=...)` par : */
addStar();
/* Et L2638 corriger le texte obsolète : */
if(p.stars===JARDIN)line+=T(' Dix étoiles ! Le jardin est ouvert dans la maison !',' Dix étoiles : le jardin est ouvert dans la maison !');

/* Fromagerie — gestionnaire de minuteurs FS.tm (P0.6) */
FS.tm=[];
function fLater(fn,ms){const t=setTimeout(()=>{if(S.screen==='s-fromage'&&FS.ch)fn();},ms);FS.tm.push(t);return t;}
function fStop(){
  FS.tm.forEach(clearTimeout);FS.tm=[];
  clearInterval(FS.timer);FS.timer=null;
  FS.ch=null;FS.steps=[];FS.taste=null;
}
/* Remplacer tous les setTimeout(...) des étapes Fromagerie par fLater(...) */

/* L3126 — seauSVG() : ID de clipPath unique par instance */
let seauSeq=0;
function seauSVG(lv){
  const h=Math.round(46*lv),cid='sq'+(++seauSeq);
  return `<svg viewBox="0 0 90 80" style="width:100%;height:100%"><path d="M10 14 h70 l-8 60 h-54z" fill="#d5dceb" stroke="#8a96ad" stroke-width="3"/><clipPath id="${cid}"><path d="M12 16 h66 l-8 56 h-50z"/></clipPath><rect x="0" y="${72-h}" width="90" height="${h}" fill="#fff" clip-path="url(#${cid})"/><ellipse cx="45" cy="14" rx="35" ry="6" fill="none" stroke="#8a96ad" stroke-width="3"/><path d="M10 14 q35 -30 70 0" fill="none" stroke="#8a96ad" stroke-width="3"/></svg>`;
}

/* L3375 — mémoriser le soin avant de l'effacer */
if(cb){const it=f.cave[+cb.dataset.k],kind=it.care;it.care=null;sfx.flip();burst(cb,[kind==='frotter'?'🧽':'✨'],3,50);fEv('soin');saveDB();renderCave();return;}

/* L3429 — enregistrer `flore` dans `it.q.floreVal = FS.flore` à la mise en cave, puis tester `it.q.floreVal==='bleue'` et désactiver `#fKeep` pendant wanjiCheese() */

/* L3482 — fNewObj() : ne jamais demander un fromage verrouillé à Raf */
const fr=CHORDER.findIndex(k=>!f.made[k]),lim=fr<0?99:fr;
```

**4. Corps humain & Laboratoire (P0.3, P0.4, P0.5, P1.7, P2.3)**

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Cœur et souffle sans accélération folle (P0.3)** : `cStop()` en début de `runStart()` empêche d'empiler les `setInterval(runTick)` sur « Rejouer », et `RN.pTick`/`RN.pEnd` sont nettoyés sur « Recompter ».
> - **Estomac Nana jamais bloqué (P0.5)** : `checkStomDone()` est appelé aussi bien au tapotement (`pointerdown`) qu'au frottement (`pointermove`).
> - **Quiz des os juste & anti-double-tap** : table `BONE_ART` corrigeant *le mâchoire / le colonne vertébrale / le humérus* + verrou `q.lock`, et onde œsophagienne animée via `transform: scaleX()` (fiable sur Safari).
> - **Labo *Flotte ou coule* impossible à figer (P0.4)** : reset de `FL.busy` dans `flotteStart()`, `try/finally` + vérification d'écran après chaque `await`, et correction de l'explication inversée sur l'engrenage `horloge` (2 roues intermédiaires = 3 inversions).

```js
/* P0.3 — Cœur et souffle : stop net avant runStart() et nettoyage du tick pouls */
function runStart(){
  cStop();
  const A=isA();Object.assign(RN,{v:2,o2:100,bpm:88,gap:55,wv:2,wt:0,sniff:0,stop:0,lastB:0,br:[],phase:'run',hi:0,off:0,said:{},pTick:null,pEnd:null});
  /* ...reste identique... */
}
function pulseStart(){
  clearInterval(RN.pTick);clearTimeout(RN.pEnd);RN.pTick=null;RN.pEnd=null;
  /* ...reste identique... */
}
/* Dans pulseTap() : */
if(!RN.t0){
  RN.t0=now;RN.samp=[];
  RN.pEnd=cLater(()=>pulseEnd(),10000);
  RN.pTick=cEvery(()=>{
    if(RN.phase!=='pulse'){clearInterval(RN.pTick);RN.pTick=null;return;}
    const s=Math.max(0,10-Math.floor((performance.now()-RN.t0)/1000));
    const i=$('pInfo');if(i)i.textContent=`⏱️ ${s} s · ${RN.taps} battements`;
  },200);
}
/* Au début de pulseEnd() : */
clearInterval(RN.pTick);clearTimeout(RN.pEnd);RN.pTick=null;RN.pEnd=null;

/* P0.5 — Estomac : factoriser la détection de fin sur tap ET move */
function checkStomDone(z){
  $('vMix').style.width=Math.min(100,VY.mix)+'%';
  if(VY.mix>=100&&VY.st==='estomac'){
    VY.st='x';sfx.ding();$('vStomP').setAttribute('fill','#e8c79a');$('vPcs').innerHTML='';
    say(T('Une bonne bouillie !','Le repas est devenu une bouillie : direction l\'intestin.'),false);
    cLater(gutStage,1300);
  }
}

/* P2.3 — Quiz des os : articles corrects + verrou anti-double-tap */
const BONE_ART={'Crâne':'le crâne','Mâchoire':'la mâchoire','Côtes':'les côtes','Colonne vertébrale':'la colonne vertébrale','Bassin':'le bassin','Humérus':"l'humérus",'Radius et cubitus':'le radius et le cubitus','Fémur':'le fémur','Tibia et péroné':'le tibia et le péroné'};
/* Dans nextQuiz() : q.lock=false; say(`Question ${q.n+1}/5 : touche ${BONE_ART[q.ask]||q.ask} !`,false); */
/* Dans le listener pointerup (L3753) : if(CS.mode!=='quiz'||CS.tab!=='squelette'||!CS.quiz||CS.quiz.lock)return; CS.quiz.lock=true; */

/* P2.3 — Œsophage compatible Safari : animer transform au lieu de rx SVG */
if(r)r.animate([{transform:'scaleX(1)'},{transform:'scaleX(.52)'},{transform:'scaleX(1)'}],{duration:500});
/* (avec CSS `#vOeso .ring{transform-box:fill-box;transform-origin:center}`) */

/* P0.4 — Labo Flotte ou coule : reset propre + try/finally */
function flotteStart(){
  FL.busy=false;FL.pick=null;FL.pred=null;
  /* ...reste identique... */
}
async function dropObj(o,pred){
  FL.busy=true;
  try{
    const L=L_(),box=$('tankObj');if(!box)return;
    box.innerHTML=`<div class="tobj">${o.e}</div>`;const el=box.firstChild;
    el.animate([{transform:'translateY(-260px)'},{transform:'translateY(40px)'}],{duration:500,easing:'ease-in',fill:'forwards'});
    await sleep(480);
    if(S.screen!=='s-labo'||LS.tab!=='flotte'||!$('tank'))return;
    sfx.splash();burst($('tank'),['💦'],3,80);
    el.animate([{transform:'translateY(40px)'},{transform:o.f?'translateY(-6px)':'translateY(210px)'}],{duration:o.f?700:1100,easing:'ease-out',fill:'forwards'});
    if(o.f)el.classList.add('bob');
    await sleep(900);
    if(S.screen!=='s-labo'||LS.tab!=='flotte')return;
    L.float[o.id]=1;let msg=(o.f?'Ça flotte ! ':'Ça coule ! ');
    if(pred!=null){if(pred===o.f){L.pred++;msg+='Bonne prédiction ! ';sfx.ding();}else{msg+='Raté, ';sfx.yuck();}}
    saveDB();
    say(T(msg,msg+o.w),T(undefined,o.f?'Ça flotte !':'Ça coule !'));
    if(floatList().every(x=>L.float[x.id])){award('l_flotte');firstStar('flotte'+(isA()?'n':'r'));}
    if(!isA()&&L.pred>=8)award('l_predict');
    const btn=document.querySelector(`.fobj[data-o="${o.id}"]`);if(btn)btn.classList.add('done');
    if(!isA()){const h=document.querySelector('#lWork .lx');if(h)h.textContent='Prédis, puis lance : flotte ou coule ? Score : '+L.pred+' bonnes prédictions.';}
  }finally{FL.busy=false;FL.pick=null;}
}

/* P2.3 — Engrenages (L4577) : explication juste sur 2 roues intermédiaires */
say(T('Ça tourne ! Bravo !',lv.dir?"Bravo ! Avec deux roues intermédiaires, le sens s'inverse trois fois : l'horloge tourne à l'envers de la manivelle !":lv.fast?'Bravo ! La petite roue tourne plus vite que la grande.':'Ça tourne : les roues se transmettent le mouvement.'),T(undefined,'Ça tourne !'));
```

**5. Village (Marché, Rucher 60 FPS, anti-double-tap) & Parents sécurisés (L4618, L4721, L4800, L4868, L5789–5832)**

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Marché fluide & juste (P1.6 & P1.7)** : suppression du double écouteur `.vscr .gift`, revérification du poids exact après retrait d'un article sur la balance, remise à zéro de `M.tries` avant le rendu de monnaie (autocollant `m_monnaie` déblocable même après une erreur sur le prix), et fin de série `C.i >= 10` factorisée avec verrou `C.lock` (fini le `11/10`).
> - **Rucher à 60 FPS propres (P1.8)** : les 15 SVG d'abeilles sont créés **une seule fois** et déplacés par `setAttribute('transform', ...)` au lieu de reconstruire tout `innerHTML` 60 fois par seconde (batterie préservée et la reine reste cliquable au doigt).
> - **Sauvegarde Parents complète & sécurisée (P2.2)** : inclut désormais la progression de `cube.html` (`cube-*`), supprime le risque XSS en remplaçant `innerHTML` par des nœuds DOM (`textContent`), valide la structure JSON (`isPlainObj`), et remplace `parFile.click()` par un `<label for="parFile">` fiable sur iOS Safari.

```js
/* P1.7 — SUPPRIMER la ligne 4618 : document.querySelectorAll('.vscr .gift').forEach(...) */

/* P1.6 — Marché Vendre : re-tester la balance après retrait + reset M.tries */
const checkWeight=()=>{
  const w=M.basket.length*M.g.u;
  if(Math.round(w)===Math.round(M.kg*1000)){M.step='price';M.tries=0;sfx.ding();vLater(()=>{draw();say(`${String(M.kg).replace('.',',')} kg, c'est pesé ! Calcule le prix.`,false);},500);}
  else if(w>M.kg*1000)say('Trop lourd ! Touche la balance pour en enlever.',false);
};
/* Appeler checkWeight() après push (L4719) ET après pop (L4721) ! */
/* À L4726 (entrée dans step='change') : M.step='change'; M.tries=0; ... */

/* P1.6 + P1.7 — Marché Caisse : factoriser la fin de série + verrou C.lock */
const nextRaf=()=>{
  C.lock=1;C.i++;
  if(C.i>=10){
    const good=C.ok;C.i=0;C.ok=0;
    if(good>=8){award('m_calcul');award('m_compte');const st=vStar('caisse');sfx.fanfare();say(`${good}/10 : ${G('champion','championne')} du calcul !${st?' +1 étoile.':''}`,false);}
    else say(`${good}/10. Il en faut 8 pour l'autocollant, on recommence !`,false);
    vLater(()=>{C.lock=0;gen();},2600);
  }else vLater(()=>{C.lock=0;gen();},1500);
};

/* P1.8 — Rucher : animer les abeilles par transform (0 innerHTML à 60 FPS) */
const animBees=()=>{
  const g=$('hBees');if(!g)return;
  g.innerHTML=bees.map((_,i)=>`<g id="hb_${i}" pointer-events="none">${beeSVG(.8).replace('<svg ','<svg x="-24" y="-19" ')}</g>`).join('')
    +`<g id="hb_q" data-q="1" style="display:${H.phase==='reine'?'':'none'}"><circle r="44" fill="transparent"/>${beeSVG(1.3,1).replace('<svg ','<svg x="-39" y="-31" ')}</g>`;
  const nodes=bees.map((_,i)=>$('hb_'+i)),qEl=$('hb_q');
  vRaf(()=>{
    if(!$('hBees'))return false;
    bees.forEach((b,i)=>{
      b.a+=(Math.random()-.5)*.3;
      b.x=Math.max(60,Math.min(840,b.x+Math.cos(b.a)*1.2));
      b.y=Math.max(60,Math.min(440,b.y+Math.sin(b.a)*1.2));
      if(nodes[i])nodes[i].setAttribute('transform',`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(b.a*57.3).toFixed(0)})`);
    });
    if(qEl){
      qEl.style.display=H.phase==='reine'?'':'none';
      if(H.phase==='reine'){
        const q=H.q;q.x+=q.vx*.6;q.y+=q.vy*.6;
        if(q.x<120||q.x>780)q.vx*=-1;if(q.y<100||q.y>400)q.vy*=-1;
        qEl.setAttribute('transform',`translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
      }
    }
  });
};

/* P2.2 — Sauvegarde parents : inclure cube-*, sans XSS, compatible iOS Safari */
const CUBE_KEYS=()=>KF.id==='pc'?['cube-pc-petit-v1','cube-pc-grand-v1']:['cube-nana-v1','cube-rafael-v1'];
async function parExport(){
  const d=new Date(),name=`kicuit-sauvegarde-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
  const cube={};CUBE_KEYS().forEach(k=>{try{const v=localStorage.getItem(k);if(v)cube[k]=JSON.parse(v);}catch(_){}});
  const data=JSON.stringify({app:'kicuit',v:2,fam:KF.id||'main',date:d.toISOString(),db:DB,cube});
  /* ...partage / téléchargement identique... */
}
function isPlainObj(x){return !!x&&typeof x==='object'&&!Array.isArray(x);}
function parImport(e){
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{
    let j=null,d=null,cube=null;
    try{j=JSON.parse(r.result);d=j.db||j;cube=isPlainObj(j.cube)?j.cube:null;}catch(_){}
    if(!isPlainObj(d)||!isPlainObj(d.anna)||!isPlainObj(d.rafael)){
      $('parMsg').textContent="❌ Ce fichier n'est pas une sauvegarde Kicuit.";return;
    }
    const stat=k=>`${k==='anna'?KF.a:KF.r} : ${Number(d[k].stars)||0} ⭐, ${Object.keys(isPlainObj(d[k].st)?d[k].st:{}).length} autocollants`;
    const box=$('parMsg');box.textContent='';
    const p=document.createElement('div');
    p.textContent=`Remplacer la progression actuelle par celle du fichier ? ${stat('anna')} · ${stat('rafael')}`+(cube?' (+ Le Cube)':'');
    const row=document.createElement('div');row.className='frow';row.style.marginTop='10px';
    const yes=document.createElement('button');yes.className='btn b-orange';yes.style.width='auto';yes.textContent='Oui, restaurer';
    const no=document.createElement('button');no.className='btn b-grey';no.style.width='auto';no.textContent='Non';
    row.append(yes,no);box.append(p,row);
    onTap(yes,()=>{
      try{
        localStorage.setItem(DBKEY,JSON.stringify(d));
        if(cube)CUBE_KEYS().forEach(k=>{if(isPlainObj(cube[k]))localStorage.setItem(k,JSON.stringify(cube[k]));});
      }catch(_){}
      sfx.fanfare();setTimeout(()=>location.reload(),400);
    });
    onTap(no,()=>{sfx.click();box.textContent='';});
  };
  r.readAsText(f);
}
/* Pour iOS Safari : au bout des 3 s de maintien sur #parLoad, afficher un vrai <label for="parFile" class="btn b-orange">📂 Choisir le fichier</label> au lieu d'appeler .click() programmatiquement ! */
```

#### E. Correctifs `cube.html` (P1.3, P1.4, P2.1, P2.3 + Coach Express)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **100 % hors-ligne & cibles tactiles ≥ 44 px** : suppression des 3 `<link>` Google Fonts remplacés par la police arrondie locale (`ui-rounded`), et hauteur minimale de 44 px sur les liens `.link`.
> - **Voix `fr-FR` naturelle & Mode Détective juste (P1.3)** : sélection explicite d'une voix française locale comme dans `kicuit.html`, et ajout de la table `OPP` (`R↔L`, `U↔D`, `F↔B`) pour accepter les deux ordres visuellement identiques en mode `hide` (ramène les ~19 % de faux rejets à **0 %**).
> - **Solveur increvable & Tempo réparé (P1.4)** : attachement de `worker.onerror` dès le démarrage + timeout de 15 s basculant automatiquement sur le thread principal (fini le blocage « Je réfléchis… »), sauvegarde de la vitesse utilisateur `userSpeed`, et `d.reset` débloque les boutons `[data-tempo]`.
> - **Coach compatible Méthode Express** : `coachStage(str, preferExpress)` détecte désormais aussi les étapes 10–14 (Coins Express, Croix Express, Poisson Sune, Phares T-perm, Arêtes U-perm) au lieu de renvoyer Raf en méthode débutant.

```css
/* Supprimer les 3 balises <link> fonts.googleapis.com (L13-15) et utiliser la pile système 100% hors-ligne */
:root{
  --font-display: ui-rounded, "SF Pro Rounded", "Hiragino Maru Gothic ProN", "Quicksand", "Nunito", system-ui, sans-serif;
  --font-body: ui-rounded, "SF Pro Rounded", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
.link{min-height:44px;display:inline-flex;align-items:center;padding:6px 12px}
```

```js
/* 1. Voix fr-FR explicite (comme kicuit.html) */
let CVOICE=null;
function pickCVoice(){
  if(!('speechSynthesis' in window))return;
  const vs=speechSynthesis.getVoices();
  CVOICE=vs.find(v=>/^fr[-_]FR/i.test(v.lang)&&/Am[eé]lie|Audrey|Marie|Aur[eé]lie/i.test(v.name))||vs.find(v=>/^fr[-_]FR/i.test(v.lang))||vs.find(v=>/^fr/i.test(v.lang))||null;
}
if('speechSynthesis' in window){pickCVoice();speechSynthesis.onvoiceschanged=pickCVoice;}
function say(t){
  try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(CVOICE)u.voice=CVOICE;u.rate=.88;speechSynthesis.speak(u);}catch(_){}
}

/* 2. P1.3 — Mode Détective Nana : accepter l'ordre commutatif des faces opposées (0 % ambiguïté) */
const OPP={R:'L',L:'R',U:'D',D:'U',F:'B',B:'F'};
/* Dans nPick(m), juste après la ligne 944 (double mouvement) : */
if(m!==exp&&NG.mode==='hide'&&idx+1<NG.sol.length&&NG.sol[idx+1]===m&&OPP[exp[0]]===m[0]){
  [NG.sol[idx],NG.sol[idx+1]]=[NG.sol[idx+1],NG.sol[idx]];
  exp=m;
}

/* 3. P1.4 — Worker robuste + fallback main-thread + timeout 15 s */
function getWorker(){
  if(!USE_WORKER||workerFailed||typeof Worker==='undefined')return null;
  if(!worker){
    try{
      worker=new Worker('solver-worker.js');
      worker.onerror=()=>{workerFailed=true;try{worker.terminate();}catch(_){}worker=null;};
      worker.postMessage({cmd:'init'});
    }catch(_){workerFailed=true;worker=null;}
  }
  return worker;
}
function solveState(state){
  const w=getWorker();
  if(w)return new Promise((res,rej)=>{
    let settled=false;
    const fallback=()=>{if(settled)return;settled=true;clearTimeout(tm);workerFailed=true;try{w.terminate();}catch(_){}worker=null;solveState(state).then(res,rej);};
    const on=e=>{
      if(settled)return;
      if(e.data.cmd==='solve'){settled=true;clearTimeout(tm);w.removeEventListener('message',on);res(e.data.sol);}
      else if(e.data.cmd==='error'){settled=true;clearTimeout(tm);w.removeEventListener('message',on);rej(e.data.msg);}
    };
    const tm=setTimeout(fallback,15000);
    w.addEventListener('message',on);
    w.addEventListener('error',fallback,{once:true});
    w.postMessage({cmd:'solve',state});
  });
  if(!mainSolver)mainSolver=needCube().then(()=>window.Cube.initSolver?null:loadScript(SOLVER_BASE+'solve.js')).then(()=>new Promise(r=>setTimeout(()=>{window.Cube.initSolver();r();},50)));
  return mainSolver.then(()=>window.Cube.fromString(state).solve());
}

/* 4. P1.4 — Protéger needCube() dans svSolve() et d.sdemo + débloquer Tempo sur d.reset */
let userSpeed=900;
/* Dans d.speed : userSpeed=Number(d.speed); RC.setSpeed(userSpeed); ... */
/* Dans d.tempo onStep(j<0) : RC.setSpeed(userSpeed); ... */
/* Dans d.reset (L1784) : */
if(d.reset){RC.reset();RC.setSpeed(userSpeed);view.tempoAsk=null;return render();}

/* 5. Coach compatible Méthode Express (niveaux 10-14 quand Raf est passé en express) */
function coachStage(str,preferExpress){
  const C=window.Cube;let c=C.fromString(str);
  const ok=(idx,o)=>idx.every(i=>(o==='e'?c.ep[i]===i&&c.eo[i]===0:c.cp[i]===i&&c.co[i]===0));
  if(!ok([4,5,6,7],'e'))return 2;
  if(!ok([4,5,6,7],'c'))return preferExpress?10:3;
  if(!ok([8,9,10,11],'e'))return 4;
  if(![0,1,2,3].every(i=>c.eo[i]===0))return preferExpress?11:5;
  if(preferExpress){
    if(![0,1,2,3].every(i=>c.co[i]===0))return 12; /* OLL coins : Le Poisson (Sune) */
    const cornersAligned=()=>{for(let k=0;k<4;k++){const t=c.clone();for(let j=0;j<k;j++)t.move('U');if([0,1,2,3].every(i=>t.cp[i]===i))return t;}return null;};
    const ca=cornersAligned();
    if(!ca)return 13; /* PLL coins : Les Phares (T-perm) */
    if(![0,1,2,3].every(i=>ca.ep[i]===i))return 14; /* PLL arêtes : U-perm */
    return 9; /* Juste AUF (tourner U) */
  }
  let aligned=null;
  for(let k=0;k<4;k++){const t=c.clone();for(let j=0;j<k;j++)t.move('U');if([0,1,2,3].every(i=>t.ep[i]===i)){aligned=t;break;}}
  if(!aligned)return 6;
  c=aligned;
  if(![0,1,2,3].every(i=>c.cp[i]===i))return 7;
  if([0,1,2,3].every(i=>c.co[i]===0))return 9;
  return 8;
}
```

---

### 10.2. Script de non-régression automatisé `check.mjs` (zéro dépendance)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : les vérifications avant push étaient manuelles, ce qui a laissé passer des régressions silencieuses (P0.1 `#kGift`, P0.2 `l_court`, `_to_delete/`, Google Fonts, désynchronisations).
> - **Après** : une seule commande `node check.mjs` (appelée automatiquement par `./bump-version.sh`) bloque le déploiement en < 2 s si une syntaxe casse, si `pc/` diverge d'un seul octet, si un `click` ou un CDN réapparaît, si `l_court` sort de `raf`, ou si une formule de cube échoue dans `vendor/cubejs`.

À placer à la racine (`f:\Kicuit\check.mjs`) et appeler automatiquement dans `bump-version.sh` :

```js
#!/usr/bin/env node
// Usage : node check.mjs — échoue (exit 1) dès qu'une régression est détectée.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';

const ROOT = process.cwd();
let fails = 0;
const ok = msg => console.log('  ✅', msg);
const err = msg => { console.error('  ❌', msg); fails++; };
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const sha256 = rel => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex');

console.log('=== Kicuit & Cube — Vérifications automatisées ===');

// 1. Syntaxe JS de tous les fichiers .js et <script> inline
const jsFiles = ['version.js', 'famille.js', 'sw.js', 'solver-worker.js'];
for (const f of jsFiles) {
  try { new vm.Script(read(f), { filename: f }); ok(`Syntaxe ${f}`); }
  catch (e) { err(`Syntaxe ${f} : ${e.message}`); }
}
for (const html of ['index.html', 'kicuit.html', 'cube.html']) {
  const src = read(html);
  const scripts = [...src.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  scripts.forEach((m, idx) => {
    try { new vm.Script(m[1], { filename: `${html}#script${idx + 1}` }); ok(`Syntaxe ${html} (bloc ${idx + 1})`); }
    catch (e) { err(`Syntaxe ${html} (bloc ${idx + 1}) : ${e.message}`); }
  });
}

// 2. Parité racine <-> pc/
const pcSync = ['index.html','kicuit.html','cube.html','famille.js','version.js','sw.js','solver-worker.js','icon-180.png','icon-512.png','vendor/cubejs/cube.js','vendor/cubejs/solve.js'];
let pcMismatch = 0;
for (const f of pcSync) {
  if (!fs.existsSync(path.join(ROOT, 'pc', f)) || sha256(f) !== sha256(path.join('pc', f))) {
    err(`Désynchronisation pc/${f} (lancer ./famille.sh)`);
    pcMismatch++;
  }
}
if (!pcMismatch) ok(`Parité pc/ ↔ racine (${pcSync.length}/${pcSync.length})`);

// 3. Gardes d'hygiène & hors-ligne
const kicuit = read('kicuit.html');
const cube = read('cube.html');
const sw = read('sw.js');

if (fs.existsSync(path.join(ROOT, '_to_delete'))) err('Dossier _to_delete/ encore présent à la racine');
else ok('Aucun dossier _to_delete/');

if (/fonts\.googleapis\.com/i.test(cube + kicuit)) err('Dépendance externe Google Fonts détectée (casse le hors-ligne)');
else ok('Aucune dépendance CDN externe');

if (/addEventListener\s*\(\s*['"]click['"]|\bonclick\s*=/i.test(kicuit)) err('Handler click/onclick détecté dans kicuit.html (utiliser onTap)');
else ok('Zéro click/onclick dans kicuit.html');

if (!/startsWith\(\s*['"]kicuit-['"]\s*\)/.test(sw)) err('sw.js doit filtrer les caches par préfixe kicuit-');
else ok('sw.js filtre ses propres caches');

if (/\$\('kGift'\)\.style\.right/.test(kicuit)) err('Régression P0.1 : kGift.style.right encore présent');
else ok('Position #kGift intacte');

// 4. Vérification des autocollants (l_court exclu de Nana, 0 doublon)
const stickIds = [...kicuit.matchAll(/\{id:'([^']+)',pg:'([^']+)'/g)].map(m => ({ id: m[1], pg: m[2] }));
const dupSt = stickIds.map(s => s.id).filter((id, i, a) => a.indexOf(id) !== i);
if (dupSt.length) err('Autocollants en double : ' + dupSt.join(', '));
else ok(`${stickIds.length} autocollants uniques`);

const rafMatch = kicuit.match(/\[([^\]]*'f_poilu'[^\]]*)\]\.forEach/);
if (!rafMatch || !rafMatch[1].includes("'l_court'")) err("Autocollant 'l_court' absent de la liste raf (bloquant pour Nana)");
else ok("'l_court' bien réservé à Raf");

// 5. Simulation cubejs : vérification des formules de cube.html
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(read('vendor/cubejs/cube.js'), ctx);
const Cube = ctx.window.Cube || ctx.Cube;
const checkOrder = (seq, n, label) => {
  const c = new Cube();
  for (let i = 0; i < n; i++) c.move(seq);
  if (c.isSolved()) ok(`cubejs : ${label} (×${n} = identité)`);
  else err(`cubejs : ${label} ne revient pas à l'identité après ×${n}`);
};
checkOrder("R U R' U'", 6, 'Petite danse');
checkOrder("R2 L2 U2 D2 F2 B2", 2, 'Damier');
checkOrder("R U R' U' R' F R2 U' R' U' R U R' F'", 2, 'T-perm (Phares)');
checkOrder("R U' R U R U R U' R' U' R2", 3, 'U-perm');

console.log(fails ? `\n❌ ${fails} anomalie(s) détectée(s).` : '\n✅ Tous les contrôles sont au vert !');
process.exit(fails ? 1 : 0);
```

---

### 10.3. Briques fondatrices & Prototypes code v2.0 (Phases 1 → 3)

#### A. Socle modulaire `js/core-lifecycle.js` : cycle de vie `registerRoom()` & migration `kicuit_v2`

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : chaque atelier gérait ses propres minuteurs (`CS.tm`, `GA.tm`, `VIL.tm`, rien en Fromagerie) et `go()` devait se souvenir manuellement de tous les couper ⇒ source directe des bugs P0.3, P0.4, P0.6 et P1.9. De plus, les sauvegardes Kicuit et Cube vivaient séparément.
> - **Après** : chaque écran s'enregistre via `registerRoom(id, { enter, leave })` avec son propre `scope` (`later`, `every`, `raf`, `onCleanup`) que `goV2()` **purge automatiquement** à chaque sortie. `loadOrMigrateV2()` migre sans perte `kicuit_v1` + `cube-*` vers `kicuit_v2` en préparant les nouveaux champs (`mem`, `gaz`, `freePages`, `coop`) tout en conservant intactes les clés `anna`/`rafael`.

```js
/* Registre des écrans/ateliers : garantit zéro timer/rAF/son orphelin au changement d'écran */
const ROOM_REG = Object.create(null);

function createRoomScope(id) {
  const tm = [], iv = [], rafs = [], cleanups = [];
  return {
    id,
    later(fn, ms) { const t = setTimeout(fn, ms); tm.push(t); return t; },
    every(fn, ms) { const i = setInterval(fn, ms); iv.push(i); return i; },
    raf(fn) {
      let alive = true;
      const loop = now => { if (!alive) return; if (fn(now) !== false) rafs.push(requestAnimationFrame(loop)); };
      rafs.push(requestAnimationFrame(loop));
      return () => { alive = false; };
    },
    onCleanup(fn) { cleanups.push(fn); },
    stop() {
      tm.splice(0).forEach(clearTimeout);
      iv.splice(0).forEach(clearInterval);
      rafs.splice(0).forEach(cancelAnimationFrame);
      cleanups.splice(0).forEach(fn => { try { fn(); } catch (_) {} });
    }
  };
}

function registerRoom(screenId, handlers) {
  const scope = createRoomScope(screenId);
  ROOM_REG[screenId] = { ...handlers, scope };
  return scope;
}

/* Remplace go(id) : nettoie l'écran quitté automatiquement avant d'entrer dans le suivant */
function goV2(nextId, opts = {}) {
  const prev = ROOM_REG[S.screen];
  if (prev && S.screen !== nextId) {
    try { prev.leave && prev.leave(prev.scope); } catch (_) {}
    prev.scope.stop();
  }
  try { hideGAsk(); } catch (_) {}
  document.querySelectorAll('.modal:not(#packM)').forEach(m => m.classList.add('hidden'));
  document.querySelectorAll('.ghand').forEach(x => x.remove());
  S.screen = nextId;
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === nextId));
  $('bubble').style.display = (nextId === 's-start' || nextId === 's-profile') ? 'none' : 'flex';
  const next = ROOM_REG[nextId];
  if (next && next.enter) next.enter(next.scope, opts);
}

/* Migration transparente kicuit_v1 + cube-* -> kicuit_v2 (clés anna / rafael préservées) */
function loadOrMigrateV2(kf) {
  const v2Key = kf.id === 'pc' ? 'kicuit_pc_v2' : 'kicuit_v2';
  const v1Key = kf.id === 'pc' ? 'kicuit_pc_v1' : 'kicuit_v1';
  const cubeKeys = kf.id === 'pc'
    ? { anna: 'cube-pc-petit-v1', rafael: 'cube-pc-grand-v1' }
    : { anna: 'cube-nana-v1', rafael: 'cube-rafael-v1' };
  const raw2 = localStorage.getItem(v2Key);
  if (raw2) { try { return JSON.parse(raw2); } catch (_) {} }
  let base = { v: 2, voice: true, amb: true, calm: false, last: null, anna: blankP(), rafael: blankP(), coop: { done: {}, st: {} } };
  try {
    const raw1 = localStorage.getItem(v1Key);
    if (raw1) Object.assign(base, JSON.parse(raw1), { v: 2 });
  } catch (_) {}
  ['anna', 'rafael'].forEach(k => {
    base[k] = Object.assign(blankP(), base[k] || {});
    base[k].mem = base[k].mem || {};        // Boîte à Souvenirs (révision espacée)
    base[k].gaz = base[k].gaz || { date: '', done: [], stamps: 0 };
    base[k].realMissions = base[k].realMissions || {};
    base[k].freePages = base[k].freePages || [base[k].free || [], [], []];
    try {
      const cRaw = localStorage.getItem(cubeKeys[k]);
      if (cRaw) base[k].cube = JSON.parse(cRaw);
    } catch (_) {}
  });
  try { localStorage.setItem(v2Key, JSON.stringify(base)); } catch (_) {}
  return base;
}
```

#### B. Direction Artistique `js/art-v2.js` : réutilisation SVG Palier 1 (0 dessin → +58 stickers), `<symbol>` Palier 2 (~25 dessins), expressions & cycle jour/soir

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : seuls 24/160 autocollants affichaient du SVG (les 136 autres étaient des emojis bruts, dont une cinquantaine déjà dessinés ailleurs dans `kicuit.html` !), Kicuit/Wanji avaient peu d'expressions, et la maison restait figée sur la même lumière toute la journée.
> - **Après** :
>   1. **Palier 1 (0 nouveau dessin)** : `STICK_REUSE` + `badgeSVG()` + `sartV2()` réutilisent immédiatement `ING`/`DISH`/`CH`/`ICO`/mascottes existants → les autocollants passent de **24 à ~82/160 en SVG** (et `cropIconV2`/`foodSVGv2` unifient Jardin et Voyage du repas).
>   2. **Palier 2 (~25 nouveaux `<symbol>` ciblés)** : `ART_SYMBOLS` + `art(name)` ajoutent des sprites contour `#3b2f5c` ultra-légers uniquement là où un gros emoji casse l'immersion.
>   3. **Vie & atmosphère** : `setMood()` bascule 6 expressions par simple classe CSS (0 reflow), et `applyDayCycle()` adapte subtilement les variables de ciel et l'éclairage ambre des fenêtres selon l'heure réelle.

```js
/* === PALIER 1 (0 nouveau dessin) : réutiliser les SVG DÉJÀ dans kicuit.html ===
   ING (12), DISH (17), CH (7), ICO (49), plantSVG, RADIS, FLOWER, kicuitSVG, wanjiSVG, cowSVG, beeSVG, carSVG */
const badgeSVG = (inner, corner = '', ring = '') =>
  `<div class="sbadg" style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center${ring ? `;box-shadow:inset 0 0 0 6px ${ring};border-radius:24px` : ''}">${inner}${corner ? `<span style="position:absolute;right:6px;bottom:4px;font-size:34px;line-height:1">${corner}</span>` : ''}</div>`;

const STICK_REUSE = {
  // Cuisine & Catastrophes (réutilise dishSVG / ingSVG / kicuitSVG)
  or_cuisine:  () => badgeSVG(kicuitSVG(), '⭐', '#ffc83a'),
  vert:        () => dishSVG('mystere'),
  deborde:     () => badgeSVG(ingSVG('lait'), '💦'),
  plafond:     () => dishSVG('crepes'),
  carbo:       () => badgeSVG(dishSVG('gateau'), '🔥'),
  // Copains (réutilise wanjiSVG / kicuitSVG / ICO)
  ami:         () => badgeSVG(wanjiSVG(), '🚫'),
  commande:    () => IC('star'),
  star5:       () => badgeSVG(IC('star'), '5'),
  caresse:     () => badgeSVG(wanjiSVG(), '❤️'),
  bavard:      () => kicuitSVG(),
  or_amis:     () => badgeSVG(wanjiSVG(), '💛', '#ffc83a'),
  // Jardin (réutilise ingSVG / plantSVG / FLOWER / beeSVG / ICO)
  j_carotte:   () => plantSVG({ c: 'carotte', st: 4 }),
  j_fraise:    () => ingSVG('fraise'),
  j_tomate:    () => ingSVG('tomate'),
  j_ble:       () => plantSVG({ c: 'ble', st: 4 }),
  j_fleurs:    () => FLOWER('#ff5c8a'),
  j_tournesol: () => plantSVG({ c: 'tournesol', st: 4 }),
  abeille:     () => beeSVG(1.8),
  coccinelle:  () => IC('ladybug'),
  noyee:       () => IC('drop'),
  moulin:      () => ingSVG('farine'),
  bouquet:     () => `<div style="display:flex;align-items:center">${FLOWER('#ff5c8a')}${FLOWER('#ffd25a')}${FLOWER('#a77bf3')}</div>`,
  assiette:    () => badgeSVG(dishSVG('soupe'), '🌱'),
  recolte30:   () => IC('basket'),
  // Fromagerie (réutilise cowSVG / ingSVG / cheeseSVG / ICO)
  f_traite:    () => cowSVG(),
  f_rien:      () => badgeSVG(ingSVG('lait'), '❌'),
  f_bleu:      () => badgeSVG(cheeseSVG('bleu'), '🚫'),
  f_plateau:   () => `<div style="display:flex;align-items:center">${cheeseSVG('camembert')}${cheeseSVG('comte')}</div>`,
  f_carte:     () => IC('cheese'),
  or_fromage:  () => badgeSVG(IC('cheese'), '⭐', '#ffc83a'),
  // Corps humain (réutilise ICO / wanjiSVG / organsSVG)
  c_squelette: () => IC('bone'),
  c_coeur:     () => IC('heart'),
  c_course:    () => wanjiSVG(),
  c_oreille:   () => IC('ear'),
  c_docteur10: () => IC('stetho'),
  // Ateliers : Labo + Garage (réutilise ICO / carSVG)
  l_ampoule:   () => IC('bulb'),
  l_court:     () => IC('bolt'),
  l_aimant:    () => IC('magnet'),
  l_couleur:   () => IC('palette'),
  l_engrenage: () => IC('cog'),
  g_demarre:   () => IC('key'),
  // CORRECTION Claude : 'engine' et 'hood' n'existent pas dans ICO, la roue s'appelle 'tire'.
  // g_4temps et g_capot sont à dessiner (voir 0.3) ; ne pas les mapper sur une icône vide.
  g_pneu:      () => IC('tire'),
  g_peinture:  () => carSVG({ chassis: 'voiture', roues: 'normales', moteur: 'petit', col: '#ff6b9d', dots: [] }, { scale: 0.45, driver: false, id: 'stcar' }),
  g_bougie:    () => IC('bolt'),
  g_etoile:    () => IC('star'),
  // Village & Secrets (réutilise ICO / HIVE / beeSVG)
  m_client:    () => IC('basket'),
  m_monnaie:   () => IC('coin'),
  m_balance:   () => IC('scale'),
  m_miel:      () => IC('honey'),
  u_butine:    () => IC('flower'),
  u_miel:      () => IC('honey'),
  u_pique:     () => beeSVG(1.6),
  n_eau:       () => IC('drop'),
  n_saisons:   () => IC('leaf'),
  n_meteo:     () => IC('cloudsun'),
  n_chaine:    () => IC('fox'),
  // CORRECTION Claude : pas d'autocollant 't_tourne' dans STICK (ce sont t_robinet et t_maitre).
  t_course:    () => IC('timer'),
  t_fuite:     () => IC('drop'),
  or_village:  () => badgeSVG(IC('village'), '⭐', '#ffc83a'),
  carnet:      () => IC('book'),
  or_secrets:  () => badgeSVG(IC('key'), '✨', '#ffc83a')
};

/* Remplace sart(id) L1808 : 0 régression, utilise automatiquement STICK_REUSE puis fallback emoji */
function sartV2(id) {
  const s = SID[id];
  const inner = s.dish ? dishSVG(s.dish)
    : s.svg ? s.svg()
    : STICK_REUSE[id] ? STICK_REUSE[id]()
    : `<span class="emo">${s.e}</span>`;
  return `<div class="sart r-${s.rar}" style="--bg:${s.bg}">${inner}</div>`;
}

/* Réutilisation immédiate dans cropIcon (Jardin L2698) & FOODS (Voyage du repas L3761) */
const cropIconV2 = c => ({
  radis: RADIS, fleurs: FLOWER('#ff5c8a'), fraise: ingSVG('fraise'), tomate: ingSVG('tomate'),
  pdt: ingSVG('pdt'), carotte: plantSVG({ c: 'carotte', st: 4 }), ble: plantSVG({ c: 'ble', st: 4 }),
  tournesol: plantSVG({ c: 'tournesol', st: 4 })
}[c] || '');
const foodSVGv2 = id => ({
  oeuf: ingSVG('oeuf'), fromage: ingSVG('gruyere'), chocolat: ingSVG('chocolat'),
  crepe: dishSVG('crepes'), carotte: plantSVG({ c: 'carotte', st: 4 }) /* CORRECTION Claude : pomme seulement au Palier 2, quand art('pomme') existe */
}[id] || null);

/* === PALIER 2 (~25 nouveaux sprites ciblés à fort impact) : <symbol> dans #g3defs === */
const ART_INK = '#3b2f5c';
const ART_SYMBOLS = {
  pomme: `<symbol id="art-pomme" viewBox="0 0 64 64"><path d="M32 16 c-14 -4 -22 8 -20 22 c2 14 11 20 20 18 c9 2 18 -4 20 -18 c2 -14 -6 -26 -20 -22z" fill="#ff5454" stroke="${ART_INK}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="22" cy="28" rx="4.5" ry="9" fill="#fff" opacity=".45" transform="rotate(-18 22 28)"/><path d="M32 17 q2 -9 7 -12" fill="none" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/><path d="M34 12 q10 -6 14 2 q-7 7 -14 -2z" fill="#52c45a" stroke="${ART_INK}" stroke-width="2.5"/></symbol>`,
  carotte: `<symbol id="art-carotte" viewBox="0 0 64 64"><path d="M40 16 q10 -10 14 -4 M44 20 q12 -2 12 4 M38 14 q2 -10 -4 -10" fill="none" stroke="#47b854" stroke-width="4" stroke-linecap="round"/><path d="M46 22 L16 54 c-3 3 -7 -1 -4 -4 L34 12 c6 -4 16 4 12 10z" fill="#ff8a2b" stroke="${ART_INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 24 l6 6 M24 34 l5 5" stroke="#d95f14" stroke-width="3" stroke-linecap="round"/></symbol>`,
  miel: `<symbol id="art-miel" viewBox="0 0 64 64"><rect x="16" y="20" width="32" height="36" rx="12" fill="#ffc42e" stroke="${ART_INK}" stroke-width="3.5"/><path d="M18 24 q14 6 28 0 v8 q-14 5 -28 0z" fill="#ffe17a"/><rect x="19" y="11" width="26" height="10" rx="4" fill="#e86a42" stroke="${ART_INK}" stroke-width="3"/><circle cx="32" cy="40" r="7" fill="#fff4d6" stroke="${ART_INK}" stroke-width="2"/></symbol>`,
  cle: `<symbol id="art-cle" viewBox="0 0 64 64"><path d="M45 11 a12 12 0 0 0 -13 15 L12 46 a5 5 0 0 0 7 7 l20 -20 a12 12 0 0 0 15 -13 l-8 4 l-5 -5z" fill="#b7c2d6" stroke="${ART_INK}" stroke-width="3.5" stroke-linejoin="round"/></symbol>`,
  echarde: `<symbol id="art-echarde" viewBox="0 0 64 64"><path d="M12 52 L48 10 l5 5 L20 56z" fill="#9c6234" stroke="${ART_INK}" stroke-width="3" stroke-linejoin="round"/></symbol>`,
  pansement: `<symbol id="art-pansement" viewBox="0 0 64 64"><rect x="6" y="20" width="52" height="24" rx="12" fill="#f7c89e" stroke="${ART_INK}" stroke-width="3.5" transform="rotate(-15 32 32)"/><rect x="22" y="22" width="20" height="20" rx="4" fill="#fff4e6" stroke="${ART_INK}" stroke-width="2.5" transform="rotate(-15 32 32)"/></symbol>`
};

function mountArtSymbols() {
  const defs = $('g3defs'); if (!defs || defs.dataset.art) return;
  defs.dataset.art = '1';
  defs.insertAdjacentHTML('beforeend', Object.values(ART_SYMBOLS).join(''));
}
const art = (name, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#art-${name}"/></svg>`;

/* Expressions modulaires de Kicuit & Wanji (6 humeurs par simple classe CSS, 0 reflow) */
const MOODS = ['idle', 'happy', 'proud', 'curious', 'oops', 'alert'];
function setMood(who, mood = 'idle', ms = 0) {
  const sel = who === 'kc' ? '.kc' : '.wj';
  document.querySelectorAll(sel).forEach(el => {
    MOODS.forEach(m => el.classList.remove('mood-' + m));
    el.classList.add('mood-' + mood);
  });
  if (ms > 0) setTimeout(() => setMood(who, 'idle'), ms);
}

/* Cycle heure du jour : matin / jour / fin d'après-midi / soirée calme */
function applyDayCycle(forceMode) {
  const h = new Date().getHours();
  const mode = forceMode || (h >= 6 && h < 11 ? 'morning' : h >= 17 && h < 20 ? 'golden' : (h >= 20 || h < 6) ? 'evening' : 'day');
  document.documentElement.dataset.day = mode;
  return mode;
}
```

```css
/* Variables lumineuses selon l'heure du jour (Maison, Jardin, Village, fenêtres d'ateliers) */
:root[data-day="morning"]{--sky-top:#9ad7ff;--sky-bot:#ffe8d1;--win-glow:0}
:root[data-day="day"]    {--sky-top:#72c7ff;--sky-bot:#dff6ff;--win-glow:0}
:root[data-day="golden"] {--sky-top:#7e98e6;--sky-bot:#ffc78f;--win-glow:.45}
:root[data-day="evening"]{--sky-top:#263266;--sky-bot:#4f5e9e;--win-glow:1}
.hub-win-light{opacity:var(--win-glow,0);transition:opacity 1.2s ease}

/* Expressions modulaires Kicuit (zéro filtre SVG lourd) */
.kc.mood-happy .kc-eyes rect{transform:scaleY(.35);transform-box:fill-box;transform-origin:center}
.kc.mood-proud .kc-toque{animation:hop .5s ease-in-out 3}
.kc.mood-curious .kc-float{transform:rotate(-6deg);transition:transform .25s}
.kc.mood-oops .kc-eyes rect{fill:#ffb020}
.kc.mood-alert .kc-eyes rect{fill:#ff4d4d}
```

#### C. Identité Sonore & Foley `js/audio-v2.js` (WebAudio 100 % hors-ligne + Mode calme 🌙)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : presque toutes les interactions partageaient le même `sfx.click()` générique, et comme la voix TTS est coupée pour Raf, ses sessions manquaient de chaleur sonore.
> - **Après** : `playJingle()` joue une signature mélodique courte (3–4 notes) à l'entrée de chaque pièce, `foley()` différencie le bruit tactile selon la matière (bois, métal, verre, papier, pop), `kicuitBeep()` donne à Kicuit des petits bips affectifs sans parler, et `DB.calm` divise le volume par deux + coupe les jingles pour les séances du soir.

```js
const gainScale = () => (DB.calm ? 0.45 : 1);

/* Micro-jingles d'entrée par pièce (3–4 notes douces, coupés en Mode calme) */
const JINGLES = {
  cuisine: [[523,0],[659,.11],[784,.22]],
  jardin:  [[587,0],[740,.12],[880,.24],[1175,.38]],
  fromage: [[440,0],[554,.14],[659,.28]],
  corps:   [[392,0],[494,.12],[587,.24]],
  labo:    [[659,0],[880,.10],[1046,.20]],
  garage:  [[220,0],[294,.11],[330,.22]],
  village: [[523,0],[587,.10],[659,.20],[784,.32]]
};
function playJingle(roomKey) {
  if (DB.calm || !JINGLES[roomKey]) return;
  JINGLES[roomKey].forEach(([f, d]) => tone(f, f * 1.005, 0.22, 'triangle', 0.10 * gainScale(), d));
}

/* Foley par matériau (remplace le clic générique) */
function foley(mat) {
  const g = gainScale();
  if (mat === 'wood')  return tone(240, 140, 0.07, 'triangle', 0.18 * g);
  if (mat === 'metal') return (tone(1480, 1320, 0.09, 'sine', 0.11 * g), tone(2210, 2000, 0.07, 'sine', 0.06 * g));
  if (mat === 'glass') return tone(1960, 1920, 0.12, 'sine', 0.10 * g);
  if (mat === 'paper') return noise(0.08, 0.14 * g, 'bandpass', 2400);
  tone(520, 740, 0.06, 'sine', 0.13 * g);
}

/* Petits bips affectifs de Kicuit (vivant même pour Raf sans synthèse vocale) */
function kicuitBeep(kind) {
  const g = gainScale();
  if (kind === 'happy')   return (tone(660, 880, 0.10, 'sine', 0.12 * g, 0), tone(880, 1175, 0.14, 'sine', 0.12 * g, 0.10));
  if (kind === 'curious') return tone(440, 660, 0.16, 'triangle', 0.11 * g);
  if (kind === 'oops')    return (tone(420, 310, 0.14, 'sawtooth', 0.07 * g, 0), tone(310, 220, 0.16, 'sawtooth', 0.06 * g, 0.13));
}
```

#### D. Prototypes Code — Refonte Garage v2.0 (Multimètre à pinces, Jauge d'huile à tirer, Clignotants sans `innerHTML`)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : sous le capot, le voltmètre était un simple bouton `📟 Mesurer` (alors que la consigne parlait des pinces `+` et `−`), le niveau d'huile se réglait avec des boutons `+/-`, et dans *Lumières* le clignotant réécrivait tout `gaLum.innerHTML` toutes les 380 ms (faisant sauter l'essuie-glace).
> - **Après** : `mountVoltmeter()` fait vraiment poser la pointe rouge sur `+` et la noire sur `−` avec câbles SVG et montée progressive de l'écran LCD à `12,6 V` ; `mountDipstick()` fait **tirer la jauge d'huile au doigt** pour lire `MIN`/`MAX` ; `tickBlinkV2()` anime les clignotants par simple classe CSS sans jamais reconstruire le DOM.

```js
/* 1. Vrai multimètre à 2 pointes pour Raf (remplace le bouton unique "Mesurer" L5544) */
function mountVoltmeter(container, onMeasured) {
  const st = { red: false, black: false, done: false };
  container.innerHTML = `<svg viewBox="0 0 360 220" id="gaVoltSvg" style="width:100%;touch-action:none">
    <rect x="20" y="90" width="170" height="105" rx="14" fill="#2f3447" stroke="#3b2f5c" stroke-width="4"/>
    <text x="105" y="152" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">12 V</text>
    <g data-pole="+" style="cursor:pointer"><rect x="44" y="68" width="36" height="26" rx="6" fill="#e2263e" stroke="#3b2f5c" stroke-width="3"/><text x="62" y="88" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">+</text><circle cx="62" cy="80" r="36" fill="transparent"/></g>
    <g data-pole="-" style="cursor:pointer"><rect x="130" y="68" width="36" height="26" rx="6" fill="#2b2350" stroke="#fff" stroke-width="2"/><text x="148" y="88" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">−</text><circle cx="148" cy="80" r="36" fill="transparent"/></g>
    <rect x="224" y="28" width="116" height="162" rx="18" fill="#ffb82e" stroke="#3b2f5c" stroke-width="4"/>
    <rect x="238" y="46" width="88" height="46" rx="8" fill="#1d2b24" stroke="#3b2f5c" stroke-width="3"/>
    <text id="vLcd" x="282" y="78" text-anchor="middle" font-size="24" font-weight="900" fill="#7dff9b">0,0 V</text>
    <g id="vWires"></g>
  </svg>
  <div class="gmx" id="vStep">Touche la borne <b>+</b> (rouge), puis la borne <b>−</b> (noire).</div>`;

  const redraw = () => {
    let w = '';
    if (st.red)   w += '<path d="M254 176 Q170 210 62 80" fill="none" stroke="#e2263e" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="80" r="9" fill="#e2263e" stroke="#fff" stroke-width="3"/>';
    if (st.black) w += '<path d="M310 176 Q230 215 148 80" fill="none" stroke="#2b2350" stroke-width="6" stroke-linecap="round"/><circle cx="148" cy="80" r="9" fill="#2b2350" stroke="#fff" stroke-width="3"/>';
    $('vWires').innerHTML = w;
    if (st.red && st.black && !st.done) {
      st.done = true;
      let v = 0;
      const iv = setInterval(() => {
        v = Math.min(12.6, v + 1.8);
        const lcd = $('vLcd'); if (lcd) lcd.textContent = v.toFixed(1).replace('.', ',') + ' V';
        if (v >= 12.6) { clearInterval(iv); foley('metal'); onMeasured(12.6); }
      }, 45);
    }
  };
  onTap($('gaVoltSvg'), e => {
    const p = e.target.closest('[data-pole]'); if (!p || st.done) return;
    if (p.dataset.pole === '+') { st.red = true; foley('metal'); $('vStep').innerHTML = st.black ? 'Mesure…' : 'Pointe rouge sur <b>+</b> ✔ · Pose la noire sur <b>−</b>.'; }
    else { st.black = true; foley('metal'); $('vStep').innerHTML = st.red ? 'Mesure…' : 'Pointe noire sur <b>−</b> ✔ · Pose la rouge sur <b>+</b>.'; }
    redraw();
  });
}

/* 2. Jauge d'huile tactile à tirer vers le haut (glisser verticalement pour lire MIN/MAX) */
function mountDipstick(container, oilLevel, onPulled) {
  let pull = 0, startY = null;
  container.innerHTML = `<svg viewBox="0 0 180 260" id="gaDipSvg" style="width:180px;height:240px;touch-action:none">
    <rect x="76" y="130" width="28" height="120" rx="8" fill="#5d6577" stroke="#3b2f5c" stroke-width="4"/>
    <g id="dipRod" transform="translate(0 90)">
      <circle cx="90" cy="24" r="18" fill="none" stroke="#ffd23a" stroke-width="10"/>
      <rect x="85" y="42" width="10" height="150" rx="4" fill="#d9e0ec" stroke="#3b2f5c" stroke-width="2.5"/>
      <rect x="86" y="${192 - Math.round(oilLevel * 80)}" width="8" height="${Math.round(oilLevel * 80)}" rx="3" fill="#b97718"/>
      <line x1="72" y1="166" x2="108" y2="166" stroke="#3b2f5c" stroke-width="3"/><text x="114" y="171" font-size="13" font-weight="900">MIN</text>
      <line x1="72" y1="126" x2="108" y2="126" stroke="#3b2f5c" stroke-width="3"/><text x="114" y="131" font-size="13" font-weight="900">MAX</text>
    </g>
    <rect x="64" y="176" width="52" height="84" rx="10" fill="#3d4352" stroke="#3b2f5c" stroke-width="4"/>
  </svg>`;
  const svg = $('gaDipSvg');
  svg.addEventListener('pointerdown', e => { startY = stagePt(e).y; try { svg.setPointerCapture(e.pointerId); } catch (_) {} });
  svg.addEventListener('pointermove', e => {
    if (startY == null) return;
    const dy = startY - stagePt(e).y;
    pull = Math.max(0, Math.min(90, dy));
    $('dipRod').setAttribute('transform', `translate(0 ${90 - pull})`);
    if (pull >= 82) { startY = null; foley('metal'); onPulled(); }
  });
  svg.addEventListener('pointerup', () => { startY = null; });
}

/* 3. Clignotants Lumières sans réécrire innerHTML toutes les 380 ms (L5632) */
/* Sur #gaLum : poser class="blinkL" et class="blinkR" sur les 2 <g> de clignotants, puis : */
function tickBlinkV2(Q) {
  if (!Q.st.bl) return;
  Q.st.blOn = !Q.st.blOn;
  gsnd.tic(Q.st.blOn);
  const svg = $('gaLum'); if (!svg) return;
  svg.classList.toggle('bl-l', Q.st.blOn && (Q.st.bl === -1 || Q.st.bl === 2));
  svg.classList.toggle('bl-r', Q.st.blOn && (Q.st.bl === 1 || Q.st.bl === 2));
}
```

#### E. Prototypes Code — Refonte Corps humain v2.0 (Mains à 5 doigts, Lampe Radio X, Boîte tactile)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : le lavage des mains affichait **2 ovales beiges sans doigts** (L4312), le squelette n'avait ni silhouette humaine ni découverte ludique, et la boîte mystère du *Toucher* donnait la réponse en texte avant même de toucher quoi que ce soit.
> - **Après** : `handsSVGv2()` dessine deux vraies mains illustrées à 5 doigts contour `#3b2f5c` ; `mountXray()` transforme le doigt en **lampe Radio X** qui révèle les os sous la silhouette grâce à un `<clipPath>` circulaire fluide ; `TACTILE_ITEMS` remplace le QCM texte par une exploration au frottement (sons de matière + particules sensorielles abstraites) qui débloque les choix après 3 sensations.

```js
/* 1. Vraies mains illustrées à 5 doigts pour Docteur Kicuit (remplace les 2 ovales L4312) */
function handsSVGv2() {
  const K = '#3b2f5c';
  const hand = flip => `<g ${flip ? 'transform="translate(340 0) scale(-1 1)"' : ''}>
    <path d="M58 290 v-88 c0 -22 10 -34 10 -56 v-54 a11 11 0 0 1 22 0 v46 v-64 a11 11 0 0 1 22 0 v60 v-68 a11 11 0 0 1 22 0 v68 v-52 a11 11 0 0 1 22 0 v82 l12 -24 a11 11 0 0 1 19 11 l-22 52 c-8 20 -24 38 -42 46 v31z"
      fill="#ffd9be" stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M90 176 q22 -8 44 6" fill="none" stroke="#e4ae89" stroke-width="3" stroke-linecap="round"/>
  </g>`;
  return `<svg viewBox="0 0 340 310" style="width:100%;height:100%">${hand(false)}${hand(true)}</svg>`;
}

/* 2. Lampe Radio X glissable sur le squelette (révèle les os sous le doigt via <clipPath>) */
function mountXray(boardEl, bodySilSVG, fullSkelSVG) {
  boardEl.innerHTML = `<svg viewBox="0 0 430 720" id="xraySvg" style="width:100%;height:100%;touch-action:none">
    <defs><clipPath id="xrayClip"><circle id="xrayC" cx="215" cy="240" r="88"/></clipPath></defs>
    <g opacity=".95">${bodySilSVG}</g>
    <g clip-path="url(#xrayClip)">
      <rect width="430" height="720" fill="#12213d"/>
      ${fullSkelSVG}
    </g>
    <circle id="xrayRing" cx="215" cy="240" r="88" fill="none" stroke="#6ec8ff" stroke-width="6" stroke-dasharray="10 8"/>
  </svg>`;
  const svg = $('xraySvg');
  const move = e => {
    const p = svgPt(svg, e);
    $('xrayC').setAttribute('cx', p.x); $('xrayC').setAttribute('cy', p.y);
    $('xrayRing').setAttribute('cx', p.x); $('xrayRing').setAttribute('cy', p.y);
  };
  svg.addEventListener('pointerdown', move);
  svg.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') move(e); });
}

/* 3. Boîte mystère tactile v2.0 (frotter pour sentir la texture + bruit avant de deviner) */
const TACTILE_ITEMS = [
  { id: 'glacon',  n: 'Un glaçon',     fx: '❄️', snd: () => tone(1800, 2400, 0.08, 'sine', 0.12),   hint: 'Très froid et lisse !' },
  { id: 'cactus',  n: 'Un cactus',     fx: '✴️', snd: () => noise(0.05, 0.22, 'highpass', 3200),     hint: 'Aïe, ça pique !' },
  { id: 'peluche', n: 'Une peluche',   fx: '☁️', snd: () => noise(0.14, 0.08, 'lowpass', 500),       hint: 'Tout doux et moelleux.' },
  { id: 'caillou', n: 'Un caillou',    fx: '〰️', snd: () => noise(0.08, 0.18, 'bandpass', 900),      hint: 'Dur et un peu rugueux.' },
  { id: 'wanji',   n: 'Wanji !',       fx: '💕', snd: () => sfx.bark(),                              hint: 'Chaud, poilu… et ça lèche !' }
];
/* Pendant pointermove dans le trou de la boîte : déclencher item.snd() + burst(tBox, [item.fx], 1, 60) toutes les 320 ms, puis déverrouiller les choix après 3 sensations ! */
```

#### F. Systèmes Famille & Pédagogie v2.0 `js/v2-systems.js` (Boîte à Souvenirs, Gazette, Sablier doux, Coop Fratrie)

> **Ce que ce code fait évoluer (Avant → Après)**
> - **Avant** : les ateliers de `kicuit.html` n'avaient ni révision espacée, ni rituel quotidien court, ni fin de séance douce pour les parents, et les deux enfants jouaient uniquement chacun leur tour en solo.
> - **Après** :
>   - `recordFact()` / `dueFacts()` introduisent la **Boîte à Souvenirs** (répétition espacée J+3 → J+7 → J+21 jusqu'à maîtrise),
>   - `dailyGazette()` génère **3 missions courtes du jour** adaptées aux pièces ouvertes (sans *streak* punitif),
>   - `startGentleTimer()` installe un **sablier bienveillant** (crépuscule 2 min avant la fin, puis dodo uniquement *après* l'action en cours),
>   - `COOP` ouvre un écran splitté **5 ans à gauche / 10 ans à droite** où chaque enfant a son rôle et partage l'autocollant coop gagné à deux.

```js
/* 1. Boîte à Souvenirs (répétition espacée J+3 -> J+7 -> J+21 -> maîtrisé ✨) */
const SPACED_DAYS = [3, 7, 21];
function recordFact(factId, success) {
  const mem = (P().mem = P().mem || {});
  const cur = mem[factId] || { lvl: 0, next: 0 };
  cur.lvl = success ? Math.min(SPACED_DAYS.length, cur.lvl + 1) : 0;
  const days = SPACED_DAYS[Math.min(cur.lvl, SPACED_DAYS.length - 1)];
  cur.next = Date.now() + days * 86400000;
  cur.mastered = cur.lvl >= SPACED_DAYS.length;
  mem[factId] = cur;
  saveDB();
}
function dueFacts(limit = 3) {
  const now = Date.now(), mem = P().mem || {};
  return Object.entries(mem)
    .filter(([, v]) => !v.mastered && v.next <= now)
    .sort((a, b) => a[1].next - b[1].next)
    .slice(0, limit)
    .map(([id]) => id);
}

/* 2. La Gazette de Kicuit : 3 missions douces du jour (zéro streak punitif) */
function dailyGazette() {
  const p = P(), today = new Date().toISOString().slice(0, 10);
  if (p.gaz && p.gaz.date === today) return p.gaz;
  const pool = [
    { id: 'cook1',  room: 'cuisine', txt: T('Prépare un plat pour Wanji', 'Réussis 1 commande parfaite de Wanji') },
    roomOpen('jardin')  && { id: 'gard1',  room: 'jardin',  txt: T('Arrose et récolte au jardin', 'Valide 1 objectif du jardin') },
    roomOpen('corps')   && { id: 'doc1',   room: 'corps',   txt: T('Soigne un patient avec Docteur Kicuit', 'Soigne 1 patient sans erreur') },
    roomOpen('labo')    && { id: 'lab1',   room: 'labo',    txt: T('Allume une lampe au labo', 'Réussis 1 expérience au labo') },
    roomOpen('garage')  && { id: 'gar1',   room: 'garage',  txt: T('Démarre la voiture au garage', 'Vérifie un point sous le capot') },
    vOpen('marche')     && { id: 'mar1',   room: 'marche',  txt: T('Sers 2 clients au marché', 'Sers 2 clients au marché') }
  ].filter(Boolean);
  p.gaz = { date: today, tasks: shuf(pool).slice(0, 3), done: {}, stamps: (p.gaz && p.gaz.stamps) || 0 };
  saveDB();
  return p.gaz;
}

/* 3. Sablier bienveillant du soir (parent : 0 = désactivé, sinon 15/20/30 min) */
const GENTLE = { endAt: 0, warned: false, pendingSleep: false, iv: null };
function startGentleTimer(minutes) {
  clearInterval(GENTLE.iv);
  if (!minutes) { GENTLE.endAt = 0; return; }
  GENTLE.endAt = Date.now() + minutes * 60000;
  GENTLE.warned = false; GENTLE.pendingSleep = false;
  GENTLE.iv = setInterval(() => {
    const left = GENTLE.endAt - Date.now();
    if (left <= 120000 && !GENTLE.warned) {
      GENTLE.warned = true;
      applyDayCycle('evening');
      setMood('wj', 'idle');
      say('Le soleil se couche… Encore une petite activité et Kicuit ira faire dodo !');
    }
    if (left <= 0) {
      clearInterval(GENTLE.iv);
      GENTLE.pendingSleep = true; /* Ne coupe JAMAIS une activité en cours : s'active au retour à la Maison */
    }
  }, 5000);
}

/* 4. Mode Coop Fratrie (5 ans à gauche / 10 ans à droite sur la même tablette) */
const COOP = {
  game: null, state: {},
  start(gameId) {
    this.game = gameId;
    this.state = { score: 0, need: 3, leftDone: false, rightDone: false };
    goV2('s-coop');
    $('coopWrap').innerHTML = `
      <div class="coop-half coop-left" id="coopL"><div class="coop-tag">${KF.a}</div><div id="coopLBody"></div></div>
      <div class="coop-mid" id="coopMid">⭐ 0 / 3</div>
      <div class="coop-half coop-right" id="coopR"><div class="coop-tag">${KF.r}</div><div id="coopRBody"></div></div>`;
    COOP_GAMES[gameId].init(this);
  },
  stepDone(side) {
    this.state[side + 'Done'] = true;
    foley('pop');
    if (this.state.leftDone && this.state.rightDone) {
      this.state.score++;
      this.state.leftDone = this.state.rightDone = false;
      sfx.ding();
      $('coopMid').textContent = `⭐ ${this.state.score} / ${this.state.need}`;
      if (this.state.score >= this.state.need) {
        sfx.fanfare();
        /* Récompense partagée sur les deux profils */
        ['anna', 'rafael'].forEach(k => {
          const prev = S.player; S.player = k;
          award('coop_' + this.game);
          S.player = prev;
        });
        say(`Bravo ${KF.a} et ${KF.r} ! Quelle équipe !`, 'Bravo !');
      } else COOP_GAMES[this.game].nextRound(this);
    }
  }
};
```
