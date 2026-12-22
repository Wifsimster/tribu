export interface Release {
  version: string
  title: string
  items: string[]
}

export const CHANGELOG: Release[] = [
  {
    version: '3.74.0',
    title: 'Le vent se lève',
    items: [
      "Les arbres ploient sous le vent, leurs ombres aussi, et davantage quand le temps se gâte. Les rafales traversent l'île d'un bosquet à l'autre.",
      "Vues de près, les tuiles du sol ont une arête taillée qui prend la lumière.",
    ],
  },
  {
    version: '3.73.0',
    title: 'Une vraie mer autour de ton île',
    items: [
      "L'eau est entièrement refaite : le fond de sable se voit par transparence dans le lagon, les arbres, les falaises et ton bateau s'y reflètent, l'écume vient mourir contre le rivage et les pilotis, et le soleil comme la lune y tracent leur chemin de lumière. Les bateaux flottent enfin dans l'eau, pas au-dessus.",
      "Le coucher de soleil devient chaud, et la nuit se lit enfin : la lune éclaire l'île et projette des ombres, les feux et les réverbères rayonnent.",
      "Les ombres se posent au pied des bâtiments et des rochers, les nuages sont de vrais nuages qui s'effacent au-dessus du village, et les îles voisines se perdent dans la brume.",
      "Les aurores boréales étaient annoncées mais passaient hors du cadre : elles se voient maintenant, et la mer en prend la couleur.",
      "Si ton appareil peine, le jeu allège l'image tout seul pour rester fluide.",
    ],
  },
  {
    version: '3.72.5',
    title: 'Un seul chemin au Néolithique',
    items: [
      "Au Paléolithique et au Néolithique, seul le chemin du foyer au port est tracé. Les sentiers vers les côtés du village n'apparaissent qu'à l'âge du bronze.",
    ],
  },
  {
    version: '3.72.4',
    title: 'Plus de cercle avant le train',
    items: [
      "Le sentier puis le chemin de terre qui faisaient un anneau parfait autour de l'île, dès le Paléolithique, ont disparu : une boucle brune n'avait rien à faire là des millénaires avant le premier rail.",
      "La voie ferrée, elle, est inchangée : elle fait toujours le tour de l'île à l'Ère industrielle, au même endroit. Les bâtiments continuent de lui laisser la place, et rien ne bouge à son arrivée.",
    ],
  },
  {
    version: '3.72.3',
    title: 'Un jeu plus léger à charger',
    items: [
      "Les modèles 3D des reliques, des véhicules et du chemin de fer pèsent presque quatre fois moins lourd : ils arrivent plus vite, surtout sur une connexion lente.",
      "Rien ne change à l'écran ni dans ta partie.",
    ],
  },
  {
    version: '3.72.2',
    title: 'Les oiseaux chantent, les grillons aussi',
    items: [
      "Le jour, les oiseaux chantent enfin. Leur nappe sonore était muette depuis la 3.9.0 : la prise d'origine ne commençait qu'après 52 secondes de silence. On entend maintenant un vrai chœur de l'aube, enregistré au bord d'une haie du Gloucestershire.",
      "La nuit, de vrais grillons. L'ancienne nappe n'en était pas : c'était un mot de jèrriais (« grillon ») prononcé et répété en boucle. La nouvelle boucle de 11 secondes se raccorde sans couture.",
      "Les deux prises sont sous CC0, sans aucune clause d'usage. Leur origine figure dans les crédits des sons, comme pour les quinze autres.",
    ],
  },
  {
    version: '3.72.1',
    title: 'Le chantier dit ce qu’il fait',
    items: [
      "La carte du chantier ne promet plus un débit que le chantier ne tient pas. Il ne descend jamais un matériau sous 10, plus 30 par âge : sous ce seuil, la carte affiche « en réserve jusqu'à 130 » à l'Antiquité, au lieu d'une échéance.",
      "Les notes de la 3.72.0 disent vrai : une Merveille s'achève dans son âge si tu récoltes aussi ce qu'elle demande, et une découverte arrive toutes les 7 à 11 minutes, pas toutes les dix et demie.",
    ],
  },
  {
    version: '3.72.0',
    title: 'Les grandes Merveilles redeviennent atteignables',
    items: [
      "Les grandes Merveilles redeviennent atteignables. Chacune coûte maintenant ce que ton île produit à son époque. Lance-la en entrant dans un âge et récolte aussi le bois, la pierre ou le fer qu'elle demande : elle s'achève avant le suivant. Si tu ne récoltes que de la nourriture, les cinq premières s'achèvent pendant l'âge suivant. De la cathédrale au réacteur à fusion, elles tiennent quand même dans leur âge.",
      "La tour de fer demandait 60 000 fer, 25 000 pierre et 10 000 bois ; elle demande 580 fer, 28 000 pierre et 29 400 bois. Le gratte-ciel passe à 3 600 fer, 54 900 pierre et 2 600 cuivre, la fusée à 4 250 fer, 3 100 cuivre et 3 300 fibres, le réacteur à fusion à 9 350 fer, 6 800 cuivre et 107 000 pierre (900 000 fer avant). La cathédrale demande 5 500 pierre, 5 750 bois et 220 fer.",
      "Les trois premières aussi se bâtissent dans leur âge : le cercle de stalagmites pour 15 pierre et 25 bois, le grand dolmen pour 95 pierre et 90 bois, la ziggourat pour 450 pierre, 100 argile et 970 bois. Pour y arriver dès le Paléolithique, le chantier te laisse 10 de chaque matériau, plus 30 par âge, au lieu de 50 plus 30 par âge.",
      "Le chantier ne fait plus attendre tes découvertes. Il laisse de côté ce que les prochaines vont demander, et quand l'une a assez de savoir mais pas assez de bois ou de pierre, il n'y touche plus jusqu'à ce que tu l'aies. La carte du chantier montre ces matériaux « laissés à tes savoirs ». Le marchand fait de même : il ne te propose pas un outil qui te laisserait sans le bois ou la pierre de ta prochaine découverte.",
      "Chaque découverte de l'Antiquité à l'ère des limites réclame ce que l'île produit à ce moment-là. Les provisions de ceux qui cherchent se paient en nourriture, et l'argile et les fibres servent à chaque époque. Le fer et le cuivre, que les Merveilles prennent déjà, coûtent bien moins : 20 fer pour les Voies romaines au lieu de 60.",
      "La Charrue ne demande plus que 1 600 de savoir (2 100 avant), et son harnais un peu de fibre.",
      "De l'Antiquité à la fin de l'arbre, une découverte arrive toutes les 7 à 11 minutes : de 7 à 9 minutes et demie si tu bâtis les Merveilles, jusqu'à 11 sans elles. Au Moyen Âge, elles tombaient toutes les 6 à 8 minutes. À l'ère des limites, on pouvait en attendre une plus d'une demi-heure.",
      "Rien n'est retiré. Les découvertes déjà faites ne sont ni repayées ni remboursées. Si ton chantier en cours a déjà reçu plus que son nouveau prix, ta Merveille s'achève au chargement, avec ses +4 % de récolte.",
      "Recharger la page juste après ton retour ne crédite plus ton absence une seconde fois.",
    ],
  },
  {
    version: '3.71.2',
    title: "L'histoire remise à l'heure",
    items: [
      "La Merveille du Paléolithique n'est plus l'alignement de Carnac : ses menhirs datent du Néolithique. À sa place, le cercle de stalagmites de Bruniquel, bâti par des Néandertaliens il y a 176 500 ans au fond d'une grotte du Tarn-et-Garonne.",
      "Le phare d'Alexandrie (−280) passe à l'âge du fer, et la colonne Trajane (113) à l'Antiquité. Une Merveille déjà achevée le reste, et un chantier en cours garde ce que tu y as versé.",
      "Les dates des âges collent à leurs savoirs. Le Paléolithique remonte à −3,3 millions d'années, comme les plus vieux silex taillés. L'âge du bronze commence en −3 500, avec l'écriture d'Uruk et les premiers chariots. L'ère contemporaine commence en 1960, avec Saturn V et ARPANET.",
      "L'Alphabet raconte l'alphabet phénicien (vers −1050), celui que les marchands ont répandu. Son ancêtre du Sinaï (vers −1800) passe dans l'anecdote. L'Électricité raconte les foyers américains électrifiés entre 1907 et 1930, et la centrale d'Edison de 1882 n'en est plus que le prélude.",
      "Le Cuivre, le Bronze et l'Acier Bessemer avaient une anecdote qui redisait le fait. Chacun en reçoit une vraie : le nom de Chypre caché dans « cuivre », l'airain des cloches, la minette lorraine sauvée par Thomas et Gilchrist. Le Collier d'épaule, qui n'en avait pas, raconte ses trois siècles de route depuis la Chine.",
      "La première monnaie lydienne porte la même date partout : vers −630.",
      "L'aide du menu compte juste : 58 découvertes et quatorze hauts faits. Le haut fait « À mi-chemin » demande la moitié réelle de l'arbre, 29 savoirs. Qui l'a déjà obtenu le garde.",
      "La nuit dure 80 s partout. Elle commence quand le soleil passe sous l'horizon : la lune apparaît sur le cadran, la mer se ferme et les bêtes se couchent au même moment. La récolte ne change pas.",
      "Sur téléphone, les messages « Haut fait accompli » ne passent plus derrière une fiche ouverte. Ils attendent qu'on la ferme et sortent alors l'un après l'autre, trois à la fois au plus.",
    ],
  },
  {
    version: '3.71.1',
    title: 'Le marchand demande, la Merveille avance sans toi',
    items: [
      "Le marchand ne se sert plus tout seul dans tes réserves. Quand il ouvre sa cale, il te montre l'objet, ce qu'il change et son prix : tu achètes, ou tu dis « Pas cette fois ». Refuser ne coûte rien, il te le reproposera à un prochain passage. Pendant ton absence, il troque mais ne vend aucun outil.",
      "Il sort toujours le plus ancien objet qui te manque. S'il est trop cher pour toi, il attend que tu puisses le payer au lieu de te proposer le suivant.",
      "Ta Merveille avance pendant ton absence, au même rythme que si tu étais là, sans jamais vider tes réserves. Quand le colon part en expédition, le chantier attend son retour au lieu de puiser dans tes stocks.",
      "Le temps passé avec le menu ouvert et l'onglet caché compte enfin comme une absence : la tribu a continué, tu la retrouves avec ce qu'elle a récolté.",
      "Encourager juste avant de partir ne double plus toute ton absence : le geste dure ses quinze secondes, pas huit heures. Et pendant ton absence, la nourriture suit la moyenne des quatre saisons, au lieu de rester figée sur la saison de ton départ.",
      "Le savoir tiré de la récolte ne compte plus deux fois Encourager, la nuit et la constellation. Encourager double désormais exactement ton savoir, et chaque étoile de la constellation ajoute bien 8 %. Le rythme des découvertes reste celui de la 3.71 pour qui encourage à chaque fois, et devient un peu plus rapide pour qui ne le fait pas.",
      "Les savoirs de vitesse tiennent parole : un savoir ×1,6 rend tes voyages 1,6 fois plus courts, même en fin d'arbre où les derniers ne gagnaient plus qu'une poignée de secondes. Le gouvernail raccourcit les expéditions de près d'un quart. Une tribu équipée garde les mêmes durées qu'avant à chaque âge.",
      "Le savoir rapporté d'expédition vaut toujours 30 % de plus que ce que le camp aurait produit pendant le voyage, à tous les âges. En fin d'arbre, il n'en valait plus que le sixième.",
      "L'épave, le tribut du comptoir et le savoir du troc grandissent avec ton île à partir de l'Antiquité. Jusqu'à l'âge du bronze, rien ne change.",
      "Le fût de terres rares donne maintenant +8 % de savoir, et la balle de caoutchouc +40 de portage (de 6 à 10 % sur toute la récolte) : ils valent enfin leur prix. L'Intelligence artificielle accélère vraiment ton savoir, de 10 %.",
      "L'Exode garde tes hauts faits et le nom de ton village : plus de « Première vitrine » rejouée en débarquant. La réserve de savoir, elle, reste à quai avec les savoirs, comme le dit la fenêtre de l'Exode.",
      "Ta sauvegarde se charge telle quelle. Les outils déjà achetés restent les tiens.",
    ],
  },
  {
    version: '3.71.0',
    title: 'La réserve de savoir',
    items: [
      "Le savoir accumulé pendant ton absence rentre maintenant en jouant. Au retour, tu touches tout de suite une dizaine de minutes de savoir : de quoi faire une ou deux découvertes. Le reste va dans ta réserve.",
      "Tant que ta réserve n'est pas vide, ton savoir coule deux fois plus vite. Elle s'affiche en doré à côté du savoir, en haut de l'écran : « réserve » et ce qu'il en reste. Touche le savoir pour le détail.",
      "Une absence remplit la réserve jusqu'à deux heures de savoir. Une courte pause, elle, est versée presque en entier tout de suite.",
      "Tu ne perds rien. Si ta partie avait déjà un gros stock de savoir, il garde de quoi payer ta prochaine découverte, et tout le reste passe en réserve, sans limite : il te revient en jouant, deux fois plus vite.",
      "Pendant l'absence, la nourriture, le bois, la pierre et les autres matériaux sont crédités comme avant, tout comme le butin des expéditions et les trocs du marchand.",
      "Les découvertes demandent maintenant des provisions : la nourriture sert enfin, et la fibre ne bloque plus le Néolithique. Les coûts en matériaux suivent ce que l'île produit à chaque âge, du Paléolithique à l'âge du fer. La Taille du silex ne demande plus que 3 pierres.",
      "Le rythme des découvertes ne change pas pour qui joue sans s'absenter. Les découvertes déjà faites ne sont ni repayées ni remboursées.",
      "Les messages du retour (ton absence, ta réserve, les terres qui attendent ton choix) s'affichent quand tu quittes le menu d'accueil, au lieu de passer derrière lui.",
    ],
  },
  {
    version: '3.70.0',
    title: 'Des journées plus longues',
    items: [
      "La nuit dure moitié moins que le jour : sur les quatre minutes d'une journée de jeu, le soleil reste levé 2 min 40 s, et la nuit ne dure plus que 1 min 20 s. Avant, chacun durait deux minutes.",
      "C'est le plein jour et le cœur de la nuit qui changent de durée. L'aube et le crépuscule durent autant qu'avant, une dizaine de secondes chacun, et le soleil et la lune ne font aucun saut dans le ciel.",
      "La tribu dort toujours au cœur de la nuit, à toutes les époques. Avec toute la lumière découverte, la veillée et le sommeil durent chacun un peu moins longtemps, à proportion de la nuit.",
      "Le cadran du jour, le campanile et les comptes à rebours (« la nuit tombe dans… ») suivent la nouvelle heure.",
      "La production ne change pas : sur une journée entière, ton village récolte autant qu'avant, en jeu comme pendant ton absence. Le plein jour rapporte un peu moins par seconde au début de la partie, parce qu'il dure plus longtemps.",
      "Ta sauvegarde est gardée telle quelle. Au premier chargement, l'heure de ton île peut avancer ou reculer un peu.",
    ],
  },
  {
    version: '3.69.0',
    title: 'La cueillette, geste par geste',
    items: [
      "Quand le colon cueille à la main, il se penche vers le buisson, cueille deux fois de la main droite et met les baies dans le panier qu'il tient de la main gauche. Le panier se remplit en trois fois : un tiers, deux tiers, puis plein, avec des baies rouges qui dépassent du bord.",
      "Avec l'agriculture, il saisit les tiges de la main gauche et les coupe à la faucille, d'un geste à hauteur de taille. La gerbe grossit dans sa main toutes les deux coupes.",
      "Avec l'assolement triennal, il fauche à deux mains : la faux balaie un grand arc devant lui, et la gerbe grossit sur son dos.",
      "Ses coups font voler des feuilles vertes à la main et des brins dorés à la faucille et à la faux, au lieu des éclats de silex.",
      "Il se tourne vers le buisson pour travailler. Il rapporte au feu son panier plein ou sa gerbe, et les vide en arrivant.",
      "Toucher un buisson envoie le colon cueillir, même quand la tribu sait chasser. La chasse à l'épieu reste comme avant pour l'instant.",
      "Tant que la tribu ne connaît pas l'épieu, le colon pêche les mains nues : il ne tient plus un épieu qu'il ne connaît pas.",
      "Ces gestes ont été animés dans Blender. Le colon passe de la marche au travail, et du travail au sommeil ou au départ en expédition, sans à-coup.",
      "Ta partie, ta production et ta sauvegarde ne changent pas : la cueillette ne rapporte ni plus ni moins qu'avant.",
    ],
  },
  {
    version: '3.68.1',
    title: 'La cueillette se fait entendre',
    items: [
      "Une fois l'agriculture découverte, le colon qui travaille la nourriture fait enfin le bruit de la cueillette. Jusqu'ici, on entendait la chasse toute la partie : le jeu attendait un savoir qui n'existe pas.",
    ],
  },
  {
    version: '3.68.0',
    title: 'Le train fait le tour de l’île',
    items: [
      "Dès le Paléolithique, un sentier côtier fait le tour de l'île. Il devient un chemin de terre dans l'Antiquité.",
      "À l'Ère industrielle, la mer recule : l'île s'agrandit d'un coup, d'environ un cinquième de son rayon. Le chemin de fer remplace alors le sentier et fait le tour de l'île le long de la nouvelle côte, sans terminus ni heurtoir.",
      "Le train tourne toujours dans le même sens, la locomotive en tête. Il ralentit à l'approche de la gare, s'y arrête cinq secondes et repart. C'est son seul arrêt du tour.",
      "La gare est sur la boucle, côté village, juste après l'unique passage à niveau de la route du ponton. À quai, tout le train a passé le passage à niveau : la route reste libre pendant l'arrêt. Quand le train approche, la barrière se ferme et l'auto attend. Là où la route est trop courte, entre la voie et le ponton, pour l'auto à sa taille, elle fait demi-tour avant la voie.",
      "La locomotive et ses wagons sont 1,4 fois plus grands qu'avant : la locomotive arrive aux deux tiers de la hauteur du colon. Ils ne peuvent pas grandir davantage : dans les courbes les plus serrées de l'île, une locomotive plus longue sortirait de ses rails. Une vraie locomotive à vapeur ferait deux fois et demie sa taille.",
      "Chaque nouvelle terre gagnée sur la mer éloigne la voie vers le large. La voie ne se rapproche jamais du centre de l'île.",
      "Le phare se dresse entre la voie et la mer. Là où la bande est trop étroite pour son socle, il se pose sur le cap, juste à côté de la voie, côté terre. Quand la mer recule et le laisse au milieu des terres, il rejoint la nouvelle côte, ou la voie sur un cap.",
      "Dans une partie commencée avant cette version, à l'Ère industrielle (ou à ton arrivée à cet âge), les bâtiments qui se trouvent sur le tracé de la voie sont reposés ailleurs sur l'île, une seule fois : environ un sur sept en moyenne, jusqu'à un sur trois dans un village très serré. La carte « Le grand tracé » dit combien ont été reposés et lesquels, et un échafaudage les signale pendant dix secondes. Le feu, le campement, les terres gagnées et tous les autres bâtiments restent à leur place. Un bâtiment qui ne trouve aucune place ailleurs reste où il était.",
      "L'enclos, le poulailler et les réverbères ne se posent jamais sur la voie. L'avion ne s'y gare pas non plus, et attend que le train soit passé pour la traverser.",
      "Les rues, la place de la Merveille et celle du musée sont maintenant gardées dans ta sauvegarde : elles ne bougent plus d'un chargement à l'autre, ni quand la mer recule.",
    ],
  },
  {
    version: '3.67.0',
    title: 'Des bêtes mieux dessinées',
    items: [
      "Le chevreuil, le mouton, la poule, le cheval et la mouette ont été redessinés un par un. Le cheval a une tête allongée marquée de sa liste blanche, une crinière et une longue queue noire ; le chevreuil un cou et un museau plus fins ; le mouton une toison en boucles et une tête plus longue ; la poule des cuisses emplumées sous le ventre ; la mouette des ailes plus effilées.",
      "Le cheval et le chevreuil ont eu droit à une seconde version, plus fine : le cheval a une crinière dressée, une tête plus marquée et des balzanes blanches ; le chevreuil des bois ramifiés plus grands.",
      "Leur tête plie maintenant à la nuque : quand ils broutent, le chanfrein descend droit vers l'herbe et le museau la touche, au lieu de partir en arrière. Couchés, ils gardent la tête relevée.",
      "Ils marchent, broutent, picorent, battent des ailes et dorment comme avant.",
      "Ta partie, tes bâtiments et ta production restent tels quels.",
    ],
  },
  {
    version: '3.66.0',
    title: 'Des véhicules à la taille du colon',
    items: [
      "Les bateaux sont à l'échelle du colon, qui sert de mesure (1,70 m) : le radeau fait 3 m, la pirogue 5,5 m, la barque à voile 6,5 m et le hors-bord 5 m. Avant, le radeau était plus petit que le colon.",
      "La caravelle, le vapeur et la barque marchande grandissent aussi (environ 9,6 m), mais restent plus petits qu'en vrai (20 à 25 m) : à leur taille réelle, ils seraient plus longs que le rayon de l'île et cacheraient le village depuis la vue par défaut.",
      "Le colon assis dans la barque d'expédition a désormais sa taille, au lieu d'une silhouette réduite de moitié.",
      "Au ponton, la barque s'amarre par l'arrière au bout du tablier au lieu de chevaucher le ponton et la plage. Elle part d'un endroit où toute sa coque flotte. La barque marchande mouille au large, là où toute sa coque flotte, même si une langue de terre avance dans son axe d'arrivée.",
      "L'automobile est une Ford T à sa taille (3,2 m). Elle ne roule que sur la portion de route où elle passe sans toucher un bâtiment, et elle n'entre plus dans le feu de camp. Les rochers et buissons posés sur la chaussée sont retirés, et les réverbères sont un peu plus écartés de la route. Si la route est encombrée sur toute sa longueur, l'auto reste garée près du garage.",
      "L'avion prend la taille que son aérodrome lui laisse, entre sa taille d'avant et deux fois et demie plus grand (4,3 m d'envergure) : il essaie ×2,5, puis ×2, ×1,5, et garde sa taille d'avant sur une aire trop serrée. Sur les 16 îles d'essai, il est à ×2,5 sur 3, à ×2 sur 2, à ×1,5 sur 4 et garde sa taille d'avant sur 7. Même à ×2,5, il fait moins de la moitié de sa taille réelle : avec 10 m d'envergure, il ne tiendrait sur aucun aérodrome.",
      "Sa place se vérifie sur tout son vol : garé, au roulage, au décollage, au retour et quand il fait demi-tour sur l'aire. Il doit rester à 38 cm au moins de tout bâtiment, de l'enclos et du poulailler. Sinon, il se gare là où il a le plus de place. Si un bâtiment lui barre la route, il décolle de biais, et les sapins de son couloir de décollage sont abattus. Il n'y a plus de réverbère sur l'aire.",
      "Le train et le traîneau de Noël ne changent pas. Ta partie, tes bâtiments et ta production restent tels quels.",
    ],
  },
  {
    version: '3.65.0',
    title: "Faire le tour de l'île au clavier",
    items: [
      "Sur ordinateur, les flèches ← et → font tourner la vue autour de l'île, ↑ et ↓ la font monter ou descendre. Le mouvement démarre et s'arrête en douceur tant que la touche est tenue.",
      "Z, Q, S, D sur un clavier AZERTY et W, A, S, D sur un QWERTY font la même chose. + et - (aussi sur le pavé numérique) rapprochent ou éloignent la vue.",
      "Ça marche aussi en mode photo. Le clavier ne bouge pas la vue quand tu écris le nom du village ou qu'un menu est ouvert, et la vue s'arrête si tu changes de fenêtre.",
      "Sur téléphone tenu en hauteur, le zoom au doigt rapproche beaucoup plus la vue : au plus près, les colons paraissent une fois et demie plus grands qu'avant. Sur ordinateur, le zoom maximum ne change pas.",
    ],
  },
  {
    version: '3.62.0',
    title: 'Le troupeau marche, la basse-cour picore',
    items: [
      "Les moutons et les chevaux marchent sur leurs pattes au lieu de glisser sur l'herbe : leurs quatre pattes avancent l'une après l'autre, et chaque sabot reste posé au sol tant qu'il porte la bête. La toison du mouton roule à chaque pas, la tête du cheval hoche avec la foulée et sa queue balance.",
      "Pour brouter, le mouton baisse la tête jusqu'à l'herbe et le cheval abaisse l'encolure, au lieu de basculer tout le corps.",
      "Les poules trottinent à petits pas rapides : à chaque pas, la tête reste immobile pendant que le corps avance, puis elle rattrape le corps d'un coup. Elles picorent le sol à petits coups de bec, et battent parfois des ailes.",
      "La nuit, chevreuils, moutons, chevaux et poules se couchent chacun à son heure : le corps descend au ras de l'herbe, les pattes se replient dessous, la tête s'abaisse, et le dos se soulève au rythme de la respiration. Au matin, ils se relèvent l'un après l'autre.",
      "Les mouettes battent des ailes plus amplement, pour qu'on les voie voler même sur un petit écran.",
      "Ta partie, tes bâtiments et ta production restent tels quels.",
    ],
  },
  {
    version: '3.61.0',
    title: 'Le chevreuil marche, la mouette bat des ailes',
    items: [
      "Le chevreuil ne glisse plus sur l'herbe comme une statue : ses quatre pattes avancent l'une après l'autre au pas, et chaque sabot reste posé au sol tant qu'il porte la bête. Au trot, ses pas s'allongent.",
      "Quand le colon l'approche, il part au trot, les pattes croisées deux par deux, la tête portée en avant.",
      "Pour brouter, il baisse le cou jusqu'à l'herbe au lieu de basculer tout le corps, puis le relève en douceur.",
      "Les mouettes battent vraiment des ailes : l'aile se plie au coude et le bout suit avec un temps de retard. Après quelques battements, elles planent ailes tendues en se laissant descendre, puis repartent.",
    ],
  },
  {
    version: '3.60.0',
    title: 'Un ciel bleu franc',
    items: [
      "Le ciel est d'un bleu franc et ne grisaille plus au fil des âges : il garde la même couleur du Paléolithique à l'Ère des limites. La brume de l'horizon est plus claire.",
      "Le soleil est plus chaud et un peu plus fort, et les ombres tirent vers le vert doré au lieu du bleu-gris. L'herbe, les feuillages et le chaume sont plus vifs, le sable plus doré.",
      "L'eau est turquoise : claire sur les haut-fonds, plus profonde au large. Le sable, l'écume et l'eau gardent un net écart de clarté, pour que la côte se lise toujours.",
      "La lumière ondule sur les haut-fonds, et le liseré d'écume qui dessine la côte est plus net et plus blanc.",
      "Quand il pleut ou que le temps se couvre, le ciel grisaille : il ne reste plus bleu franc sous l'averse.",
      "Ta partie, tes bâtiments et ta production restent tels quels.",
    ],
  },
  {
    version: '3.59.0',
    title: 'Le décor laisse la place',
    items: [
      "Plus de rocher, de buisson ni de sapin planté dans un mur. Ce qui chevauchait une maison, un atelier, le phare, la Merveille, le musée, la gare, le quai du marchand, le ponton, les abris du campement, l'enclos ou le poulailler a disparu. Ce qui reste se tient un peu à l'écart des murs.",
      "Quand un nouvel atelier, la Merveille ou le quai se pose en cours de partie, le décor qui se trouve dessous s'efface aussitôt. Si le colon allait le récolter, il part vers un autre arbre, rocher ou buisson de la même ressource.",
      "Le décor d'une terre gagnée sur la mer ne touche plus celui qui était déjà là. Seul celui de la nouvelle terre cède : le décor d'une terre gagnée ne pousse jamais celui de l'île.",
      "Rien d'autre ne bouge : bâtiments, rues, voie ferrée et terres gagnées restent à leur place. En rouvrant une partie en cours, tu verras seulement disparaître les rochers, buissons et sapins qui touchaient un bâtiment.",
    ],
  },
  {
    version: '3.58.0',
    title: 'Chacun fait le tour',
    items: [
      "Le colon ne passe plus à travers les maisons, la Merveille, le musée, la gare ni les abris du campement : il les contourne. Il va abattre un arbre ou tailler un rocher en restant à son bord, et rejoint le ponton, la gare ou l'aérodrome par un chemin dégagé.",
      "Les villageois et les bêtes font de même : chevreuils, moutons, poules et chevaux contournent les bâtiments, la palissade de l'enclos, le poulailler, les troncs et les rochers, et ne mettent plus une patte dans l'eau. Les buissons, les rues et la voie ferrée se traversent toujours à pied.",
      "Un atelier, un quai ou une Merveille qui apparaît en cours de partie est contourné aussitôt. Si quelqu'un se trouvait à cet endroit, il est reposé juste à côté, sur la terre libre la plus proche. Une bête ou un villageois coincé dans un recoin sans issue s'efface un quart de seconde et réapparaît sur la terre libre la plus proche ; le colon, lui, y est reposé d'un pas.",
      "Rien de ce qui est construit ne bouge : ta partie se charge comme avant, chaque bâtiment à sa place.",
    ],
  },
  {
    version: '3.57.0',
    title: 'Le train s’allonge',
    items: [
      "Le train grandit avec ta tribu. À l'Ère industrielle, la locomotive tire deux wagons ; chaque âge suivant en accroche un de plus, jusqu'à cinq. Dès l'Ère moderne, une voiture de voyageurs roule juste derrière la locomotive.",
      "Les wagons transportent ce que ta tribu produit le plus, du plus abondant au moins abondant : des grumes pour le bois, des blocs pour la pierre, du grain doré pour la nourriture, des balles de paille pour les fibres, des jarres pour l'argile, du minerai pour le cuivre et des barres pour le fer. Le chargement change seulement à l'arrêt en gare : si ta production change, tu le verras au prochain passage du train.",
      "Les wagons sont attelés les uns aux autres et suivent la voie dans les courbes. La voie a été adoucie pour que leurs roues restent sur les rails. En gare, la rame s'arrête le long du quai, la voiture de voyageurs au plus près de l'abri sans dépasser le heurtoir. Aux terminus, le train ne fait plus demi-tour sur place : la locomotive repart en poussant ses wagons.",
      "La locomotive et les wagons ont été modelés pour Tribu. Ils ne sont téléchargés que si ton île a un chemin de fer.",
    ],
  },
  {
    version: '3.56.0',
    title: 'Des véhicules qui vont de l’avant',
    items: [
      "Les dix véhicules de l'île ont désormais leur vrai visage : le radeau de rondins, la pirogue, la barque à voile, la caravelle à croix rouge, le vapeur à roues, le hors-bord, la barque marchande chargée de jarres, la locomotive et son wagon, l'automobile et l'avion à aile haute. Le colon reste assis à son banc, et la voile rayée reste tendue sous sa vergue.",
      "Ils avançaient à reculons. L'auto roulait coffre en avant, la barque marchande et la barque du colon naviguaient poupe la première, et l'avion volait de côté. Tous vont maintenant nez devant. Au ponton, la barque attend proue vers le large. L'avion rentre face à l'aérodrome et fait demi-tour sur la piste pour être prêt au prochain départ.",
      "Ces véhicules ont été modelés pour Tribu. Seuls ceux que ton île montre sont téléchargés, juste après le reste. Si la connexion traîne, l'ancienne forme tient la place quelques instants. Ta partie se charge comme avant.",
    ],
  },
  {
    version: '3.55.1',
    title: 'Pas de cheval sur le quai',
    items: [
      "Un cheval ou un chevreuil pouvait brouter au milieu des caisses du marchand : les bêtes ne savaient rien du quai quand il apparaissait en cours de partie. Elles le contournent désormais comme les bâtiments, qu'il soit déjà là au chargement ou qu'il s'installe sous tes yeux, et celles qui se trouvaient dessus vont paître un peu plus loin. Les villageois aussi font le tour des caisses.",
      "L'enclos et le poulailler ne se posent jamais sur le quai, et la palissade des moutons ne traverse plus un moulin ou un atelier : si elle le touchait, l'enclos s'installe juste à côté, dans le même pré. Ailleurs, rien ne bouge.",
    ],
  },
  {
    version: '3.55.0',
    title: 'Le musée au complet, le quai du marchand',
    items: [
      "Au musée, les quatorze reliques ont désormais leur vrai visage. Après l'amphore et le disque de Nebra viennent la Dame de Brassempouy, l'Homme-lion, la flûte en os, l'ambre poli, la tablette d'Uruk, la pièce d'électrum, la machine d'Anticythère, l'astrolabe, la boussole, le sextant, le daguerréotype et le transistor. Chacune est mise à la taille de sa vitrine (une pièce large reste plus basse) et ne déborde jamais sur le socle voisin.",
      "Les huit objets suivants du marchand se voient aussi sur l'île, sur un quai à eux, à l'écart des rues, du rivage et de l'enclos : le pain de sel, le rouleau de papyrus, le gouvernail, le réal d'argent, la balle de caoutchouc, le roulement à billes, le conteneur et le fût de terres rares. Chaque objet a toujours la même place, dans l'ordre du catalogue, et le colon contourne le quai comme les abris du camp. Le lingot d'étain reste au campement.",
      "Le quai s'installe au premier objet qui n'est pas de l'étain, puis il ne bouge plus. Les bâtiments déjà construits ne bougent pas. Sur une île très chargée, s'il n'y a vraiment aucune place, ces objets restent dans la cale du marchand plutôt que d'encombrer le feu.",
      "Ces vingt objets ont été modelés pour Tribu. Seuls ceux que ta tribu possède sont téléchargés, juste après le reste de l'île.",
    ],
  },
  {
    version: '3.54.0',
    title: 'Les Merveilles prennent forme',
    items: [
      "Les onze Merveilles n'étaient que des empilements de blocs et de cylindres. Chacune a désormais son vrai visage : les menhirs dressés en rangs, le dolmen sous sa dalle, la ziggourat et ses rampes, la colonne trophée et sa spirale, le grand phare, la cathédrale et sa flèche, le dôme, la tour de fer, le gratte-ciel, la fusée contre sa tour de lancement et le réacteur à fusion.",
      "Le chantier se lit d'un coup d'œil. À chaque quart du chemin, de nouvelles pièces se posent : d'abord les fondations, puis les murs, la toiture, et la couronne quand l'œuvre est achevée. Les perches d'échafaudage montent avec l'ouvrage et tombent à la dernière pierre.",
      "Ces Merveilles ont été modelées pour Tribu. Seule celle que montre ton île se télécharge, juste après le reste : si la connexion traîne, l'ancienne forme tient la place quelques instants. Chacune garde sa place et sa hauteur d'avant, à peu de chose près : aucun bâtiment ne bouge.",
    ],
  },
  {
    version: '3.53.0',
    title: "L'île de plain-pied",
    items: [
      "L'île n'a plus de marches. Les paliers d'herbe, la fosse de la carrière et la butte de l'affleurement montaient et descendaient d'une case à l'autre : toute la terre est désormais au même niveau, bien au-dessus de la mer. La plage se reconnaît à son sable, la carrière et l'affleurement à leur couleur et à leurs blocs, et l'herbe s'éclaircit encore là où passaient les anciennes crêtes : l'île reste vivante vue d'en haut.",
      "Deux bâtiments ne se touchent plus jamais. La place de chacun se mesure sur ce qu'il occupe vraiment, ailes du moulin, arches de l'aqueduc et attelage du labour compris, et une ruelle les sépare toujours. Quand les rues sont pleines, le bâtiment cherche plus loin sur l'île au lieu de se coller à son voisin. La gare, la Merveille et le musée obéissent à la même règle.",
      "Au chargement, le village est retracé une fois selon cette règle : certains bâtiments changent de place, puis ne bougent plus.",
    ],
  },
  {
    version: '3.52.0',
    title: 'Les vraies pièces du musée',
    items: [
      "Au musée, chaque relique n'était qu'une forme générique sur son socle : une boule, un cône, un cube. Deux d'entre elles ont désormais leur vrai visage. L'amphore remontée de l'épave porte sa croûte de sel, et le disque de Nebra se dresse sur sa tranche, bleu-vert, avec son soleil, son croissant et ses étoiles d'or.",
      "Le lingot d'étain acheté au marchand ne restait que dans l'Atelier. Il se voit maintenant au campement, entre le foyer et le paravent : deux lingots en peau de bœuf et trois galettes posés sur une natte, là où le colon ne marche pas. Il débarque dès l'achat, et une tribu qui l'avait déjà le retrouve au chargement.",
      "Ces trois objets ont été modelés pour Tribu. Ils arrivent juste après le reste de l'île : si la connexion traîne, les anciennes formes tiennent la place quelques instants, et une tribu qui ne possède aucun d'eux ne les télécharge pas.",
    ],
  },
  {
    version: '3.51.0',
    title: 'La terre où tu la veux',
    items: [
      "La terre gagnée sur la mer se posait d'elle-même, toujours au même bout de l'île. C'est toi qui choisis, désormais : une fois la carte retenue, trois emplacements s'allument sur la côte — des hexagones teintés comme la terre à venir, une colonne de lumière au-dessus — et un tap sur l'un d'eux y pose la parcelle. Ils se répartissent autour de l'île, de préférence à l'arrière vu de la caméra de départ : le village ne se cache pas derrière une butte.",
      "Rien ne se pose sans toi. « Annuler » remet la carte dans la file, intacte, et elle t'attend autant qu'il faut ; « Pose-la pour moi » laisse la tribu choisir : la terre va au premier des trois emplacements.",
      "Les terres du même type se tiennent chaud : deux forêts bord contre bord donnent chacune +12 % de bois au lieu de +8 %, et il en va de même pour chaque terre — la moitié de son bonus en plus dès qu'elle touche une sœur. Quand un emplacement crée un tel voisinage, il brille en or et le dit : « voisinage : +50 % ». Les terres déjà posées gardent leur place, et celles qui se touchaient déjà en profitent tout de suite.",
      "Sous la neige, prairie, forêt et roselière devenaient la même dalle blanche. Sur les terres gagnées, l'hiver ne pose plus qu'une pellicule : on reconnaît chacune en toute saison.",
    ],
  },
  {
    version: '3.50.0',
    title: 'Chaque terre a son visage',
    items: [
      "Les terres gagnées sur la mer se ressemblaient toutes : sept hexagones d'herbe, quel que soit le choix. Chacune se reconnaît désormais de loin. La forêt pousse ses sapins serrés sur un sous-bois sombre ; la carrière se creuse en fosse, bordée de blocs taillés ; la prairie s'éclaircit et se sème de fleurs ; la roselière reste basse et humide, ses roseaux penchés sur une mare ; la crique ouvre un croissant de sable sur un haut-fond clair qui donne sur le large ; l'affleurement lève une butte de roche rouillée, là où le cuivre et le fer viennent à fleur de sol.",
      "Poser une terre ne rebat plus rien : chaque parcelle tire son décor avec son propre hasard, et la forêt d'origine reste à sa place, arbre pour arbre. Les flaques qui restaient coincées entre une terre neuve et l'ancienne côte sont comblées, et le ponton comme le phare restent sur l'île de départ.",
      "L'île se dessine avec deux fois moins de triangles. Le sol ne trace plus les faces que rien ne montre — le dessous des colonnes, les flancs adossés à un voisin — et la pinède de départ ne grossit plus avec la surface de l'île : 46 sapins au plus, de quoi voir le village entre les troncs. Une partie neuve passe de 102 000 à 50 000 triangles ; une île de l'Ère des limites avec 21 terres, de 153 000 à 95 000, et de 87 à 78 appels de dessin.",
    ],
  },
  {
    version: '3.49.0',
    title: 'La mer recule',
    items: [
      "L'île grandissait toute seule à chaque âge, d'un cran égal partout : la tribu ne décidait de rien. Elle ne grandit plus qu'à ta main. Deux fois par âge — à mi-chemin, puis au passage — la mer recule et trois terres te sont proposées : prairie, forêt, carrière, puis roselière, crique et affleurement quand la tribu sait s'en servir. Chacune porte son histoire vraie, des prés-salés du Mont-Saint-Michel aux puits de silex de Grimes Graves.",
      "La terre choisie se pose sur la côte, à l'arrière de l'île pour ne jamais cacher le village, et son effet compte pour toujours : +8 % sur sa ressource, un peu plus pour les terres rares. Rien ne presse : une carte attend autant qu'il faut, même pendant ton absence, et ne rapporte rien tant qu'elle n'est pas posée. La pastille « La mer recule » tient le compte.",
      "Une île déjà avancée reçoit tous les jalons qu'elle a franchis : une tribu de la Renaissance trouve treize terres qui l'attendent.",
      "Sans parcelle, l'île de départ est désormais celle qu'on avait au Moyen Âge : assez grande, mesurée, pour porter le village complet de l'Ère des limites — rues, voie ferrée, chaussée — même pour qui ne pose jamais une terre.",
      "Chaque reconstruction de l'île laissait ses textures en mémoire graphique ; avec une reconstruction par terre posée, elles sont désormais libérées.",
    ],
  },
  {
    version: '3.48.0',
    title: 'L’île sous la loupe',
    items: [
      "Un nouveau bouton, l'appareil photo, sous les cadrans : il efface tout l'écran de jeu et pose l'île comme une MAQUETTE sur une table. La caméra recule et plonge, la focale s'allonge, et seule une bande au milieu reste nette — le haut et le bas se perdent dans un flou de miniature, comme sur les photos de villes prises au tilt-shift.",
      "Le doigt cadre comme d'habitude : un doigt fait tourner l'île, deux doigts zooment. Un tap ne commande plus rien tant que la photo est ouverte — on ne renvoie pas le colon au bois par mégarde.",
      "La flèche enregistre l'image sur ton appareil, sans aucun bandeau ni bouton dedans. Elle ne part nulle part ailleurs. La croix (ou Échap) rend l'écran de jeu, la caméra reprend sa place, et l'effet est libéré : hors du mode photo, l'île se dessine exactement comme avant.",
    ],
  },
  {
    version: '3.47.0',
    title: 'Le marchand ouvre sa cale',
    items: [
      "Le troc n'apportait rien : il prenait un tiers du tas le plus haut et rendait la ressource la plus basse, sans jamais faire entrer sur l'île autre chose que ce qu'elle produisait déjà. Une barque venue du bout du monde n'avait littéralement rien à vendre.",
      "Le marchand sort désormais des OUTILS de sa cale — neuf objets qu'aucun savoir ne donne et qu'aucune expédition ne ramène : le lingot d'étain qui manque au cuivre, le pain de sel de Hallstatt, le rouleau de papyrus, le gouvernail d'étambot, le réal d'argent de Potosí, le caoutchouc vulcanisé, le roulement à billes, le conteneur normalisé, le fût de terres rares. Chacun porte son fait historique, et chacun sert POUR TOUJOURS.",
      "Il en sort un par passage, le plus ancien qui manque, et seulement si la tribu peut le payer d'un coup : le marchand ne fait pas crédit. Deux de ces outils changent le troc lui-même — avec le réal puis le conteneur, chaque échange rapporte 30 % puis 50 % de plus.",
      "« L'atelier », dans le menu, montre ce qui a été acheté, ce qui est à portée et à quel prix, et ce que garde encore une époque à venir. Deux hauts faits s'y ajoutent. Un outil reste sur l'île le jour de l'Exode : la tribu emporte son musée, pas son outillage.",
    ],
  },
  {
    version: '3.46.0',
    title: 'Plus de tribu sans nom lisible',
    items: [
      "Une tribu s'affichait à l'horizon sous le nom « [object Object] ». Le serveur convertissait en texte tout ce qu'on lui envoyait comme nom : une sauvegarde dont le nom n'était pas du texte donnait cette formule, et le voisinage entier la lisait.",
      "Un nom doit désormais ÊTRE du texte, des deux côtés : la sauvegarde nettoie le sien à la relecture, et le serveur refuse le reste au lieu de le transformer. À défaut, la tribu s'appelle « Tribu sans nom » — et son joueur peut la renommer d'un tap.",
    ],
  },
  {
    version: '3.45.0',
    title: 'Les bâtiments ont un âge',
    items: [
      "Un ouvrage naît à son époque, puis il est remplacé par son successeur ou il disparaît. L'abri de branchages du Paléolithique tenait encore debout à l'ère contemporaine, au milieu des paraboles.",
      "Neuf ouvrages ont désormais une fin : l'abri cède à l'habitat de pierre, le bas fourneau au convertisseur Bessemer, la forge de village à l'acier industriel, l'attelage de bœufs au moteur, le réverbère à gaz à l'électricité — le fait historique exact —, le télégraphe à la radio, la radio à l'antenne relais, le métier à bras à l'industrie textile, la tente de dispensaire à la médecine des laboratoires.",
      "Ce qui n'est pas listé traverse les siècles, et c'est voulu : un aqueduc, un moulin, un phare ou une villa sont des monuments. La parcelle libérée par un ouvrage disparu est rendue au plan — un autre bâtiment pourra la reprendre.",
    ],
  },
  {
    version: '3.44.0',
    title: 'Plus rien ne traverse l’île',
    items: [
      "Rues, chemins et voie ferrée balafraient l'île d'un rivage à l'autre, et se croisaient tous au même endroit. Ils sont maintenant à leur juste longueur : seule la rue du ponton va jusqu'à la mer, parce qu'elle y mène. Les deux autres desservent le bourg et s'arrêtent.",
      "La voie ferrée ne traverse plus : c'est UNE ligne, un heurtoir à chaque bout, la gare au milieu. Le train fait sa navette entre les deux butoirs.",
      "Et plus rien ne déborde dans la mer : chaque tracé s'arrête à distance du rivage, mesurée tout autour du point — une voie large de deux unités posée sur la dernière cellule finissait au-dessus de l'eau.",
    ],
  },
  {
    version: '3.43.0',
    title: 'Le village s’illumine',
    items: [
      "Avec l'électricité, ce n'est plus seulement le foyer qui devient lampadaire : TOUT LE VILLAGE s'allume. Des réverbères jalonnent les rues, en quinconce comme dans une vraie rue éclairée, chacun avec sa flaque de lumière et son halo — et chaque bâtiment veille à son tour. L'éclairage s'allume au crépuscule et s'éteint à l'aube : c'est la lumière du jour qui commande, pas une minuterie.",
      "On n'embarque plus toujours au ponton : pour l'arrière-pays, le colon marche jusqu'à la GARE ; pour l'autre bout du monde, jusqu'à l'AÉRODROME. Le véhicule ne s'ébranle qu'une fois qu'il y est — et l'on revient d'où l'on est parti.",
    ],
  },
  {
    version: '3.42.0',
    title: 'L’automobile prend la route',
    items: [
      "L'automobile ne dort plus devant son garage : elle ROULE, d'un bout à l'autre de la route du village, avec un temps d'arrêt à chaque bout. Quatre mécanismes vivent maintenant sur l'île — le train, l'avion, l'auto et le moulin.",
      "Et le savoir pose enfin un vrai garage : box à trois murs et toit plat, pompe à essence, bidon et pneus contre le mur.",
    ],
  },
  {
    version: '3.41.0',
    title: 'L’avion décolle, le chantier se détaille',
    items: [
      "L'aviation ne pose plus un avion sur cales : elle pose un AÉRODROME — aire bétonnée, hangar de tôle, manche à air — et l'appareil roule, décolle vers le large quand tu pars par les airs, puis se pose et regagne son aire au retour.",
      "La carte du chantier donne enfin le détail : pour chaque matériau, ce qui est versé, ce qui reste, et le temps qu'il faudra au débit actuel. Plus une estimation d'achèvement. Elle s'ouvre aussi d'un tap sur la fiche du chantier, sans avoir à chercher l'ouvrage dans la scène.",
      "CORRECTIF : la carte du chantier affichait le « Le saviez-vous ? » du dernier savoir consulté. Ce cartouche appartient aux fiches de savoir ; il est masqué partout ailleurs.",
      "Le choix de destination tenait sur tout l'écran. Chaque ligne porte maintenant le PICTOGRAMME de son moyen — voile, locomotive, avion, tribu voisine — et tient en deux lignes.",
    ],
  },
  {
    version: '3.40.0',
    title: 'Trois règles de plus',
    items: [
      "La caravelle ne pose plus d'atelier sur l'île : comme la voile et la machine à vapeur, elle fait évoluer TA BARQUE. Un savoir de flotte se voit sur l'eau, pas dans un pré.",
      "Le phare occupe enfin sa place dans le plan du village. Il se posait hors du plan, donc rien ne l'inscrivait parmi les emplacements pris : un atelier pouvait venir se coller contre une tour de dix unités.",
      "Même chose pour la gare : son quai est réservé, on ne bâtit plus dessus.",
    ],
  },
  {
    version: '3.39.0',
    title: 'La gare, et deux nouveaux voyages',
    items: [
      "La voie ferrée ne traverse plus les maisons : elle est tracée APRÈS le bourg, donc c'est à elle de se faufiler — elle paie très cher tout pas qui frôle un bâtiment. Et les savoirs suivants ne bâtissent plus sur la voie.",
      "Une GARE : quai bordé, abri à deux pentes, banc et panneau, posée au point de la voie le plus proche du village. Le train y marque l'arrêt dans les deux sens, en plus de ses terminus.",
      "Deux destinations d'un autre ordre. Par le rail, « l'arrière-pays » et ses mines. Par les airs, « l'autre bout du monde » : deux fois plus long, trois fois plus riche, et la relique presque assurée. Ni l'un ni l'autre ne sort la barque.",
      "La machine à vapeur ne pose plus d'atelier sur l'île : elle fait évoluer TA FLOTTE — c'est là qu'elle a un sens.",
    ],
  },
  {
    version: '3.38.0',
    title: 'Le pavé romain',
    items: [
      "La chaussée romaine est refaite : assise de blocage visible sous le dallage, six pavés par tronçon aux dimensions et à l'orientation irrégulières, chaussée BOMBÉE comme les Romains la cambraient pour l'écoulement, bordures continues des deux côtés, et deux ornières d'usure dans l'axe des roues. Le damier régulier lisait comme un carrelage.",
      "Les sentiers de terre ne sont plus deux planches parallèles — ce qui faisait une échelle posée dans l'herbe — mais une seule bande battue, avec ses deux ornières et quelques cailloux déchaussés.",
      "Les gros bâtiments reculent de leur parcelle : le moulin débordait sur la chaussée et le train passait dans ses ailes.",
    ],
  },
  {
    version: '3.37.0',
    title: 'Le train traverse l’île',
    items: [
      "Le chemin de fer pose enfin une VOIE : ballast, traverses et rails, d'un bord à l'autre de l'île, en travers de la vue. Et une locomotive la parcourt en aller-retour, avec son wagon et son temps d'arrêt à chaque terminus.",
      "L'île est bien moins vallonnée : son relief tenait en sept paliers, il en tient trois. Les bâtiments se posent à plat au lieu de se caler entre deux terrasses — les contre-marches restent lisibles, le sol redevient constructible.",
      "Un colon endormi qu'on envoie en expédition SE RÉVEILLE. Il partait jusqu'ici couché sur le flanc : le voyage court-circuitait le sommeil, mais personne ne remettait le colon debout.",
      "Correctif : une chaussée romaine ou une voie ferrée disparaissait au rechargement suivant. Ces ouvrages n'occupent pas de parcelle, donc le plan sauvegardé ne les restaurait pas.",
    ],
  },
  {
    version: '3.36.0',
    title: 'Vérification de tous les savoirs',
    items: [
      "Audit complet des 57 découvertes, fait par fait et anecdote par anecdote. Trois CONTRADICTIONS internes corrigées : le premier vol des Wright mesurait 36 mètres d'un côté et 37 de l'autre, la machine de Watt économisait quatre fois le charbon ici et trois fois là, et la dérive du GPS sans relativité valait dix kilomètres par jour d'un côté, « plusieurs » de l'autre.",
      "Dix-huit « Le saviez-vous ? » ne faisaient que répéter leur propre fait. Ils sont remplacés par de vraies secondes anecdotes : le premier nom propre de l'Histoire est celui d'un comptable ; Gutenberg n'a pas inventé les caractères mobiles, la Corée les fondait deux siècles plus tôt ; Vésale a commencé par voler des cadavres ; le GPS civil était volontairement dégradé jusqu'en mai 2000 ; et non, Internet n'a pas été conçu pour survivre à une guerre nucléaire.",
      "Deux imprécisions redressées : le tranchant de quelques nanomètres est celui de l'obsidienne et non du silex, et les épieux de Schöningen sont désormais donnés « entre 200 000 et 300 000 ans », comme le veut leur re-datation récente.",
    ],
  },
  {
    version: '3.35.0',
    title: 'Une onzième époque : l’ère des limites',
    items: [
      "Le jeu ne s'arrête plus à nos jours. Une onzième époque s'ouvre — « Ère des limites », aujourd'hui à demain — avec six savoirs : l'intelligence artificielle, le stockage du réseau, le dessalement, l'édition du génome, le captage du carbone et l'ordinateur quantique.",
      "Aucun n'est inventé : tous existent déjà, en prototype, en première usine ou en première autorisation. Ce qui reste hypothétique, c'est leur passage à l'échelle — et c'est le sujet même de l'époque. Les faits le disent sans farder : les usines de captage retirent quelques milliers de tonnes de CO₂ quand nous en émettons quarante milliards.",
      "Six bâtiments nouveaux sur l'île : la halle de données et ses groupes froids, les conteneurs de batteries, les tubes d'osmose inverse, la serre du laboratoire, les ventilateurs de captage et le lustre du cryostat quantique.",
      "Et sa Merveille : le réacteur à fusion — ITER, trente-cinq pays, un plasma à dix fois la température du cœur du Soleil.",
      "Si tu avais déjà terminé la dixième époque, ton 5/5 ouvre la suite au prochain chargement.",
    ],
  },
  {
    version: '3.34.0',
    title: 'La Merveille ne boit plus tout',
    items: [
      "CORRECTIF : un chantier de Merveille avalait la TOTALITÉ de ta production. À l'ère industrielle, la tour de fer engloutissait chaque gramme de fer produit — impossible d'en accumuler un seul. Le chantier prend désormais 60 % de ta production courante : il t'en reste toujours 40 %, et il avance au rythme de ce que ton île sait vraiment produire.",
      "Les rennes tiraient le traîneau à l'envers : ils suivaient en le regardant. L'attelage est remis en tête, museaux dans le sens de la marche.",
      "La friche recule à mesure des époques : blocs de pierre et buissons se raréfient, la pinède un peu aussi. L'île devient un bourg au lieu d'une clairière encombrée — sans jamais descendre sous la moitié, il faut toujours des nœuds à récolter.",
    ],
  },
  {
    version: '3.33.0',
    title: 'Le traîneau dans le ciel',
    items: [
      "Du 20 au 26 décembre — sur TON calendrier, pas celui du jeu — des paquets attendent autour du feu du camp.",
      "Les nuits du 24 et du 25, des grelots résonnent et un traîneau tiré par six rennes traverse le ciel. Il repasse toutes les deux minutes environ, tant que la nuit dure.",
      "Et comme tout ce que montre Tribu, la scène s'explique : une carte raconte d'où vient le 25 décembre, d'où vient le personnage, quand le traîneau et Rudolph ont été inventés — et pourquoi ce n'est pas Coca-Cola qui l'a habillé de rouge.",
    ],
  },
  {
    version: '3.32.0',
    title: 'Le saviez-vous ?',
    items: [
      "Chaque découverte porte maintenant DEUX faits : le fait historique, et un « Le saviez-vous ? » plus inattendu. Cinquante et une anecdotes de plus — du fil néandertalien de 50 000 ans au premier mot d'Internet, qui fut « LO » parce que la machine a planté après deux lettres.",
      "Tous les savoirs ne posent plus un objet sur l'île. Quatorze babioles au sol — le tas de bois, le râtelier d'épieux, les jarres, la borne… — cèdent la place : le village ne garde que ce qui se lit vraiment de loin, et ces bâtiments-là pourront être détaillés davantage.",
      "Ton village a un NOM, visible en haut du menu et modifiable d'un tap. Le nommer ne te publie pas dans le voisinage — mais si tu y es, les autres voient le même nom.",
    ],
  },
  {
    version: '3.31.0',
    title: 'Les enfants au lit',
    items: [
      "L'enfant du village est couché dès la tombée de la nuit, et non plus à l'heure des adultes : aucun lampadaire ne fait veiller un enfant. Les grands, eux, profitent toujours de la veillée que leur offre la lumière découverte — plus elle est bonne, plus ils travaillent tard.",
    ],
  },
  {
    version: '3.30.0',
    title: 'Le premier plan s’ouvre',
    items: [
      "La pinède du côté caméra est éclaircie de moitié : elle passait devant le bourg. Ce n'est pas une coupe franche — un arbre sur deux tombe, la lisière reste.",
      "Le phare baisse d'un cran : il domine toujours la pinède, sans écraser le village qu'il surplombe.",
    ],
  },
  {
    version: '3.29.0',
    title: 'Un vrai plan de village',
    items: [
      "Le village a des RUES. Trois voies partent de la place du camp, épousent le terrain plat et contournent la pinède ; les bâtiments prennent des parcelles le long de ces rues, deux rangées de chaque côté, façade tournée vers la voie. Avant, chacun cherchait la meilleure cellule de toute l'île : un semis sans structure, à moitié caché dans les sapins.",
      "Les voies romaines ne créent plus la route : elles PAVENT la rue principale, celle qui descend déjà au ponton depuis le premier jour.",
      "La forêt cède la place au bourg : les rues et les parcelles sont dégagées, on voit et on atteint tout.",
      "L'écart entre deux bâtiments suit leur TAILLE : un aqueduc ne rentre plus dans une hutte voisine.",
      "Le phare s'installe sur une vraie pointe, loin du bourg qu'il masquait.",
      "Ton plan de village existant est retracé une fois selon ces règles ; ensuite il ne bouge plus.",
    ],
  },
  {
    version: '3.28.0',
    title: 'L’horizon remis d’aplomb',
    items: [
      "Le soleil et la lune se posent désormais sur l'horizon RÉEL et le suivent quand tu inclines la caméra. Ils étaient épinglés à une hauteur d'écran fixe : dès que tu redressais la vue, ils passaient sous la ligne d'horizon — peints sur la mer, devant l'île.",
      "Les étoiles se resserrent près de l'horizon : les plus basses tapissaient l'eau et la silhouette de l'île.",
      "L'hiver ne tombe plus d'un bloc : la neige PREND, sur la moitié de la saison. Tu la vois gagner l'herbe, puis les falaises, puis la pinède.",
      "Un bâtiment ne s'installe plus à cheval sur une marche de terrasse — phare compris. La tolérance de pente a été ramenée sous la hauteur d'un palier.",
    ],
  },
  {
    version: '3.27.0',
    title: 'Les saisons se voient',
    items: [
      "L'île entière change de saison : l'herbe reverdit au printemps, fonce en été, roussit en automne — et l'hiver la couvre de neige, jusqu'aux falaises. Seule la laisse de mer reste sable : sous la neige jusqu'à l'eau, le trait de côte disparaissait.",
      "Un cadran de l'année rejoint le cadran du jour, en haut à droite : quatre arcs, une saison chacun, et un repère qui en fait le tour. Touche-le pour savoir ce que la saison fait à ta récolte et quand la suivante arrive.",
    ],
  },
  {
    version: '3.26.0',
    title: 'La nuit, le phare et la voie',
    items: [
      "La nuit, toute la tribu dort. Chaque progrès d'éclairage — le feu, la lampe à graisse, l'horloge, le gaz, l'électricité — allonge la veillée sur le crépuscule et l'aube, mais aucun savoir n'abolit le cœur de la nuit.",
      "Sans phare, aucune barque n'accoste ni ne quitte l'île dans le noir : l'expédition attend l'aube au large, le marchand patiente, la navette du comptoir aussi.",
      "Nouveau savoir à l'âge du fer, la « Tour à feu » : un brasier entretenu au sommet d'une tour plantée sur la pointe. Il garde la passe, et ouvre la navigation de nuit.",
      "Les voies romaines tracent enfin une vraie chaussée dallée : elle part du ponton, contourne les sapins et monte, palier par palier, jusqu'au seuil de la maison.",
      "Le ponton était bâti dans le repère agrandi du campement : il accostait trop loin et trop haut. Il est maintenant posé sur l'île, à sa vraie place.",
      "La forge de fer devient un atelier à hauteur d'homme : bas foyer sous sa hotte, soufflet, enclume sur billot, bac à tremper, râtelier d'outils et tas de charbon.",
    ],
  },
  {
    version: '3.25.0',
    title: 'La voile sur la barque, le bœuf au labour',
    items: [
      "Découvrir la voile n'ajoute plus un atelier sur l'île : elle se gréé sur ta barque, là où elle a du sens.",
      "Et la barque reste désormais amarrée au bout du ponton entre deux voyages — radeau, pirogue, barque à voile, caravelle, vapeur : ta flotte se voit sans avoir à partir.",
      "La charrue n'est plus un outil posé dans l'herbe : un bœuf attelé remonte le champ, fait demi-tour au bout du sillon et repart.",
    ],
  },
  {
    version: '3.24.0',
    title: 'Trois mécanismes de plus',
    items: [
      "Le volant de la machine à vapeur tourne et sa bielle coulisse en suivant la manivelle : c'est le décalage entre les deux qui fait lire un moteur.",
      "La navette du métier à tisser traverse la toile et revient, avec un temps d'arrêt aux extrémités — une navette est lancée, elle ne glisse pas.",
      "Le lit de braises de la forge respire au rythme du soufflet.",
    ],
  },
  {
    version: '3.23.0',
    title: 'Le ponton accoste, et un compteur d’images',
    items: [
      "Le ponton part enfin du rivage sur toutes les îles : il pouvait s'accrocher à la berge d'un plan d'eau intérieur et sembler flotter au large.",
      "Un compteur d'images à la demande : ajoute ?fps=1 à l'adresse et le jeu affiche sa fluidité, ses pires images, son temps de calcul et sa charge de rendu. C'est le seul moyen de mesurer la vraie fluidité, sur ta machine et ton téléphone.",
    ],
  },
  {
    version: '3.22.0',
    title: 'Le village bouge',
    items: [
      "Les panneaux solaires suivent la course du soleil — à l'aube ils regardent l'est, au couchant l'ouest — et se remettent à plat la nuit, comme les vrais trackers.",
      "La parabole balaie lentement le ciel, comme une antenne qui cherche.",
      "Avec le moulin, sa roue et l'horloge, cinq mécanismes vivent maintenant dans le village.",
    ],
  },
  {
    version: '3.21.1',
    title: 'La roue du moulin à eau tourne',
    items: [
      "La roue à aubes tourne à son tour — lentement et régulièrement, elle : c'est l'eau qui la mène, pas le vent.",
    ],
  },
  {
    version: '3.21.0',
    title: 'Le moulin tourne, l’horloge donne l’heure',
    items: [
      "Les ailes du moulin tournent, d'un pas jamais tout à fait régulier — c'est le vent, pas un moteur.",
      "Le cadran du campanile donne l'heure qu'il est vraiment sur l'île : ses deux aiguilles suivent la même course de journée que le soleil. Un tour de petite aiguille toutes les deux minutes de jeu.",
    ],
  },
  {
    version: '3.20.1',
    title: 'L’antenne relais',
    items: [
      "Le mât devient un vrai pylône : croisillons en treillis sur trois étages, chemin de câbles depuis le coffret jusqu'aux panneaux, échelle d'accès, plateforme d'intervention avec son garde-corps, et un grillage au pied.",
    ],
  },
  {
    version: '3.20.0',
    title: 'Les moulins, le campanile et l’auto',
    items: [
      "Le moulin à vent gagne l'entoilage de ses ailes, sa porte, sa queue de rotation, deux sacs de farine et sa meule usée posée à plat.",
      "Le moulin à eau éclabousse : gouttes au point de chute, écume dans le bassin, mousse sur la pierre mouillée — et sa roue a enfin un moyeu et des rayons.",
      "Le campanile ouvre son beffroi : la cloche se voit, le cadran est cerclé et chiffré aux quarts, et quatre contreforts d'angle épaulent la tour.",
      "L'automobile reçoit feux arrière, calandre, pare-chocs, jantes claires et vitres latérales.",
    ],
  },
  {
    version: '3.19.0',
    title: 'La villa et l’aqueduc',
    items: [
      "La villa gagne ses chapiteaux et ses bases de colonnes, un fronton au-dessus du péristyle, deux fenêtres, une vasque de jardin et deux cyprès taillés.",
      "L'aqueduc a enfin l'air de porter de l'eau : une coulure sombre sous la conduite, un filet qui tombe d'une fuite, de la mousse au pied des piles, des assises usées, et un bassin de réception au bout de l'ouvrage.",
    ],
  },
  {
    version: '3.18.0',
    title: 'La hutte et le grenier',
    items: [
      "La hutte gagne son trou de fumée cerclé au sommet, ses haubans tendus jusqu'à des piquets plantés au sol, et son rabat de porte roulé sur le côté.",
      "Le grenier gagne une porte à deux vantaux avec loquet, une lucarne d'aération au pignon — un grenier respire, sinon le grain chauffe — et, sous le plancher, des sacs de grain à l'abri et une gerbe appuyée contre un pilotis.",
    ],
  },
  {
    version: '3.17.0',
    title: 'Le champ moissonne mieux',
    items: [
      "Les touffes de blé deviennent des gerbes : trois tiges serrées de hauteurs différentes, coiffées d'un épi plus clair. Les sillons alternent terre retournée et butte, et une rangée sur cinq est encore verte — un champ ne mûrit pas d'un bloc.",
    ],
  },
  {
    version: '3.16.2',
    title: 'Les buissons aussi',
    items: [
      "Dernier étage du ménage : les buissons sont moins nombreux, un peu plus bas, et laissent le cœur de la clairière au village. Ils la bordent de plus près que les rochers — ce sont aussi tes nœuds de nourriture, les éloigner allongerait les trajets du colon.",
    ],
  },
  {
    version: '3.16.1',
    title: 'Les rochers reculent aussi',
    items: [
      "Même traitement que la forêt pour les blocs de pierre : un tiers de moins, plus petits, et tenus à distance de la clairière du village. Les plus gros atteignaient la taille d'une hutte.",
    ],
  },
  {
    version: '3.16.0',
    title: 'Le cheval, la mouette, et de l’air',
    items: [
      "Les cinq animaux sont détaillés : le cheval bai gagne son encolure, sa crinière en épis, sa liste blanche, sa balzane et ses sabots noirs ; la mouette, une aile en trois segments, une queue en éventail et les rémiges écartées du bout.",
      "La forêt recule à mesure que le village s'étale : la clairière s'élargit avec l'île, et les plus hauts sapins ne dépassent plus les toits.",
      "Sur grand écran, les messages se rangent en bas à droite au lieu de barrer le milieu de la scène, et le cadran d'horizon s'aligne sur la ligne du bouton de menu.",
    ],
  },
  {
    version: '3.15.0',
    title: 'La poule, et deux choses qui s’enfonçaient',
    items: [
      "Troisième animal détaillé : la poule gagne sa crête dentelée, son barbillon, des ailes plaquées, une queue à rectrices, un dos plus chaud, des yeux et trois doigts au sol.",
      "Les bêtes ne s'enfoncent plus dans le sol la nuit : elles se tassaient toutes de la même hauteur, ce qui est un rien sous un cheval et le quart d'un mouton — le troupeau disparaissait sous l'herbe.",
      "Les bâtiments ne débordent plus du bord de l'île : le terrain sait enfin répondre « ici, c'est de l'eau ».",
    ],
  },
  {
    version: '3.14.0',
    title: 'Le mouton de plus près',
    items: [
      "Deuxième animal détaillé : la toison du mouton déborde en flocons au lieu d'être un galet lisse, avec un dessous plus gris, une tête et des pattes noires, des oreilles tombantes, un toupet de laine et une petite queue.",
    ],
  },
  {
    version: '3.13.0',
    title: 'Le chevreuil de plus près',
    items: [
      "Premier animal détaillé : le chevreuil gagne sa selle dorsale sombre, son ventre crème, le miroir blanc de sa croupe, un masque de museau, de grandes oreilles doublées de clair, des yeux et des sabots.",
    ],
  },
  {
    version: '3.12.1',
    title: 'Le ponton touche la plage',
    items: [
      "Le ponton flottait à quelques pas du rivage depuis le passage aux tuiles hexagonales. Son tablier part désormais du sable, avec une petite rampe qui descend au niveau de l'eau.",
    ],
  },
  {
    version: '3.12.0',
    title: 'Le bruit du travail',
    items: [
      "Le colon s'entend travailler : la hache mord le tronc, le pic éclate la pierre, les mains froissent le buisson, l'épieu frappe — et la ligne plouffe quand il pêche.",
      "Un son par COUP, calé sur son geste : rien pendant qu'il marche, rien pendant qu'il dort. Et la hauteur change à chaque impact, pour qu'une série de coups sonne comme un bras et non comme une machine.",
      "Avant l'agriculture, c'est la chasse qu'on entend ; après, la cueillette.",
    ],
  },
  {
    version: '3.11.0',
    title: 'La famille se ressemble',
    items: [
      "La cueilleuse et l'enfant sont redessinés dans la langue du colon : même tunique en cylindre tronqué, même col de fourrure crème, même peau, mêmes membres. Ils appartenaient visiblement à un autre jeu.",
      "L'enfant n'est plus la cueilleuse rétrécie et teintée en bleu — peau comprise. Il a ses propres proportions d'enfant : tête au quart de la hauteur, tunique courte, membres ramassés, et deux couettes.",
    ],
  },
  {
    version: '3.10.0',
    title: 'L’île sonne pour de vrai',
    items: [
      "Onze sons remplacent le synthétiseur : le ressac, le feu, la pluie, les grillons, le chœur de l'aube, le bourdon du réverbère — et les quatre gestes du jeu, le toc du bois, le carillon d'une découverte, le tintement des pièces, le plouf de la ligne.",
      "Le pilotage, lui, ne change pas : le ressac enfle avec la nuit, le feu se tait quand le lampadaire s'allume. C'est ce mouvement qui fait vivre l'île, pas les fichiers.",
      "Rien n'est téléchargé tant que le son est coupé, et si un fichier manque, la synthèse d'origine reprend la main sans un hoquet.",
    ],
  },
  {
    version: '3.9.0',
    title: 'De vrais sons',
    items: [
      "Quatre prises de son réelles rejoignent l'ambiance : le chœur de l'aube, les grillons de la nuit, la pluie sur les feuilles, et une vraie cloche — celle de Notre-Dame de Paris, enregistrée en 2011.",
      "Le reste demeure synthétisé, et c'est voulu : le ressac enfle avec la nuit, le feu suit le foyer, la lampe bourdonne. Un échantillon ne sait pas faire ça.",
      "Rien n'est téléchargé tant que tu n'as pas activé le son : l'application reste aussi légère à installer qu'avant.",
    ],
  },
  {
    version: '3.8.0',
    title: 'L’île passe aux hexagones',
    items: [
      "Le sol change de forme : les terrasses carrées deviennent des tuiles hexagonales. La côte se découpe en dents plus franches, les paliers se lisent mieux, et l'île ressemble enfin à la maquette qu'elle voulait être.",
      "Le son se tait quand tu quittes l'application : l'ambiance continuait de jouer navigateur réduit. Elle reprend exactement où elle en était au retour.",
    ],
  },
  {
    version: '3.7.0',
    title: 'Le pré et la basse-cour',
    items: [
      "Les quartiers de la faune se voient : une clôture de piquets ceint le pré des moutons — ouverte côté village, c'est une barrière, pas une cage — et une cabane à poules avec sa planche d'envol se dresse près du foyer.",
      'Les lieux apparaissent avec leurs bêtes : pas de clôture avant le troupeau.',
    ],
  },
  {
    version: '3.6.0',
    title: 'Chacun chez soi',
    items: [
      "La faune tient enfin ses quartiers : les chevreuils en lisière de forêt, les moutons en pleine plaine dégagée, les poules à quelques pas du foyer, les chevaux dans les grands prés du bout de l'île.",
      "Les habitats existaient, mais dès que l'île était petite le jeu ne trouvait pas de terrain idéal et lâchait les bêtes n'importe où. Chaque parcelle est maintenant notée et chaque espèce prend les meilleures : il y a toujours une zone cohérente, même au premier jour.",
    ],
  },
  {
    version: '3.5.0',
    title: 'Le lagon',
    items: [
      "Une vraie ceinture de haut-fond turquoise épouse la côte : l'île n'est plus posée sur du bleu uni, elle a sa plage sous l'eau.",
      'La pinède respire — un tiers de sapins en moins et des bosquets plus lâches. On voit enfin le sol, les clairières et le village qui disparaissait derrière sa propre forêt.',
      'Un ponton de planches pousse sur l’eau depuis la plage, pieux et caisse oubliée compris.',
    ],
  },
  {
    version: '3.4.0',
    title: 'Un monde plus franc',
    items: [
      "Nouvelle palette : herbe vive, mer cobalt, hauts-fonds turquoise — et l'ardoise bleue sur les toits des époques tardives. Le monde est peint plus franchement, sans perdre la lecture de sa silhouette.",
      "Les îles du voisinage se rapprochent et grossissent : elles s'accrochaient au bord haut de l'écran, larges de cinquante pixels. Deux voisins tiennent maintenant dans le cadre d'un téléphone, cinq sur un écran large.",
      "« Comment jouer » racontait le jeu de la version 2.3 : saisons, pêche, Merveilles, hauts faits, Chronique, voisinage, comptoir, transfert et Exode y sont enfin.",
    ],
  },
  {
    version: '3.3.0',
    title: 'Le comptoir des tribus',
    items: [
      "Un vrai troc entre joueurs : dépose une offre — tant de bois contre tant de pierre — et la marchandise attend preneur au comptoir. Une autre tribu l'accepte, chacun repart avec ce qui lui manquait.",
      "Rien ne se crée : ce que tu déposes quitte le camp sur-le-champ, et te revient si tu retires ton dépôt. Trois offres ouvertes au maximum.",
      "On n'échange qu'entre époques voisines. Un surplus de fin de partie n'a rien à faire dans le camp d'un débutant — sa courbe lui appartient.",
    ],
  },
  {
    version: '3.2.0',
    title: 'Le présent',
    items: [
      "Une relique de ton musée peut partir chez une autre tribu : choisis la pièce, choisis l'île, elle traverse la mer. Chez eux, elle entre au musée avec le nom de qui l'a offerte.",
      "Un présent qui ne coûte rien n'en est pas un : la pièce quitte vraiment tes vitrines. Elle redevient trouvable en expédition — et le geste, lui, reste écrit dans la Chronique des deux tribus.",
    ],
  },
  {
    version: '3.1.0',
    title: 'En visite chez le voisin',
    items: [
      "Les îles du voisinage deviennent des destinations : avec la barque à voile, le colon peut mettre le cap sur l'île d'une autre tribu. Il en revient chargé, et souvent avec une pièce de LEUR musée.",
      "Et eux le sauront : à leur retour, leur Chronique dira qu'une barque étrangère a accosté. La visite se raconte des deux côtés.",
      "Le courrier des autres tribus se relève tout seul, et attend patiemment que tu reviennes.",
    ],
  },
  {
    version: '3.0.1',
    title: 'Le menu tient dans l’écran',
    items: [
      "Le menu s'était allongé au fil des versions et débordait sous les barres du navigateur sur téléphone : le pied de la carte devenait inatteignable. Les entrées secondaires passent en deux colonnes, la carte respecte les zones sûres et défile si jamais elle grandit encore.",
    ],
  },
  {
    version: '3.0.0',
    title: 'Le voisinage',
    items: [
      "Les silhouettes de l'horizon ne sont plus des décors : ce sont d'autres tribus. Leur île montre leur époque — tipis, hameau de torchis, ville à clocher — et la flèche de leur Merveille quand elles en ont bâti une. Le soir, leurs feux s'allument au loin.",
      "Tu peux regarder sans y paraître. « Le voisinage » dans le menu publie, si tu le choisis, un pseudo et quelques compteurs — époque, jour, savoirs. Jamais ta sauvegarde, jamais ta Chronique, et quitter efface vraiment.",
      "Serveur injoignable, avion activé, hors-ligne : le jeu est exactement le même, avec le dernier horizon connu.",
    ],
  },
  {
    version: '2.12.0',
    title: 'Transférer sa tribu',
    items: [
      "Ta partie ne dépend plus d'un seul navigateur : « Transférer ma tribu » dans le menu télécharge toute la sauvegarde — île, savoirs, reliques, Chronique, constellation — dans un fichier, ou la copie en un code.",
      "Sur un autre appareil, ouvre le fichier ou colle le code : la tribu reprend exactement où elle en était. Tout reste local, aucun serveur ne voit la partie.",
      'La partie remplacée est mise de côté en secours, et un code tronqué à la copie est refusé plutôt que chargé à moitié.',
    ],
  },
  {
    version: '2.11.0',
    title: 'Les hauts faits',
    items: [
      "Douze jalons à accomplir — de l'étincelle de la première découverte aux trois étoiles de la constellation. Panneau dans le menu, étoile dorée à chaque accomplissement, et chaque haut fait s'écrit dans la Chronique.",
    ],
  },
  {
    version: '2.10.0',
    title: 'Le comptoir de l’îlot',
    items: [
      "Réponds enfin aux feux d'en face : avec la voile, une ambassade (provisions doublées, une seule fois) fonde un comptoir sur l'îlot voisin — cabane, ponton et mât apparaissent sur la silhouette lointaine.",
      'Leur barque fait ensuite la navette et apporte un tribut périodique — regarde-la venir.',
    ],
  },
  {
    version: '2.9.0',
    title: 'La Merveille de l’âge',
    items: [
      "Chaque époque propose sa grande œuvre — menhirs, ziggourat, phare, cathédrale, tour de fer, fusée… Lance le chantier depuis la feuille de savoir : il boit lentement tes surplus, et l'ouvrage monte sous tes yeux, étape par étape, échafaudages compris.",
      'Chaque Merveille achevée raconte son histoire vraie et inspire la tribu : +4 % de récolte, cumulés, sur cette île.',
      "C'est enfin un emploi pour les millions qui dormaient dans le grenier.",
    ],
  },
  {
    version: '2.8.0',
    title: 'La tribu s’agrandit',
    items: [
      'Le colon n’est plus seul : une cueilleuse flâne de bâtiment en bâtiment dès le Néolithique, un enfant court dans le village dès l’Antiquité.',
      'Ils vivent leur vie — et rentrent dormir au camp à la nuit tombée.',
    ],
  },
  {
    version: '2.7.0',
    title: 'Les saisons',
    items: [
      "L'île vit une année entière en 48 minutes : printemps tendre, été doré, automne roux, hiver givré — le feuillage, les buissons et la lumière suivent.",
      "En hiver la pluie devient neige, et la récolte de nourriture souffre (le grenier l'amortit). L'été, elle abonde.",
      'Chaque saison arrive avec son histoire vraie : l’année de la confusion de César, Stonehenge, vendémiaire, le Grand Hyver de 1709.',
    ],
  },
  {
    version: '2.6.0',
    title: 'Nous ne sommes pas seuls',
    items: [
      "Le monde est habité : des voiles inconnues passent parfois à l'horizon, des feux s'allument la nuit sur la côte lointaine, une fumée monte de l'îlot voisin.",
      'Trois signes de vie minuscules — le journal de bord le disait déjà.',
    ],
  },
  {
    version: '2.5.0',
    title: 'Ça mord',
    items: [
      "Tape l'eau près du rivage : le colon part pêcher — au harpon d'abord, à la canne dès le cordage. Sa récolte de nourriture continue, avec des prises bonus quand ça mord.",
      'La baie vit : des poissons sautent près des côtes, et se pressent autour du pêcheur.',
      'Un plop discret à chaque saut, si le son est activé.',
    ],
  },
  {
    version: '2.4.0',
    title: 'La Chronique',
    items: [
      "La tribu tient registre : chaque découverte, chaque passage d'âge, chaque expédition, chaque relique, chaque humeur du monde s'écrit dans la Chronique — datée en jours de jeu, dans le menu.",
      "La Chronique survit aux Exodes : monde après monde, c'est la même saga qui continue, sectionnée par bandeaux Monde I, II, III…",
      'Les parties déjà avancées ouvrent leur registre en cours de route.',
    ],
  },
  {
    version: '2.3.1',
    title: 'Petit correctif de cap',
    items: [
      "Le choix de destination se referme bien une fois l'expédition lancée — il restait affiché à l'écran pendant tout le voyage.",
    ],
  },
  {
    version: '2.3.0',
    title: 'La mer se mérite',
    items: [
      "La flotte ouvre la mer : la côte lointaine exige la pirogue, le grand large la barque à voile — le radeau n'ira pas si loin. Les destinations hors de portée restent visibles, éteintes.",
      'Un bateau au-dessus du minimum requis affronte mieux la mer : le risque de revers diminue avec chaque palier de flotte.',
      "Le tap a une voix : toc de bois sur les ressources, carillon des découvertes, du musée et de l'épave, tintement de pièces au marchandage (si le son est activé).",
    ],
  },
  {
    version: '2.2.0',
    title: 'Tribu dans la poche',
    items: [
      "Tribu est une vraie app : installe-la depuis le navigateur (« Ajouter à l'écran d'accueil ») — elle a son icône, se lance plein écran et fonctionne hors-ligne.",
      "Notifications optionnelles dans le menu : sois prévenu du retour d'expédition quand le jeu est en arrière-plan. Rien n'est envoyé nulle part — tout reste sur ton appareil.",
    ],
  },
  {
    version: '2.1.0',
    title: "L'île a une voix",
    items: [
      "Une ambiance sonore, entièrement synthétisée : le ressac respire, le feu crépite (le brasero aussi, le lampadaire bourdonne), les oiseaux pépient le jour, les grillons stridulent la nuit, la pluie chuinte quand elle tombe.",
      "Dès l'horloge mécanique, la cloche du campanile sonne l'aube et le crépuscule.",
      'Le son est coupé par défaut — active-le dans le menu, la préférence est retenue.',
    ],
  },
  {
    version: '2.0.0',
    title: "L'Exode",
    items: [
      "Le jeu a désormais une fin — et une suite. Les 51 savoirs réunis, l'Exode s'ouvre dans le menu : la tribu embarque vers une île inconnue, nouveau monde, savoirs remis à zéro.",
      "Elle emporte son musée, et gagne une étoile à sa constellation : récolte +8 % par Exode, pour toujours.",
      'La constellation brille dans le menu — chaque étoile est un monde traversé.',
    ],
  },
  {
    version: '1.11.0',
    title: 'Le monde a ses humeurs',
    items: [
      "Des événements rares (toutes les 6 à 13 minutes, en jouant) : une épave s'échoue sur la rive — tape-la pour son histoire —, un troupeau traverse l'île au galop, une éclipse assombrit le plein jour, une aurore ondule certaines nuits, un grand marchand passe avec des échanges légendaires.",
      'Chaque événement raconte un fait vrai : le droit de bris, Pincevent, Thalès et l’éclipse de −585, l’événement de Carrington, les routes de la soie.',
      'Les messages du soir suivent l’époque : feu de camp, brasero, réverbères à gaz, lampadaire électrique.',
    ],
  },
  {
    version: '1.10.0',
    title: 'Cap au large',
    items: [
      "L'expédition a désormais un cap : l'îlot voisin (court et sûr), la côte lointaine (équilibrée) ou le grand large (long, risqué, généreux) — et les destinations se voient à l'horizon.",
      "Au retour, le colon tient un journal de bord : ce qu'il a vu, ce qui a mal tourné.",
      "Il rapporte parfois une relique — figurine d'ivoire, disque de Nebra, mécanisme d'Anticythère… Chacune est un vrai objet de l'archéologie, exposé au musée du village. Tape le musée pour lire leurs histoires.",
    ],
  },
  {
    version: '1.9.0',
    title: "L'essentiel en haut",
    items: [
      "Le bandeau de ressources ne montre plus que ce qui compte maintenant : le savoir, la récolte en cours et les matériaux des découvertes à portée dans l'époque.",
      'Le reste se replie derrière une pastille « +N » — un tap déplie tout le grenier, un autre le referme.',
    ],
  },
  {
    version: '1.8.0',
    title: "L'horizon en poche",
    items: [
      "Un cadran d'horizon sous le menu : le soleil parcourt son arc, cuivré aux heures basses, et la lune prend le relais la nuit. Un tap dit quand la nuit tombe ou quand le jour se lève.",
      "Les étoiles ne descendent plus sur l'eau ni sur l'île quand on incline la caméra : la voûte s'éteint en fondu vers l'horizon.",
    ],
  },
  {
    version: '1.7.2',
    title: "L'eau calme retrouvée",
    items: [
      "Retour à la mer de la 1.6 : l'aplat profond et uniforme, sans taches sombres ni voile laiteux — la houle de maillage de la 1.7.0 créait des artefacts, elle est retirée.",
      'Le chemin de lumière garde son scintillement dérivant ; les vaguelettes et reflets restent.',
    ],
  },
  {
    version: '1.7.1',
    title: 'Des conifères dignes de ce nom',
    items: [
      "Les sapins gardent leur hauteur mais perdent leur volume : houppier en trois couronnes étagées au lieu d'un cône plein, emprise réduite d'un quart.",
      'Le ciel passe entre les étages, les troncs se voient, le village redevient lisible sous la canopée.',
      'Chaque couronne porte son ombre interne — plus sombre au pied, claire à la cime.',
    ],
  },
  {
    version: '1.7.0',
    title: 'Le village vit avec son temps',
    items: [
      "Le campement évolue enfin : dès l'âge du bronze, une maison remplace les tipis — torchis et chaume d'abord, enduit, tuiles et cheminée ensuite. Jarres, caisses et barrières remplacent séchoirs et paravents.",
      "Le feu suit le progrès : feu ouvert aux âges anciens, brasero sur trépied à l'antiquité, et lampadaire électrique dès que l'électricité est découverte — la veillée continue, sans fumée.",
      'Les animaux respectent le bâti : chaque bâtiment a son emprise réelle et les bêtes la contournent au lieu de la traverser.',
      "La mer inspirée de poseidon, en toon : la surface ondule vraiment, rend le ciel au regard rasant, et le chemin de lumière scintille en dérivant.",
    ],
  },
  {
    version: '1.6.0',
    title: 'Le monde à la bonne échelle',
    items: [
      'Audit métrique complet : chaque objet mesuré et recalé sur le colon (1,5 u ≈ 1,75 m).',
      'La forêt domine enfin le camp — sapins portés à ~10 m, le tipi passe sous la canopée.',
      "Les monuments gagnent leur stature : campanile ×4,5, moulin à vent ×5,5, moulin à eau ×2,5, villa et aqueduc agrandis.",
      "La flotte est recalée : pirogue, voilier, caravelle, vapeur, hors-bord et barque marchande à l'échelle.",
      "L'automobile redevient plus longue que le cheval, les moutons retrouvent la taille mouton.",
      'Le smartphone-monolithe cède la place à une antenne relais, vrai repère contemporain.',
    ],
  },
  {
    version: '1.5.1',
    title: 'La mer vivante et le village vrai',
    items: [
      "Le village pousse en hameaux organiques sur toute l'île — fini la couronne géométrique autour du feu.",
      "La lumière se reflète sur l'eau : chemin doré vers le soleil couchant, traînée bleutée sous la lune.",
      'Une houle légère anime la mer, plus marquée par temps couvert.',
      "Les étoiles ne transpercent plus l'île en vue rasante.",
    ],
  },
  {
    version: '1.5.0',
    title: "L'île s'anime",
    items: [
      "La faune suit les époques : cerfs en lisière dès le début (ils fuient le chasseur), moutons avec l'agriculture, poules avec le grenier, chevaux avec le collier d'épaule, mouettes avec la voile. La nuit, tout ce petit monde dort.",
      'Rendu optimisé : les bâtiments fondus dans un mesh unique — le village complet plus la faune tiennent sous le budget mobile.',
    ],
  },
  {
    version: '1.4.2',
    title: 'Grand audit et confort',
    items: [
      "Audit complet des 51 savoirs : dix faits historiques précisés (Barbegal, Galilée, codex, roue…), déblocage vérifié de bout en bout, ateliers retouchés pour la lisibilité.",
      "Les expéditions durent selon l'époque (~90 s au Paléolithique, ~4 min à l'ère contemporaine) et leur coût suit ta production.",
      'Zoom rapproché ×2, ciel de nuit ancré au monde (lune et étoiles défilent quand on orbite).',
      'La feuille de savoir s\'ouvre sur le prochain objectif ; un tap sur une ressource explique son rôle ; toasts lisibles sur mobile.',
    ],
  },
  {
    version: '1.4.1',
    title: 'Expéditions rééquilibrées',
    items: [
      "Le coût d'une expédition suit ta production réelle (~30 s de récolte de nourriture) au lieu d'un barème fixe devenu dérisoire.",
      'Le butin profite en partie du portage : partir reste un vrai choix, jamais une évidence ni un piège.',
    ],
  },
  {
    version: '1.4.0',
    title: "Jusqu'à nos jours",
    items: [
      "Quatre nouvelles époques : Renaissance, ère industrielle, ère moderne et ère contemporaine — vingt savoirs, de la caravelle au smartphone, chacun avec son fait réel et son atelier.",
      "L'expédition évolue encore : caravelle, vapeur à roues, hors-bord.",
      "L'éclairage progresse : réverbères à gaz puis électricité — la nuit finit par ne plus rien coûter.",
      'Outils en acier Bessemer, île encore plus vaste aux derniers âges.',
    ],
  },
  {
    version: '1.3.1',
    title: 'Passage d\'âge rattrapé',
    items: [
      "Les joueurs qui avaient fini l'âge du fer avant la 1.3.0 passent bien à l'Antiquité au chargement.",
    ],
  },
  {
    version: '1.3.0',
    title: 'Deux nouvelles époques',
    items: [
      "L'histoire continue : l'Antiquité (béton romain, moulin à eau, verre soufflé, voies romaines, codex) puis le Moyen Âge (collier d'épaule, assolement triennal, moulin à vent, horloge mécanique, imprimerie) — dix savoirs, dix faits réels, dix ateliers.",
      "L'île grandit encore à chaque époque.",
      'Le temps s\'écoule vraiment téléphone verrouillé : expéditions et récolte avancent pendant toute absence, même courte.',
      'Panneau Nouveautés dans le menu (tu y es).',
    ],
  },
  {
    version: '1.2.0',
    title: 'Le village vivant',
    items: [
      'Chaque savoir pose son atelier dans le village — 21 objets, du billot de taille à la stèle gravée.',
      'Tape un bâtiment : il raconte son histoire.',
      "Les outils du colon suivent la ressource et les âges : épieu, faucille, hache, pic — silex, bronze, fer.",
      "L'expédition part par la mer : radeau, pirogue creusée, puis barque à voile.",
    ],
  },
  {
    version: '1.1.0',
    title: 'Le ciel et la météo',
    items: [
      'Lever et coucher de soleil visibles, lune et étoiles la nuit.',
      'Météo vivante : ciel clair, voilé, couvert, pluie — nuages qui naissent, traversent et se dissolvent.',
      "Vols d'oiseaux qui battent des ailes.",
      "Le temps hors application est enfin crédité au retour, même sans recharger la page.",
    ],
  },
  {
    version: '1.0.0',
    title: 'Tribu',
    items: [
      'Un colon, un feu, et 300 000 ans à traverser : 21 découvertes sur 4 âges, chacune avec un fait historique réel.',
      "Jour et nuit, sommeil, expéditions, barque marchande dès l'âge du bronze, île unique par joueur qui grandit avec les âges.",
    ],
  },
]
