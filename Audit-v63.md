# Audit de la version 63 et plan du village (24/12/2026)

## Méthode
- `check.mjs` : 133 vérifications, 0 échec.
- Tous les écrans et onglets ouverts pour Nana, Raf, Perline et Calypso : 0 erreur JS.
- Touches et glissés au hasard sur 34 écrans, pour Nana et Raf, avec sortie en pleine action : 0 plantage.
- Lecture du code du village, puis chaque bug marqué « reproduit » rejoué au toucher.
- Limite : navigateur de test, pas un vrai iPad (ni le son, ni la voix, ni la fluidité). Hors village, les règles du jeu n'ont pas été relues.

> **Fait en version 64 (24/12/2026)** : les bugs B1 à B9 et les 4 points de pédagogie sont corrigés et rejoués au toucher.

## Bugs du village
| N° | Où | Qui | Problème | Preuve |
|---|---|---|---|---|
| B1 | Rucher, Butiner | Raf | Toucher une fleur juste avant la danse des abeilles : la prairie se redessine par-dessus, l'écran ne répond plus tant qu'on ne change pas d'onglet. | reproduit |
| B2 | Marché, Balance | Raf | Atteindre l'équilibre en **retirant** une masse affiche « Équilibre ! » mais la question n'arrive jamais (`check()` n'est appelé qu'à l'ajout). | reproduit |
| B3 | Marché, Balance | Raf | Appuyer 4 fois sur ✔ après une bonne réponse compte 4 pesées et donne l'autocollant (pas de verrou). | reproduit |
| B4 | Marché, Vendre | Nana | Un client peut demander 3 pots de miel alors qu'il n'y en a qu'un ; un seul est décompté. | reproduit |
| B5 | Nature, L'eau | Raf | Le panneau de questions cache la montagne et la rivière, et Plic se pose sur un bouton de réponse à l'étape « Précipitations ». | reproduit |
| B6 | Nature, Qui mange qui | Nana | L'herbe est refusée à la vache (« ne mange pas ça ! ») quand elle sort parmi les mauvais choix ; même souci pour le lapin et le foin. | code |
| B7 | Nature, Météo | Raf | 2 tirages sur 15 : pression en hausse, mais réponse attendue « Pluie et vent », alors que l'explication dit qu'une hausse annonce le beau temps. | calcul |
| B8 | Marché, Vendre | Nana | « Il faut une pièces ! », « Compte les pommes : une ». | reproduit |
| B9 | Maison, fêtes | tous | La pochette de Noël (toucher le sapin) n'est donnée qu'une fois pour toutes, pas chaque année (`p.fest[f]=1`). | code |

## Pédagogie
- **Tuyaux** : la maison est placée plus haut que le château d'eau environ une fois sur trois, alors que le texte explique que la pression vient de la hauteur. Le château doit toujours être en haut.
- **Rucher** : « les larves deviendront des abeilles en 21 jours » : 21 jours, c'est depuis l'œuf.
- **Butiner** : la tête de mort montre d'avance la fleur aux pesticides, le secret n'en est plus un.
- **Saisons (Nana)** : au printemps et en automne, le pull et le ciré se défendent tous les deux ; un seul est accepté.

## Graphisme
- Environ 250 emojis dans le code du village (y compris les particules), sur environ 750 dans `kicuit.html`. Ils changent d'aspect entre l'iPad et les Android de Perline et Calypso.
- Écrans vides : La caisse, Le miel, Qui mange qui. Les objets flottent sur un fond blanc, sans décor.
- Tuyaux : la grille occupe la moitié gauche, le reste du cadre est vide. Saisons de Raf et Dans la ruche : dessin collé au bord gauche.
- La caisse de Nana : boutons de 150 × 84 px, les plus petits du village, alors qu'il reste de la place.
- Carte du village : le ruban « NOUVEAU » cache l'auvent et une abeille ; le robinet est un emoji dans un carré bleu.

## Plan
| Version | Contenu | Fini quand |
|---|---|---|
| 64 | Bugs B1 à B9 et points de pédagogie ; chaque bug devient un test | les scénarios rejoués passent |
| (échantillon) | 3 dessins du marché : un client, une cagette, l'étal | Anthony valide le style |
| 65 (fait) | Marché : 8 clients, produits, étal, balance, caisse avec décor ; village sorti dans `js/village.js` | 0 emoji au marché |
| 66 (fait) | Rucher : 6 fleurs, tenue, enfumoir, extracteur, pots | 0 emoji au rucher |
| 67 (fait) | Nature : temps, tenues, animaux et aliments, saisons, panneau de l'eau replacé | 0 emoji dans la nature |
| 68 (fait) | Tuyaux et carte du village | 0 emoji dans tout le village (hors particules), vérifié par `check.mjs` |
| 69 (fait) | Derniers emojis de la fromagerie et du jardin ; cases de l'ancien audit remises à jour | 0 emoji au jardin et à la fromagerie (hors particules), vérifié par `check.mjs` |
