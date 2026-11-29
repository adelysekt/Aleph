/* Module 4 · Mathématiques.
   Identifiants préfixés « ma » (uniques sur toute la plateforme).
   Statuts : etabli · probable · debattu · speculatif. */
window.MODULES = window.MODULES || [];
window.MODULES.push({
  id:'maths', num:'4', ray:'fond', court:'Mathématiques', titre:'Mathématiques', sc:'#2A0E22', ac:'#FF7AC6', prep:'des tablettes d’argile aux théorèmes de Gödel',
  couv:{kick:'Module 4 · Mathématiques', t1:'Pourquoi les mathématiques', t2:'décrivent-elles le monde ?',
    lead:"Compter, démontrer, calculer le changement, apprivoiser le hasard, puis découvrir les limites de la logique : comment les mathématiques se sont construites, et pourquoi elles s'appliquent si bien à la nature."},
  lead:"Le module suit la construction des mathématiques : les nombres et la démonstration, le langage du changement et des formes, le hasard, l'information et le calcul, puis la question de leurs fondements et de leur efficacité. Chaque chapitre distingue ce qui est établi, probable, débattu ou spéculatif.",
  parts:{1:'Nombres et preuves',2:'Le langage du changement et des formes',3:'Hasard, information, calcul',4:'Fondements et limites'},
  chapitres:[
  {id:'ma1',p:1,num:'1.1',titre:"Compter",titreAcc:'et écrire les nombres',
   accroche:"Nous percevons d'un coup d'œil qu'il y a trois pommes, mais pas qu'il y en a vingt-trois. Pour aller au-delà, l'humanité a inventé des encoches, des jetons, des tablettes d'argile, puis une idée d'une puissance inouïe : la valeur de position, et son compagnon tardif, le zéro.",
   chiffres:[{v:'20 000',u:'ans',l:"Âge estimé de l'os d'Ishango, couvert d'encoches groupées, trouvé au Congo en 1950"},{v:'60',u:'',l:"Base du système de calcul babylonien, dont nous gardons les minutes et les secondes"},{v:'1,414213',u:'',l:"Valeur de √2 notée sur la tablette YBC 7289, il y a près de 4 000 ans"},{v:'628',u:'',l:"Année où Brahmagupta énonce les règles du calcul avec zéro comme nombre"}],
   synthese:[
    "Le sens du nombre précède les mots pour le dire. Des nourrissons de quelques mois et de nombreux animaux distinguent un petit nombre d'objets d'un autre, et estiment approximativement les grandes quantités. Des études menées en Amazonie, auprès des Munduruku dont la langue ne compte que jusqu'à cinq environ, montrent qu'on peut comparer de grandes quantités sans mots pour les nommer, mais pas calculer exactement au-delà. Le nombre exact est une invention culturelle, appuyée sur des mots et des signes.",
    "Les plus anciennes traces possibles sont des os entaillés. Le plus célèbre, l'os d'Ishango, découvert en 1950 sur les bords du lac Édouard, a environ 20 000 ans. Ses encoches sont réunies en groupes, dont certains contiennent 11, 13, 17 et 19 traits. Certains y voient une table de nombres premiers ou un calcul en base 12 ; d'autres, un simple décompte ou même un motif décoratif. L'interprétation reste très débattue, et il faut se garder de projeter nos propres idées sur l'objet.",
    "En Mésopotamie, vers 3300 avant notre ère, les comptables d'Uruk passent des jetons d'argile à des signes imprimés sur des tablettes : l'écriture naît en partie de la comptabilité. Les premiers systèmes changent selon ce que l'on compte, grains, bétail ou surfaces. Au début du IIᵉ millénaire, les scribes paléo-babyloniens utilisent pour leurs calculs un système de base 60 à valeur de position : un même signe vaut 1, 60 ou 3 600 selon sa place. Nous en héritons les 60 minutes d'une heure et les 360 degrés du cercle.",
    "La tablette YBC 7289, un exercice d'école datant d'entre 1800 et 1600 avant notre ère, montre un carré et ses diagonales. Sur la diagonale, une valeur de √2 : 1;24,51,10 en base 60, soit 1,41421296, juste à moins d'un millionième près. Le scribe l'a sans doute recopiée d'une table de coefficients. Le système a cependant une faiblesse : sans zéro ni virgule, un même nombre écrit peut valoir 1, 60 ou 1/60, et seul le contexte permet de trancher. Un signe de séparation, une sorte de zéro de position, n'apparaît que vers le IVᵉ siècle avant notre ère.",
    "D'autres civilisations font d'autres choix. Les Égyptiens écrivent les nombres en base 10 en répétant des signes pour les unités, les dizaines, les centaines, et calculent avec des fractions de numérateur 1, comme le montre le papyrus Rhind (vers 1550 avant notre ère). Les Mayas développent un système de base 20 à valeur de position, avec un signe pour le zéro en forme de coquillage. Les Romains, eux, gardent un système additif peu commode pour calculer, qu'on effectue plutôt sur des abaques.",
    "La numération que nous utilisons vient de l'Inde. Elle combine trois idées : dix chiffres, la valeur de position, et un zéro. Le manuscrit de Bakhshali, sur écorce de bouleau, utilise un point comme zéro ; la datation au carbone 14 publiée en 2017 attribue certaines feuilles aux IIIᵉ-IVᵉ siècles, mais des historiens estiment que le texte date plutôt du VIIIᵉ siècle. En 628, l'astronome Brahmagupta franchit un pas décisif : il traite zéro comme un nombre à part entière et donne des règles pour additionner, soustraire et multiplier avec lui.",
    "Vers 825, à Bagdad, Muhammad al-Khwarizmi rédige un traité sur le calcul indien ; sa traduction latine donnera le mot « algorithme », déformation de son nom. En 1202, Leonardo de Pise, dit Fibonacci, fait connaître ces chiffres en Europe dans son Liber abaci, à partir de ce qu'il a appris auprès de marchands en Afrique du Nord. Leur adoption est lente : en 1299, une corporation florentine interdit leur usage dans les livres de comptes, jugés plus faciles à falsifier que les chiffres romains.",
    "La valeur de position transforme le calcul en une suite de gestes simples, ceux que l'on apprend à l'école et que les machines effectuent aujourd'hui en base 2. Elle pose aussi une question philosophique qui traverse tout ce module : les nombres existent-ils indépendamment de nous, ou sont-ils des inventions ? Les preuves archéologiques montrent des cultures qui ont pensé le nombre très différemment ; mais toutes, quand elles calculent juste, obtiennent les mêmes résultats."
   ],
   textes:[
    {p:1,t:"L'os d'Ishango, daté d'environ 20 000 ans, a été découvert près de la Semliki, dans l'actuelle République démocratique du Congo ; sa fonction reste débattue.",ref:"« Decoding the Ishango Bone », arXiv 2504.06412",url:'https://arxiv.org/abs/2504.06412'},
    {p:1,t:"Le mathématicien Olivier Keller met en garde contre la tentation de projeter notre propre conception des nombres sur l'os d'Ishango.",ref:"Wikipédia, « Ishango bone », synthèse des interprétations",url:'https://en.wikipedia.org/wiki/Ishango_bone'},
    {p:3,t:"1;24,51,10 = 1 + 24/60 + 51/3600 + 10/216000, soit 1,41421296 ; la vraie valeur de √2 à neuf chiffres est 1,41421356.",ref:"B. Casselman, université de Colombie-Britannique, « YBC 7289 »",url:'https://personal.math.ubc.ca/~cass/euclid/ybc/analysis.html'},
    {p:3,t:"YBC 7289 est une tablette d'école ronde de la période paléo-babylonienne ; le carré de 1;24,51,10 vaut 1;59,59,59,38,1,40, extrêmement proche de 2.",ref:"Cuneiform Digital Library Initiative, « Square root of two »",url:'https://cdli.ox.ac.uk/wiki/80._square_root_of_two'},
    {p:3,t:"L'élève a probablement recopié la valeur dans une table de constantes ; une procédure itérative de calcul figure sur une autre tablette.",ref:"D. Fowler et E. Robson, « Square root approximations in Old Babylonian mathematics », Historia Mathematica 25 (1998)",url:'https://en.wikipedia.org/wiki/YBC_7289'},
    {p:5,t:"La datation au radiocarbone du manuscrit de Bakhshali donne pour certaines feuilles les IIIᵉ-IVᵉ siècles, pour d'autres les VIIIᵉ et Xᵉ siècles.",ref:"Science Museum, Londres (2017)",url:'https://blog.sciencemuseum.org.uk/illuminating-india-starring-oldest-recorded-origins-zero-bakhshali-manuscript/'},
    {p:5,t:"Des historiens des mathématiques indiennes soutiennent que le texte date de la feuille la plus récente, et que ses zéros fonctionnent déjà comme des nombres, pas seulement comme des marques de position.",ref:"D. Wujastyk, T. Hayashi, A. Keller, C. Montelle, K. Plofker, History of Science in South Asia (2017)",url:'https://journals.library.ualberta.ca/hssa/index.php/hssa/article/view/22'},
    {p:5,t:"Le Brahmasphutasiddhanta de Brahmagupta, en 628, est le premier texte à traiter zéro comme un nombre.",ref:"National Geographic (2017), d'après M. du Sautoy",url:'https://www.nationalgeographic.com/history/article/origin-zero-bakhshali-manuscript-video-spd'}
   ],
   figs:['ma1-ishango','ma1-ybc','ma1-systems','ma1-zero'],
   sim:'bases',
   formules:[{f:'1;24,51,10 = 1 + 24/60 + 51/60² + 10/60³',d:"Écriture babylonienne en base 60 : chaque position vaut soixante fois moins que la précédente. Le point-virgule, ajouté par les historiens, n'existait pas sur les tablettes."},{f:'2 027 = 2 × 10³ + 0 × 10² + 2 × 10 + 7',d:"Valeur de position en base 10 : le zéro indique qu'il n'y a pas de centaines. Sans lui, 2 027 et 227 s'écriraient pareil."},{f:'13 = 1101₂ = 1 × 8 + 1 × 4 + 0 × 2 + 1',d:"La même idée en base 2, celle des ordinateurs : seuls les chiffres 0 et 1 sont nécessaires."}],
   experiences:[
    {y:'≈ −20 000',t:'Os d\'Ishango',d:"Des encoches groupées, au sens débattu.",ref:'Institut royal des sciences naturelles de Belgique',url:'https://arxiv.org/abs/2504.06412'},
    {y:'≈ −3300',t:'Uruk',d:"Des signes numériques sur tablettes d'argile pour la comptabilité.",ref:'Archéologie mésopotamienne',url:'https://cdli.ox.ac.uk/wiki/80._square_root_of_two'},
    {y:'≈ −1700',t:'YBC 7289',d:"√2 à moins d'un millionième près, en base 60.",ref:'Yale Babylonian Collection',url:'https://personal.math.ubc.ca/~cass/euclid/ybc/analysis.html'},
    {y:'628',t:'Brahmagupta',d:"Zéro devient un nombre.",ref:'Brahmasphutasiddhanta',url:'https://www.nationalgeographic.com/history/article/origin-zero-bakhshali-manuscript-video-spd'},
    {y:'≈ 825',t:'Al-Khwarizmi',d:"Le calcul indien à Bagdad.",ref:'Traité sur le calcul indien',url:'https://www.glam.ox.ac.uk/node/218481'},
    {y:'1202',t:'Fibonacci',d:"Les chiffres indo-arabes en Europe.",ref:'Liber abaci',url:'https://www.glam.ox.ac.uk/node/218481'}
   ],
   debats:[
    {t:"L'os d'Ishango témoigne-t-il de connaissances mathématiques ?",statut:'debattu',d:"Pour certains, ses groupes d'encoches révèlent des nombres premiers ou une base 12 ; pour d'autres, ce sont des marques de décompte ou de décor. L'état de l'objet et les difficultés de datation rendent toute conclusion fragile."},
    {t:"Le manuscrit de Bakhshali contient-il le plus ancien zéro écrit ?",statut:'debattu',d:"La datation de 2017 a été contestée par des spécialistes, qui estiment que le texte est plus récent que ses plus anciennes feuilles. Le rôle central de l'Inde dans l'invention du zéro comme nombre n'est pas en cause."},
    {t:"Les nombres sont-ils découverts ou inventés ?",statut:'debattu',d:"Les platoniciens y voient des réalités indépendantes de nous, les formalistes et les constructivistes des constructions humaines. La question est reprise au chapitre 4.3 et dans la grande question consacrée aux mathématiques."}
   ],
   notions:[
    {t:'Sens du nombre',d:"Capacité, partagée avec de nombreux animaux, à estimer approximativement des quantités sans les compter."},
    {t:'Numération additive',d:"Système où la valeur d'un nombre est la somme de ses signes, comme chez les Égyptiens ou les Romains."},
    {t:'Valeur de position',d:"Principe selon lequel la valeur d'un chiffre dépend de sa place dans l'écriture du nombre."},
    {t:'Base',d:"Nombre d'unités d'un rang nécessaires pour former une unité du rang suivant : 10, 60, 20 ou 2."},
    {t:'Zéro de position',d:"Signe qui marque une place vide dans l'écriture d'un nombre."},
    {t:'Zéro comme nombre',d:"Zéro considéré comme un nombre avec lequel on calcule, introduit en Inde au VIIᵉ siècle."},
    {t:'Algorithme',d:"Suite finie d'opérations permettant de résoudre un problème ; le mot vient du nom d'al-Khwarizmi."}
   ],
   auteurs:[
    {a:'Brahmagupta (vers 598-668)',d:"Énonce en 628 les règles du calcul avec zéro et les nombres négatifs."},
    {a:'Muhammad al-Khwarizmi (vers 780-850)',d:"Diffuse le calcul indien dans le monde arabe ; son nom donne « algorithme »."},
    {a:'Leonardo de Pise, dit Fibonacci (vers 1170-1250)',d:"Introduit les chiffres indo-arabes en Europe avec le Liber abaci (1202)."},
    {a:'Eleanor Robson (née en 1969)',d:"Historienne des mathématiques mésopotamiennes, spécialiste des tablettes d'école."},
    {a:'Stanislas Dehaene (né en 1965)',d:"Neuroscientifique, étudie le sens du nombre chez l'enfant et dans différentes cultures."}
   ],
   etrange:"Une tablette d'école vieille de près de 4 000 ans donne √2 avec six décimales justes. Il faudra attendre les Grecs pour qu'on démontre que ce nombre ne peut jamais s'écrire exactement comme une fraction, quelle que soit la base.",
   retenir:["Le sens approximatif du nombre est inné ; le nombre exact repose sur des mots et des signes.","Les Babyloniens calculent en base 60 avec la valeur de position, dès le début du IIᵉ millénaire avant notre ère.","Égyptiens, Mayas et Romains font d'autres choix de bases et de notations.","La numération indienne réunit dix chiffres, la valeur de position et le zéro, traité comme un nombre en 628.","Elle passe en Europe par le monde arabe, avec al-Khwarizmi puis Fibonacci."],
   quiz:[
    {q:"Que montrent les études sur les peuples qui n'ont que quelques mots de nombre ?",c:["Qu'ils ne perçoivent pas les quantités","Qu'ils comparent bien les quantités approximatives, mais pas les grands nombres exacts","Qu'ils comptent en base 60","Qu'ils n'ont pas de mémoire"],r:1,e:"Le sens approximatif du nombre est universel ; le calcul exact sur de grands nombres s'appuie sur un vocabulaire et des symboles."},
    {q:"Qu'est-ce que la valeur de position ?",c:["Écrire les nombres en lettres","La valeur d'un chiffre dépend de sa place dans le nombre","Additionner des signes répétés","Compter sur ses doigts"],r:1,e:"Dans 222, chaque 2 vaut 200, 20 ou 2 selon sa place. Les Babyloniens l'utilisaient déjà, en base 60."},
    {q:"Que nous ont laissé les Babyloniens dans la vie courante ?",c:["Le système métrique","Les 60 minutes d'une heure et les 360 degrés du cercle","Les chiffres romains","Le zéro"],r:1,e:"La base 60 a survécu dans la mesure du temps et des angles."},
    {q:"Quelle faiblesse avait la numération babylonienne ?",c:["Elle ne permettait pas d'écrire de grands nombres","Sans zéro ni virgule, un même signe pouvait valoir 1, 60 ou 1/60","Elle n'avait pas de valeur de position","Elle était en base 10"],r:1,e:"Le contexte permettait de lever l'ambiguïté ; un signe de séparation n'apparaît que tardivement."},
    {q:"Quel pas franchit Brahmagupta en 628 ?",c:["Il invente la base 10","Il traite zéro comme un nombre et donne des règles de calcul avec lui","Il invente l'algorithme","Il démontre l'irrationalité de √2"],r:1,e:"Le zéro passe du statut de place vide à celui de nombre, avec lequel on additionne, soustrait et multiplie."},
    {q:"D'où vient le mot « algorithme » ?",c:["Du grec « algos »","Du nom du savant de Bagdad al-Khwarizmi","Du latin « algere »","Du sanskrit"],r:1,e:"La traduction latine de son traité sur le calcul indien a transformé son nom en « algorismus »."}
   ],
   plus:[
    {k:'Source',t:'YBC 7289 : analyse de la tablette',s:'B. Casselman, université de Colombie-Britannique',url:'https://personal.math.ubc.ca/~cass/euclid/ybc/analysis.html'},
    {k:'Article',t:"The Bakhshālī Manuscript: A Response to the Bodleian Library's Radiocarbon Dating",s:'History of Science in South Asia (2017)',url:'https://journals.library.ualberta.ca/hssa/index.php/hssa/article/view/22'},
    {k:'Institution',t:'Cuneiform Digital Library Initiative',s:'Base de données des tablettes cunéiformes',url:'https://cdli.ox.ac.uk/wiki/80._square_root_of_two'},
    {k:'Lien',t:'La démonstration',s:'Voir le chapitre 1.2'},
    {k:'Lien',t:'Les mathématiques sont-elles inventées ou découvertes ?',s:'Grande question (à venir)'}
   ]},
  {id:'ma2',p:1,num:'1.2',titre:"Démontrer",titreAcc:'la naissance de la preuve',
   accroche:"Les Babyloniens savaient calculer √2 avec six décimales. Les Grecs ont fait autre chose : ils ont prouvé qu'aucune fraction ne vaut exactement √2. Avec la démonstration, une vérité ne dépend plus de l'autorité ni de la mesure, mais d'un enchaînement que chacun peut vérifier.",
   chiffres:[{v:'13',u:'livres',l:"Dans les Éléments d'Euclide, rédigés vers 300 avant notre ère"},{v:'465',u:'',l:"Propositions démontrées à partir de 23 définitions, 5 postulats et 5 notions communes"},{v:'888',u:'',l:"Date du plus ancien manuscrit complet des Éléments, conservé à Oxford"},{v:'∞',u:'',l:"Les nombres premiers sont en nombre infini : Éléments, livre IX, proposition 20"}],
   synthese:[
    "Le théorème que nous appelons « de Pythagore » était utilisé bien avant lui. La tablette babylonienne Plimpton 322, vers 1800 avant notre ère, contient des colonnes de nombres liés à des triangles rectangles, comme le triplet (12 709, 13 500, 18 541), trop grand pour avoir été trouvé par tâtonnement. Sa fonction exacte reste discutée : liste de triplets, exercice d'école ou table proto-trigonométrique. Les scribes connaissaient la règle et savaient l'appliquer ; aucun texte ne montre qu'ils cherchaient à la prouver en général.",
    "En Grèce, aux VIᵉ et Vᵉ siècles avant notre ère, la géométrie devient un discours argumenté. La tradition attribue à Thalès et à Pythagore les premières démonstrations, mais nous ne possédons aucun de leurs écrits, et les récits à leur sujet datent de plusieurs siècles plus tard. Ce qui est sûr, c'est qu'au IVᵉ siècle, chez Platon et Aristote, la démonstration est devenue l'idéal du savoir : partir de principes admis et en tirer, par des étapes nécessaires, des conclusions que personne ne peut contester.",
    "La découverte de l'incommensurable en donne l'exemple le plus frappant. Le côté et la diagonale d'un carré n'ont aucune commune mesure : on ne peut trouver aucune unité, si petite soit-elle, qui tienne un nombre entier de fois dans l'un et dans l'autre. Aristote mentionne la preuve, par l'absurde : si la diagonale était commensurable au côté, un même nombre serait à la fois pair et impair. La légende d'Hippase, pythagoricien noyé pour avoir divulgué ce secret, n'a pas de fondement historique solide.",
    "Ce raisonnement change le statut de la connaissance. Aucune mesure, aussi fine soit-elle, ne pourra jamais montrer que √2 n'est pas une fraction : seule une preuve le peut. Selon le Théétète de Platon, Théodore de Cyrène montrait ensuite l'irrationalité de √3, √5 et des racines suivantes jusqu'à √17. Les Grecs en tirent une prudence durable : ils traitent les grandeurs géométriques et les nombres entiers séparément, avec la théorie des proportions d'Eudoxe pour les relier.",
    "Vers 300 avant notre ère, Euclide rassemble ce savoir dans les Éléments. Il s'agit en grande partie d'une compilation de résultats antérieurs, dus notamment à Eudoxe et à Théétète, mais l'organisation est nouvelle. Le livre I s'ouvre sur 23 définitions (« le point est ce qui n'a pas de partie »), 5 postulats et 5 notions communes ; tout le reste, 465 propositions en 13 livres, en découle pas à pas. Les livres VII à IX traitent des nombres, et le livre IX démontre que les nombres premiers sont en nombre infini.",
    "Le cinquième postulat, celui des parallèles, se distingue des autres par sa complexité. Pendant deux mille ans, des mathématiciens grecs, arabes et européens ont tenté de le démontrer à partir des quatre premiers. Ces échecs ont fini par révéler, au XIXᵉ siècle, qu'on peut le remplacer par un autre et obtenir des géométries tout aussi cohérentes : ce sera l'objet du chapitre 2.2. Le choix des axiomes n'est donc pas dicté par l'évidence ; il définit un monde possible, dont on explore ensuite les conséquences.",
    "Les Éléments ont été copiés, traduits et commentés pendant plus de deux millénaires. Un fragment de papyrus trouvé à Oxyrhynchus, en Égypte, daté des années 75 à 125, en conserve un énoncé avec sa figure. Le plus ancien manuscrit complet, copié à Constantinople en 888, est conservé à la bibliothèque Bodléienne d'Oxford. Traduit en arabe au IXᵉ siècle puis en latin au XIIᵉ, le texte a servi de manuel jusqu'au XXᵉ siècle. Il a aussi des failles, que David Hilbert corrige en 1899 en refondant la géométrie sur une vingtaine d'axiomes.",
    "La démonstration a été inventée au moins une fois, en Grèce ; d'autres traditions, chinoise et indienne notamment, ont produit des justifications et des raisonnements rigoureux sous d'autres formes. Elle reste aujourd'hui le critère qui distingue les mathématiques des sciences expérimentales : un théorème démontré ne sera jamais réfuté par une observation, alors que toute loi physique peut l'être. C'est précisément ce qui rend mystérieuse leur efficacité dans la description du monde, question qui ouvrira la dernière partie du module."
   ],
   textes:[
    {p:1,t:"Chaque ligne de Plimpton 322 se rapporte à un triplet pythagoricien ; certains sont si grands qu'ils supposent une méthode systématique, comme (12709, 13500, 18541).",ref:"Wikipédia, « Plimpton 322 », d'après Neugebauer et Sachs (1945)",url:'https://en.wikipedia.org/wiki/Plimpton_322'},
    {p:1,t:"Pour Eleanor Robson, Plimpton 322 est plutôt un outil d'enseignement ; pour Mansfield et Wildberger (2017), une table proto-trigonométrique.",ref:"Smithsonian Magazine (2017)",url:'https://www.smithsonianmag.com/smart-news/origins-trigonometry-may-lie-ancient-tablet-180964640/'},
    {p:3,t:"La diagonale est incommensurable au côté, car les nombres impairs seraient égaux aux pairs si on la supposait commensurable.",ref:"Aristote, Premiers Analytiques I, 23, 41a (trad. anglaise citée par L. Corry, université de Tel-Aviv)",url:'https://www.tau.ac.il/~corry/Narrative/notes/aristo.html'},
    {p:3,t:"Une preuve complète du même type figure dans la proposition ajoutée à la fin du livre X des Éléments, ce qui montre qu'elle est ancienne.",ref:"Wikipédia, « Hippasus »",url:'https://en.wikipedia.org/wiki/Hippasus'},
    {p:5,t:"Le livre I commence par 23 définitions, suivies de cinq postulats et de cinq notions communes, fondement de tout ce qui suit.",ref:"Britannica, « Euclid »",url:'https://britannica.com/biography/Euclid-Greek-mathematician'},
    {p:5,t:"Les 13 livres des Éléments réunissent 465 propositions : géométrie plane (I-VI), arithmétique (VII-X), géométrie dans l'espace (XI-XIII).",ref:"R. Gardner, East Tennessee State University, d'après H. Eves",url:'https://faculty.etsu.edu/gardnerr/3040/Notes-Eves6/Eves6-5-4.pdf'},
    {p:7,t:"Le papyrus d'Oxyrhynchus contient l'énoncé de la proposition 5 du livre II ; Eric Turner le date d'entre 75 et 125.",ref:"B. Casselman, université de Colombie-Britannique",url:'https://personal.math.ubc.ca/~cass/Euclid/papyrus'},
    {p:7,t:"Le manuscrit D'Orville 301, achevé en septembre 888 par le scribe Stéphanos, est le plus ancien manuscrit daté d'un auteur grec classique.",ref:"Bodleian Library, notice du manuscrit",url:'https://iiif.biblissima.fr/collections/manifest/fde6e87173c047bddfc2c84dc1b6747ec1133763'}
   ],
   figs:['ma2-pyth','ma2-irr','ma2-post','ma2-primes'],
   sim:'anthyph',
   formules:[{f:'a² + b² = c²',d:"Dans un triangle rectangle, le carré de l'hypoténuse égale la somme des carrés des deux autres côtés. Connu à Babylone, démontré en général chez Euclide (I, 47)."},{f:'√2 = p/q  ⟹  p² = 2q²',d:"Point de départ de la preuve par l'absurde : on suppose la fraction irréductible, et on montre que p et q seraient tous deux pairs, ce qui est contradictoire."},{f:'N = p₁ × p₂ × … × pₙ + 1',d:"Preuve d'Euclide : ce nombre n'est divisible par aucun des premiers de la liste, donc la liste n'était pas complète. Il y a toujours un premier de plus."}],
   experiences:[
    {y:'≈ −1800',t:'Plimpton 322',d:"Des triplets pythagoriciens sur une tablette babylonienne.",ref:'Columbia University',url:'https://en.wikipedia.org/wiki/Plimpton_322'},
    {y:'≈ −430',t:'L\'incommensurable',d:"Le côté et la diagonale du carré n'ont pas de commune mesure.",ref:'Tradition pythagoricienne',url:'https://en.wikipedia.org/wiki/Hippasus'},
    {y:'≈ −400',t:'Théodore',d:"Irrationalité des racines de 3 à 17.",ref:'Platon, Théétète',url:'https://en.wikipedia.org/wiki/Hippasus'},
    {y:'≈ −300',t:'Les Éléments',d:"Euclide organise la géométrie en système déductif.",ref:'Euclide',url:'https://britannica.com/biography/Euclid-Greek-mathematician'},
    {y:'888',t:'Manuscrit D\'Orville',d:"Le plus ancien exemplaire complet.",ref:'Bodleian Library',url:'https://iiif.biblissima.fr/collections/manifest/fde6e87173c047bddfc2c84dc1b6747ec1133763'},
    {y:'1899',t:'Hilbert',d:"Une axiomatique complète de la géométrie.",ref:'Grundlagen der Geometrie',url:'https://archive.lib.msu.edu/crcmath/math/math/e/e064.htm'}
   ],
   debats:[
    {t:"Les Babyloniens démontraient-ils ?",statut:'debattu',d:"Leurs procédures supposent une compréhension générale des problèmes, mais leurs textes ne présentent pas de preuves au sens grec. Certains historiens y voient des justifications implicites, d'autres seulement des recettes."},
    {t:"Qui a découvert l'incommensurable, et comment ?",statut:'debattu',d:"La découverte est attribuée aux pythagoriciens du Vᵉ siècle, sans certitude. On discute de la méthode originale : preuve par le pair et l'impair, ou procédé géométrique de soustractions successives sans fin (l'anthyphérèse)."},
    {t:"Les Éléments sont-ils une œuvre originale ?",statut:'probable',d:"Les historiens s'accordent à y voir une compilation de travaux antérieurs, remarquable surtout par son organisation déductive. Le texte que nous lisons a aussi été retouché par des éditeurs ultérieurs, comme Théon d'Alexandrie."},
    {t:"Le théorème de Pythagore est-il dû à Pythagore ?",statut:'etabli',d:"Non : la règle était connue et utilisée en Mésopotamie plus de mille ans avant lui. Aucune source contemporaine ne lui attribue de démonstration."}
   ],
   notions:[
    {t:'Démonstration',d:"Enchaînement d'étapes logiques qui établit une proposition à partir d'axiomes et de résultats déjà démontrés."},
    {t:'Axiome',d:"Énoncé admis sans démonstration, qui sert de point de départ à une théorie ; Euclide distingue postulats et notions communes."},
    {t:'Postulat des parallèles',d:"Cinquième postulat d'Euclide : par un point extérieur à une droite passe une seule parallèle (forme de Playfair)."},
    {t:'Théorème',d:"Proposition démontrée à l'intérieur d'une théorie."},
    {t:'Raisonnement par l\'absurde',d:"Méthode qui suppose le contraire de ce qu'on veut prouver et en déduit une contradiction."},
    {t:'Incommensurable',d:"Se dit de deux grandeurs qui n'ont aucune unité commune ; leur rapport est un nombre irrationnel."},
    {t:'Nombre irrationnel',d:"Nombre qui ne peut s'écrire comme le quotient de deux entiers, comme √2 ou π."},
    {t:'Nombre premier',d:"Entier supérieur à 1 qui n'a pas d'autre diviseur que 1 et lui-même."},
    {t:'Triplet pythagoricien',d:"Trois entiers a, b, c tels que a² + b² = c², comme (3, 4, 5)."}
   ],
   auteurs:[
    {a:'Pythagore (vers 570-495 av. J.-C.)',d:"Fondateur d'une école philosophique et religieuse ; sa contribution mathématique personnelle est incertaine."},
    {a:'Théodore de Cyrène (Vᵉ siècle av. J.-C.)',d:"Selon Platon, démontre l'irrationalité de √3 à √17."},
    {a:'Eudoxe de Cnide (vers 408-355 av. J.-C.)',d:"Crée la théorie des proportions qui permet de traiter les grandeurs incommensurables."},
    {a:'Aristote (384-322 av. J.-C.)',d:"Théorise la démonstration et mentionne la preuve de l'incommensurabilité de la diagonale."},
    {a:'Euclide (vers 300 av. J.-C.)',d:"Auteur des Éléments, modèle de l'exposé déductif pendant deux millénaires."},
    {a:'David Hilbert (1862-1943)',d:"Refonde la géométrie sur une axiomatique complète en 1899."}
   ],
   etrange:"La preuve de l'irrationalité de √2 tient en quelques lignes et n'a pas pris une ride en vingt-cinq siècles. Aucune théorie physique de l'Antiquité ne peut en dire autant : un théorème démontré ne vieillit pas, il peut seulement devenir un cas particulier d'un résultat plus général.",
   retenir:["La règle de Pythagore était connue à Babylone ; les Grecs en ont fait un théorème démontré.","L'incommensurabilité du côté et de la diagonale ne peut être établie que par une preuve, pas par la mesure.","Les Éléments d'Euclide déduisent 465 propositions de quelques définitions, postulats et notions communes.","Les nombres premiers sont en nombre infini (Euclide, IX, 20).","Le cinquième postulat, indémontrable, ouvrira la voie aux géométries non euclidiennes."],
   quiz:[
    {q:"Que savaient faire les Babyloniens avec la règle de Pythagore ?",c:["Rien, elle leur était inconnue","L'utiliser et produire de grands triplets, sans preuve générale connue","La démontrer comme Euclide","L'appliquer seulement au triangle 3-4-5"],r:1,e:"Plimpton 322 contient des triplets très grands, signe d'une méthode, mais aucun texte ne présente de démonstration générale."},
    {q:"Pourquoi aucune mesure ne peut-elle prouver que √2 est irrationnel ?",c:["Parce que les règles anciennes étaient imprécises","Parce qu'une mesure finie est toujours compatible avec une fraction assez fine","Parce que √2 change selon la base","Parce que la diagonale n'existe pas"],r:1,e:"Quelle que soit la précision, une fraction peut toujours approcher la valeur mesurée. Seule une démonstration exclut toute fraction exacte."},
    {q:"Sur quelle contradiction repose la preuve rapportée par Aristote ?",c:["Un nombre serait à la fois positif et négatif","Un même nombre serait à la fois pair et impair","Le carré aurait cinq côtés","La diagonale serait plus courte que le côté"],r:1,e:"En supposant la fraction p/q irréductible, on montre que p et q sont pairs tous les deux, ce qui contredit l'hypothèse."},
    {q:"Comment Euclide prouve-t-il qu'il y a une infinité de nombres premiers ?",c:["En les énumérant tous","En montrant que le produit d'une liste finie de premiers, plus 1, oblige à trouver un premier absent de la liste","En mesurant leur écart","Par une expérience"],r:1,e:"Ce nombre n'est divisible par aucun premier de la liste : un premier manquait donc forcément."},
    {q:"Qu'a révélé l'échec des tentatives de démonstration du cinquième postulat ?",c:["Que la géométrie d'Euclide est fausse","Qu'on peut le remplacer par un autre et obtenir des géométries cohérentes","Que le postulat est une notion commune","Qu'il découle des quatre autres"],r:1,e:"Au XIXᵉ siècle naissent les géométries non euclidiennes : les axiomes définissent un cadre, ils ne s'imposent pas par l'évidence."},
    {q:"Qu'est-ce qui distingue un théorème d'une loi physique ?",c:["Un théorème est plus ancien","Un théorème démontré ne peut pas être réfuté par une observation","Une loi physique ne s'écrit pas en équations","Il n'y a aucune différence"],r:1,e:"Une loi physique peut toujours être contredite par une expérience ; un théorème dépend seulement de ses axiomes et de la logique."}
   ],
   plus:[
    {k:'Source',t:"Euclid's Elements, édition interactive",s:'D. E. Joyce, Clark University',url:'https://mathcs.clarku.edu/~djoyce/java/elements/elements.html'},
    {k:'Source',t:"Le papyrus d'Oxyrhynchus",s:'B. Casselman, université de Colombie-Britannique',url:'https://personal.math.ubc.ca/~cass/Euclid/papyrus'},
    {k:'Article',t:"Plimpton 322 is Babylonian exact sexagesimal trigonometry",s:'D. Mansfield et N. Wildberger, Historia Mathematica (2017)',url:'https://www.smithsonianmag.com/smart-news/origins-trigonometry-may-lie-ancient-tablet-180964640/'},
    {k:'Lien',t:'Les géométries non euclidiennes',s:'Voir le chapitre 2.2'},
    {k:'Lien',t:'Gödel et les limites de la démonstration',s:'Voir le chapitre 4.2'}
   ]},
  {id:'ma3',p:1,num:'1.3',titre:"Les nombres",titreAcc:'inattendus',
   accroche:"Négatifs, irrationnels, imaginaires : chaque nouvelle espèce de nombre a d'abord été jugée absurde, puis tolérée parce qu'elle donnait des résultats justes, et enfin rendue légitime par une construction rigoureuse. Les nombres « imaginaires » écrivent aujourd'hui la physique quantique.",
   chiffres:[{v:'rouge',u:'/ noir',l:"Couleurs des baguettes chinoises pour les nombres positifs et négatifs, dans les Neuf Chapitres"},{v:'1545',u:'',l:"Cardano publie l'Ars magna, où surgissent des racines de nombres négatifs"},{v:'i² = −1',u:'',l:"Notation i introduite par Euler à la fin du XVIIIᵉ siècle"},{v:'1806',u:'',l:"Argand représente les nombres complexes comme des points du plan"}],
   synthese:[
    "Les entiers naturels servent à compter ; chaque extension de la notion de nombre répond à une opération qui, sans elle, serait impossible. Soustraire 5 de 3 demande les négatifs ; diviser 1 par 3, les fractions ; prendre la racine de 2, les irrationnels ; prendre la racine de −1, les nombres complexes. À chaque étape, les anciennes règles de calcul doivent continuer de valoir, et c'est cette exigence qui guide la construction.",
    "Les nombres négatifs apparaissent en Chine. Les Neuf Chapitres sur l'art mathématique, compilés sur plusieurs siècles et achevés au début de notre ère, les utilisent pour résoudre des systèmes d'équations : sur la planche à calcul, des baguettes rouges représentent les quantités positives, des noires les négatives, avec des règles pour les combiner. En Inde, Brahmagupta énonce en 628 les règles des signes, qu'il illustre par des biens et des dettes.",
    "L'Europe les accepte beaucoup plus lentement. Au XVIᵉ siècle encore, Cardano parle de solutions « fausses » ; comme il refuse les coefficients négatifs, il doit traiter treize cas distincts d'équations du troisième degré au lieu d'un seul. Au XVIIᵉ siècle, John Wallis leur donne un sens en les plaçant à gauche du zéro sur une droite graduée. Il faudra encore deux siècles pour que leur statut soit pleinement admis.",
    "Les nombres imaginaires naissent d'un paradoxe. L'Ars magna de Cardano, en 1545, publie la formule de résolution des équations du troisième degré, trouvée par del Ferro puis Tartaglia. Elle fait parfois apparaître des racines carrées de nombres négatifs alors que l'équation a des solutions bien réelles. En 1572, Rafael Bombelli prend le parti de calculer avec ces quantités comme si elles étaient des nombres : pour l'équation x³ = 15x + 4, la formule donne une expression contenant √−121, et Bombelli montre qu'elle vaut exactement 4.",
    "Le passage par l'impossible conduit donc à une solution vraie. Descartes, en 1637, appelle ces quantités « imaginaires », un terme alors péjoratif. Au XVIIIᵉ siècle, Euler s'en sert couramment, introduit la notation i pour √−1 et établit la relation entre exponentielle et trigonométrie, d'où l'on tire e^(iπ) + 1 = 0. Leur nature reste pourtant obscure : sont-ce des nombres, ou de simples artifices de calcul ?",
    "La réponse vient de la géométrie. Caspar Wessel en 1797, Jean-Robert Argand en 1806, puis Gauss en 1831 représentent un nombre complexe a + ib comme un point du plan, ou une flèche partant de l'origine. Multiplier par i revient alors à tourner d'un quart de tour : deux quarts de tour font un demi-tour, ce qui explique i² = −1. En 1799, Gauss avait démontré que toute équation polynomiale a ses solutions parmi les complexes : avec eux, l'algèbre est enfin complète.",
    "L'histoire continue avec Hamilton, qui cherche en 1843 des nombres à trois dimensions et trouve des nombres à quatre composantes, les quaternions, dont la multiplication n'est plus commutative. Au XIXᵉ siècle, Dedekind et Cantor construisent les nombres réels eux-mêmes à partir des rationnels, et le statut des irrationnels, ouvert depuis les Grecs, est enfin établi sur des bases logiques.",
    "Les complexes, inventés pour résoudre des équations, se sont révélés indispensables pour décrire la nature : ondes, circuits électriques, et surtout mécanique quantique, dont l'équation fondamentale contient i et dont les amplitudes sont des nombres complexes (module 1). Cette histoire illustre une question centrale du module : des objets créés pour la cohérence interne des mathématiques trouvent ensuite, sans qu'on l'ait cherché, une place dans la physique."
   ],
   textes:[
    {p:2,t:"Dans les Neuf Chapitres, les nombres négatifs servent à résoudre des systèmes ; des baguettes rouges notent les coefficients positifs, des noires les négatifs.",ref:"M. Starbird, université du Texas, « History of negative numbers »",url:'https://web.ma.utexas.edu/users/mks/326K/Negnos.html'},
    {p:2,t:"Les Neuf Chapitres ont été composés par plusieurs générations de lettrés, leur dernière couche datant du IIᵉ siècle de notre ère.",ref:"Wikipédia, « The Nine Chapters on the Mathematical Art »",url:'https://www.wikipedia.com/wiki/Jiuzhang_suanshu'},
    {p:3,t:"Parce qu'il refusait les coefficients négatifs, Cardano devait considérer treize équations du troisième degré différentes.",ref:"Britannica, « Cardano and the solving of cubic and quartic equations »",url:'https://www.britannica.com/topic/algebra/Cardano-and-the-solving-of-cubic-and-quartic-equations'},
    {p:4,t:"Cardano montre que 10 peut se partager en deux parties dont le produit vaut 40 : 5 + √−15 et 5 − √−15.",ref:"Britannica, ibid.",url:'https://www.britannica.com/topic/algebra/Cardano-and-the-solving-of-cubic-and-quartic-equations'},
    {p:4,t:"Bombelli donne un nom particulier aux racines carrées de nombres négatifs et les traite avec des règles cohérentes, dans son Algebra de 1572.",ref:"Wikipédia, « Rafael Bombelli »",url:'https://en.wikipedia.com/wiki/Rafael_Bombelli'},
    {p:6,t:"Le plan complexe est créé indépendamment par Wessel (1797), Argand (1806) et Gauss (1831).",ref:"A. Bakker et al., « The Origins of Complex Geometry in the 19th Century », arXiv 1504.04405",url:'https://arxiv.org/pdf/1504.04405'},
    {p:5,t:"Euler introduit la notation i et visualise les complexes par des coordonnées, sans leur donner de fondement satisfaisant.",ref:"C. Merino, « A short history of complex numbers » (2006)",url:'https://math.mit.edu/~dunkel/Teach/18.04_2019S/historic/Merino_2006.pdf'}
   ],
   figs:['ma3-ladder','ma3-bombelli','ma3-plane','ma3-frise'],
   sim:'complexes',
   formules:[{f:'(−a) × (−b) = a × b',d:"La règle des signes : la seule compatible avec la distributivité, qu'on veut conserver quand on étend les nombres."},{f:'∛(2 + √−121) + ∛(2 − √−121) = 4',d:"Le calcul de Bombelli pour x³ = 15x + 4 : (2 + i)³ = 2 + 11i, et les parties imaginaires s'annulent."},{f:'i² = −1   et   e^(iθ) = cos θ + i sin θ',d:"Multiplier par i, c'est tourner d'un quart de tour ; multiplier par e^(iθ), tourner d'un angle θ. Pour θ = π, on obtient e^(iπ) = −1."}],
   experiences:[
    {y:'≈ 100',t:'Neuf Chapitres',d:"Baguettes rouges et noires pour les signes.",ref:'Chine, dynastie Han',url:'https://web.ma.utexas.edu/users/mks/326K/Negnos.html'},
    {y:'628',t:'Brahmagupta',d:"Règles des signes : biens et dettes.",ref:'Brahmasphutasiddhanta',url:'https://web.ma.utexas.edu/users/mks/326K/Negnos.html'},
    {y:'1545',t:'Cardano',d:"Des racines de négatifs dans les calculs.",ref:'Ars magna',url:'https://www.britannica.com/topic/algebra/Cardano-and-the-solving-of-cubic-and-quartic-equations'},
    {y:'1572',t:'Bombelli',d:"Des règles pour calculer avec √−1.",ref:"L'Algebra",url:'https://en.wikipedia.com/wiki/Rafael_Bombelli'},
    {y:'1806',t:'Argand',d:"Les complexes comme points du plan.",ref:'Essai sur une manière de représenter les quantités imaginaires',url:'https://arxiv.org/pdf/1504.04405'},
    {y:'1843',t:'Hamilton',d:"Les quaternions, non commutatifs.",ref:'Royal Irish Academy',url:'https://arxiv.org/pdf/1504.04405'}
   ],
   debats:[
    {t:"Les nombres complexes existent-ils au même titre que les entiers ?",statut:'debattu',d:"Pour un réaliste, ce sont des objets mathématiques aussi réels que les entiers ; pour d'autres, des constructions commodes. La question rejoint celle du statut de tous les objets mathématiques (chapitre 4.3)."},
    {t:"La mécanique quantique a-t-elle besoin des nombres complexes ?",statut:'probable',d:"On peut réécrire la théorie avec des paires de nombres réels, mais des travaux récents (Renou et al., 2021, puis des expériences) indiquent qu'une version strictement réelle de la théorie quantique standard ferait des prédictions différentes dans certaines situations en réseau."},
    {t:"Pourquoi les négatifs ont-ils été acceptés si tard en Europe ?",statut:'probable',d:"La tradition grecque liait le nombre à la grandeur géométrique : une longueur ou une aire ne peut pas être négative. La Chine et l'Inde, où le calcul était plus algébrique et commercial, les ont admis bien plus tôt."}
   ],
   notions:[
    {t:'Nombre négatif',d:"Nombre inférieur à zéro, qui représente un manque, une dette ou une position opposée."},
    {t:'Règle des signes',d:"Le produit de deux nombres de même signe est positif, de signes contraires négatif."},
    {t:'Nombre rationnel',d:"Nombre qui s'écrit comme quotient de deux entiers."},
    {t:'Nombre réel',d:"Nombre qui correspond à un point d'une droite graduée continue, rationnel ou irrationnel."},
    {t:'Nombre imaginaire',d:"Multiple réel de i, la racine carrée de −1 ; le terme vient de Descartes."},
    {t:'Nombre complexe',d:"Nombre de la forme a + ib, représenté par un point ou un vecteur du plan."},
    {t:'Plan complexe',d:"Représentation géométrique des complexes : la partie réelle en abscisse, la partie imaginaire en ordonnée."},
    {t:"Théorème fondamental de l'algèbre",d:"Tout polynôme non constant à coefficients complexes a au moins une racine complexe."},
    {t:'Quaternion',d:"Nombre à quatre composantes inventé par Hamilton en 1843, dont le produit n'est pas commutatif."}
   ],
   auteurs:[
    {a:'Gerolamo Cardano (1501-1576)',d:"Publie en 1545 la résolution des équations des troisième et quatrième degrés."},
    {a:'Rafael Bombelli (1526-1572)',d:"Établit les premières règles de calcul avec les racines de nombres négatifs."},
    {a:'René Descartes (1596-1650)',d:"Nomme « imaginaires » les racines de nombres négatifs, en 1637."},
    {a:'Leonhard Euler (1707-1783)',d:"Introduit la notation i et relie exponentielle et trigonométrie."},
    {a:'Jean-Robert Argand (1768-1822)',d:"Comptable parisien, représente les complexes dans le plan en 1806."},
    {a:'Carl Friedrich Gauss (1777-1855)',d:"Démontre le théorème fondamental de l'algèbre et popularise le plan complexe."},
    {a:'William Rowan Hamilton (1805-1865)',d:"Invente les quaternions en 1843."}
   ],
   etrange:"Pour trouver la solution bien réelle x = 4, la formule de Cardano oblige à traverser des nombres qui « n'existent pas ». Bombelli a eu l'audace de calculer quand même, et le chemin par l'impossible menait au bon endroit.",
   retenir:["Chaque nouvelle espèce de nombre rend possible une opération qui ne l'était pas.","Les négatifs sont utilisés en Chine et en Inde bien avant d'être admis en Europe.","Les imaginaires surgissent au XVIᵉ siècle dans la résolution des équations du troisième degré.","Un nombre complexe est un point du plan ; multiplier par i, c'est tourner d'un quart de tour.","Inventés pour l'algèbre, les complexes sont devenus le langage de la physique quantique."],
   quiz:[
    {q:"Comment les Neuf Chapitres représentaient-ils les nombres négatifs ?",c:["Par un signe moins","Par des baguettes noires, les positives étant rouges","Par des points","Ils ne les connaissaient pas"],r:1,e:"Sur la planche à calcul, la couleur des baguettes indiquait le signe."},
    {q:"Où sont apparues les racines de nombres négatifs en Europe ?",c:["Dans la géométrie d'Euclide","Dans la formule de résolution des équations du troisième degré","Dans l'astronomie de Kepler","Dans la comptabilité"],r:1,e:"La formule publiée par Cardano en 1545 en fait apparaître même quand les solutions sont réelles."},
    {q:"Qu'a montré Bombelli avec l'équation x³ = 15x + 4 ?",c:["Qu'elle n'a pas de solution","Que l'expression avec √−121 donnée par la formule vaut exactement 4","Que les imaginaires sont faux","Qu'il faut une nouvelle formule"],r:1,e:"En calculant avec i comme avec un nombre, les parties imaginaires s'annulent et laissent 4."},
    {q:"Que signifie géométriquement multiplier par i ?",c:["Doubler la longueur","Tourner d'un quart de tour autour de l'origine","Faire une symétrie","Ajouter 1"],r:1,e:"Deux quarts de tour font un demi-tour, c'est-à-dire multiplier par −1 : d'où i² = −1."},
    {q:"Quel principe guide l'extension des nombres ?",c:["Choisir des règles au hasard","Conserver les règles de calcul existantes, comme la distributivité","Imiter les Grecs","Suivre l'usage commercial"],r:1,e:"La règle des signes, par exemple, est la seule qui préserve la distributivité avec les négatifs."},
    {q:"Pourquoi l'histoire des complexes intéresse-t-elle la question de l'efficacité des mathématiques ?",c:["Parce qu'ils ont été mesurés en laboratoire","Parce qu'inventés pour l'algèbre, ils se sont révélés indispensables à la physique","Parce qu'ils sont faciles","Parce que Descartes les aimait"],r:1,e:"Personne n'a créé les complexes pour décrire les atomes, et pourtant la mécanique quantique s'écrit avec eux."}
   ],
   plus:[
    {k:'Article',t:'A short history of complex numbers',s:'O. Merino, université de Rhode Island (2006)',url:'https://math.mit.edu/~dunkel/Teach/18.04_2019S/historic/Merino_2006.pdf'},
    {k:'Article',t:'Complex and Unpredictable Cardano',s:'A. Gelfand et al., arXiv 0806.0485',url:'https://arxiv.org/pdf/0806.0485'},
    {k:'Source',t:'Histoire des nombres négatifs',s:'Université du Texas à Austin',url:'https://web.ma.utexas.edu/users/mks/326K/Negnos.html'},
    {k:'Lien',t:'Les nombres complexes en mécanique quantique',s:'Voir le module 1'},
    {k:'Lien',t:"L'infini de Cantor",s:'Voir le chapitre 4.1'}
   ]},
  {id:'ma4',p:2,num:'2.1',titre:"Le calcul",titreAcc:'infinitésimal',
   accroche:"Comment calculer une vitesse à un instant précis, quand la vitesse est un rapport entre une distance et une durée, et qu'un instant n'a pas de durée ? Newton et Leibniz répondent par le calcul des infiniment petits. Leurs règles marchent à merveille, mais il faudra un siècle et demi pour comprendre pourquoi.",
   chiffres:[{v:'96',u:'côtés',l:"Polygones d'Archimède pour encadrer π entre 3 10/71 et 3 1/7"},{v:'1666',u:'',l:"Manuscrit de Newton sur les fluxions, publié des décennies plus tard"},{v:'1684',u:'',l:"Leibniz publie le premier article de calcul différentiel"},{v:'1821',u:'',l:"Cauchy publie son Cours d'analyse, qui commence à fonder le calcul sur les limites"}],
   synthese:[
    "Le calcul infinitésimal répond à deux questions anciennes : trouver la pente d'une courbe en un point (la tangente, ou la vitesse instantanée) et calculer l'aire d'une figure courbe. Les Grecs savaient traiter la seconde dans des cas particuliers. Avec la méthode d'exhaustion, attribuée à Eudoxe, on enferme la figure entre des polygones de plus en plus fins et on montre par l'absurde que l'aire ne peut être ni plus grande ni plus petite qu'une valeur donnée.",
    "Archimède, au IIIᵉ siècle avant notre ère, pousse la méthode très loin. En encadrant le cercle entre deux polygones réguliers de 96 côtés, il démontre que π est compris entre 3 10/71 et 3 1/7, soit entre 3,1408 et 3,1429. Il calcule aussi l'aire d'un segment de parabole et le volume de la sphère. Un manuscrit effacé et recouvert d'un livre de prières, le palimpseste d'Archimède, examiné par Heiberg en 1906, a révélé un traité perdu, la Méthode, où il explique comment il découvrait ces résultats en découpant les figures en tranches infiniment fines, avant de les démontrer rigoureusement.",
    "Au XVIIᵉ siècle, l'algèbre et la géométrie analytique de Descartes et de Fermat permettent d'écrire les courbes comme des équations. Fermat trouve des maxima et des tangentes en faisant varier une quantité d'un petit accroissement qu'il néglige à la fin du calcul ; Cavalieri compare des aires en les découpant en « indivisibles ». Ces techniques restent des recettes, valables pour des familles de courbes particulières.",
    "Isaac Newton, en 1665-1666, alors que l'université de Cambridge est fermée par la peste, élabore sa méthode des fluxions : il traite les grandeurs comme des quantités qui s'écoulent dans le temps, et leurs vitesses de variation comme des « fluxions ». Il découvre surtout que les deux problèmes, tangentes et aires, sont inverses l'un de l'autre : c'est le théorème fondamental du calcul. Newton ne publie pas, et ses Principia de 1687 présentent la mécanique sous une forme géométrique.",
    "Gottfried Wilhelm Leibniz développe sa propre version à partir de 1674 et la publie en 1684 dans les Acta Eruditorum. Il invente une notation remarquablement efficace : dx pour une différence infiniment petite, dy/dx pour la pente, ∫ pour la somme, que nous utilisons encore. Une violente querelle de priorité éclate ensuite ; en 1712, un rapport de la Royal Society, présidée par Newton et largement dirigé par lui, conclut en sa faveur. Les historiens s'accordent aujourd'hui pour dire que les deux hommes ont inventé le calcul indépendamment.",
    "Le calcul transforme la physique : les lois du mouvement deviennent des équations différentielles, qui relient une quantité à sa vitesse de variation. Les Bernoulli, Euler, Lagrange en tirent la mécanique des fluides, la théorie des cordes vibrantes, le calcul des variations. Pourtant, les fondements sont fragiles. Un infiniment petit est-il nul ou non ? On le divise comme s'il ne l'était pas, puis on le néglige comme s'il l'était.",
    "En 1734, l'évêque et philosophe George Berkeley publie The Analyst, où il attaque cette incohérence et appelle les fluxions des « fantômes de quantités disparues ». Il ne conteste pas les résultats, mais la manière de les obtenir. La réponse arrive au XIXᵉ siècle. Cauchy, dans son Cours d'analyse de 1821, place la notion de limite au centre ; Weierstrass la formule avec les quantificateurs « pour tout ε, il existe δ », sans aucun infiniment petit. Le calcul devient l'analyse, et la rigueur grecque est retrouvée.",
    "L'histoire réserve un dernier retournement. En 1961, le logicien Abraham Robinson montre qu'on peut construire rigoureusement des nombres infiniment petits, grâce à la logique mathématique : c'est l'analyse non standard. Les infinitésimaux de Leibniz, bannis pendant un siècle, reçoivent un statut cohérent. Des historiens discutent encore de la mesure dans laquelle Leibniz, Euler ou Cauchy raisonnaient déjà de façon cohérente avec des infinitésimaux. Le calcul a montré que des méthodes peuvent être fécondes bien avant d'être fondées."
   ],
   textes:[
    {p:2,t:"Archimède démontre que le rapport de la circonférence au diamètre est inférieur à 3 1/7 et supérieur à 3 10/71, à l'aide de polygones de 96 côtés.",ref:"R. Gardner, East Tennessee State University, d'après H. Eves",url:'https://faculty.etsu.edu/gardnerr/3040/Notes-Eves6/Eves6-4-8.pdf'},
    {p:2,t:"Archimède n'admettait la méthode mécanique que pour trouver les résultats ; il ne les tenait pour prouvés qu'une fois établis géométriquement.",ref:"T. L. Heath, A Manual of Greek Mathematics",url:'https://www.ellopos.net/elpenor/greek-texts/ancient-Greece/greek-mathematics-astronomy.asp?pg=21'},
    {p:2,t:"Heiberg examine le palimpseste en 1906 et publie en 1907 le texte grec de la Méthode.",ref:"George Mason University, « Archimedes »",url:'https://olli.gmu.edu/docstore/800docs/1406-808-3%20Archimedes05082014.pdf'},
    {p:5,t:"Leibniz commence à travailler sur sa version du calcul en 1674 et publie en 1684 son premier article, « Nova Methodus pro Maximis et Minimis ».",ref:"Wikipédia, « Leibniz–Newton calculus controversy »",url:'https://www.wikipedia.org/wiki/Leibniz-Newton_calculus_controversy'},
    {p:5,t:"En 1712, la Royal Society publie un rapport censé trancher la question ; l'enquête était en réalité dirigée par Newton lui-même.",ref:"Australian Mathematical Sciences Institute",url:'https://amsi.org.au/ESA_Senior_Years/SeniorTopic3/3b/3b_4history_2.html'},
    {p:5,t:"Le consensus moderne est que les deux hommes ont développé leurs idées indépendamment.",ref:"Wikipédia, ibid.",url:'https://wikiwand.com/en/Leibniz%E2%80%93Newton_calculus_controversy'},
    {p:7,t:"Berkeley ne contestait pas les résultats du calcul, qu'il reconnaissait vrais ; il attaquait la manière de les obtenir.",ref:"Wikipédia, « The Analyst »",url:'https://Www.Wikipedia.org/wiki/The_Analyst'},
    {p:8,t:"Abraham Robinson présente l'analyse non standard (premier article en 1961, livre en 1966), qui donne un fondement rigoureux aux quantités infiniment petites.",ref:"Wikipédia, ibid.",url:'https://Www.Wikipedia.org/wiki/The_Analyst'}
   ],
   figs:['ma4-exhaust','ma4-tangent','ma4-area','ma4-frise'],
   sim:'derivee',
   formules:[{f:"f'(x) = lim (h→0) [f(x + h) − f(x)] / h",d:"La dérivée est la limite de la pente d'une sécante quand l'écart h tend vers zéro. Pour f(x) = x², le quotient vaut 2x + h, qui tend vers 2x."},{f:'∫ₐᵇ f(x) dx ≈ Σ f(xᵢ) Δx',d:"L'intégrale est la limite d'une somme d'aires de rectangles de plus en plus étroits ; le signe ∫ est un S allongé, pour « somme »."},{f:"∫ₐᵇ f'(x) dx = f(b) − f(a)",d:"Théorème fondamental : intégrer une dérivée rend la variation totale. Tangentes et aires sont deux faces d'un même problème."}],
   experiences:[
    {y:'≈ −250',t:'Archimède',d:"π encadré par des polygones de 96 côtés.",ref:'De la mesure du cercle',url:'https://faculty.etsu.edu/gardnerr/3040/Notes-Eves6/Eves6-4-8.pdf'},
    {y:'1666',t:'Newton',d:"La méthode des fluxions, non publiée.",ref:'Manuscrit d\'octobre 1666',url:'https://en.wikipedia.org/wiki/Leibniz%E2%80%93Newton_calculus_controversy'},
    {y:'1684',t:'Leibniz',d:"Nova Methodus, avec les notations dx et dy.",ref:'Acta Eruditorum',url:'https://www.wikipedia.org/wiki/Leibniz-Newton_calculus_controversy'},
    {y:'1734',t:'Berkeley',d:"Les « fantômes de quantités disparues ».",ref:'The Analyst',url:'https://Www.Wikipedia.org/wiki/The_Analyst'},
    {y:'1821',t:'Cauchy',d:"La limite au cœur de l'analyse.",ref:"Cours d'analyse",url:'https://math.vanderbilt.edu/schectex/courses/past/history/tour/timeline.txt'},
    {y:'1961',t:'Robinson',d:"Les infinitésimaux rendus rigoureux.",ref:'Analyse non standard',url:'https://en.wikipedia.org/wiki/Nonstandard_calculus'}
   ],
   debats:[
    {t:'Newton ou Leibniz ?',statut:'etabli',d:"Newton a développé sa méthode le premier, Leibniz a publié le premier. Le consensus actuel est qu'ils l'ont inventée indépendamment, avec des approches et des notations différentes."},
    {t:'Les infinitésimaux de Leibniz étaient-ils incohérents ?',statut:'debattu',d:"Le récit classique dit que Weierstrass a mis fin à un siècle de flou. Des historiens comme M. Katz soutiennent que Leibniz, Euler ou Cauchy suivaient des procédures cohérentes, que l'analyse non standard permet de formaliser ; d'autres jugent cette lecture anachronique."},
    {t:'Archimède a-t-il anticipé le calcul intégral ?',statut:'debattu',d:"La Méthode montre qu'il découpait les figures en tranches et pesait mentalement leurs aires. Il lui manquait une notation générale et le lien avec les tangentes ; parler d'anticipation dépend de ce qu'on appelle « calcul »."}
   ],
   notions:[
    {t:"Méthode d'exhaustion",d:"Méthode grecque qui encadre une aire entre des polygones de plus en plus fins, avec une conclusion par l'absurde."},
    {t:'Infinitésimal',d:"Quantité infiniment petite, non nulle, utilisée par Leibniz et ses successeurs."},
    {t:'Fluxion',d:"Chez Newton, vitesse de variation d'une quantité qui s'écoule dans le temps : notre dérivée."},
    {t:'Dérivée',d:"Taux de variation instantané d'une fonction, pente de sa tangente."},
    {t:'Intégrale',d:"Limite de sommes de petites contributions ; elle mesure une aire, une distance parcourue, un travail."},
    {t:'Limite',d:"Valeur dont une quantité s'approche autant qu'on veut ; définie rigoureusement par Weierstrass avec ε et δ."},
    {t:'Théorème fondamental du calcul',d:"Dérivation et intégration sont des opérations inverses l'une de l'autre."},
    {t:'Équation différentielle',d:"Équation qui relie une fonction à ses dérivées ; la forme de la plupart des lois physiques."},
    {t:'Analyse non standard',d:"Théorie de Robinson qui donne un statut rigoureux aux nombres infiniment petits."}
   ],
   auteurs:[
    {a:'Archimède (vers 287-212 av. J.-C.)',d:"Calcule aires et volumes courbes par exhaustion et encadre π."},
    {a:'Pierre de Fermat (1601-1665)',d:"Méthode des maxima et des tangentes, précurseur du calcul différentiel."},
    {a:'Isaac Newton (1643-1727)',d:"Méthode des fluxions et théorème fondamental, dès 1665-1666."},
    {a:'Gottfried Wilhelm Leibniz (1646-1716)',d:"Publie le calcul différentiel en 1684 ; invente les notations dx et ∫."},
    {a:'George Berkeley (1685-1753)',d:"Philosophe, critique les fondements du calcul dans The Analyst (1734)."},
    {a:'Augustin-Louis Cauchy (1789-1857)',d:"Fonde l'analyse sur la notion de limite (1821)."},
    {a:'Karl Weierstrass (1815-1897)',d:"Donne la définition moderne de la limite avec ε et δ."},
    {a:'Abraham Robinson (1918-1974)',d:"Logicien, crée l'analyse non standard."}
   ],
   etrange:"Pendant plus d'un siècle, des mathématiciens ont obtenu des résultats justes avec une méthode que personne ne savait justifier. La physique de Newton, la mécanique céleste, les ondes : tout reposait sur des « fantômes » dont on ignorait s'ils valaient zéro ou non.",
   retenir:["Le calcul répond à deux problèmes : les tangentes (vitesses) et les aires.","Archimède calcule des aires courbes par exhaustion et encadre π.","Newton (1666) et Leibniz (1684) inventent indépendamment le calcul et son théorème fondamental.","Berkeley critique en 1734 l'usage incohérent des infiniment petits.","Cauchy puis Weierstrass fondent l'analyse sur la limite ; Robinson réhabilite les infinitésimaux en 1961."],
   quiz:[
    {q:"Quels sont les deux problèmes que le calcul infinitésimal relie ?",c:["Compter et mesurer","Trouver des tangentes et calculer des aires","Additionner et multiplier","Les nombres premiers et les fractions"],r:1,e:"Le théorème fondamental montre que ces deux problèmes sont inverses l'un de l'autre."},
    {q:"Comment Archimède a-t-il encadré π ?",c:["En mesurant une roue","Avec des polygones réguliers de 96 côtés inscrit et circonscrit","Avec une série infinie","Avec un pendule"],r:1,e:"Le périmètre du cercle est compris entre ceux des deux polygones : 3 10/71 < π < 3 1/7."},
    {q:"Que reproche Berkeley au calcul de son époque ?",c:["Ses résultats faux","De traiter un accroissement comme non nul pour diviser, puis comme nul pour le négliger","D'utiliser des lettres","D'ignorer Archimède"],r:1,e:"Il reconnaît les résultats mais juge le raisonnement incohérent : ce sont les « fantômes de quantités disparues »."},
    {q:"Comment se règle la querelle Newton-Leibniz aux yeux des historiens actuels ?",c:["Leibniz a copié Newton","Newton a copié Leibniz","Ils ont inventé le calcul indépendamment","Ni l'un ni l'autre ne l'a inventé"],r:2,e:"Newton y est arrivé le premier, Leibniz a publié le premier, chacun selon sa propre approche."},
    {q:"Que montre l'analyse non standard de Robinson ?",c:["Que le calcul est faux","Qu'on peut définir rigoureusement des infiniment petits","Que π est rationnel","Que les limites n'existent pas"],r:1,e:"Les infinitésimaux de Leibniz, abandonnés au XIXᵉ siècle, reçoivent un fondement logique cohérent."},
    {q:"Quelle leçon épistémologique tirer de cette histoire ?",c:["Une méthode n'a de valeur qu'une fois fondée","Une méthode peut être féconde et fiable longtemps avant d'être rigoureusement justifiée","Les fondements ne servent à rien","Seule la physique compte"],r:1,e:"Le calcul a fonctionné un siècle et demi avant d'être fondé ; la rigueur a ensuite consolidé, pas renversé, ses résultats."}
   ],
   plus:[
    {k:'Source',t:"The Analyst, et la réponse de Robinson",s:'Wikipédia, synthèse sourcée',url:'https://Www.Wikipedia.org/wiki/The_Analyst'},
    {k:'Article',t:"The Birth of Calculus: Towards a More Leibnizian View",s:'N. Kollerstrom, arXiv 1212.2666',url:'https://arxiv.org/pdf/1212.2666'},
    {k:'Article',t:'Archimedes and Pi',s:'B. Rosenberg, université de Miami',url:'https://www.cs.miami.edu/home/burt/manuscripts/archimedes/meas_circle.pdf'},
    {k:'Lien',t:'Newton et la gravitation universelle',s:'Voir le module 3, chapitre 1.2'},
    {k:'Lien',t:"L'infini de Cantor",s:'Voir le chapitre 4.1'}
   ]},
  {id:'ma5',p:2,num:'2.2',titre:"Les géométries",titreAcc:'non euclidiennes',accroche:"En niant le postulat des parallèles, Lobatchevski, Bolyai et Gauss découvrent des géométries cohérentes où la somme des angles d'un triangle n'est plus 180°. Einstein s'en servira pour décrire la gravitation.",soon:true},
  {id:'ma6',p:2,num:'2.3',titre:"Symétries",titreAcc:'et structures',accroche:"Avec Galois, les mathématiques passent des nombres aux structures. La théorie des groupes explique pourquoi certaines équations n'ont pas de formule, et le théorème de Noether relie symétries et lois de conservation.",soon:true},
  {id:'ma7',p:3,num:'3.1',titre:"Le calcul",titreAcc:'des probabilités',accroche:"Une correspondance entre Pascal et Fermat en 1654, à propos d'une partie interrompue, fonde le calcul du hasard. Trois siècles plus tard, Kolmogorov lui donne des axiomes, sans trancher ce qu'est une probabilité.",soon:true},
  {id:'ma8',p:3,num:'3.2',titre:"Statistiques",titreAcc:'et inférence',accroche:"Comment tirer une conclusion générale d'un échantillon ? Loi des grands nombres, courbe en cloche, tests et valeurs p : des outils puissants, au cœur de la crise de reproductibilité.",soon:true},
  {id:'ma9',p:3,num:'3.3',titre:"Information",titreAcc:'et calcul',accroche:"En 1936, Turing définit ce qu'est un calcul et montre que certains problèmes n'ont pas de solution mécanique. En 1948, Shannon mesure l'information en bits. Deux idées sur lesquelles repose le monde numérique.",soon:true},
  {id:'ma10',p:4,num:'4.1',titre:"L'infini",titreAcc:'de Cantor',accroche:"Il y a autant de nombres pairs que d'entiers, mais plus de nombres réels que d'entiers : Cantor montre qu'il existe des infinis de tailles différentes, et déclenche une crise des fondements.",soon:true},
  {id:'ma11',p:4,num:'4.2',titre:"Gödel",titreAcc:'et les limites de la preuve',accroche:"En 1931, Gödel démontre que toute théorie assez riche contient des énoncés vrais qu'elle ne peut pas démontrer. Le rêve d'une mathématique entièrement formalisée et complète prend fin.",soon:true},
  {id:'ma12',p:4,num:'4.3',titre:"La déraisonnable",titreAcc:'efficacité',accroche:"En 1960, le physicien Eugene Wigner s'étonne que des mathématiques nées de la seule imagination décrivent si bien la nature. Platonisme, formalisme, sélection : les réponses possibles et leurs limites.",soon:true}
  ]
});
