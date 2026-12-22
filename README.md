# Tribu

> Un jeu idle en 3D. Un colon, un feu, et 300 000 ans à traverser.

**En ligne : [tribu.battistella.ovh](https://tribu.battistella.ovh)** · Progression du chantier : [/progress](https://tribu.battistella.ovh/progress/)

![Une île à la Renaissance : le phare, le village aux toits d'ardoise, la Merveille en chantier, et les silhouettes des tribus voisines à l'horizon](docs/screenshot.png)

<details>
<summary>La même île à la nuit tombée</summary>

![La nuit : le phare balaie la mer, le foyer éclaire le village, et les feux des voisins piquent l'horizon](docs/screenshot-nuit.png)

</details>

Tribu est un jeu d'attente (*idle game*) qui tient dans un onglet et se joue au pouce.
Un seul colon débarque au Paléolithique. Il chasse, ramasse du bois, casse des cailloux,
et à mesure que le savoir s'accumule, la tribu découvre des technologies qui la font
basculer d'un âge à l'autre — jusqu'à l'aqueduc romain.

Chaque découverte livre **un fait historique réel** : la corde néandertalienne de
l'Abri du Maras, les épieux de Schöningen, la hache en cuivre d'Ötzi. C'est la
récompense du jeu autant que le bonus de production.

À partir de l'âge du bronze, une barque marchande accoste régulièrement. Elle
troque les surplus — et elle ouvre parfois sa cale sur un **outil** que l'île ne
saura jamais fabriquer : le lingot d'étain qui manque au cuivre, le pain de sel
de Hallstatt, le gouvernail d'étambot, le conteneur normalisé. Neuf objets,
achetés une fois et acquis pour toujours, qu'aucune technologie ne donne — la
seule chose du jeu qui vienne vraiment du dehors.

## Ce que le joueur fait (et ne fait pas)

Le jeu se joue tout seul. Le joueur n'est **pas** nécessaire — il est invité.

| Il peut… | Effet |
|---|---|
| Taper sur un arbre, un rocher, un buisson | Le colon y va, la production bascule sur cette ressource |
| Taper sur le colon | Il redouble d'ardeur : ×2 pendant 15 s, puis 45 s de repos |
| Lancer une expédition | 10 🍖, ~90 s, revient chargé — et parfois avec une trouvaille à regarder |
| Ouvrir « Savoir » | Dépenser des points de savoir pour une technologie, et lire son fait historique |
| Fermer l'onglet | La tribu continue, jusqu'à 8 h de progression hors ligne créditée au retour ; le savoir de l'absence passe surtout en réserve et rentre en jouant, deux fois plus vite |

## Boucle de jeu

```mermaid
flowchart LR
    A[Le colon récolte] --> B[Ressources + Savoir]
    B --> C{Assez de savoir ?}
    C -- non --> A
    C -- oui --> D[Découverte<br/>+ fait historique]
    D --> E[Effets : rendement,<br/>ressource débloquée,<br/>bâtiment]
    D -. mi-âge et passage .-> L[La mer recule :<br/>3 terres au choix,<br/>le joueur touche l'emplacement,<br/>terres sœurs voisines : bonus ×1,5]
    E --> F{4 à 5 technos<br/>dans l'âge ?}
    F -- non --> A
    F -- oui --> G[Nouvel âge<br/>ciel et lumière changent]
    G --> A
```

## Les quatre âges

```mermaid
timeline
    title Du silex à l'aqueduc
    Paléolithique : Taille du silex : Maîtrise du feu : Abri : Épieu : Cordage
    Néolithique : Agriculture : Poterie : Tissage : Hache polie : Grenier
    Âge du bronze : Cuivre : Bronze : Roue : Écriture : Voile
    Âge du fer : Forge : Charrue : Alphabet : Monnaie : Aqueduc
```

## Architecture

La simulation est **découplée du rendu** : l'économie est un modèle de taux par
seconde, ce qui rend la progression hors ligne calculable exactement. Le colon
n'est pas la source des ressources — il **mime** à l'écran ce que la simulation
produit. C'est ce qui permet à un jeu 3D de rester juste après huit heures d'absence.

```mermaid
flowchart TD
    subgraph sim [Simulation - sans DOM ni WebGL]
        S1[content.ts<br/>âges, technos, faits]
        S2[sim.ts<br/>taux, recherche, expéditions]
        S3[state.ts<br/>sauvegarde + hors ligne]
        S1 --> S2
        S3 <--> S2
    end
    subgraph rendu [Rendu three.js]
        R1[scene.ts<br/>caméra, lumière, météo]
        R2[island.ts<br/>terrain et décor instanciés]
        R3[settler.ts<br/>le colon]
        R4[village.ts<br/>feu et bâtiments]
        R5[controls.ts<br/>orbite, pinch, tap]
        subgraph moteur [engine/ - le moteur d'image]
            E1[atmosphere.ts<br/>ciel, soleil, lune, aurore]
            E2[water.ts + shore.ts<br/>mer et distance au rivage]
            E3[pipeline.ts<br/>HDR, occlusion, bloom, composition]
            E4[quality.ts<br/>paliers et repli automatique]
        end
        R1 --> E3
        R2 --> E2
        E1 -- même ciel --> E2
        E3 -- image précédente --> E2
        E4 --> E3
    end
    subgraph ui [Interface]
        U1[hud.ts + style.css]
    end
    S2 -- événements --> U1
    S2 -- événements --> R4
    U1 -- focus --> S2
    R5 -- tap --> S2
    R5 -- tap --> R3
```

### Décisions structurantes

- **Zéro asset externe, sauf les sons.** Toutes les géométries sont procédurales, les icônes sont
  inline, aucune police distante ; les sons viennent de Wikimedia Commons, d'OpenGameArt, de Freesound et d'ElevenLabs ([crédits](public/audio/CREDITS.md)).
  Le jeu entier tient en ~145 kB gzip, premier dessin sous la seconde en 4G simulée.
- **Instanciation systématique.** Arbres (tronc et houppier dans la même
  instance), rochers, buissons : trois `InstancedMesh` pour toute la carte,
  parcelles comprises. Le terrain est une seule géométrie fusionnée qui ne garde
  que les faces visibles. Le plafond n'est plus de 60 draw calls : il ne
  tenait qu'en début de partie. Le colon articulé (une pièce et son contour par
  membre) et les mécanismes animés du village (train, moulin, voiture…)
  restent un mesh chacun. Le plafond vérifié est celui de l'âge 10, voir
  [Budget de rendu](#budget-de-rendu).
- **Une image HDR, composée une seule fois.** La scène est dessinée en flottants
  16 bits avec MSAA, puis passe par l'occlusion ambiante (GTAO, demi-résolution),
  le bloom et une passe finale unique qui porte ACES, l'étalonnage, le vignettage et
  le tramage. La palette reste la référence : `untone()` inverse ACES pour que le ciel
  et la brume tombent exactement sur leurs couleurs.
- **La mer est un seul plan et un seul shader.** `shore.ts` calcule la distance
  exacte à la côte, hexagone par hexagone ; le shader en tire le fond vu par
  réfraction, l'absorption, l'écume et les caustiques. Les reflets relisent l'image
  précédente au lieu de redessiner la scène : aucun appel de dessin de plus.
- **Le ciel est une fonction, pas une texture.** `skyAt()` sert au fond, à la fonte de la
  mer dans l'horizon et aux reflets : il n'y a pas de couture à l'horizon.
- **Le vent se calcule dans le shader.** `engine/wind.ts` ploie les arbres à partir d'une
  même rafale qui traverse l'île ; le matériau d'ombre reçoit la même déformation. Le
  biseau des tuiles est une normale inclinée au bord de l'hexagone : aucun triangle de plus.
- **Quatre paliers de qualité.** `haute`, `moyenne`, `sobre`, `minimale`
  (`engine/quality.ts`). Un écran tactile part de `moyenne` (DPR 1,75). Si la médiane
  des images reste au-dessus de 24 ms, le jeu descend d'un palier ; si descendre jusqu'en bas n'y change
  rien (cadence bridée par le système), il revient au palier de départ.
  `?q=haute` fige un palier, `?fps=1` affiche le palier courant.
- **WebGL 2, pas WebGPU.** La faune et la végétation injectent leur animation dans les
  matériaux de three.js (`onBeforeCompile`), ce que le moteur WebGPU n'accepte pas.
- **Contrôles maison plutôt qu'`OrbitControls`.** Un doigt oriente, deux doigts
  zooment, un appui court est un tap. Pas de translation : le village ne peut pas
  être perdu hors écran.

## Développement

```bash
corepack pnpm install
corepack pnpm dev        # http://localhost:5173
corepack pnpm build      # typecheck strict + bundle
corepack pnpm test       # tests de simulation (Node 24, sans DOM ni navigateur)
corepack pnpm check:console   # console sans avertissement (build requis, Chromium)
corepack pnpm perf:budget     # plafond d'appels de dessin à l'âge 10 (idem)
```

Les deux derniers ouvrent le build (`dist/`) dans Chromium headless, servi par
`vite preview` ; la CI les lance après le build. Une première fois :
`corepack pnpm exec playwright install --only-shell chromium`, ou
`PW_CHROME=/chemin/vers/chrome-headless-shell` pour un Chromium déjà installé.

`pnpm test` fait tourner deux fichiers de test à la fois au plus
(`--test-concurrency=2`). Chaque fichier occupe un processus Node de 250 à
900 Mo ; un processus par cœur saturait la mémoire d'une machine partagée.

Trois tests gardent ce qu'aucun autre ne voyait :
- `tests/save-reload.test.mjs` : 18 sauvegardes (graines 7, 1337042 et 3333 ;
  âges 4, 7 et 10 ; sans parcelle et avec 9 à 12) produites par une partie
  jouée âge par âge (`tests/save-play.mjs`), puis rechargées trois fois. Rien
  ne bouge (plan et quai au millième, Merveille), rien ne disparaît
  (bâtiments, ressources, savoirs, terres, reliques, outils).
- `tests/rig-parity.test.mjs` : le shader du squelette de la faune
  (`RIG_PARS`) et sa copie TS (`rigPose`) posent chaque sommet des cinq bêtes
  au même millième, sur 24 poses. Le GLSL est traduit en JS par
  `tests/glsl-subset.mjs`, qui refuse toute construction qu'il ne connaît pas.
- `tools/console-check.mjs` : aucune erreur ni aucun avertissement console
  hors de la liste blanche `CONSOLE_ALLOW` (`tools/headless.mjs`), partie
  neuve et âge 10. `shoot.mjs` et `screenshot-readme.mjs` appliquent la même
  liste et échouent de même.

### Budget de rendu

`pnpm perf:budget` charge l'île figée de l'âge 10 (`tools/saves/age10.json`,
graine 1337042, 31 bâtiments, 12 parcelles, produite par
`tests/save-play.mjs 1337042 10 12`). Le cadrage est celui par défaut, à midi
(`?h=0.25`). Il relève le maximum sur 20 images, en bureau (640×400, même
rapport que 1440×900) et en téléphone (390×844). Il échoue au-delà des
plafonds de `tools/perf-budget.json`.

| Vue | Mesure (v3.73.0, 2026-12-22) | Plafond |
|---|---|---|
| Bureau, palier `haute` | 84 à 85 appels, 133 500 triangles | 90 appels, 140 000 triangles |
| Téléphone, palier `moyenne` | 84 à 85 appels, 133 500 triangles | 90 appels, 140 000 triangles |

Le compte couvre toutes les passes de l'image, plein écran comprises. Le palier est
figé par `?q=` : sous SwiftShader, le repli automatique le changerait en cours de mesure.

Le plafond vaut la mesure plus 10 % environ. Une PR qui dépasse la mesure de
plus de 5 % donne le chiffre et la raison dans sa description. Relever un
plafond se décide dans la PR, mesure à l'appui.

### Captures et mesures

`tools/shoot.mjs` est le harnais de comparaison : il capture les mêmes viewports
que la référence et relève les métriques objectives.

```bash
node tools/shoot.mjs https://tribu.battistella.ovh/ tribu-r2 --settle 8000
node tools/shoot.mjs https://oskarstalberg.com/Townscaper/ bar --net off --cpu 1 --settle 90000 --console off
node tools/shoot.mjs 'http://127.0.0.1:4173/?nomenu=1' age10 --save partie.json  # île semée
```

Par défaut, notre build est mesuré **bridé** (4G simulée, CPU ×4). Le champ
`fpsSoftwareGL` est un signal relatif entre deux runs sur la même machine, jamais
une affirmation sur le GPU d'un vrai téléphone : le headless rend via SwiftShader.
Les chiffres qui font foi sont `firstDrawMs`, `calls`, `triangles` et
`transferredBytes`. La console compte aussi : `shoot.mjs` relève erreurs et
avertissements, et échoue sur tout message hors liste blanche (`--console off`
pour la barre, dont la console n'est pas la nôtre).

Les images de ce README sont produites par `tools/screenshot-readme.mjs`. Un
chargement neuf ne montrerait qu'une île vide au Paléolithique : le script sème
donc une sauvegarde de Renaissance dans le `localStorage` **avant** le
chargement — jamais après, le `pagehide` → `game.flush()` écraserait l'injection —
et laisse le jeu construire son monde à partir de cet état.

```bash
corepack pnpm preview --port 4179
PW_GPU=1 node tools/screenshot-readme.mjs http://127.0.0.1:4179/
ffmpeg -y -i docs/screenshot.png -vf "scale=1600:-1:flags=lanczos" docs/screenshot.png
```

## Déploiement

Chaque **release GitHub publiée** part en production : le workflow
`.github/workflows/deploy.yml` tourne sur le runner auto-hébergé de l'hôte
Docker, construit `tribu:local` et `tribu-api:local` depuis le tag, recrée les
deux conteneurs de `/opt/docker/tribu`, attend qu'ils soient sains et vérifie
que le bundle servi porte la version du tag. Redéployer un tag existant :
*Actions → Deploy — homelab → Run workflow* avec le tag.

À la main, en secours :

```bash
cd /opt/docker/tribu
sudo docker compose up -d --build
```

Image multi-stage (Node 24 → nginx 1.29), servie derrière Traefik sur le réseau
`lan`, TLS Let's Encrypt via le challenge DNS OVH. La page de progression est
bind-montée depuis `/opt/docker/tribu/progress` : elle se met à jour sans
reconstruire l'image.

## Méthode : gauntlet loop

Le jeu n'est pas construit par itérations « jusqu'à ce que ce soit bien », mais
contre une **barre nommée et récupérable** : le build web de
[Townscaper](https://oskarstalberg.com/Townscaper/). Le travail est découpé en
pièces jugeables séparément ; pour chaque pièce, un builder produit et un critique
en contexte neuf ouvre les deux frames, les compare, en désigne une, et nomme le
seul plus gros écart restant. La boucle sort quand notre frame est choisie — pas
au bout de N rounds.

La technique vient de [Matt Shumer](https://github.com/mshumer) ; le skill est
packagé par [RoboNuggets](https://github.com/robonuggets/gauntlet-loop) et vit
dans `.claude/skills/gauntlet-loop/`.

**Limite assumée :** la comparaison n'est pas aveugle au sens strict. Townscaper
est un jeu connu, un critique attentif peut le reconnaître à sa palette. On
supprime les étiquettes et on impose un choix binaire, ce qui retire la note
complaisante — pas l'a priori.

### Bilan (12 rounds, clôturé)

| Axe | Résultat |
|---|---|
| Habitat (matière, chaleur, présence) | **Gagné**, nettement et de façon répétée |
| Écran de téléphone (composition, encre) | **Gagné**, 12 fois sur 12 |
| Performance (plafonds durs) | **Tenue** : < 3 s de premier dessin bridé, ≤ 60 draw calls en début de partie (plafond d'alors ; aujourd'hui : [Budget de rendu](#budget-de-rendu)), 0 erreur JS |
| Contact avec l'eau | **Perdu** 12 fois, unanime |

Sur l'eau, tout a été tenté : halo, contact sombre, ride fine, parité de
luminance mesurée au pixel (l'outil est dans `tools/waterline-metrics.mjs`),
continuation non inversée de la fondation, changement d'échelle, vue rasante.
Le protocole sait pourtant préférer notre frame — il le fait sur deux axes avec
les mêmes juges. Conclusion honnête : le contact eau/objet de Townscaper est la
signature du meilleur du genre (AO, réfraction et brouillard de profondeur d'un
moteur complet, sur un sujet en gros plan), et la poursuivre a transformé notre
rendu sans la rattraper. La boucle est sortie sur décision du joueur, à deux
axes gagnés sur trois.
