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
  {id:'ma5',p:2,num:'2.2',titre:"Les géométries",titreAcc:'non euclidiennes',
   accroche:"Pendant deux mille ans, on a cherché à démontrer le postulat des parallèles. Au XIXᵉ siècle, trois mathématiciens font l'inverse : ils le nient, et découvrent un « monde étrange » parfaitement cohérent, où les triangles ont moins de 180°. La géométrie cesse d'être la science de l'espace réel pour devenir l'étude de tous les espaces possibles.",
   chiffres:[{v:'1829',u:'',l:"Lobatchevski publie la première géométrie non euclidienne, dans une revue de Kazan"},{v:'24',u:'pages',l:"Longueur de l'Appendix de Bolyai, publié en 1832 dans un livre de son père"},{v:'1854',u:'',l:"Leçon de Riemann sur les hypothèses qui fondent la géométrie"},{v:'< 180°',u:'',l:"Somme des angles d'un triangle en géométrie hyperbolique"}],
   synthese:[
    "Le cinquième postulat d'Euclide dit, sous sa forme moderne, que par un point extérieur à une droite passe une seule parallèle. Il semblait moins évident que les autres, et de Ptolémée à Legendre, en passant par Ibn al-Haytham, Omar Khayyam et Nasir al-Din al-Tusi, on a tenté de le déduire des quatre premiers. Toutes ces tentatives contenaient, cachée, une hypothèse équivalente au postulat lui-même.",
    "En 1733, le jésuite Girolamo Saccheri publie Euclide lavé de toute tache. Il suppose le postulat faux et cherche une contradiction. Il démontre en réalité, sans le savoir, de nombreux théorèmes de la géométrie non euclidienne, puis déclare l'hypothèse « répugnante à la nature de la ligne droite » sur un argument qui ne tient pas. Son travail ne sera reconnu comme précurseur qu'à la fin du XIXᵉ siècle, par Beltrami.",
    "Au début du XIXᵉ siècle, trois hommes franchissent le pas en admettant qu'il puisse exister plusieurs parallèles. Gauss y réfléchit depuis des décennies mais ne publie rien, par crainte, écrit-il, des criailleries des esprits étroits. Nikolaï Lobatchevski, à Kazan, publie en 1829-1830 un long mémoire en russe que presque personne ne lit. János Bolyai, jeune officier hongrois, écrit à son père en 1823 qu'il a « créé un monde nouveau à partir de rien » ; son Appendix paraît en 1832.",
    "Dans cette géométrie, dite hyperbolique, la somme des angles d'un triangle est toujours inférieure à 180°, et l'écart est proportionnel à l'aire du triangle. Il n'existe pas de triangles semblables de tailles différentes : la forme fixe la taille. Les longueurs ont une unité naturelle, liée à la courbure de l'espace. À petite échelle, tout ressemble à la géométrie d'Euclide, ce qui explique qu'on ne s'en soit pas aperçu.",
    "Encore fallait-il prouver que cette géométrie ne mène jamais à une contradiction. En 1868, Eugenio Beltrami montre qu'on peut la représenter sur une surface de l'espace ordinaire, puis Klein et Poincaré en donnent des modèles dans un disque : dans le disque de Poincaré, les « droites » sont des arcs de cercle perpendiculaires au bord. Si la géométrie hyperbolique était contradictoire, celle d'Euclide le serait aussi. Les deux sont donc aussi cohérentes l'une que l'autre.",
    "Il existe une troisième possibilité : aucune parallèle. C'est la géométrie de la sphère, où les « droites » sont des grands cercles, qui se coupent toujours, et où les triangles ont plus de 180°. Un triangle tracé du pôle Nord à deux points de l'équateur peut avoir trois angles droits. En 1854, dans sa leçon d'habilitation à Göttingen, Bernhard Riemann unifie tous ces cas : un espace peut avoir n dimensions et une courbure qui varie d'un point à l'autre, et la géométrie de l'espace réel est une question d'expérience.",
    "Le contrecoup philosophique est considérable. Pour Kant, la géométrie d'Euclide exprimait la forme nécessaire de notre intuition de l'espace. Si d'autres géométries sont cohérentes, laquelle décrit le monde ? Poincaré répond que la question n'a pas de sens absolu : c'est une affaire de convention, on choisit la géométrie la plus commode. Une légende veut que Gauss ait mesuré un grand triangle entre trois sommets d'Allemagne pour tester la question ; les historiens discutent encore de ce qu'il cherchait vraiment.",
    "La réponse physique vient en 1915. La relativité générale d'Einstein (module 3) utilise la géométrie de Riemann : l'espace-temps est courbé par la matière, et la lumière qui frôle le Soleil suit une géodésique de cet espace courbe. Les géométries non euclidiennes, nées d'une question de logique interne sur un postulat, se sont révélées être celles de l'Univers. L'axiomatique moderne, avec Hilbert, en tire la leçon : les axiomes ne sont pas des vérités évidentes, ce sont des choix qui définissent un domaine d'étude."
   ],
   textes:[
    {p:2,t:"Saccheri, en 1733, n'a été reconnu comme précurseur de Lobatchevski qu'après que Beltrami a attiré l'attention sur son travail.",ref:"D. E. Smith, History of Modern Mathematics",url:'https://etc.usf.edu/lit2go/pdf/passage/1743/history-of-modern-mathematics-020-article-18-non-euclidean-geometry.pdf'},
    {p:3,t:"En 1823, János Bolyai écrit à son père qu'il a découvert des choses si merveilleuses qu'il en est stupéfait ; il a « créé un monde nouveau et étrange » à partir de rien.",ref:"MacTutor, université de St Andrews, « Non-Euclidean geometry »",url:'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry.html'},
    {p:3,t:"Ni Bolyai ni Gauss ne connaissaient les travaux de Lobatchevski, publiés seulement en russe dans le Messager de Kazan.",ref:"MacTutor, ibid.",url:'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry/'},
    {p:3,t:"Lobatchevski publie en 1829, Bolyai en 1832 ; Gauss n'a jamais publié ses idées sur la géométrie non euclidienne.",ref:"Britannica, « Nikolay Ivanovich Lobachevsky »",url:'https://www.britannica.com/biography/Nikolay-Ivanovich-Lobachevsky'},
    {p:5,t:"Le premier à placer la géométrie de Bolyai et Lobatchevski sur le même pied que celle d'Euclide est Eugenio Beltrami, en 1868.",ref:"MacTutor, ibid.",url:'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry.html'},
    {p:6,t:"Le 10 juin 1854, Riemann présente sa leçon « Sur les hypothèses qui servent de fondement à la géométrie » ; Gauss avait choisi ce sujet parmi les trois proposés.",ref:"MacTutor, « Bernhard Riemann »",url:'https://mathshistory.st-andrews.ac.uk/DSB/Riemann.pdf'},
    {p:6,t:"La leçon de Riemann est généralement considérée comme la naissance de la géométrie différentielle moderne ; elle n'est publiée qu'en 1867.",ref:"K. Reich et al., « A Survey of the Development of Geometry up to 1870 », arXiv 1409.1140",url:'https://arxiv.org/pdf/1409.1140'},
    {p:7,t:"On discute encore pour savoir si la mesure du triangle Brocken-Inselsberg-Hoher Hagen par Gauss était un test de la géométrie de l'espace physique.",ref:"Discussion historique, arXiv math/0409578",url:'https://ar5iv.labs.arxiv.org/html/math/0409578'}
   ],
   figs:['ma5-three','ma5-disc','ma5-sphere','ma5-frise'],
   sim:'triangles',
   formules:[{f:'α + β + γ = π + K × Aire',d:"Formule de Gauss-Bonnet pour un triangle : sur une surface de courbure K constante, l'écart à 180° est proportionnel à l'aire. K = 0 pour le plan, K > 0 pour la sphère, K < 0 pour l'hyperbolique."},{f:'Sphère : 3 angles droits ⟹ Aire = πR²/2',d:"Un triangle dont les sommets sont le pôle Nord et deux points de l'équateur à 90° d'écart couvre un huitième de la sphère."},{f:'ds² = (dx² + dy²) × 4 / (1 − x² − y²)²',d:"Mesure des longueurs dans le disque de Poincaré : près du bord, les distances deviennent infinies. Le disque contient un plan hyperbolique entier."}],
   experiences:[
    {y:'1733',t:'Saccheri',d:"Une géométrie non euclidienne, sans le savoir.",ref:'Euclides ab omni naevo vindicatus',url:'https://etc.usf.edu/lit2go/pdf/passage/1743/history-of-modern-mathematics-020-article-18-non-euclidean-geometry.pdf'},
    {y:'1829',t:'Lobatchevski',d:"Première publication non euclidienne.",ref:'Messager de Kazan',url:'https://www.britannica.com/biography/Nikolay-Ivanovich-Lobachevsky'},
    {y:'1832',t:'Bolyai',d:"L'Appendix, 24 pages.",ref:'Tentamen de Farkas Bolyai',url:'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry.html'},
    {y:'1854',t:'Riemann',d:"Espaces courbes à n dimensions.",ref:'Leçon d\'habilitation, Göttingen',url:'https://emis.univie.ac.at/classics/Riemann/Geom.pdf'},
    {y:'1868',t:'Beltrami',d:"Un modèle prouve la cohérence.",ref:'Saggio di interpretazione',url:'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry.html'},
    {y:'1915',t:'Einstein',d:"L'espace-temps est courbe.",ref:'Relativité générale',url:'https://arxiv.org/pdf/1409.1140'}
   ],
   debats:[
    {t:"Gauss a-t-il découvert la géométrie non euclidienne avant Bolyai et Lobatchevski ?",statut:'probable',d:"Ses lettres montrent qu'il en connaissait les principes, mais il n'a rien publié. Les historiens reconnaissent sa priorité d'idée tout en attribuant la découverte publique aux deux autres."},
    {t:"Gauss a-t-il mesuré un triangle pour tester la géométrie de l'espace ?",statut:'debattu',d:"Il a bien mesuré le triangle Brocken-Inselsberg-Hoher Hagen pour ses travaux de géodésie. Qu'il ait voulu tester la courbure de l'espace est une interprétation contestée."},
    {t:"La géométrie de l'espace est-elle une convention ou un fait ?",statut:'debattu',d:"Pour Poincaré, une convention commode ; pour Riemann puis Einstein, une question physique tranchée par la mesure. La relativité générale a donné un contenu empirique à la courbure, sans éteindre le débat philosophique."},
    {t:"L'Univers est-il plat à grande échelle ?",statut:'probable',d:"Les mesures du fond diffus cosmologique indiquent une courbure spatiale globale très proche de zéro, à moins d'un pour cent près (module 2)."}
   ],
   notions:[
    {t:'Postulat des parallèles',d:"Par un point extérieur à une droite passe exactement une parallèle à cette droite."},
    {t:'Géométrie hyperbolique',d:"Géométrie où passent une infinité de parallèles ; les triangles ont moins de 180°."},
    {t:'Géométrie sphérique',d:"Géométrie de la surface d'une sphère, sans parallèles ; les triangles ont plus de 180°."},
    {t:'Géodésique',d:"Plus court chemin entre deux points d'un espace ; joue le rôle de la droite."},
    {t:'Courbure',d:"Mesure de l'écart d'un espace à la géométrie euclidienne ; positive, nulle ou négative."},
    {t:'Modèle',d:"Réalisation concrète d'un système d'axiomes, qui prouve sa cohérence relative."},
    {t:'Disque de Poincaré',d:"Modèle du plan hyperbolique dans un disque, où les droites sont des arcs perpendiculaires au bord."},
    {t:'Géométrie riemannienne',d:"Étude des espaces de dimension quelconque dont la courbure peut varier d'un point à l'autre."},
    {t:'Conventionnalisme',d:"Position de Poincaré : le choix d'une géométrie pour décrire l'espace est une convention guidée par la commodité."}
   ],
   auteurs:[
    {a:'Girolamo Saccheri (1667-1733)',d:"Jésuite, explore la négation du postulat sans en reconnaître la cohérence."},
    {a:'Carl Friedrich Gauss (1777-1855)',d:"Conçoit la géométrie non euclidienne sans la publier."},
    {a:'Nikolaï Lobatchevski (1792-1856)',d:"Publie le premier une géométrie non euclidienne, en 1829."},
    {a:'János Bolyai (1802-1860)',d:"Officier hongrois, auteur de l'Appendix (1832)."},
    {a:'Bernhard Riemann (1826-1866)',d:"Généralise la géométrie aux espaces courbes de dimension quelconque (1854)."},
    {a:'Eugenio Beltrami (1835-1900)',d:"Donne en 1868 un modèle qui prouve la cohérence de la géométrie hyperbolique."},
    {a:'Henri Poincaré (1854-1912)',d:"Modèle du disque et défense du conventionnalisme géométrique."}
   ],
   etrange:"Sur Terre, un triangle peut avoir trois angles droits : partez du pôle Nord vers le sud, tournez à angle droit sur l'équateur, faites un quart de tour de Terre, tournez encore à angle droit et remontez. Vous revenez au pôle après avoir tracé un triangle de 270°.",
   retenir:["Toutes les tentatives de démontrer le postulat des parallèles ont échoué.","Lobatchevski (1829) et Bolyai (1832) construisent une géométrie cohérente où il passe plusieurs parallèles.","Les modèles de Beltrami, Klein et Poincaré prouvent qu'elle est aussi cohérente que celle d'Euclide.","Riemann (1854) conçoit des espaces courbes quelconques ; la géométrie du monde devient une question physique.","La relativité générale utilise cette géométrie : l'espace-temps est courbé par la matière."],
   quiz:[
    {q:"Que cherchait Saccheri en 1733 ?",c:["Une nouvelle géométrie","Une contradiction en niant le postulat, pour le démontrer par l'absurde","À mesurer la Terre","À réfuter Euclide"],r:1,e:"Il voulait « laver Euclide de toute tache » ; il a en fait démontré des théorèmes non euclidiens sans les reconnaître comme tels."},
    {q:"Dans la géométrie hyperbolique, la somme des angles d'un triangle est :",c:["exactement 180°","supérieure à 180°","inférieure à 180°, d'autant plus que le triangle est grand","variable au hasard"],r:2,e:"L'écart à 180° est proportionnel à l'aire du triangle."},
    {q:"Pourquoi le modèle de Beltrami est-il décisif ?",c:["Il prouve que l'espace est courbe","Il montre qu'une contradiction hyperbolique en entraînerait une chez Euclide","Il réfute Lobatchevski","Il mesure π"],r:1,e:"Il établit une cohérence relative : les deux géométries tiennent ou tombent ensemble."},
    {q:"Que vaut la somme des angles du triangle pôle Nord, équateur 0°, équateur 90° E ?",c:["180°","270°","90°","360°"],r:1,e:"Trois angles droits : c'est une géométrie sphérique, sans parallèles."},
    {q:"Que dit Riemann en 1854 sur la géométrie de l'espace réel ?",c:["Qu'elle est euclidienne par nécessité","Qu'elle relève de l'expérience, et que la courbure peut varier","Qu'elle est hyperbolique","Qu'elle n'existe pas"],r:1,e:"Les propriétés métriques de l'espace doivent être tirées de l'observation, idée reprise par Einstein."},
    {q:"Quelle leçon l'axiomatique moderne tire-t-elle de cette histoire ?",c:["Les axiomes sont des évidences","Les axiomes sont des choix qui définissent une théorie, dont on étudie la cohérence","Il ne faut plus d'axiomes","Euclide s'était trompé"],r:1,e:"Les axiomes ne sont plus des vérités sur le monde mais les règles d'un jeu dont on examine les conséquences."}
   ],
   plus:[
    {k:'Source',t:'Non-Euclidean geometry',s:'MacTutor, université de St Andrews',url:'https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry.html'},
    {k:'Texte',t:'Über die Hypothesen, welche der Geometrie zu Grunde liegen',s:'B. Riemann (1854), texte allemand',url:'https://emis.univie.ac.at/classics/Riemann/Geom.pdf'},
    {k:'Article',t:"Notes on Bolyai's 'Appendix'",s:'arXiv 2312.00213',url:'https://arxiv.org/pdf/2312.00213'},
    {k:'Livre',t:'La Science et l\'Hypothèse',s:'H. Poincaré (1902), chapitres sur la géométrie'},
    {k:'Lien',t:'La gravitation comme courbure',s:'Voir le module 3, chapitre 3.2'}
   ]},
  {id:'ma6',p:2,num:'2.3',titre:"Symétries",titreAcc:'et structures',
   accroche:"Pourquoi n'existe-t-il pas de formule pour résoudre les équations du cinquième degré ? La réponse d'Évariste Galois, mort à vingt ans, déplace les mathématiques : on n'étudie plus seulement des nombres, mais les symétries qui les relient. La notion de groupe deviendra un outil central de la physique.",
   chiffres:[{v:'1824',u:'',l:"Abel démontre qu'il n'existe pas de formule générale pour le cinquième degré"},{v:'20',u:'ans',l:"Âge de Galois à sa mort, après un duel, en 1832"},{v:'17',u:'',l:"Types de papiers peints possibles, classés par leur groupe de symétrie"},{v:'1918',u:'',l:"Emmy Noether relie symétries et lois de conservation"}],
   synthese:[
    "On savait depuis l'Antiquité résoudre les équations du second degré par une formule. Au XVIᵉ siècle, les Italiens trouvent des formules pour le troisième et le quatrième degré, en racines carrées et cubiques. Pendant près de trois siècles, on cherche en vain celle du cinquième. Vers 1770, Lagrange comprend que la clé tient à la manière dont les solutions peuvent être permutées entre elles sans changer les relations qui les lient.",
    "En 1799, Paolo Ruffini affirme qu'aucune formule générale n'existe pour le cinquième degré ; sa démonstration comporte une lacune. Le Norvégien Niels Henrik Abel en publie une preuve correcte en 1824. Mais pourquoi certaines équations particulières du cinquième degré se résolvent-elles quand même ? C'est la question que pose et résout Évariste Galois.",
    "Galois, né en 1811, associe à chaque équation un groupe : l'ensemble des permutations de ses solutions qui respectent toutes leurs relations algébriques. L'équation est résoluble par radicaux si et seulement si ce groupe a une structure particulière, qu'on appelle aujourd'hui « résoluble ». Pour le cinquième degré en général, le groupe des 120 permutations de cinq objets n'a pas cette structure. Ses mémoires, envoyés à l'Académie des sciences, sont perdus ou jugés incompréhensibles.",
    "Militant républicain, emprisonné, Galois meurt le 31 mai 1832 des suites d'un duel dont les motifs restent obscurs. La veille, il écrit à son ami Auguste Chevalier une lettre qui résume ses résultats. La légende d'un génie rédigeant toute sa théorie en une nuit est exagérée : l'essentiel était déjà écrit. Joseph Liouville publie ses travaux en 1846, et il faudra encore des décennies pour qu'ils soient compris.",
    "Un groupe est un ensemble d'opérations qui peuvent se composer, avec une opération neutre et la possibilité de défaire chacune. Les rotations d'un carré qui le laissent inchangé forment un groupe de quatre éléments ; ajoutées aux quatre réflexions, elles en forment un de huit. Cette définition abstraite s'applique à des objets très différents : permutations, rotations, transformations géométriques, opérations sur un Rubik's Cube. La même structure peut se retrouver dans des domaines qui n'ont rien à voir.",
    "En 1872, Felix Klein propose de définir chaque géométrie par son groupe de transformations : la géométrie euclidienne étudie ce qui ne change pas par déplacement, la géométrie projective ce qui ne change pas par projection. En cristallographie, on montre en 1891 qu'il n'existe que 17 types de motifs périodiques plans, les « groupes de papier peint », et 230 types de symétries pour les cristaux. Le nombre des possibles est fixé par la structure mathématique, pas par l'imagination des artisans.",
    "En 1918, Emmy Noether démontre un théorème qui relie symétrie et physique : à chaque symétrie continue des lois de la nature correspond une quantité conservée. Si les lois ne changent pas d'un instant à l'autre, l'énergie se conserve ; si elles ne changent pas d'un lieu à l'autre, la quantité de mouvement se conserve ; si elles ne dépendent pas de l'orientation, le moment cinétique se conserve. Ce que l'on tenait pour des lois empiriques devient une conséquence de la symétrie.",
    "Au XXᵉ siècle, la physique des particules s'organise autour des groupes. En 1961, Gell-Mann et Ne'eman classent les particules selon le groupe SU(3), ce qui permet de prédire une particule inconnue, l'oméga moins, découverte en 1964. Le modèle standard est construit à partir de symétries de jauge. Les mathématiciens, eux, ont achevé au début des années 2000 la classification de tous les groupes finis simples, un travail de dizaines de milliers de pages. Galois cherchait pourquoi une formule n'existait pas ; il a ouvert l'étude des structures."
   ],
   textes:[
    {p:2,t:"Ruffini tente en 1799 de prouver l'impossibilité de résoudre l'équation générale du cinquième degré par radicaux ; Abel en donne une preuve correcte en 1824.",ref:"Britannica, « Évariste Galois »",url:'https://britannica.com/biography/Evariste-Galois'},
    {p:3,t:"Galois cherche les conditions nécessaires et suffisantes pour qu'une équation de degré quelconque soit résoluble par radicaux.",ref:"Britannica, ibid.",url:'https://britannica.com/biography/Evariste-Galois'},
    {p:4,t:"La veille de sa mort, Galois résume ses idées dans une lettre à son ami Auguste Chevalier ; les motifs du duel restent obscurs.",ref:"J. Baez, « Galois' fatal duel », The n-Category Café (2023)",url:'https://classes.golem.ph.utexas.edu/category/2023/05/galois_fatal_duel.html'},
    {p:4,t:"Les articles qu'il aurait écrits cette nuit-là avaient été rédigés bien avant, et certains publiés en 1829 et 1830.",ref:"Linda Hall Library, « Évariste Galois »",url:'https://www.lindahall.org/about/news/scientist-of-the-day/evariste-galois/'},
    {p:4,t:"Les manuscrits de Galois, annotés par Liouville, paraissent en 1846 dans le Journal de mathématiques pures et appliquées.",ref:"Britannica",url:'https://britannica.com/print/article/224587'},
    {p:6,t:"Il existe exactement 17 groupes de papier peint ; la première preuve est due à Fedorov en 1891, puis à Pólya en 1924. En trois dimensions, il y a 230 groupes d'espace.",ref:"O. Knill, « Some Fundamental Theorems in Mathematics », arXiv 1807.08416",url:'https://arxiv.org/pdf/1807.08416'},
    {p:6,t:"La liste correcte des 230 groupes d'espace est établie en 1891-1892 par la correspondance entre Fedorov et Schönflies.",ref:"Wikipédia, « Space group »",url:'https://www.wikiwand.com/en/articles/Space_group'}
   ],
   figs:['ma6-square','ma6-galois','ma6-wallpaper','ma6-noether'],
   sim:'symetries',
   formules:[{f:'D₄ = {e, r, r², r³, s, rs, r²s, r³s}',d:"Les huit symétries du carré : quatre rotations (dont l'identité e) et quatre réflexions. Composer deux symétries donne encore une symétrie."},{f:'r ∘ s ≠ s ∘ r',d:"L'ordre compte : tourner puis retourner ne donne pas le même résultat que retourner puis tourner. Le groupe n'est pas commutatif."},{f:'Symétrie dans le temps ⟹ dE/dt = 0',d:"Théorème de Noether : si les lois ne dépendent pas du moment, l'énergie se conserve."}],
   experiences:[
    {y:'1770',t:'Lagrange',d:"Les permutations des racines comme clé.",ref:'Réflexions sur la résolution algébrique des équations',url:'https://en.Wikipedia.com/wiki/Galois_theory'},
    {y:'1824',t:'Abel',d:"Pas de formule pour le cinquième degré.",ref:'Mémoire sur les équations algébriques',url:'https://britannica.com/biography/Evariste-Galois'},
    {y:'1832',t:'Galois',d:"Lettre à Chevalier, veille du duel.",ref:'Publiée par Liouville en 1846',url:'https://classes.golem.ph.utexas.edu/category/2023/05/galois_fatal_duel.html'},
    {y:'1872',t:'Klein',d:"Une géométrie = un groupe.",ref:"Programme d'Erlangen",url:'https://arxiv.org/pdf/1409.1140'},
    {y:'1891',t:'Fedorov',d:"17 papiers peints, 230 cristaux.",ref:'Cristallographie',url:'https://arxiv.org/pdf/1807.08416'},
    {y:'1918',t:'Noether',d:"Symétries et conservation.",ref:'Invariante Variationsprobleme',url:'https://en.wikipedia.org/wiki/Noether%27s_theorem'}
   ],
   debats:[
    {t:"Pourquoi Galois s'est-il battu en duel ?",statut:'debattu',d:"Ses dernières lettres évoquent une affaire sentimentale ; on a aussi soupçonné un piège politique. Les sources ne permettent pas de trancher."},
    {t:"Les symétries sont-elles le fondement des lois physiques ?",statut:'debattu',d:"Pour beaucoup de physiciens, les symétries sont plus fondamentales que les lois qu'elles imposent. D'autres y voient une manière puissante d'organiser les lois, sans priorité ontologique."},
    {t:"La classification des groupes finis simples est-elle complète ?",statut:'probable',d:"Elle est considérée comme achevée depuis 2004 environ, mais sa démonstration est dispersée dans des milliers de pages ; une version révisée et unifiée est en cours de publication."}
   ],
   notions:[
    {t:'Résolution par radicaux',d:"Expression des solutions d'une équation à partir de ses coefficients par les quatre opérations et des racines."},
    {t:'Permutation',d:"Réarrangement d'un ensemble d'objets ; cinq objets admettent 120 permutations."},
    {t:'Groupe',d:"Ensemble d'opérations composables, avec un élément neutre et un inverse pour chacune, la composition étant associative."},
    {t:'Groupe de Galois',d:"Groupe des permutations des solutions d'une équation qui respectent leurs relations algébriques."},
    {t:'Groupe résoluble',d:"Groupe qui se décompose en étapes simples commutatives ; une équation est résoluble par radicaux si son groupe l'est."},
    {t:'Commutativité',d:"Propriété d'une opération dont le résultat ne dépend pas de l'ordre ; beaucoup de groupes ne l'ont pas."},
    {t:'Groupe de papier peint',d:"Groupe des symétries d'un motif périodique du plan ; il en existe 17 types."},
    {t:'Théorème de Noether',d:"À chaque symétrie continue des lois physiques correspond une grandeur conservée."},
    {t:'Invariant',d:"Propriété qui ne change pas sous un groupe de transformations."}
   ],
   auteurs:[
    {a:'Joseph-Louis Lagrange (1736-1813)',d:"Relie la résolution des équations aux permutations de leurs racines."},
    {a:'Niels Henrik Abel (1802-1829)',d:"Démontre l'impossibilité d'une formule générale pour le cinquième degré."},
    {a:'Évariste Galois (1811-1832)',d:"Fonde la théorie qui porte son nom et la notion de groupe."},
    {a:'Felix Klein (1849-1925)',d:"Classe les géométries par leurs groupes de transformations (1872)."},
    {a:'Evgraf Fedorov (1853-1919)',d:"Établit les 230 groupes d'espace et les 17 groupes plans."},
    {a:'Emmy Noether (1882-1935)',d:"Démontre le lien entre symétries et lois de conservation (1918) ; fondatrice de l'algèbre moderne."}
   ],
   etrange:"Les artisans de l'Alhambra, les tisserands et les potiers de toutes les cultures ont inventé des milliers de motifs répétitifs. Pourtant, tous appartiennent à l'un des 17 types possibles : la créativité humaine bute sur un théorème.",
   retenir:["Il n'existe pas de formule générale par radicaux pour le cinquième degré (Ruffini, Abel).","Galois relie la résolubilité d'une équation à la structure de son groupe de symétries.","Un groupe est un ensemble d'opérations composables et réversibles ; l'ordre peut compter.","Les symétries possibles sont limitées : 17 types de motifs plans, 230 de cristaux.","Noether : chaque symétrie continue des lois physiques entraîne une loi de conservation."],
   quiz:[
    {q:"Qu'a démontré Abel en 1824 ?",c:["Une formule pour le cinquième degré","Qu'aucune formule générale par radicaux n'existe pour le cinquième degré","Que toutes les équations sont résolubles","Le théorème de Pythagore"],r:1,e:"Mais certaines équations particulières du cinquième degré restent résolubles ; Galois explique lesquelles."},
    {q:"À quoi Galois associe-t-il chaque équation ?",c:["À une courbe","Au groupe des permutations de ses solutions qui respectent leurs relations","À un nombre premier","À une fraction continue"],r:1,e:"La structure de ce groupe décide si l'équation est résoluble par radicaux."},
    {q:"Combien de symétries a un carré ?",c:["4","6","8","16"],r:2,e:"Quatre rotations (0°, 90°, 180°, 270°) et quatre réflexions."},
    {q:"Que montre la classification des papiers peints ?",c:["Qu'il en existe une infinité de types","Qu'il n'existe que 17 types de symétries pour un motif périodique plan","Que les motifs islamiques sont tous identiques","Que les cristaux n'ont pas de symétrie"],r:1,e:"La structure mathématique limite le nombre des possibles, quelle que soit l'ingéniosité des artisans."},
    {q:"Selon le théorème de Noether, d'où vient la conservation de l'énergie ?",c:["D'une mesure expérimentale","De l'invariance des lois physiques dans le temps","De la gravitation","Du hasard"],r:1,e:"Si les lois sont les mêmes aujourd'hui et demain, l'énergie se conserve."},
    {q:"Pourquoi la notion de groupe est-elle si féconde ?",c:["Parce qu'elle est facile à calculer","Parce qu'une même structure abstraite se retrouve dans des domaines très différents","Parce que Galois l'a appliquée à la physique","Parce qu'elle remplace les nombres"],r:1,e:"Équations, géométries, cristaux, particules : la même structure permet de transférer des résultats d'un domaine à l'autre."}
   ],
   plus:[
    {k:'Article',t:"Galois' Fatal Duel",s:'J. Baez, The n-Category Café (2023)',url:'https://classes.golem.ph.utexas.edu/category/2023/05/galois_fatal_duel.html'},
    {k:'Source',t:'Évariste Galois',s:'Linda Hall Library, Scientist of the Day',url:'https://www.lindahall.org/about/news/scientist-of-the-day/evariste-galois/'},
    {k:'Livre',t:'Symétrie',s:'H. Weyl (1952), introduction classique'},
    {k:'Lien',t:'Particules et symétries',s:'Voir le module 1, physique quantique'},
    {k:'Lien',t:'Les cristaux',s:'Voir le module 5, chimie (à venir)'}
   ]},
  {id:'ma7',p:3,num:'3.1',titre:"Le calcul",titreAcc:'des probabilités',
   accroche:"Comment partager équitablement les mises d'une partie de dés interrompue ? En 1654, cette question de joueur pousse Pascal et Fermat à calculer l'incertain. Trois siècles plus tard, Kolmogorov donne au hasard des axiomes rigoureux, sans dire pour autant ce qu'est une probabilité.",
   chiffres:[{v:'1654',u:'',l:"Correspondance de Pascal et Fermat sur le problème des partis"},{v:'1713',u:'',l:"L'Ars conjectandi de Jacques Bernoulli énonce la loi des grands nombres"},{v:'1933',u:'',l:"Kolmogorov fonde les probabilités sur trois axiomes"},{v:'1/3',u:'contre 2/3',l:"Chances de gagner en gardant ou en changeant de porte au jeu de Monty Hall"}],
   synthese:[
    "Le hasard est partout dans l'histoire humaine, des osselets aux tirages au sort, mais il ne devient objet de calcul qu'à la Renaissance. Cardano étudie les jeux de dés vers 1560, dans un texte publié un siècle plus tard. Le problème des partis, qui demande comment partager les mises quand une partie est interrompue avant la fin, circulait déjà dans les traités de calcul italiens depuis deux siècles, avec des solutions fausses ou incomplètes.",
    "En 1654, le chevalier de Méré soumet ce problème à Blaise Pascal, qui en discute avec Pierre de Fermat dans une série de lettres échangées de juillet à octobre. Ils trouvent la même réponse par deux méthodes : il faut partager les mises selon les chances qu'a chaque joueur de gagner s'il continuait. L'idée décisive est de raisonner sur ce qui aurait pu se passer. Des historiens soulignent toutefois que l'importance de cette correspondance a été grossie après coup.",
    "Christiaan Huygens publie en 1657 le premier traité de probabilités, où il définit l'espérance : la valeur moyenne d'un jeu si on le répétait. En 1713 paraît l'Ars conjectandi de Jacques Bernoulli, qui démontre la première loi des grands nombres : en répétant une expérience un très grand nombre de fois, la fréquence observée d'un événement se rapproche de sa probabilité. Le calcul relie enfin le hasard d'un coup isolé à la régularité des grands nombres.",
    "Au XVIIIᵉ siècle, Thomas Bayes, dans un essai publié en 1763, puis Laplace posent le problème inverse : à partir d'observations, quelle probabilité attribuer aux causes ? La formule de Bayes indique comment réviser une estimation à la lumière de nouvelles données. Laplace en fait un outil général dans sa Théorie analytique des probabilités (1812), qu'il applique à l'astronomie, à la démographie et aux décisions des tribunaux.",
    "Le calcul des probabilités défie souvent l'intuition. Au jeu de Monty Hall, un candidat choisit une porte parmi trois ; l'animateur, qui sait où est le prix, ouvre une autre porte, perdante. Changer de porte fait passer les chances de gagner de 1/3 à 2/3, résultat que beaucoup de mathématiciens ont d'abord refusé. Dans un dépistage médical, un test fiable à 99 % pour une maladie rare donne pourtant une majorité de faux positifs : c'est l'oubli de la probabilité de départ.",
    "En 1933, Andreï Kolmogorov publie les Fondements du calcul des probabilités. Une probabilité y est une fonction qui attribue à des événements un nombre compris entre 0 et 1, vaut 1 pour l'événement certain, et s'additionne pour des événements incompatibles. Tout le reste s'en déduit. Ces axiomes, fondés sur la théorie de la mesure, ont fait des probabilités une branche des mathématiques comme une autre.",
    "Ils laissent pourtant ouverte une question philosophique : que mesure une probabilité ? Pour l'interprétation fréquentiste, la proportion limite de succès dans une série d'essais répétés ; pour l'interprétation bayésienne, le degré de croyance rationnel d'un sujet ; pour l'interprétation en termes de propension, une tendance physique réelle du système. Chacune convient mieux à certains usages : la météo, un procès ou un atome radioactif ne se laissent pas penser de la même façon.",
    "La physique moderne a donné à cette question un tour nouveau. En mécanique statistique, les probabilités traduisent notre ignorance du détail d'un nombre immense de molécules. En mécanique quantique (module 1), la règle de Born donne des probabilités qui semblent irréductibles. Le hasard est-il dans le monde, ou dans notre connaissance du monde ? Les mathématiques fournissent le même calcul aux deux réponses, sans trancher."
   ],
   textes:[
    {p:2,t:"En 1654, le chevalier de Méré interroge Pascal sur un jeu de dés et attire son attention sur le problème des partis, connu depuis au moins 250 ans dans les traités d'abaque italiens.",ref:"Statistical Science 39 (3), 2024",url:'https://projecteuclid.org/journals/statistical-science/volume-39/issue-3/Antoine-Gombaud-Chevalier-de-M%c3%a9r%c3%a9/10.1214/24-STS926.full'},
    {p:2,t:"Entre juillet et octobre 1654, Pascal et Fermat échangent sept lettres qui forment la genèse de la théorie des probabilités.",ref:"Université de Leyde, histoire de la statistique",url:'https://web.universiteitleiden.nl/fsw/verduin/stathist/sh_17.htm'},
    {p:2,t:"J. Norton soutient que l'analyse de Pascal et Fermat restait dans le cadre de la combinatoire des chances et n'apportait rien de fondamental.",ref:"J. D. Norton, « Chance Combinatorics », Perspectives on Science (2023)",url:'https://philsci-archive.pitt.edu/22597/1/chance_combinatorics.pdf'},
    {p:3,t:"L'Ars conjectandi, publié en 1713, huit ans après la mort de Jacques Bernoulli, contient la première version de la loi des grands nombres.",ref:"Wikipédia, « Ars Conjectandi »",url:'https://EN.wikipedia.com/wiki/Ars_Conjectandi'},
    {p:3,t:"Le De ratiociniis in ludo aleae de Huygens (1657) est le premier livre publié sur les probabilités et introduit l'espérance mathématique.",ref:"Université du Texas à El Paso",url:'https://math.utep.edu/Faculty/mleung/probabilityandstatistics/beg.html'},
    {p:6,t:"Les Grundbegriffe de Kolmogorov, parus en 1933, ont mis en place le formalisme mathématique moderne des probabilités.",ref:"G. Shafer et V. Vovk, « The origins and legacy of Kolmogorov's Grundbegriffe »",url:'https://ar5iv.arxiv.org/html/1802.06071'},
    {p:7,t:"L'axiomatisation de Kolmogorov fait figure d'orthodoxie, mais plusieurs interprétations importantes de la probabilité ne satisfont pas tous ses axiomes.",ref:"A. Hájek, « Interpretations of Probability », Stanford Encyclopedia of Philosophy",url:'https://plato.stanford.edu/archives/spr2007/entries/probability-interpret/'}
   ],
   figs:['ma7-partis','ma7-galton','ma7-monty','ma7-bayes'],
   sim:'grandsnombres',
   formules:[{f:'P(A ou B) = P(A) + P(B)  si A et B incompatibles',d:"L'axiome d'additivité de Kolmogorov, avec 0 ≤ P(A) ≤ 1 et P(certain) = 1."},{f:'P(A | B) = P(B | A) × P(A) / P(B)',d:"Formule de Bayes : la probabilité de A sachant B dépend de la probabilité de départ de A. L'oublier mène aux erreurs des faux positifs."},{f:'fréquence de succès en n essais → p  quand n → ∞',d:"Loi des grands nombres (Bernoulli, 1713) : l'écart typique entre fréquence et probabilité diminue comme 1/√n."}],
   experiences:[
    {y:'1654',t:'Pascal et Fermat',d:"Le problème des partis.",ref:'Correspondance',url:'https://web.universiteitleiden.nl/fsw/verduin/stathist/sh_17.htm'},
    {y:'1657',t:'Huygens',d:"Premier traité, l'espérance.",ref:'De ratiociniis in ludo aleae',url:'https://math.utep.edu/Faculty/mleung/probabilityandstatistics/beg.html'},
    {y:'1713',t:'Jacques Bernoulli',d:"La loi des grands nombres.",ref:'Ars conjectandi',url:'https://EN.wikipedia.com/wiki/Ars_Conjectandi'},
    {y:'1763',t:'Bayes',d:"Remonter des effets aux causes.",ref:'An Essay towards solving a Problem in the Doctrine of Chances',url:'https://webspace.ship.edu/cgboer/histofstats.html'},
    {y:'1812',t:'Laplace',d:"Théorie analytique des probabilités.",ref:'Laplace',url:'https://webspace.ship.edu/cgboer/histofstats.html'},
    {y:'1933',t:'Kolmogorov',d:"Les axiomes.",ref:'Grundbegriffe der Wahrscheinlichkeitsrechnung',url:'https://ar5iv.arxiv.org/html/1802.06071'}
   ],
   debats:[
    {t:"Qu'est-ce qu'une probabilité ?",statut:'debattu',d:"Fréquence limite, degré de croyance, propension physique : les interprétations coexistent et chacune rencontre des difficultés. Le calcul, lui, est le même pour toutes."},
    {t:"Le hasard quantique est-il irréductible ?",statut:'debattu',d:"L'interprétation standard le tient pour fondamental ; la théorie de de Broglie-Bohm ou l'interprétation des mondes multiples le rendent apparent. Les expériences ne départagent pas ces lectures (module 1)."},
    {t:"La correspondance de 1654 marque-t-elle la naissance des probabilités ?",statut:'debattu',d:"C'est le récit traditionnel. Des historiens rappellent les travaux antérieurs de Cardano et des maîtres d'abaque, et le rôle de Huygens et Bernoulli, plus décisif sur le plan conceptuel."}
   ],
   notions:[
    {t:'Probabilité',d:"Nombre entre 0 et 1 attribué à un événement, qui obéit aux axiomes de Kolmogorov."},
    {t:'Problème des partis',d:"Comment partager les mises d'un jeu interrompu ; à l'origine du calcul des probabilités en 1654."},
    {t:'Espérance',d:"Valeur moyenne d'une grandeur aléatoire, pondérée par les probabilités ; introduite par Huygens."},
    {t:'Loi des grands nombres',d:"La fréquence d'un événement dans une longue série d'essais indépendants tend vers sa probabilité."},
    {t:'Probabilité conditionnelle',d:"Probabilité d'un événement sachant qu'un autre s'est produit, notée P(A | B)."},
    {t:'Formule de Bayes',d:"Règle pour réviser la probabilité d'une hypothèse à la lumière de nouvelles observations."},
    {t:'Interprétation fréquentiste',d:"La probabilité est la fréquence limite d'un événement dans des essais répétés."},
    {t:'Interprétation bayésienne',d:"La probabilité est un degré de croyance rationnel, mis à jour par la formule de Bayes."},
    {t:'Propension',d:"Interprétation où la probabilité est une disposition physique d'un système à produire un résultat."}
   ],
   auteurs:[
    {a:'Blaise Pascal (1623-1662)',d:"Résout avec Fermat le problème des partis en 1654."},
    {a:'Pierre de Fermat (1601-1665)',d:"Correspondant de Pascal, par une méthode d'énumération des cas."},
    {a:'Christiaan Huygens (1629-1695)',d:"Publie en 1657 le premier traité et définit l'espérance."},
    {a:'Jacques Bernoulli (1655-1705)',d:"Démontre la loi des grands nombres dans l'Ars conjectandi (1713)."},
    {a:'Thomas Bayes (vers 1701-1761)',d:"Pose le problème de la probabilité des causes ; essai publié en 1763."},
    {a:'Pierre-Simon Laplace (1749-1827)',d:"Systématise le calcul des probabilités et l'inférence des causes."},
    {a:'Andreï Kolmogorov (1903-1987)',d:"Axiomatise les probabilités en 1933."}
   ],
   etrange:"Un test de dépistage fiable à 99 % peut se tromper la plupart du temps. Si une maladie touche une personne sur mille, sur 100 000 personnes testées on trouve environ 100 malades détectés, mais aussi près de 1 000 faux positifs : un test positif ne signifie la maladie qu'une fois sur onze.",
   retenir:["Le calcul des probabilités naît au XVIIᵉ siècle de problèmes de jeux, avec Pascal, Fermat et Huygens.","La loi des grands nombres (Bernoulli, 1713) relie la probabilité d'un coup à la fréquence sur un grand nombre d'essais.","La formule de Bayes permet de réviser une probabilité à la lumière des données ; oublier la probabilité de départ mène à de lourdes erreurs.","Kolmogorov fonde en 1933 les probabilités sur trois axiomes.","Ce qu'est une probabilité (fréquence, croyance, propension) reste une question philosophique ouverte."],
   quiz:[
    {q:"Quel problème déclenche la correspondance de Pascal et Fermat ?",c:["La trajectoire des planètes","Le partage des mises d'une partie interrompue","La mesure de la Terre","Le calcul de π"],r:1,e:"Il faut partager selon les chances de gagner qu'aurait chaque joueur si la partie continuait."},
    {q:"Que dit la loi des grands nombres ?",c:["Les grands nombres sont plus probables","La fréquence observée tend vers la probabilité quand le nombre d'essais augmente","Après une série de piles, face devient plus probable","Le hasard disparaît"],r:1,e:"Elle ne dit pas que le hasard « compense » : chaque lancer reste indépendant, c'est la proportion qui se stabilise."},
    {q:"Au jeu de Monty Hall, faut-il changer de porte ?",c:["Non, c'est 50-50","Oui : on passe de 1/3 à 2/3 de chances","Cela ne change rien","Seulement si l'animateur hésite"],r:1,e:"L'animateur, qui sait où est le prix, apporte une information en ouvrant une porte perdante."},
    {q:"Pourquoi un test fiable à 99 % peut-il donner surtout des faux positifs ?",c:["Parce qu'il est mal fabriqué","Parce que la maladie est rare : les 1 % d'erreurs sur les nombreux bien-portants dépassent les vrais malades","Parce que les malades mentent","À cause de la loi des grands nombres"],r:1,e:"C'est le rôle de la probabilité de départ dans la formule de Bayes."},
    {q:"Qu'apportent les axiomes de Kolmogorov ?",c:["Une définition philosophique du hasard","Un cadre mathématique rigoureux dont tout le calcul se déduit","La preuve que le hasard existe","Une méthode de pari"],r:1,e:"Ils fixent les règles du calcul, mais laissent ouverte la question de ce que mesure une probabilité."},
    {q:"Que mesure une probabilité selon l'interprétation bayésienne ?",c:["Une fréquence limite","Un degré de croyance rationnel, révisé par les données","Une propriété du dé","Une erreur de mesure"],r:1,e:"Le fréquentiste parle de séries d'essais ; le bayésien de croyance mise à jour par la formule de Bayes."}
   ],
   plus:[
    {k:'Encyclopédie',t:'Interpretations of Probability',s:'A. Hájek, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/archives/spr2007/entries/probability-interpret/'},
    {k:'Article',t:"The origins and legacy of Kolmogorov's Grundbegriffe",s:'G. Shafer et V. Vovk',url:'https://ar5iv.arxiv.org/html/1802.06071'},
    {k:'Article',t:'Chance Combinatorics',s:'J. D. Norton, université de Pittsburgh',url:'https://philsci-archive.pitt.edu/22597/1/chance_combinatorics.pdf'},
    {k:'Lien',t:'Le hasard quantique',s:'Voir le module 1, physique quantique'},
    {k:'Lien',t:'Le hasard existe-t-il ?',s:'Grande question (à venir)'}
   ]},
  {id:'ma8',p:3,num:'3.2',titre:"Statistiques",titreAcc:'et inférence',
   accroche:"Comment tirer une conclusion générale de quelques observations ? Courbe en cloche, moindres carrés, tests et valeurs p : la statistique a donné aux sciences leur méthode pour raisonner dans l'incertain. Mal utilisée, elle produit aussi des résultats qui ne se reproduisent pas.",
   chiffres:[{v:'1733',u:'',l:"De Moivre obtient la courbe en cloche comme approximation de la loi binomiale"},{v:'5 %',u:'',l:"Seuil conventionnel de significativité popularisé par Fisher à partir de 1925"},{v:'36 %',u:'',l:"Part de 100 études de psychologie dont la réplication a donné un résultat significatif (2015)"},{v:'1/√n',u:'',l:"Vitesse à laquelle l'incertitude d'une moyenne diminue avec la taille de l'échantillon"}],
   synthese:[
    "La statistique naît de deux sources. D'un côté, les États veulent compter leurs populations, leurs naissances et leurs décès : en 1662, John Graunt tire des tables de mortalité de Londres les premières régularités démographiques. De l'autre, les astronomes doivent combiner des observations entachées d'erreurs. La rencontre de ces besoins avec le calcul des probabilités donne, au XIXᵉ siècle, une science de l'inférence.",
    "En 1733, Abraham de Moivre montre que la loi qui compte les succès dans un grand nombre d'essais s'approche d'une courbe en forme de cloche. En 1805, Legendre propose la méthode des moindres carrés pour ajuster une droite ou une courbe à des mesures dispersées. Gauss, en 1809, la justifie en supposant que les erreurs suivent cette courbe en cloche, qui portera son nom. En 1810, Laplace démontre le théorème central limite : la somme d'un grand nombre de petites causes indépendantes suit approximativement une loi normale, quelle que soit leur loi propre.",
    "Ce théorème explique l'omniprésence de la cloche : tailles, erreurs de mesure, moyennes d'échantillons. Au XIXᵉ siècle, Adolphe Quetelet l'applique aux sociétés et invente « l'homme moyen ». Francis Galton, avec sa planche à clous, montre comment des chocs aléatoires dessinent une cloche, et découvre la régression vers la moyenne et la corrélation. Ces outils sont aussi mis au service de l'eugénisme par Galton, Pearson et Fisher, rappel que les méthodes n'ont pas de neutralité morale garantie.",
    "Au XXᵉ siècle, Ronald Fisher, puis Jerzy Neyman et Egon Pearson, fondent la statistique inférentielle. On formule une hypothèse nulle, par exemple « le médicament n'a pas d'effet », et l'on calcule la valeur p : la probabilité d'observer des données au moins aussi extrêmes si cette hypothèse était vraie. Fisher, dans son manuel de 1925, propose 5 % comme seuil commode pour juger un résultat digne d'attention. L'essai randomisé, où le hasard décide qui reçoit le traitement, devient l'étalon de la preuve en médecine.",
    "Le principe est simple, l'usage délicat. Une valeur p n'est pas la probabilité que l'hypothèse soit vraie, ni la taille de l'effet. En 2016, l'Association américaine de statistique publie une déclaration qui rappelle ces limites et met en garde contre le culte du seuil de 5 %. Avec ce seuil, une étude sur vingt menées sur un effet inexistant donne un résultat « significatif » par pur hasard.",
    "Ces faiblesses ont éclaté avec la crise de la reproductibilité. En 2015, l'Open Science Collaboration tente de reproduire 100 études de psychologie publiées dans de grandes revues : 97 % des originaux rapportaient un effet significatif, contre 36 % des réplications, et les effets mesurés étaient en moyenne deux fois plus faibles. Des difficultés comparables touchent la recherche biomédicale ou l'économie. Les causes sont connues : petits échantillons, multiplication des analyses jusqu'à trouver p < 0,05, publication sélective des résultats positifs.",
    "Les remèdes sont en partie statistiques, en partie institutionnels : pré-enregistrer les hypothèses et les analyses avant de recueillir les données, augmenter la taille des échantillons, publier les résultats négatifs, rapporter des intervalles de confiance et des tailles d'effet plutôt que des verdicts binaires. Les méthodes bayésiennes, qui calculent directement la probabilité d'une hypothèse à partir d'une probabilité initiale explicite, connaissent un renouveau.",
    "La statistique pose une question épistémologique ancienne, celle de l'induction formulée par Hume : comment justifier le passage de cas observés à une loi générale ? Elle ne la résout pas, mais elle en mesure le risque. Une conclusion statistique est toujours assortie d'une marge d'erreur et d'une probabilité de se tromper. Savoir les lire est devenu une compétence civique, des sondages aux essais cliniques."
   ],
   textes:[
    {p:2,t:"La loi normale et le cas binomial du théorème central limite datent de la note Approximatio de De Moivre, en 1733.",ref:"N. Bingham, Imperial College, « The heroic period of probability »",url:'https://www.ma.ic.ac.uk/~bin06/Papers/heroics.pdf'},
    {p:2,t:"Legendre propose en 1805 de minimiser la somme des carrés des écarts ; Gauss montre en 1809 que la méthode est optimale si les erreurs suivent la loi normale.",ref:"Britannica, « The spread of statistical mathematics »",url:'https://britannica.com/science/probability/The-spread-of-statistical-mathematics'},
    {p:2,t:"Au début de 1810, Laplace énonce le théorème central limite : l'agrégat d'un grand nombre d'erreurs est approximativement normal.",ref:"Université de l'Iowa, histoire de la statistique",url:'https://homepage.divms.uiowa.edu/~dzimmer/alphaseminar/Statistics-history.pdf'},
    {p:4,t:"En 1925, Fisher publie Statistical Methods for Research Workers, manuel qui diffuse ses méthodes dans les sciences expérimentales.",ref:"MacTutor, « R A Fisher: History of Statistics »",url:'https://mathshistory.st-andrews.ac.uk/Extras/Fisher_Statistics_History'},
    {p:6,t:"Alors que 97 % des résultats originaux étaient statistiquement significatifs, ce ne fut le cas que de 36 % des réplications.",ref:"Open Science Collaboration, Science 349 (2015), via British Psychological Society",url:'https://bps.org.uk/research-digest/what-happened-when-psychologists-tried-replicate-100-previously-published-findings'},
    {p:6,t:"La taille moyenne des effets répliqués était la moitié de celle des effets originaux.",ref:"Open Science Collaboration, « Estimating the reproducibility of psychological science », Science (2015)",url:'https://dspace.library.uu.nl/bitstream/1874/329878/1/aac4716.full.pdf'}
   ],
   figs:['ma8-bell','ma8-pvalue','ma8-crisis','ma8-frise'],
   sim:'echantillon',
   formules:[{f:'φ(x) = e^(−x²/2) / √(2π)',d:"Densité de la loi normale centrée réduite : la courbe en cloche. 68 % des valeurs sont à moins d'un écart type de la moyenne, 95 % à moins de deux."},{f:'Écart type de la moyenne = σ / √n',d:"Pour diviser l'incertitude par deux, il faut un échantillon quatre fois plus grand."},{f:'p = P(données au moins aussi extrêmes | H₀ vraie)',d:"La valeur p se calcule en supposant l'hypothèse nulle vraie. Ce n'est pas la probabilité que H₀ soit vraie."}],
   experiences:[
    {y:'1662',t:'Graunt',d:"Régularités des tables de mortalité.",ref:'Observations upon the Bills of Mortality',url:'https://facweb.cdm.depaul.edu/sjost/it223/notes/0105.htm'},
    {y:'1733',t:'De Moivre',d:"La courbe en cloche.",ref:'Approximatio',url:'https://www.ma.ic.ac.uk/~bin06/Papers/heroics.pdf'},
    {y:'1809',t:'Gauss',d:"Moindres carrés et loi normale.",ref:'Theoria motus',url:'https://britannica.com/science/probability/The-spread-of-statistical-mathematics'},
    {y:'1810',t:'Laplace',d:"Le théorème central limite.",ref:'Mémoire de 1810',url:'https://homepage.divms.uiowa.edu/~dzimmer/alphaseminar/Statistics-history.pdf'},
    {y:'1925',t:'Fisher',d:"Tests et seuil de 5 %.",ref:'Statistical Methods for Research Workers',url:'https://mathshistory.st-andrews.ac.uk/Extras/Fisher_Statistics_History'},
    {y:'2015',t:'Reproductibilité',d:"36 % de réplications significatives.",ref:'Open Science Collaboration, Science',url:'https://www.doi.org/10.1038/nature.2015.18248'}
   ],
   debats:[
    {t:"Faut-il abandonner le seuil de 5 % ?",statut:'debattu',d:"Certains proposent de l'abaisser à 0,5 %, d'autres de renoncer à tout seuil au profit d'intervalles et de tailles d'effet. Les revues et les disciplines n'ont pas adopté de règle commune."},
    {t:"Fréquentistes ou bayésiens ?",statut:'debattu',d:"Les méthodes fréquentistes évitent de choisir une probabilité initiale ; les bayésiennes répondent directement à la question posée mais dépendent de ce choix. Beaucoup de statisticiens utilisent les deux selon les problèmes."},
    {t:"La crise de la reproductibilité touche-t-elle toutes les sciences ?",statut:'probable',d:"Elle est documentée en psychologie, en biomédecine et en économie. Les sciences à grands échantillons et à théories quantitatives précises, comme la physique des particules, utilisent des seuils beaucoup plus stricts (5 sigmas, soit environ 3 chances sur 10 millions)."},
    {t:"Combien de résultats publiés sont faux ?",statut:'debattu',d:"L'estimation dépend du domaine, de la taille des études et de la proportion d'hypothèses vraies testées. Les chiffres alarmistes comme les plus rassurants reposent sur des hypothèses discutées."}
   ],
   notions:[
    {t:'Échantillon',d:"Partie d'une population observée pour en tirer des conclusions sur l'ensemble."},
    {t:'Loi normale',d:"Loi de probabilité en forme de cloche, définie par sa moyenne et son écart type."},
    {t:'Écart type',d:"Mesure de la dispersion des valeurs autour de leur moyenne."},
    {t:'Théorème central limite',d:"La somme ou la moyenne de nombreuses variables indépendantes suit approximativement une loi normale."},
    {t:'Moindres carrés',d:"Méthode d'ajustement qui minimise la somme des carrés des écarts entre données et modèle."},
    {t:'Hypothèse nulle',d:"Hypothèse d'absence d'effet, que le test cherche à mettre à l'épreuve."},
    {t:'Valeur p',d:"Probabilité d'obtenir des données au moins aussi extrêmes si l'hypothèse nulle était vraie."},
    {t:'Intervalle de confiance',d:"Fourchette de valeurs plausibles pour un paramètre, obtenue par une méthode qui l'encadre dans une proportion fixée des cas."},
    {t:'Essai randomisé',d:"Expérience où le hasard attribue les traitements, pour neutraliser les facteurs cachés."},
    {t:'Pré-enregistrement',d:"Dépôt public des hypothèses et des analyses avant la collecte des données."}
   ],
   auteurs:[
    {a:'Abraham de Moivre (1667-1754)',d:"Découvre la courbe en cloche comme approximation (1733)."},
    {a:'Carl Friedrich Gauss (1777-1855)',d:"Justifie les moindres carrés par la loi normale (1809)."},
    {a:'Adolphe Quetelet (1796-1874)',d:"Applique la statistique aux sociétés et invente l'« homme moyen »."},
    {a:'Francis Galton (1822-1911)',d:"Régression, corrélation, planche à clous ; promoteur de l'eugénisme."},
    {a:'Ronald A. Fisher (1890-1962)',d:"Fonde les tests de signification et la planification des expériences."},
    {a:'Jerzy Neyman (1894-1981)',d:"Théorie des tests d'hypothèses et des intervalles de confiance, avec Egon Pearson."}
   ],
   etrange:"Lancez au hasard des billes sur une planche hérissée de clous : chacune rebondit à gauche ou à droite de façon imprévisible, et pourtant leur tas dessine toujours la même cloche. L'ordre collectif naît du désordre individuel.",
   retenir:["La courbe en cloche apparaît chez De Moivre (1733) ; Gauss et Laplace en font la loi des erreurs.","Le théorème central limite explique sa présence partout où s'additionnent de nombreuses petites causes.","La valeur p mesure la compatibilité des données avec une hypothèse nulle, pas la probabilité qu'elle soit vraie.","La crise de la reproductibilité vient de petits échantillons, d'analyses multiples et de publications sélectives.","Pré-enregistrement, grands échantillons et intervalles de confiance sont des réponses en cours de généralisation."],
   quiz:[
    {q:"Que dit le théorème central limite ?",c:["Toute mesure est exacte","La somme de nombreuses causes indépendantes suit approximativement une loi normale","Les moyennes sont toujours nulles","La cloche est symétrique"],r:1,e:"Laplace l'énonce en 1810 ; c'est la raison de l'omniprésence de la courbe en cloche."},
    {q:"Pour diviser par deux l'incertitude sur une moyenne, il faut :",c:["doubler l'échantillon","quadrupler l'échantillon","le diviser par deux","ajouter une mesure"],r:1,e:"L'incertitude décroît comme 1/√n."},
    {q:"Une valeur p de 0,03 signifie :",c:["qu'il y a 3 % de chances que l'hypothèse nulle soit vraie","que des données au moins aussi extrêmes auraient 3 % de chances si l'hypothèse nulle était vraie","que l'effet est de 3 %","que le résultat est vrai à 97 %"],r:1,e:"Confondre ces deux probabilités est l'erreur la plus répandue dans l'usage des tests."},
    {q:"Avec un seuil de 5 %, que se passe-t-il si l'on teste vingt hypothèses toutes fausses ?",c:["Aucune n'est significative","En moyenne, une sera « significative » par hasard","Toutes sont significatives","Le seuil s'ajuste seul"],r:1,e:"C'est le problème des comparaisons multiples, à l'origine de nombreux faux résultats."},
    {q:"Quel a été le principal résultat du projet de reproductibilité en psychologie (2015) ?",c:["Toutes les études ont été reproduites","36 % des réplications seulement ont donné un résultat significatif","Aucune étude n'a été reproduite","Les effets répliqués étaient plus forts"],r:1,e:"Contre 97 % pour les études originales ; les effets mesurés étaient en moyenne deux fois plus faibles."},
    {q:"Pourquoi l'essai randomisé est-il l'étalon de la preuve en médecine ?",c:["Parce qu'il est moins cher","Parce que le hasard répartit aussi les facteurs cachés entre les groupes","Parce qu'il évite les statistiques","Parce qu'il ne demande pas de patients"],r:1,e:"Sans randomisation, une différence pourrait venir d'un facteur non mesuré plutôt que du traitement."}
   ],
   plus:[
    {k:'Article',t:'Estimating the reproducibility of psychological science',s:'Open Science Collaboration, Science (2015)',url:'https://dspace.library.uu.nl/bitstream/1874/329878/1/aac4716.full.pdf'},
    {k:'Source',t:'R A Fisher: History of Statistics',s:'MacTutor, université de St Andrews',url:'https://mathshistory.st-andrews.ac.uk/Extras/Fisher_Statistics_History'},
    {k:'Livre',t:'The History of Statistics',s:'S. Stigler (1986), Harvard University Press',url:'https://york.ac.uk/depts/maths/histstat/stiglercontents.htm'},
    {k:'Lien',t:'Le calcul des probabilités',s:'Voir le chapitre 3.1'},
    {k:'Lien',t:'Comment sait-on ce que l\'on sait ?',s:'Grande question (à venir)'}
   ]},
  {id:'ma9',p:3,num:'3.3',titre:"Information",titreAcc:'et calcul',
   accroche:"Qu'est-ce qu'un calcul ? En 1936, Alan Turing répond par une machine imaginaire si simple qu'elle tient en quelques règles, et montre qu'il existe des questions qu'aucune machine ne pourra jamais trancher. Douze ans plus tard, Claude Shannon mesure l'information en bits. Le monde numérique repose sur ces deux idées.",
   chiffres:[{v:'1936',u:'',l:"Turing et Church définissent le calcul et démontrent l'indécidabilité"},{v:'1948',u:'',l:"Shannon publie la théorie mathématique de la communication"},{v:'1',u:'bit',l:"Information d'une réponse oui ou non également probable"},{v:'1 M$',u:'',l:"Prix offert par l'Institut Clay pour résoudre la question P = NP"}],
   synthese:[
    "En 1928, David Hilbert pose le problème de la décision : existe-t-il une méthode mécanique qui, pour tout énoncé mathématique formalisé, dise en un nombre fini d'étapes s'il est démontrable ? Pour répondre non, il fallait d'abord définir précisément ce qu'est une « méthode mécanique », notion jusque-là intuitive. Trois définitions apparaissent presque simultanément : les fonctions récursives de Gödel et Herbrand, le lambda-calcul d'Alonzo Church, et la machine d'Alan Turing.",
    "La machine de Turing, décrite dans un article de 1936, se compose d'un ruban infini divisé en cases, d'une tête qui lit et écrit un symbole à la fois, et d'une table finie de règles : dans tel état, si je lis tel symbole, j'écris ceci, je me déplace d'une case et je passe dans tel état. Turing l'a conçue en analysant ce que fait une personne qui calcule avec un crayon. Il montre aussi qu'une seule machine, dite universelle, peut imiter toutes les autres si on lui fournit leur table sur le ruban : c'est l'idée du programme enregistré, au cœur de tous les ordinateurs.",
    "Les définitions de Church et de Turing, très différentes en apparence, se révèlent équivalentes : elles caractérisent exactement les mêmes fonctions. D'où la thèse de Church-Turing : tout ce qui est calculable par une méthode effective est calculable par une machine de Turing. Ce n'est pas un théorème, car « méthode effective » n'a pas de définition mathématique ; c'est une hypothèse sur ce que signifie calculer, qu'aucun contre-exemple n'a jamais ébranlée.",
    "Turing démontre ensuite qu'il n'existe aucun programme capable de dire, pour n'importe quel programme et n'importe quelle donnée, si le calcul s'arrêtera un jour : c'est le problème de l'arrêt. La preuve reprend l'argument diagonal de Cantor (chapitre 4.1) : un programme qui saurait le faire pourrait être retourné contre lui-même. Church obtient de son côté l'indécidabilité du problème de la décision. Il existe donc des questions précises, à réponse oui ou non, qu'aucun algorithme ne peut résoudre.",
    "En 1948, Claude Shannon, ingénieur aux laboratoires Bell, publie « Une théorie mathématique de la communication ». Il laisse de côté le sens des messages pour ne s'intéresser qu'à leur incertitude : l'information est ce qui réduit le nombre de possibilités. Il en propose une mesure, l'entropie, et une unité, le bit, terme qu'il attribue à John Tukey. Un message d'une lettre choisie parmi deux également probables apporte un bit ; parmi 1 024, dix bits.",
    "Shannon démontre deux théorèmes fondateurs. On ne peut pas comprimer un message, en moyenne, au-dessous de son entropie : c'est la limite de toute compression. Et sur un canal bruité, on peut transmettre sans erreur à condition de rester sous une certaine capacité, grâce à des codes correcteurs qui ajoutent une redondance bien choisie. Toutes les communications numériques, du téléphone aux sondes spatiales, reposent sur ces résultats.",
    "Après la calculabilité vient la complexité : un problème soluble en principe peut demander un temps astronomique. La classe P regroupe les problèmes résolus en un temps qui croît comme une puissance de la taille des données ; la classe NP, ceux dont on peut vérifier rapidement une solution proposée. Tout problème de P est dans NP, mais on ignore si l'inverse est vrai. La question P = NP figure parmi les sept problèmes du millénaire de l'Institut Clay ; la plupart des chercheurs pensent que P ≠ NP, et la sécurité de la cryptographie actuelle repose sur des hypothèses voisines.",
    "Ces théories prolongent la question du chapitre suivant et du chapitre 4.2 : les limites du calcul sont aussi des limites de la démonstration. Elles nourrissent des débats actuels. L'esprit humain est-il une machine de Turing ? Les lois physiques permettent-elles des calculs qu'aucune machine de Turing ne ferait ? L'ordinateur quantique (module 1) ne calcule rien de plus en principe, mais pourrait résoudre certains problèmes beaucoup plus vite."
   ],
   textes:[
    {p:1,t:"L'article de Church de 1936, qui introduit le lambda-calcul, montre l'insolubilité du problème de la décision et précède les travaux de Turing sur le problème de l'arrêt.",ref:"Wikipédia, « Alonzo Church »",url:'https://www.wikipedia.org/wiki/Alonzo_Church'},
    {p:2,t:"L'un des apports de Turing en 1936 fut de remplacer le prédicat informel « peut être fait par une méthode effective » par un prédicat formellement exact.",ref:"B. J. Copeland, « The Church-Turing Thesis », Stanford Encyclopedia of Philosophy",url:'https://plato.stanford.edu/Entries/church-turing/'},
    {p:3,t:"Les prédicats proposés par Church et Turing se révèlent équivalents : chacun désigne le même ensemble de fonctions mathématiques.",ref:"Stanford Encyclopedia of Philosophy, ibid.",url:'https://plato.stanford.edu/entrieS/church-turing/'},
    {p:3,t:"La notion de méthode effective est informelle : l'exigence qu'elle ne demande aucune intuition ni ingéniosité reste sans définition précise.",ref:"Stanford Encyclopedia of Philosophy, ibid.",url:'https://plato.stanford.edu/entrieS/church-turing/'},
    {p:5,t:"L'article de Shannon développe les notions d'entropie et de redondance et introduit le terme bit, que Shannon attribue à John Tukey.",ref:"Wikipédia, « A Mathematical Theory of Communication »",url:'https://wikipedia.com/wiki/Mathematical_Theory_of_Communication'},
    {p:5,t:"L'article paraît en deux parties dans les numéros de juillet et d'octobre 1948 du Bell System Technical Journal.",ref:"Notices of the AMS (2002)",url:'https://community.ams.org/journals/notices/200201/fea-shannon.pdf'}
   ],
   figs:['ma9-machine','ma9-halt','ma9-bits','ma9-pnp'],
   sim:'turing',
   formules:[{f:'H = − Σ pᵢ log₂ pᵢ',d:"Entropie de Shannon, en bits : l'incertitude moyenne d'une source. Elle vaut 1 pour une pièce équilibrée et diminue si la pièce est truquée."},{f:'C = B log₂(1 + S/N)',d:"Capacité d'un canal de largeur de bande B et de rapport signal sur bruit S/N : au-delà, aucune transmission fiable n'est possible."},{f:'P ⊆ NP   et   P = NP ?',d:"Tout problème résoluble rapidement est vérifiable rapidement. La réciproque est la grande question ouverte de l'informatique théorique."}],
   experiences:[
    {y:'1928',t:'Hilbert',d:"Le problème de la décision.",ref:'Entscheidungsproblem',url:'https://plato.stanford.edu/Entries/church-turing/'},
    {y:'1936',t:'Church',d:"Lambda-calcul, problème indécidable.",ref:'American Journal of Mathematics',url:'https://www.wikipedia.org/wiki/Alonzo_Church'},
    {y:'1936',t:'Turing',d:"La machine, le problème de l'arrêt.",ref:'On Computable Numbers',url:'https://plato.stanford.edu/Entries/church-turing/'},
    {y:'1948',t:'Shannon',d:"L'information mesurée en bits.",ref:'Bell System Technical Journal',url:'https://wikipedia.com/wiki/Mathematical_Theory_of_Communication'},
    {y:'1971',t:'Cook',d:"La question P = NP est posée.",ref:'The complexity of theorem-proving procedures',url:'https://en.wikipedia.org/wiki/P_versus_NP_problem'},
    {y:'2000',t:'Institut Clay',d:"P = NP, problème du millénaire.",ref:'Millennium Prize Problems',url:'https://www.claymath.org/millennium-problems/'}
   ],
   debats:[
    {t:'La thèse de Church-Turing est-elle vraie ?',statut:'probable',d:"Aucune méthode effective connue n'échappe aux machines de Turing, et toutes les définitions proposées se sont révélées équivalentes. Mais la thèse ne peut pas être démontrée, faute de définition mathématique de « méthode effective »."},
    {t:'P = NP ?',statut:'debattu',d:"La question est ouverte depuis 1971. La plupart des spécialistes pensent que P ≠ NP, sans preuve ; une réponse positive bouleverserait la cryptographie et l'optimisation."},
    {t:"L'esprit humain est-il une machine de Turing ?",statut:'speculatif',d:"Lucas puis Penrose ont soutenu que le théorème de Gödel prouve le contraire ; la plupart des logiciens jugent l'argument invalide. La question reste ouverte et dépasse les mathématiques."},
    {t:"La physique permet-elle de dépasser la machine de Turing ?",statut:'speculatif',d:"Des modèles d'« hypercalcul » ont été proposés, mais aucun dispositif physique réalisable n'est connu. L'ordinateur quantique accélère certains calculs sans sortir du calculable."}
   ],
   notions:[
    {t:'Algorithme',d:"Suite finie d'instructions précises qui résout un problème en un nombre fini d'étapes."},
    {t:'Machine de Turing',d:"Modèle abstrait de calcul : un ruban, une tête de lecture-écriture et une table finie de règles."},
    {t:'Machine universelle',d:"Machine de Turing capable d'imiter n'importe quelle autre à partir de sa description ; modèle de l'ordinateur."},
    {t:'Thèse de Church-Turing',d:"Tout ce qui est calculable par une méthode effective l'est par une machine de Turing."},
    {t:"Problème de l'arrêt",d:"Décider si un programme donné s'arrête sur une donnée ; aucun algorithme ne le résout en général."},
    {t:'Indécidable',d:"Se dit d'un problème qu'aucun algorithme ne peut résoudre pour toutes les données."},
    {t:'Bit',d:"Unité d'information : celle d'un choix entre deux possibilités également probables."},
    {t:'Entropie de Shannon',d:"Mesure de l'incertitude moyenne d'une source d'information, en bits."},
    {t:'Code correcteur',d:"Ajout de redondance qui permet de détecter et corriger des erreurs de transmission."},
    {t:'P et NP',d:"Problèmes résolubles rapidement, et problèmes dont une solution se vérifie rapidement."}
   ],
   auteurs:[
    {a:'David Hilbert (1862-1943)',d:"Pose en 1928 le problème de la décision."},
    {a:'Alonzo Church (1903-1995)',d:"Invente le lambda-calcul et démontre l'indécidabilité du problème de la décision (1936)."},
    {a:'Alan Turing (1912-1954)',d:"Définit la machine qui porte son nom et démontre l'indécidabilité de l'arrêt (1936)."},
    {a:'Claude Shannon (1916-2001)',d:"Fonde la théorie de l'information (1948)."},
    {a:'Stephen Cook (né en 1939)',d:"Formule en 1971 la question P = NP."}
   ],
   etrange:"On ne sait pas combien de pas peut faire, au maximum, une machine de Turing à six états qui finit par s'arrêter. Pour cinq états, la réponse (47 176 870) n'a été démontrée qu'en 2024, par une collaboration en ligne vérifiée par ordinateur. Au-delà, la question touche à des problèmes ouverts de mathématiques.",
   retenir:["Turing (1936) définit le calcul par une machine abstraite ; Church le fait par le lambda-calcul, et les deux définitions sont équivalentes.","Une machine universelle peut exécuter n'importe quel programme : c'est le principe de l'ordinateur.","Le problème de l'arrêt est indécidable : certaines questions précises n'ont pas de solution algorithmique.","Shannon (1948) mesure l'information en bits et fixe les limites de la compression et de la transmission.","La question P = NP, sur la difficulté des calculs, reste ouverte."],
   quiz:[
    {q:"Que voulait savoir Hilbert avec le problème de la décision ?",c:["Si les mathématiques sont vraies","S'il existe une méthode mécanique pour décider de tout énoncé formalisé","Combien il y a de nombres premiers","Comment construire un ordinateur"],r:1,e:"Church et Turing montrent en 1936 qu'une telle méthode n'existe pas."},
    {q:"Qu'est-ce qu'une machine de Turing universelle ?",c:["Une machine très rapide","Une machine qui imite toute autre machine à partir de sa description","Une machine sans ruban","Une machine quantique"],r:1,e:"C'est l'idée du programme enregistré, réalisée par les ordinateurs."},
    {q:"Pourquoi la thèse de Church-Turing n'est-elle pas un théorème ?",c:["Parce qu'elle est fausse","Parce que la notion intuitive de méthode effective n'a pas de définition mathématique","Parce que Turing n'a pas fini sa preuve","Parce qu'elle concerne la physique"],r:1,e:"Elle relie une notion informelle à une notion formelle ; on peut la conforter, pas la démontrer."},
    {q:"Que dit le problème de l'arrêt ?",c:["Tout programme finit par s'arrêter","Aucun algorithme ne peut décider, pour tout programme et toute donnée, si le calcul s'arrête","Les ordinateurs plantent souvent","On peut toujours prévoir la durée d'un calcul"],r:1,e:"La preuve utilise un argument diagonal : un tel décideur pourrait être retourné contre lui-même."},
    {q:"Combien de bits faut-il pour désigner une case parmi 64 également probables ?",c:["2","6","8","64"],r:1,e:"2⁶ = 64 : six questions oui ou non suffisent, comme sur un échiquier."},
    {q:"Que signifie la question P = NP ?",c:["Les problèmes P sont-ils plus nombreux ?","Tout problème dont on vérifie vite une solution peut-il aussi être résolu vite ?","Les ordinateurs quantiques existent-ils ?","Le calcul est-il infini ?"],r:1,e:"La plupart des chercheurs pensent que non, mais personne ne l'a démontré."}
   ],
   plus:[
    {k:'Encyclopédie',t:'The Church-Turing Thesis',s:'B. J. Copeland, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/Entries/church-turing/'},
    {k:'Article',t:'Claude Shannon (1916-2001)',s:'Notices of the AMS (2002)',url:'https://community.ams.org/journals/notices/200201/fea-shannon.pdf'},
    {k:'Source',t:'A Mathematical Theory of Communication',s:'C. Shannon (1948)',url:'https://wikipedia.com/wiki/Mathematical_Theory_of_Communication'},
    {k:'Lien',t:"L'information quantique",s:'Voir le module 1'},
    {k:'Lien',t:'Gödel et les limites de la preuve',s:'Voir le chapitre 4.2'}
   ]},
  {id:'ma10',p:4,num:'4.1',titre:"L'infini",titreAcc:'de Cantor',
   accroche:"Il y a autant de nombres pairs que de nombres entiers, mais plus de nombres réels que d'entiers. En montrant qu'il existe des infinis de tailles différentes, Georg Cantor a créé la théorie des ensembles, sur laquelle reposent aujourd'hui toutes les mathématiques, et déclenché une crise de leurs fondements.",
   chiffres:[{v:'1874',u:'',l:"Cantor démontre que les nombres réels ne peuvent pas être comptés"},{v:'ℵ₀',u:'',l:"Aleph zéro, le plus petit infini : celui des entiers naturels"},{v:'1891',u:'',l:"Argument de la diagonale : il n'y a pas d'infini le plus grand"},{v:'1963',u:'',l:"Cohen montre que l'hypothèse du continu ne peut être ni prouvée ni réfutée"}],
   synthese:[
    "Depuis Aristote, la tradition distingue l'infini potentiel, celui d'un processus qui peut toujours continuer, et l'infini actuel, une totalité infinie achevée, que l'on jugeait contradictoire. En 1638, Galilée remarque un paradoxe : on peut associer chaque entier à son carré, 1 à 1, 2 à 4, 3 à 9, si bien qu'il y a autant de carrés que d'entiers, alors que les carrés ne sont qu'une partie des entiers. Il en conclut que les notions de plus grand et d'égal ne s'appliquent pas à l'infini.",
    "Georg Cantor, à Halle, prend le parti inverse. Deux ensembles ont le même nombre d'éléments, la même « puissance », si l'on peut les mettre en correspondance un à un. Qu'un ensemble infini soit en correspondance avec une de ses parties n'est plus un paradoxe : c'est la définition même de l'infini, que Dedekind formule à la même époque. Les entiers pairs, les carrés, et même les fractions sont en correspondance avec les entiers : ces ensembles sont dénombrables, de taille ℵ₀.",
    "En décembre 1873, Cantor découvre que les nombres réels, eux, ne peuvent pas être mis en liste ; il le publie en 1874. En 1891, il en donne une preuve plus simple, l'argument de la diagonale : supposons une liste de tous les nombres réels entre 0 et 1 ; formons un nombre dont la n-ième décimale diffère de la n-ième décimale du n-ième nombre de la liste. Ce nombre n'est nulle part dans la liste. Aucune liste n'est complète : il y a strictement plus de réels que d'entiers.",
    "Le même argument montre que l'ensemble des parties d'un ensemble est toujours plus grand que l'ensemble lui-même. Il n'existe donc pas d'infini le plus grand : au-dessus de chaque infini s'en trouve un autre, en une hiérarchie sans fin, que Cantor nomme avec la lettre hébraïque aleph. Il montre aussi, à sa propre stupeur, qu'une droite et un carré ont autant de points l'un que l'autre : « je le vois, mais je ne le crois pas », écrit-il à Dedekind en 1877.",
    "Ces idées rencontrent une opposition violente. Leopold Kronecker, influent à Berlin, refuse de parler d'objets qu'on ne peut construire en un nombre fini d'étapes ; Poincaré juge la théorie malsaine. Cantor, sujet à de graves dépressions, passe ses dernières années en partie en clinique. D'autres mathématiciens, au contraire, l'adoptent avec enthousiasme : Hilbert déclare en 1926 que nul ne nous chassera du paradis que Cantor a créé pour nous.",
    "Le paradis contient pourtant des pièges. Cantor lui-même, puis Burali-Forti, rencontrent des contradictions en considérant « l'ensemble de tous les ensembles ». En 1901, Bertrand Russell en trouve une plus simple : l'ensemble de tous les ensembles qui ne se contiennent pas eux-mêmes se contient-il lui-même ? S'il se contient, il ne devrait pas ; s'il ne se contient pas, il devrait. Sa lettre à Frege, en 1902, ruine le système logique que celui-ci venait d'achever.",
    "La réponse est l'axiomatisation. Zermelo en 1908, puis Fraenkel et d'autres, fixent des règles précises de formation des ensembles qui évitent les paradoxes connus : c'est la théorie ZFC, cadre dans lequel presque toutes les mathématiques peuvent aujourd'hui s'écrire. Elle a ses énigmes. L'axiome du choix, utile partout, entraîne des conséquences étranges comme le paradoxe de Banach-Tarski, où une boule est découpée en morceaux qui, réassemblés, forment deux boules identiques à la première.",
    "Cantor avait conjecturé qu'il n'existe aucun infini intermédiaire entre celui des entiers et celui des réels : c'est l'hypothèse du continu, premier des 23 problèmes posés par Hilbert en 1900. Gödel montre en 1940 qu'on ne peut pas la réfuter à partir des axiomes ZFC, et Paul Cohen en 1963 qu'on ne peut pas non plus la démontrer. Elle est indépendante. Faut-il de nouveaux axiomes pour trancher, ou la question n'a-t-elle pas de réponse ? Le débat oppose encore les spécialistes, et rejoint celui du chapitre 4.3 sur la réalité des objets mathématiques."
   ],
   textes:[
    {p:3,t:"En décembre 1873, Cantor parvient à démontrer que les nombres réels ne sont pas dénombrables.",ref:"MacTutor, université de St Andrews, « Georg Cantor »",url:'https://mathshistory.st-andrews.ac.uk/SH/cantor_sh.pdf'},
    {p:3,t:"Bien que l'ensemble des entiers et celui des réels soient tous deux infinis, celui des réels est un infini strictement plus grand.",ref:"Britannica, « Mathematics in the 20th and 21st centuries »",url:'https://www.britannica.com/science/mathematics/Mathematics-in-the-20th-and-21st-centuries'},
    {p:4,t:"Cantor montre que, pour tout ensemble M, l'ensemble de ses parties a une puissance strictement plus grande.",ref:"The Mathematical Intelligencer (2022), sur Hilbert et le paradoxe de Cantor",url:'https://link.springer.com/content/pdf/10.1007/s00283-022-10259-x.pdf'},
    {p:5,t:"Kronecker, à la tête des mathématiques à Berlin jusqu'en 1891, voyait d'un mauvais œil la perspective d'avoir Cantor pour collègue.",ref:"Wikipédia, « Georg Cantor »",url:'https://Www.Wikipedia.org/wiki/Cantorian'},
    {p:6,t:"Russell découvre le paradoxe vers la fin du printemps 1901, en étudiant l'argument de Cantor ; Frege répond à sa lettre avec consternation et admiration.",ref:"A. D. Irvine, « Russell's Paradox », Stanford Encyclopedia of Philosophy",url:'https://plato.stanford.edu/Entries/russell-paradox/'},
    {p:8,t:"L'hypothèse du continu, premier des 23 problèmes de Hilbert en 1900, est indépendante des autres axiomes : travaux de Gödel (1940) et de Paul Cohen (1963).",ref:"O. Knill, université Harvard, « Set Theory and Logic »",url:'https://legacy-www.math.harvard.edu/~knill/teaching/mathe320_2012/handouts/06-settheory.pdf'}
   ],
   figs:['ma10-hotel','ma10-diag','ma10-tower','ma10-russell'],
   sim:'diagonale',
   formules:[{f:'|ℕ| = |pairs| = |ℚ| = ℵ₀',d:"Ces ensembles se mettent en correspondance un à un avec les entiers : ils sont dénombrables."},{f:'|ℝ| = 2^ℵ₀ > ℵ₀',d:"Les réels ont la puissance de l'ensemble des parties des entiers, strictement plus grande."},{f:'|P(E)| > |E|',d:"Théorème de Cantor : l'ensemble des parties d'un ensemble est toujours plus grand que lui. Il n'existe pas d'infini maximal."}],
   experiences:[
    {y:'1638',t:'Galilée',d:"Autant de carrés que d'entiers ?",ref:'Discours sur deux sciences nouvelles',url:'https://plato.stanford.edu/archives/spr2018/entries/paradoxes-contemporary-logic/'},
    {y:'1874',t:'Cantor',d:"Les réels ne sont pas dénombrables.",ref:'Journal de Crelle',url:'https://mathshistory.st-andrews.ac.uk/SH/cantor_sh.pdf'},
    {y:'1891',t:'Diagonale',d:"Il n'y a pas d'infini le plus grand.",ref:'Cantor',url:'https://link.springer.com/content/pdf/10.1007/s00283-022-10259-x.pdf'},
    {y:'1901',t:'Russell',d:"Le paradoxe des ensembles.",ref:'Lettre à Frege, 1902',url:'https://plato.stanford.edu/Entries/russell-paradox/'},
    {y:'1908',t:'Zermelo',d:"Axiomes de la théorie des ensembles.",ref:'Untersuchungen über die Grundlagen der Mengenlehre',url:'https://plato.stanford.edu/archives/spr2025/entries/russell-paradox/'},
    {y:'1963',t:'Cohen',d:"L'hypothèse du continu est indépendante.",ref:'PNAS',url:'https://legacy-www.math.harvard.edu/~knill/teaching/mathe320_2012/handouts/06-settheory.pdf'}
   ],
   debats:[
    {t:"L'infini actuel existe-t-il ?",statut:'debattu',d:"Les mathématiques classiques l'admettent ; les constructivistes et les finitistes, dans la lignée de Kronecker et Brouwer, n'acceptent que ce qui se construit en un nombre fini d'étapes. En physique, on ignore si quoi que ce soit d'infini existe réellement."},
    {t:"L'hypothèse du continu est-elle vraie ?",statut:'debattu',d:"Elle est indépendante de ZFC. Pour certains (Woodin), de nouveaux axiomes bien motivés permettront de trancher ; pour d'autres (Hamkins), il existe plusieurs univers d'ensembles légitimes, et la question n'a pas de réponse unique."},
    {t:"Faut-il accepter l'axiome du choix ?",statut:'probable',d:"La grande majorité des mathématiciens l'utilisent, car il est indispensable à de nombreux résultats. Ses conséquences contre-intuitives, comme Banach-Tarski, portent sur des ensembles non mesurables qu'aucun découpage physique ne réalise."}
   ],
   notions:[
    {t:'Infini potentiel et actuel',d:"Processus qui peut toujours continuer, ou totalité infinie considérée comme achevée."},
    {t:'Bijection',d:"Correspondance un à un entre les éléments de deux ensembles."},
    {t:'Cardinal',d:"Mesure de la taille d'un ensemble ; deux ensembles en bijection ont le même cardinal."},
    {t:'Dénombrable',d:"Se dit d'un ensemble infini qui peut être mis en liste, en bijection avec les entiers."},
    {t:'Argument diagonal',d:"Construction d'un élément qui diffère de chaque élément d'une liste en un point ; preuve qu'aucune liste n'est complète."},
    {t:'Aleph',d:"Notation de Cantor pour les cardinaux infinis : ℵ₀, ℵ₁, ℵ₂…"},
    {t:'Paradoxe de Russell',d:"Contradiction née de l'ensemble de tous les ensembles qui ne se contiennent pas."},
    {t:'ZFC',d:"Système d'axiomes de Zermelo-Fraenkel avec l'axiome du choix, fondement standard des mathématiques."},
    {t:'Hypothèse du continu',d:"Il n'existe aucun cardinal entre celui des entiers et celui des réels ; indépendante de ZFC."},
    {t:'Indépendance',d:"Un énoncé est indépendant d'axiomes s'il ne peut être ni démontré ni réfuté à partir d'eux."}
   ],
   auteurs:[
    {a:'Galilée (1564-1642)',d:"Remarque en 1638 qu'il y a autant de carrés que d'entiers."},
    {a:'Georg Cantor (1845-1918)',d:"Fonde la théorie des ensembles et des nombres transfinis."},
    {a:'Richard Dedekind (1831-1916)',d:"Définit l'infini par la bijection avec une partie propre ; correspondant de Cantor."},
    {a:'Leopold Kronecker (1823-1891)',d:"Adversaire de l'infini actuel et des méthodes non constructives."},
    {a:'Bertrand Russell (1872-1970)',d:"Découvre en 1901 le paradoxe qui porte son nom."},
    {a:'Ernst Zermelo (1871-1953)',d:"Propose en 1908 la première axiomatique de la théorie des ensembles."},
    {a:'Paul Cohen (1934-2007)',d:"Démontre en 1963 l'indépendance de l'hypothèse du continu."}
   ],
   etrange:"Un hôtel infini affiche complet. Un nouveau client arrive : il suffit de demander à chacun de passer de la chambre n à la chambre n + 1, et la chambre 1 se libère. Un car infini de clients arrive : chacun passe en chambre 2n, et toutes les chambres impaires se libèrent. Cette image, due à Hilbert, ne marche plus pour un car contenant autant de clients qu'il y a de nombres réels.",
   retenir:["Deux ensembles ont la même taille s'ils peuvent être mis en correspondance un à un.","Les entiers, les pairs et les fractions sont dénombrables ; les réels ne le sont pas (Cantor, 1874).","L'argument de la diagonale montre qu'il n'existe pas d'infini le plus grand.","Les paradoxes, dont celui de Russell, imposent une axiomatique : ZFC.","L'hypothèse du continu ne peut être ni démontrée ni réfutée dans ZFC (Gödel 1940, Cohen 1963)."],
   quiz:[
    {q:"Comment Cantor compare-t-il la taille de deux ensembles infinis ?",c:["En comptant leurs éléments","En cherchant une correspondance un à un entre eux","En les mesurant","En comparant leurs plus grands éléments"],r:1,e:"S'il existe une bijection, ils ont la même taille, même si l'un est une partie de l'autre."},
    {q:"Y a-t-il plus de fractions que d'entiers ?",c:["Oui, infiniment plus","Non, elles sont dénombrables","On ne peut pas le savoir","Oui, deux fois plus"],r:1,e:"On peut ranger toutes les fractions dans une liste ; elles ont la même taille ℵ₀ que les entiers."},
    {q:"Que montre l'argument de la diagonale ?",c:["Que les réels sont dénombrables","Qu'aucune liste de réels ne peut être complète","Que π est irrationnel","Que l'infini n'existe pas"],r:1,e:"Le nombre construit diffère de chaque nombre de la liste en au moins une décimale."},
    {q:"Que dit le paradoxe de Russell ?",c:["Il n'y a pas d'ensemble vide","L'ensemble des ensembles qui ne se contiennent pas mène à une contradiction","Les ensembles infinis n'existent pas","La logique est fausse"],r:1,e:"S'il se contient, il ne devrait pas ; s'il ne se contient pas, il devrait."},
    {q:"Qu'ont montré Gödel et Cohen sur l'hypothèse du continu ?",c:["Qu'elle est vraie","Qu'elle est fausse","Qu'elle ne peut être ni démontrée ni réfutée à partir de ZFC","Qu'elle est contradictoire"],r:2,e:"Gödel (1940) : non réfutable ; Cohen (1963) : non démontrable."},
    {q:"Pourquoi l'œuvre de Cantor a-t-elle provoqué une crise des fondements ?",c:["Parce qu'elle était fausse","Parce que la notion naïve d'ensemble menait à des contradictions qu'il fallait éliminer par des axiomes","Parce que Kronecker l'a interdite","Parce qu'elle remplaçait l'arithmétique"],r:1,e:"Les paradoxes ont conduit à l'axiomatisation, puis aux travaux de Gödel sur les limites des systèmes formels."}
   ],
   plus:[
    {k:'Encyclopédie',t:"Russell's Paradox",s:'A. D. Irvine, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/Entries/russell-paradox/'},
    {k:'Source',t:'Georg Cantor',s:'MacTutor, université de St Andrews',url:'https://mathshistory.st-andrews.ac.uk/SH/cantor_sh.pdf'},
    {k:'Article',t:"Hilbert's First Two Paris Problems",s:'The Mathematical Intelligencer (2022)',url:'https://link.springer.com/content/pdf/10.1007/s00283-022-10259-x.pdf'},
    {k:'Lien',t:'Gödel et les limites de la preuve',s:'Voir le chapitre 4.2'},
    {k:'Lien',t:"L'Univers est-il infini ?",s:'Grande question (à venir)'}
   ]},
  {id:'ma11',p:4,num:'4.2',titre:"Gödel",titreAcc:'et les limites de la preuve',
   accroche:"Au début du XXᵉ siècle, Hilbert veut mettre les mathématiques à l'abri des paradoxes en prouvant qu'elles sont cohérentes et complètes. En 1931, un logicien de vingt-cinq ans, Kurt Gödel, démontre que c'est impossible : toute théorie assez riche contient des énoncés vrais qu'elle ne peut pas démontrer, et ne peut pas prouver sa propre cohérence.",
   chiffres:[{v:'1930',u:'',l:"Gödel annonce son premier théorème d'incomplétude à Königsberg"},{v:'2',u:'théorèmes',l:"L'incomplétude, puis l'impossibilité de prouver sa propre cohérence"},{v:'1977',u:'',l:"Paris et Harrington trouvent un énoncé « naturel » indémontrable en arithmétique"},{v:'2014',u:'',l:"La preuve de la conjecture de Kepler est entièrement vérifiée par ordinateur"}],
   synthese:[
    "Face aux paradoxes de la théorie des ensembles (chapitre 4.1), plusieurs écoles proposent des remèdes. Les logicistes, avec Frege puis Russell et Whitehead dans les Principia Mathematica (1910-1913), veulent réduire les mathématiques à la logique. Les intuitionnistes, avec Brouwer, n'acceptent que ce qui peut être construit et rejettent certains raisonnements par l'absurde. David Hilbert propose une troisième voie : formaliser entièrement les mathématiques, puis démontrer, par des moyens élémentaires et sûrs, que ce système formel ne mène jamais à une contradiction.",
    "Le programme de Hilbert vise trois propriétés : la cohérence (on ne peut pas démontrer à la fois un énoncé et sa négation), la complétude (tout énoncé vrai est démontrable) et la décidabilité (une méthode mécanique tranche toute question). En septembre 1930, à Königsberg, Hilbert conclut un discours par une formule devenue célèbre : « Nous devons savoir, nous saurons. » La veille, dans la même ville, Gödel avait annoncé lors d'une table ronde le résultat qui ruinait ce programme.",
    "Le premier théorème d'incomplétude, publié en 1931, affirme que dans toute théorie formelle cohérente capable d'exprimer l'arithmétique élémentaire, il existe des énoncés qui ne peuvent être ni démontrés ni réfutés. La méthode est ingénieuse : Gödel attribue un nombre à chaque symbole, formule et démonstration, si bien que des affirmations sur les démonstrations deviennent des affirmations sur les nombres. Il construit alors un énoncé G qui dit, en substance : « G n'est pas démontrable dans cette théorie. »",
    "Si G était démontrable, la théorie démontrerait un énoncé faux, ce qu'exclut sa cohérence. G n'est donc pas démontrable, et c'est précisément ce qu'il affirme : il est vrai. Ajouter G comme nouvel axiome ne règle rien : la théorie enrichie a son propre énoncé indémontrable. Le second théorème, qui en découle, montre qu'une telle théorie ne peut pas démontrer sa propre cohérence. John von Neumann, présent à Königsberg, en saisit aussitôt la portée et trouve ce corollaire de son côté, mais Gödel l'avait déjà obtenu.",
    "Ces théorèmes ne disent pas que les mathématiques sont incohérentes, ni que certaines vérités sont inconnaissables en absolu, ni qu'« on ne peut rien prouver ». Ils disent qu'aucun système formel unique ne capture toute la vérité arithmétique, et que la cohérence d'un système ne peut être établie qu'avec des moyens plus forts que lui. Les énoncés de Gödel sont artificiels ; mais en 1977, Paris et Harrington trouvent une variante d'un théorème de combinatoire, et en 1982 Kirby et Paris une propriété de suites de nombres, vraies et pourtant indémontrables dans l'arithmétique de Peano.",
    "Avec l'indécidabilité de Church et Turing (chapitre 3.3), le programme de Hilbert est réfuté dans sa forme initiale. Il n'a pas été abandonné pour autant : la théorie de la démonstration mesure aujourd'hui précisément la force des axiomes nécessaires à chaque résultat, et montre que l'essentiel des mathématiques courantes tient dans des systèmes assez faibles. L'indépendance de l'hypothèse du continu (chapitre 4.1) illustre l'incomplétude au cœur même de la théorie des ensembles.",
    "La démonstration elle-même change de visage. En 1976, Appel et Haken démontrent le théorème des quatre couleurs en faisant vérifier par ordinateur près de deux mille configurations ; beaucoup de mathématiciens refusent d'abord une preuve qu'aucun humain ne peut relire. Depuis, des logiciels assistants de preuve vérifient mécaniquement chaque étape : les quatre couleurs en 2005 avec Coq, la conjecture de Kepler sur l'empilement des sphères en 2014 avec le projet Flyspeck. La certitude mathématique s'appuie désormais aussi sur la vérification par machine.",
    "Les théorèmes de Gödel ont suscité d'innombrables interprétations philosophiques, souvent abusives. Lucas puis Penrose ont soutenu qu'ils prouvent que l'esprit humain n'est pas une machine, argument que la plupart des logiciens jugent invalide. Gödel lui-même y voyait un appui à son platonisme : la vérité mathématique dépasse toute démonstration formelle, ce qui suggère qu'elle existe indépendamment de nous. C'est la question du dernier chapitre."
   ],
   textes:[
    {p:2,t:"En septembre 1930, Gödel annonce son premier théorème d'incomplétude à une conférence de Königsberg ; von Neumann, dans l'assistance, en saisit immédiatement l'importance pour le programme de Hilbert.",ref:"R. Zach, « Hilbert's Program Then and Now », arXiv math/0508572",url:'https://arxiv.org/pdf/math/0508572'},
    {p:3,t:"Dans tout système formel cohérent capable d'une certaine quantité d'arithmétique, il existe des énoncés qui ne peuvent être ni démontrés ni réfutés.",ref:"P. Raatikainen, « Gödel's Incompleteness Theorems », Stanford Encyclopedia of Philosophy",url:'https://plato.stanford.edu/Entries/goedel-incompleteness/'},
    {p:3,t:"La méthode de Gödel produit explicitement un énoncé particulier, ni démontrable ni réfutable dans la théorie.",ref:"Stanford Encyclopedia of Philosophy, ibid.",url:'https://plato.stanford.edu/ENTRIES/goedel-incompleteness/'},
    {p:4,t:"Le second théorème affirme qu'un tel système ne peut pas démontrer sa propre cohérence, s'il est cohérent.",ref:"Stanford Encyclopedia of Philosophy, ibid.",url:'https://plato.stanford.edu/Entries/goedel-incompleteness/'},
    {p:5,t:"Paris et Harrington (1977) donnent le premier exemple naturel d'incomplétude de l'arithmétique de Peano, sans codage de notions logiques ; Kirby et Paris (1982) en ajoutent d'autres.",ref:"« Mathematical Incompleteness Results in First-Order Peano Arithmetic », arXiv 2102.13141",url:'https://arxiv.org/pdf/2102.13141'},
    {p:7,t:"La preuve de 1976 du théorème des quatre couleurs utilisait l'ordinateur pour vérifier une liste de 1 936 configurations.",ref:"J. Avigad, « The Mechanization of Mathematics », Notices of the AMS (2018)",url:'https://www.karlin.mff.cuni.cz/~krajicek/avigad-mechanization.pdf'},
    {p:7,t:"En 2014, le projet Flyspeck annonce la preuve formelle de la conjecture de Kepler ; l'article paraît en 2017.",ref:"« Machine-Assisted Proofs », table ronde du Congrès international des mathématiciens 2018",url:'https://arxiv.org/pdf/1809.08062'}
   ],
   figs:['ma11-hilbert','ma11-coding','ma11-sentence','ma11-machines'],
   sim:'goodstein',
   formules:[{f:'T cohérente et assez riche  ⟹  ∃ G : T ⊬ G et T ⊬ ¬G',d:"Premier théorème : il existe un énoncé G que la théorie T ne démontre pas, et dont elle ne démontre pas non plus la négation."},{f:'T cohérente  ⟹  T ⊬ Cohérence(T)',d:"Second théorème : la cohérence d'une théorie ne se démontre qu'avec des moyens plus forts qu'elle."},{f:'« 0 = 0 » ↦ 2⁶ × 3⁵ × 5⁶',d:"Codage de Gödel (exemple simplifié) : chaque symbole reçoit un nombre, et une formule devient un produit de puissances de nombres premiers."}],
   experiences:[
    {y:'1900',t:'Hilbert',d:"23 problèmes, dont la cohérence de l'arithmétique.",ref:'Congrès de Paris',url:'https://arxiv.org/pdf/math/0508572'},
    {y:'1910',t:'Principia',d:"Russell et Whitehead formalisent les mathématiques.",ref:'Principia Mathematica',url:'https://plato.stanford.edu/archives/spr2016/entries/philosophy-mathematics/'},
    {y:'1931',t:'Gödel',d:"Les théorèmes d'incomplétude.",ref:'Monatshefte für Mathematik und Physik',url:'https://plato.stanford.edu/Entries/goedel-incompleteness/'},
    {y:'1976',t:'Quatre couleurs',d:"Première grande preuve par ordinateur.",ref:'Appel et Haken',url:'https://www.karlin.mff.cuni.cz/~krajicek/avigad-mechanization.pdf'},
    {y:'1977',t:'Paris-Harrington',d:"Un énoncé naturel indémontrable.",ref:'Handbook of Mathematical Logic',url:'https://arxiv.org/pdf/2102.13141'},
    {y:'2014',t:'Flyspeck',d:"La conjecture de Kepler vérifiée formellement.",ref:'Hales et al.',url:'https://arxiv.org/pdf/1809.08062'}
   ],
   debats:[
    {t:"Les théorèmes de Gödel prouvent-ils que l'esprit n'est pas une machine ?",statut:'speculatif',d:"C'est la thèse de Lucas (1961) et de Penrose (1989). La plupart des logiciens la rejettent : elle suppose que nous savons notre propre raisonnement cohérent, ce que rien ne garantit."},
    {t:"Les énoncés indécidables ont-ils une valeur de vérité ?",statut:'debattu',d:"Pour un platonicien comme Gödel, oui : G est vrai, et l'hypothèse du continu vraie ou fausse. Pour un formaliste, la vérité n'a de sens que relative à un système d'axiomes."},
    {t:"Une preuve vérifiée par ordinateur est-elle une vraie preuve ?",statut:'probable',d:"La communauté accepte largement les preuves formalisées, souvent plus fiables que les preuves humaines. Le débat porte désormais sur ce qu'elles apportent à la compréhension, au-delà de la certitude."},
    {t:"L'incomplétude touche-t-elle les mathématiques ordinaires ?",statut:'debattu',d:"Les exemples naturels restent rares, et la plupart des mathématiques courantes se démontrent dans des systèmes faibles. Certains, comme Harvey Friedman, cherchent à montrer que l'incomplétude est plus répandue qu'on ne le pense."}
   ],
   notions:[
    {t:'Système formel',d:"Langage, axiomes et règles d'inférence précis, qui permettent de vérifier mécaniquement une démonstration."},
    {t:'Cohérence',d:"Propriété d'une théorie qui ne démontre jamais à la fois un énoncé et sa négation."},
    {t:'Complétude',d:"Propriété d'une théorie qui démontre ou réfute chaque énoncé de son langage."},
    {t:'Programme de Hilbert',d:"Projet de formaliser les mathématiques et de prouver leur cohérence par des moyens finitaires."},
    {t:'Codage de Gödel',d:"Attribution d'un nombre à chaque formule et démonstration, qui permet à l'arithmétique de parler d'elle-même."},
    {t:"Théorèmes d'incomplétude",d:"Toute théorie cohérente assez riche a des énoncés indécidables et ne prouve pas sa propre cohérence."},
    {t:'Arithmétique de Peano',d:"Système d'axiomes des entiers naturels, avec l'induction ; cadre standard des résultats d'incomplétude."},
    {t:'Assistant de preuve',d:"Logiciel qui vérifie mécaniquement chaque étape d'une démonstration formalisée (Coq, Lean, Isabelle)."},
    {t:'Intuitionnisme',d:"École de Brouwer, qui n'accepte que les objets construits et rejette le tiers exclu dans l'infini."}
   ],
   auteurs:[
    {a:'David Hilbert (1862-1943)',d:"Propose le programme de fondation formelle des mathématiques."},
    {a:'Bertrand Russell (1872-1970)',d:"Coauteur des Principia Mathematica avec Whitehead."},
    {a:'L. E. J. Brouwer (1881-1966)',d:"Fondateur de l'intuitionnisme."},
    {a:'Kurt Gödel (1906-1978)',d:"Démontre les théorèmes d'incomplétude (1931) et la cohérence de l'hypothèse du continu (1940)."},
    {a:'John von Neumann (1903-1957)',d:"Saisit d'emblée la portée de l'incomplétude pour le programme de Hilbert."},
    {a:'Thomas Hales (né en 1958)',d:"Démontre la conjecture de Kepler et en dirige la vérification formelle."}
   ],
   etrange:"Partez de 4, écrivez-le en base 2, remplacez partout le 2 par un 3 et retirez 1, puis recommencez avec 3 et 4, et ainsi de suite. La suite grimpe pendant un temps astronomique, mais finit toujours par revenir à zéro. C'est vrai, démontré avec l'infini de Cantor, et pourtant impossible à démontrer avec les seuls axiomes de l'arithmétique.",
   retenir:["Hilbert voulait prouver que les mathématiques formalisées sont cohérentes, complètes et décidables.","Gödel (1931) : toute théorie cohérente assez riche contient des énoncés ni démontrables ni réfutables.","Une telle théorie ne peut pas démontrer sa propre cohérence.","Des énoncés naturels de combinatoire et d'arithmétique sont indémontrables dans l'arithmétique de Peano.","Les assistants de preuve vérifient aujourd'hui mécaniquement des démonstrations trop longues pour un humain."],
   quiz:[
    {q:"Que voulait démontrer le programme de Hilbert ?",c:["Que les mathématiques sont fausses","Que les mathématiques formalisées sont cohérentes, par des moyens sûrs","Que l'infini n'existe pas","Que tout est calculable en temps court"],r:1,e:"Il visait aussi la complétude et la décidabilité ; Gödel puis Church et Turing ont montré que c'était impossible."},
    {q:"Que dit le premier théorème d'incomplétude ?",c:["Les mathématiques sont contradictoires","Toute théorie cohérente assez riche contient des énoncés ni démontrables ni réfutables","On ne peut rien démontrer","Certaines équations n'ont pas de solution"],r:1,e:"L'énoncé construit par Gödel dit en substance « je ne suis pas démontrable »."},
    {q:"Pourquoi l'énoncé G de Gödel est-il vrai ?",c:["Parce qu'on l'a vérifié par ordinateur","Parce qu'il affirme son indémontrabilité, et qu'il est effectivement indémontrable si la théorie est cohérente","Parce que Hilbert l'a admis","Il est faux"],r:1,e:"S'il était démontrable, la théorie prouverait un énoncé faux ; donc il ne l'est pas, ce qu'il dit justement."},
    {q:"Que se passe-t-il si l'on ajoute G aux axiomes ?",c:["La théorie devient complète","Elle a un nouvel énoncé indémontrable","Elle devient contradictoire","G devient faux"],r:1,e:"Le théorème s'applique à la nouvelle théorie : l'incomplétude ne se répare pas par ajout d'axiomes."},
    {q:"Qu'a apporté le résultat de Paris et Harrington (1977) ?",c:["Une preuve de la cohérence de l'arithmétique","Un énoncé mathématique naturel indémontrable dans l'arithmétique de Peano","Une réfutation de Gödel","Un nouvel axiome"],r:1,e:"Jusque-là, les énoncés indémontrables connus étaient des constructions logiques artificielles."},
    {q:"Que permettent les assistants de preuve comme Coq ou Lean ?",c:["Deviner des théorèmes","Vérifier mécaniquement chaque étape d'une démonstration","Contourner Gödel","Remplacer les axiomes"],r:1,e:"Ils ont vérifié par exemple les preuves du théorème des quatre couleurs et de la conjecture de Kepler."}
   ],
   plus:[
    {k:'Encyclopédie',t:"Gödel's Incompleteness Theorems",s:'P. Raatikainen, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/Entries/goedel-incompleteness/'},
    {k:'Article',t:"Hilbert's Program Then and Now",s:'R. Zach, arXiv math/0508572',url:'https://arxiv.org/pdf/math/0508572'},
    {k:'Article',t:'The Mechanization of Mathematics',s:'J. Avigad, Notices of the AMS (2018)',url:'https://www.karlin.mff.cuni.cz/~krajicek/avigad-mechanization.pdf'},
    {k:'Livre',t:'Gödel, Escher, Bach',s:'D. Hofstadter (1979), une introduction foisonnante'},
    {k:'Lien',t:'La déraisonnable efficacité',s:'Voir le chapitre 4.3'}
   ]},
  {id:'ma12',p:4,num:'4.3',titre:"La déraisonnable",titreAcc:'efficacité',
   accroche:"Les coniques étudiées par les Grecs pour leur beauté décrivent les orbites des planètes ; les nombres imaginaires écrivent la physique quantique. En 1960, le physicien Eugene Wigner s'étonne de cette efficacité qui frôle le mystère. Ce chapitre rassemble le module autour de la question posée au départ : pourquoi les mathématiques décrivent-elles le monde ?",
   chiffres:[{v:'1960',u:'',l:"Wigner publie « La déraisonnable efficacité des mathématiques dans les sciences de la nature »"},{v:'1 800',u:'ans',l:"Écart entre les coniques d'Apollonius et les orbites elliptiques de Kepler"},{v:'10',u:'chiffres',l:"Accord entre théorie et mesure du moment magnétique de l'électron"},{v:'4',u:'positions',l:"Grandes familles de réponses : platonisme, formalisme, constructivisme, empirisme"}],
   synthese:[
    "Le module a suivi la construction des mathématiques : nombres et preuves, langage du changement et des formes, hasard et calcul, fondements. À chaque étape, des objets nés de questions internes aux mathématiques se sont révélés décrire la nature. Les coniques d'Apollonius, étudiées vers 200 avant notre ère, deviennent en 1609 les orbites de Kepler. Les nombres complexes de Bombelli, la géométrie de Riemann, les groupes de Galois trouvent leur place, des siècles plus tard, en mécanique quantique, en relativité générale et en physique des particules.",
    "En 1960, Eugene Wigner, prix Nobel de physique, donne à ce constat sa formulation classique. Il observe que des concepts développés pour leur intérêt mathématique s'appliquent bien au-delà du contexte de leur invention, et que les théories formulées mathématiquement atteignent une précision imprévue : l'électrodynamique quantique prédit le moment magnétique de l'électron en accord avec la mesure sur une dizaine de chiffres significatifs. Pour Wigner, cette utilité confine au mystère et n'a pas d'explication rationnelle.",
    "Une première famille de réponses est platonicienne. Les objets mathématiques existent indépendamment de nous, et la nature est structurée selon eux ; les découvrir, c'est découvrir l'ossature du réel. Gödel défendait cette position, et le physicien Max Tegmark la pousse à l'extrême : l'univers serait lui-même une structure mathématique. La difficulté est de comprendre comment des êtres physiques pourraient connaître des objets abstraits, hors de l'espace et du temps.",
    "Une deuxième famille est formaliste ou conventionnaliste. Les mathématiques sont des jeux de symboles réglés par des axiomes ; leur efficacité n'est pas un miracle, car nous sélectionnons ceux qui conviennent. Richard Hamming, en 1980, note que nous choisissons les mathématiques adaptées à chaque situation, et qu'une même mathématique ne marche pas partout. Mais cela n'explique pas pourquoi des structures choisies pour leur cohérence interne, comme les complexes, s'appliquent ensuite à des domaines auxquels personne ne pensait.",
    "Une troisième famille est empiriste et naturaliste. Les mathématiques ont une origine dans l'expérience : compter, mesurer, comparer. Le sens du nombre, partagé avec d'autres animaux (chapitre 1.1), a été façonné par l'évolution dans un monde fait d'objets séparés. Les mathématiques seraient une idéalisation de régularités réelles, puis une exploration libre de ces idéalisations. Quine et Putnam ajoutent un argument : puisque nos meilleures théories physiques sont indispensablement mathématiques, nous avons les mêmes raisons de croire aux objets mathématiques qu'aux électrons.",
    "Une quatrième voie, structuraliste, déplace la question : les mathématiques n'étudient pas des objets mais des structures, des réseaux de relations. Si le monde physique possède des régularités, il instancie des structures, et les mathématiques, qui cataloguent les structures possibles, ont de bonnes chances d'en avoir déjà étudié certaines. L'efficacité devient moins étonnante, à condition de rappeler qu'une grande partie des mathématiques n'a, à ce jour, aucune application connue.",
    "Il faut aussi nuancer le constat. Les mathématiques réussissent surtout en physique fondamentale, où les systèmes sont simples et isolables. En biologie, en économie ou en climatologie, elles fournissent des modèles approximatifs, utiles mais limités ; Derek Abbott parle, à rebours de Wigner, de leur « raisonnable inefficacité ». Le succès dépend autant du choix des phénomènes que l'on met en équation que des mathématiques elles-mêmes.",
    "La question reste ouverte et touche à des problèmes philosophiques anciens : la nature de l'abstraction, le rapport entre la pensée et le monde, le statut des lois de la nature. Le parcours de ce module en donne au moins une leçon : les mathématiques ne sont ni de simples outils ni un pur jeu de l'esprit. Elles avancent en se posant des questions sur elles-mêmes, la preuve, l'infini, les structures, et c'est ainsi qu'elles produisent, souvent sans le chercher, les langages dont les sciences ont besoin."
   ],
   textes:[
    {p:2,t:"Wigner publie en 1960, dans Communications on Pure and Applied Mathematics, un article où il observe que les concepts mathématiques s'appliquent bien au-delà de leur contexte d'origine.",ref:"Wikipédia, « The Unreasonable Effectiveness of Mathematics in the Natural Sciences »",url:'https://en.wikipedia.org/wiki/The_Unreasonable_Effectiveness_of_Mathematics_in_the_Natural_Sciences'},
    {p:2,t:"Pour Wigner, l'utilité des mathématiques dans les sciences de la nature confine au mystère et n'a pas d'explication rationnelle.",ref:"E. Wigner, Communications on Pure and Applied Mathematics 13 (1960)",url:'https://homepages.physik.uni-muenchen.de/~vondelft/Lehre/15r/Wigner-Unreasonable-Effectiveness-of-Mathematics.pdf'},
    {p:4,t:"Hamming conclut que nous choisissons les mathématiques adaptées à la situation, et qu'il est faux que les mêmes mathématiques marchent partout.",ref:"R. W. Hamming, American Mathematical Monthly 87 (1980)",url:'https://ned.ipac.caltech.edu/level5/March02/Hamming/Hamming.html'},
    {p:5,t:"Au début du XXᵉ siècle se développent trois conceptions non platoniciennes des mathématiques : logicisme, formalisme et intuitionnisme.",ref:"L. Horsten, « Philosophy of Mathematics », Stanford Encyclopedia of Philosophy",url:'https://plato.stanford.edu/archives/spr2016/entries/philosophy-mathematics/'},
    {p:3,t:"Les objets mathématiques ne semblent pas situés dans l'espace et le temps, ce qui pose la question de leur nature et de la manière dont nous les connaissons.",ref:"Stanford Encyclopedia of Philosophy, ibid.",url:'https://plato.stanford.edu/archives/win2014/entries/philosophy-mathematics/'},
    {p:7,t:"En 2013, Derek Abbott répond à Wigner par un article intitulé « The Reasonable Ineffectiveness of Mathematics ».",ref:"« On the relationship of Mathematics to the real world », arXiv 1709.03087",url:'https://ar5iv.arxiv.org/html/1709.03087'}
   ],
   figs:['ma12-lag','ma12-schools','ma12-spectrum','ma12-map'],
   sim:'coniques',
   formules:[{f:'r = p / (1 + e cos θ)',d:"Équation polaire d'une conique de foyer à l'origine : cercle (e = 0), ellipse (e < 1), parabole (e = 1), hyperbole (e > 1). La même formule décrit les sections d'un cône et les trajectoires sous la gravitation."},{f:'g/2 − 1 ≈ 0,001 159 652 18…',d:"Anomalie magnétique de l'électron : la prédiction de l'électrodynamique quantique et la mesure concordent sur une dizaine de chiffres significatifs."},{f:'modèle → prédiction → mesure',d:"Le cycle de la modélisation, à partir d'une structure mathématique : l'efficacité se juge à la comparaison avec l'expérience, et l'échec d'un modèle est aussi une information."}],
   experiences:[
    {y:'≈ −200',t:'Apollonius',d:"Les coniques, étude géométrique pure.",ref:'Les Coniques',url:'https://en.wikipedia.org/wiki/The_Unreasonable_Effectiveness_of_Mathematics_in_the_Natural_Sciences'},
    {y:'1609',t:'Kepler',d:"Les planètes suivent des ellipses.",ref:'Astronomia nova',url:'https://en.wikipedia.org/wiki/The_Unreasonable_Effectiveness_of_Mathematics_in_the_Natural_Sciences'},
    {y:'1915',t:'Einstein',d:"La géométrie de Riemann décrit la gravitation.",ref:'Relativité générale',url:'https://arxiv.org/pdf/1409.1140'},
    {y:'1926',t:'Schrödinger',d:"Les nombres complexes au cœur de la physique.",ref:'Mécanique ondulatoire',url:'https://math.mit.edu/~dunkel/Teach/18.04_2019S/historic/Merino_2006.pdf'},
    {y:'1960',t:'Wigner',d:"La « déraisonnable efficacité ».",ref:'Communications on Pure and Applied Mathematics',url:'https://homepages.physik.uni-muenchen.de/~vondelft/Lehre/15r/Wigner-Unreasonable-Effectiveness-of-Mathematics.pdf'},
    {y:'1980',t:'Hamming',d:"Nous choisissons les mathématiques qui conviennent.",ref:'American Mathematical Monthly',url:'https://ned.ipac.caltech.edu/level5/March02/Hamming/Hamming.html'}
   ],
   debats:[
    {t:"Les mathématiques sont-elles découvertes ou inventées ?",statut:'debattu',d:"Les platoniciens parlent de découverte, les formalistes et les constructivistes d'invention. Beaucoup de mathématiciens ont le sentiment de découvrir, tout en reconnaissant que le choix des axiomes et des définitions est une création."},
    {t:"L'efficacité des mathématiques est-elle un mystère ?",statut:'debattu',d:"Pour Wigner, oui ; pour Hamming ou Abbott, elle s'explique en grande partie par la sélection des problèmes et des outils. Le débat porte sur la part qui resterait inexpliquée."},
    {t:"L'univers est-il une structure mathématique ?",statut:'speculatif',d:"C'est l'hypothèse de Tegmark. Elle est difficile à tester et la plupart des physiciens et philosophes la jugent hors de portée de la science actuelle."},
    {t:"Faut-il croire aux objets mathématiques parce que la physique en a besoin ?",statut:'debattu',d:"C'est l'argument d'indispensabilité de Quine et Putnam. Field a tenté de reformuler la physique sans objets mathématiques ; la discussion se poursuit."}
   ],
   notions:[
    {t:'Déraisonnable efficacité',d:"Expression de Wigner (1960) pour l'adéquation surprenante des mathématiques à la description de la nature."},
    {t:'Platonisme',d:"Les objets mathématiques existent indépendamment de l'esprit humain ; on les découvre."},
    {t:'Formalisme',d:"Les mathématiques sont la manipulation de symboles selon des règles, sans engagement sur l'existence d'objets."},
    {t:'Constructivisme',d:"Un objet mathématique n'existe que si l'on sait le construire ; l'intuitionnisme en est une forme."},
    {t:'Structuralisme',d:"Les mathématiques étudient des structures, des systèmes de relations, plutôt que des objets isolés."},
    {t:"Argument d'indispensabilité",d:"Quine et Putnam : nous devons croire aux entités indispensables à nos meilleures théories scientifiques, y compris mathématiques."},
    {t:'Modèle mathématique',d:"Représentation simplifiée d'un phénomène par des équations, qui permet calculs et prédictions."},
    {t:'Conique',d:"Courbe obtenue en coupant un cône par un plan : cercle, ellipse, parabole ou hyperbole."}
   ],
   auteurs:[
    {a:'Apollonius de Perge (vers 262-190 av. J.-C.)',d:"Étudie les coniques, qui décriront les orbites."},
    {a:'Johannes Kepler (1571-1630)',d:"Découvre que les planètes suivent des ellipses (1609)."},
    {a:'Eugene Wigner (1902-1995)',d:"Physicien, auteur de l'article de 1960 sur la déraisonnable efficacité."},
    {a:'Richard Hamming (1915-1998)',d:"Mathématicien et informaticien, lui répond en 1980."},
    {a:'W. V. O. Quine (1908-2000)',d:"Formule avec Putnam l'argument d'indispensabilité."},
    {a:'Max Tegmark (né en 1967)',d:"Physicien, défend l'hypothèse de l'univers mathématique."}
   ],
   etrange:"Les coniques ont été étudiées pendant dix-huit siècles comme de pures curiosités géométriques. Quand Kepler a eu besoin d'une courbe pour l'orbite de Mars, la théorie était prête, avec ses foyers, ses axes et ses propriétés, comme si elle l'attendait.",
   retenir:["Des mathématiques nées de questions internes s'appliquent souvent, bien plus tard, à la nature.","Wigner (1960) juge cette efficacité mystérieuse ; Hamming (1980) l'explique en partie par la sélection.","Platonisme, formalisme, constructivisme, empirisme et structuralisme proposent des réponses différentes.","L'efficacité est spectaculaire en physique fondamentale, plus limitée pour les systèmes complexes.","La question du statut des mathématiques reste ouverte en philosophie."],
   quiz:[
    {q:"Quel exemple illustre un usage tardif de mathématiques pures ?",c:["Le comptage du bétail","Les coniques d'Apollonius, utilisées par Kepler pour les orbites","Le calcul des impôts","La mesure des champs"],r:1,e:"Dix-huit siècles séparent l'étude géométrique des coniques de leur usage en astronomie."},
    {q:"Que soutient Wigner en 1960 ?",c:["Que les mathématiques sont inutiles","Que leur efficacité dans les sciences de la nature confine au mystère","Que la physique n'a pas besoin de mathématiques","Que les mathématiques sont expérimentales"],r:1,e:"Il ne prétend pas l'expliquer : il pose le problème."},
    {q:"Quelle est la réponse de Hamming ?",c:["C'est un miracle divin","Nous choisissons les mathématiques adaptées, et elles ne marchent pas partout","Les mathématiques sont fausses","Seule la géométrie est efficace"],r:1,e:"Une partie de l'efficacité vient de la sélection des outils et des problèmes."},
    {q:"Que dit le platonisme mathématique ?",c:["Les mathématiques sont un langage conventionnel","Les objets mathématiques existent indépendamment de nous","Seuls les objets construits existent","Les mathématiques viennent de l'expérience"],r:1,e:"Gödel était platonicien ; la difficulté est d'expliquer comment nous connaissons ces objets abstraits."},
    {q:"Que dit l'argument d'indispensabilité de Quine et Putnam ?",c:["Les mathématiques ne servent à rien","Si nos meilleures théories ont besoin d'objets mathématiques, nous avons des raisons d'y croire","Il faut se passer des mathématiques","La physique est indispensable aux mathématiques"],r:1,e:"Il met les objets mathématiques sur le même plan que les entités théoriques comme les électrons."},
    {q:"Pourquoi l'efficacité des mathématiques est-elle moins spectaculaire en biologie ou en économie ?",c:["Parce que les mathématiques y sont fausses","Parce que les systèmes y sont complexes, peu isolables, et les modèles approximatifs","Parce qu'on n'y utilise pas de nombres","Parce que Wigner l'a interdit"],r:1,e:"Le succès dépend aussi du choix de phénomènes simples et isolables, comme en physique fondamentale."}
   ],
   plus:[
    {k:'Source',t:'The Unreasonable Effectiveness of Mathematics in the Natural Sciences',s:'E. Wigner (1960)',url:'https://homepages.physik.uni-muenchen.de/~vondelft/Lehre/15r/Wigner-Unreasonable-Effectiveness-of-Mathematics.pdf'},
    {k:'Source',t:'The Unreasonable Effectiveness of Mathematics',s:'R. W. Hamming (1980)',url:'https://ned.ipac.caltech.edu/level5/March02/Hamming/Hamming.html'},
    {k:'Encyclopédie',t:'Philosophy of Mathematics',s:'L. Horsten, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/archives/spr2016/entries/philosophy-mathematics/'},
    {k:'Lien',t:'Les mathématiques sont-elles inventées ou découvertes ?',s:'Grande question (à venir)'},
    {k:'Lien',t:'Le module 5, Chimie',s:'Prochain module fondamental'}
   ]}
  ]
});
