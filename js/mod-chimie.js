/* Module 5 · Chimie.
   Identifiants préfixés « ch » (uniques sur toute la plateforme).
   Statuts : etabli · probable · debattu · speculatif. */
window.MODULES = window.MODULES || [];
window.MODULES.push({
  id:'chimie', num:'5', ray:'fond', court:'Chimie', titre:'Chimie', sc:'#0F2410', ac:'#B6F04A', prep:"de l'alchimie aux molécules du vivant",
  couv:{kick:'Module 5 · Chimie', t1:'Comment les atomes', t2:"s'assemblent-ils ?",
    lead:"Des éléments de Lavoisier aux liaisons quantiques, de la flamme aux enzymes, de la chiralité aux plastiques : comment la chimie a appris à décomposer, comprendre et construire la matière."},
  lead:"Le module suit la construction de la chimie : la matière et ses éléments, l'énergie et la vitesse des réactions, les formes des molécules et des matériaux, puis la chimie du vivant et de l'environnement. Chaque chapitre distingue ce qui est établi, probable, débattu ou spéculatif.",
  parts:{1:'La matière et ses éléments',2:'Réactions et énergie',3:'Les formes de la matière',4:'Chimie, vie et société'},
  chapitres:[
  {id:'ch1',p:1,num:'1.1',titre:"De l'alchimie",titreAcc:'à Lavoisier',
   accroche:"Pendant des siècles, on a cru que tout était fait de quatre éléments et que le feu libérait un principe invisible, le phlogistique. À la fin du XVIIIᵉ siècle, en pesant tout avec une précision obstinée, Lavoisier montre que rien ne se perd dans une réaction : la chimie devient une science de la mesure.",
   chiffres:[{v:'4',u:'éléments',l:"Terre, eau, air et feu : la théorie héritée d'Aristote, dominante pendant deux millénaires"},{v:'1774',u:'',l:"Priestley isole l'« air déphlogistiqué », que Lavoisier nommera oxygène"},{v:'33',u:'',l:"Substances simples listées par Lavoisier dans son Traité élémentaire de chimie (1789)"},{v:'0',u:'g',l:"Masse perdue ou gagnée au total dans une réaction en vase clos"}],
   synthese:[
    "Dans l'Antiquité grecque, Empédocle puis Aristote décrivent la matière à partir de quatre éléments, la terre, l'eau, l'air et le feu, combinés à des qualités comme le chaud et le froid, le sec et l'humide. En théorie, on peut donc transformer une substance en une autre en changeant ses qualités. Cette idée nourrit l'alchimie, qui se développe dans l'Égypte hellénistique, dans le monde arabe, puis en Europe médiévale.",
    "L'alchimie mêle quête de la transmutation des métaux, recherche médicale et symbolique spirituelle. On a longtemps opposé ses rêveries à la science moderne ; les historiens soulignent aujourd'hui qu'elle a accumulé un savoir pratique considérable : distillation, sublimation, préparation des acides minéraux, appareils de laboratoire. Newton lui-même a consacré des milliers de pages à l'alchimie, et Robert Boyle, en 1661, critique les quatre éléments dans Le Chimiste sceptique tout en croyant possible la transmutation.",
    "Au XVIIIᵉ siècle, la théorie dominante de la combustion est celle du phlogistique, proposée par Becher puis Stahl. Tout ce qui brûle contiendrait un principe inflammable, le phlogistique, qui s'échappe pendant la combustion. Un métal calciné serait donc un métal privé de son phlogistique. La théorie explique beaucoup de choses, mais bute sur un fait : les métaux calcinés pèsent plus lourd qu'avant. Certains partisans iront jusqu'à suggérer que le phlogistique a une masse négative.",
    "Les chimistes de l'époque apprennent à recueillir et étudier les gaz, les « airs ». Le 1ᵉʳ août 1774, Joseph Priestley chauffe de l'oxyde de mercure rouge et obtient un gaz dans lequel une bougie brûle avec éclat et une souris survit longtemps ; fidèle au phlogistique, il l'appelle « air déphlogistiqué ». Le Suédois Carl Wilhelm Scheele avait préparé le même gaz un peu plus tôt, mais ne le publie qu'en 1777. Peu après, de passage à Paris, Priestley décrit son expérience à Lavoisier.",
    "Antoine Lavoisier, fermier général et membre de l'Académie des sciences, refait ces expériences en pesant tous les réactifs et tous les produits, y compris les gaz. Il montre que la calcination d'un métal fixe une partie de l'air, ce qui explique le gain de masse. Vers 1777, il propose une théorie de la combustion sans phlogistique : brûler, c'est se combiner avec ce gaz, qu'il nomme oxygène. En 1783, il déclare le phlogistique de Stahl imaginaire, et montre avec Meusnier que l'eau n'est pas un élément mais un composé d'hydrogène et d'oxygène.",
    "Le principe de conservation de la masse, que l'on résume par « rien ne se perd, rien ne se crée, tout se transforme », était pressenti avant lui, mais Lavoisier en fait l'outil central de la chimie : une réaction s'écrit comme une équation dont les deux membres ont la même masse. En 1787, avec Guyton de Morveau, Berthollet et Fourcroy, il publie une nouvelle nomenclature, qui nomme les corps d'après leur composition : sulfate de cuivre, oxyde de fer. Le langage devient un instrument de pensée.",
    "Son Traité élémentaire de chimie, en 1789, définit l'élément de façon opérationnelle : une substance que l'on ne sait pas décomposer davantage. Il en dresse une liste de 33, qui comprend l'oxygène, l'azote, l'hydrogène, des métaux, mais aussi la lumière et le calorique, conçus comme des fluides impondérables, ainsi que des « terres » comme la chaux ou la silice, que l'on décomposera plus tard. La définition est provisoire par principe : elle dépend des moyens d'analyse du moment.",
    "Lavoisier est guillotiné en 1794 avec les autres fermiers généraux. La révolution chimique qu'il a conduite reste un cas d'école en philosophie des sciences. Thomas Kuhn y voit un changement de paradigme : Priestley et Lavoisier observaient le même gaz mais ne voyaient pas la même chose. D'autres historiens insistent sur la continuité des pratiques de laboratoire et sur la rationalité de la résistance de Priestley, qui défendit le phlogistique jusqu'à sa mort."
   ],
   textes:[
    {p:3,t:"La théorie du phlogistique disait que les corps combustibles, comme le charbon et les métaux, en contiennent ; en brûlant, un métal le libérait et devenait une chaux.",ref:"Science History Institute, « Antoine-Laurent Lavoisier »",url:'https://www.sciencehistory.org/classroom/chemach/forerunners/lavoisier.html'},
    {p:3,t:"Cette incohérence conduisit certains partisans du phlogistique à suggérer qu'il pourrait avoir une masse négative.",ref:"American Chemical Society, « The Chemical Revolution of Antoine-Laurent Lavoisier »",url:'https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html'},
    {p:4,t:"Le 1ᵉʳ août 1774, Priestley obtient un gaz incolore en chauffant de l'oxyde de mercure rouge ; une bougie y brûle et une souris y prospère.",ref:"Britannica, « Joseph Priestley »",url:'https://www.Britannica.com/biography/Joseph-Priestley/The-discovery-of-oxygen-and-the-chemical-revolution'},
    {p:4,t:"Carl Scheele prépare en Suède un gaz qu'il nomme « air de feu », mais ses résultats ne sont publiés qu'en 1777.",ref:"EBSCO Research Starters, « Priestley Discovers Oxygen »",url:'https://ebsco.com/research-starters/history/priestley-discovers-oxygen'},
    {p:5,t:"Lavoisier montre que l'oxygène se combine au métal et augmente sa masse, au lieu d'une perte de phlogistique.",ref:"Science History Institute",url:'https://www.sciencehistory.org/classroom/chemach/forerunners/lavoisier.html'},
    {p:5,t:"Lavoisier lance son attaque contre le phlogistique en 1783, affirmant que le phlogistique de Stahl est imaginaire.",ref:"American Chemical Society",url:'https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html'},
    {p:6,t:"L'idée que Lavoisier aurait découvert la loi de conservation de la masse a été contestée ; d'autres l'avaient utilisée avant lui.",ref:"Wikipédia, « Chemical revolution »",url:'https://Www.wikipedia.org/wiki/Chemical_Revolution'},
    {p:7,t:"Le Traité, premier manuel de chimie moderne, définit les éléments comme des substances irréductibles et en recense 33.",ref:"Projet Gutenberg, notice du Traité élémentaire de chimie",url:'https://gutenberg.org/ebooks/52488'}
   ],
   figs:['ch1-elements','ch1-phlogiston','ch1-water','ch1-frise'],
   sim:'balance',
   formules:[{f:'Σ masses des réactifs = Σ masses des produits',d:"Conservation de la masse : en vase clos, une réaction ne change pas la masse totale. Les gaz doivent être comptés."},{f:'Sn + O₂ → SnO₂',d:"Calcination de l'étain : 118,7 g d'étain fixent 32 g d'oxygène. La « chaux » pèse 27 % de plus que le métal."},{f:'2 H₂ + O₂ → 2 H₂O',d:"L'eau est un composé : Cavendish la synthétise, Lavoisier et Meusnier la décomposent et la recomposent (1783-1785)."}],
   experiences:[
    {y:'≈ −350',t:'Aristote',d:"Quatre éléments et quatre qualités.",ref:'De la génération et de la corruption',url:'https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html'},
    {y:'1661',t:'Boyle',d:"Le Chimiste sceptique.",ref:'The Sceptical Chymist',url:'https://Www.wikipedia.org/wiki/Chemical_Revolution'},
    {y:'1774',t:'Priestley',d:"L'air déphlogistiqué.",ref:'Experiments and Observations on Different Kinds of Air',url:'https://www.aps.org/apsnews/2010/08/physics-history-joseph-priestley'},
    {y:'1777',t:'Lavoisier',d:"Une combustion sans phlogistique.",ref:'Mémoires de l\'Académie',url:'https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html'},
    {y:'1787',t:'Nomenclature',d:"Nommer les corps par leur composition.",ref:'Méthode de nomenclature chimique',url:'https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html'},
    {y:'1789',t:'Traité élémentaire',d:"33 substances simples.",ref:'Lavoisier',url:'https://gutenberg.org/ebooks/52489'}
   ],
   debats:[
    {t:"Qui a découvert l'oxygène ?",statut:'debattu',d:"Scheele l'a préparé le premier, Priestley l'a publié le premier, Lavoisier l'a compris et nommé. La réponse dépend de ce qu'on entend par « découvrir » : isoler une substance ou en comprendre la nature."},
    {t:"La révolution chimique est-elle un changement de paradigme ?",statut:'debattu',d:"Pour Kuhn, l'exemple type d'une rupture entre deux visions incommensurables. D'autres historiens soulignent la continuité des méthodes et la part rationnelle de la résistance de Priestley."},
    {t:"L'alchimie était-elle une pseudo-science ?",statut:'debattu',d:"Ses objectifs de transmutation étaient hors de portée, mais elle a produit techniques, substances et expériences. Les historiens parlent aujourd'hui de « chymie » pour désigner ce continuum entre alchimie et chimie au XVIIᵉ siècle."},
    {t:"La masse se conserve-t-elle exactement ?",statut:'etabli',d:"Pas tout à fait : selon E = mc², l'énergie libérée par une réaction correspond à une infime perte de masse, de l'ordre du milliardième, indétectable par les balances chimiques (module 3)."}
   ],
   notions:[
    {t:'Quatre éléments',d:"Terre, eau, air et feu : théorie antique de la matière, reprise jusqu'au XVIIIᵉ siècle."},
    {t:'Alchimie',d:"Tradition de recherche sur la transformation des substances, mêlant pratique de laboratoire et symbolisme."},
    {t:'Phlogistique',d:"Principe inflammable supposé s'échapper des corps qui brûlent ; théorie de Stahl, abandonnée après Lavoisier."},
    {t:'Calcination',d:"Chauffage d'un métal à l'air, qui donne une « chaux » ; on sait depuis Lavoisier qu'il s'agit d'une oxydation."},
    {t:'Combustion',d:"Réaction d'une substance avec l'oxygène, qui libère de l'énergie."},
    {t:'Conservation de la masse',d:"La masse totale des réactifs est égale à celle des produits dans une réaction chimique."},
    {t:'Élément chimique',d:"Chez Lavoisier, substance qu'on ne sait pas décomposer ; aujourd'hui, ensemble des atomes de même numéro atomique."},
    {t:'Nomenclature',d:"Système de noms qui reflète la composition des substances ; la réforme de 1787 fonde la langue chimique moderne."}
   ],
   auteurs:[
    {a:'Robert Boyle (1627-1691)',d:"Critique les quatre éléments et défend l'expérimentation dans Le Chimiste sceptique (1661)."},
    {a:'Georg Ernst Stahl (1659-1734)',d:"Développe la théorie du phlogistique."},
    {a:'Carl Wilhelm Scheele (1742-1786)',d:"Prépare l'oxygène (« air de feu ») et découvre le chlore et de nombreux acides."},
    {a:'Joseph Priestley (1733-1804)',d:"Isole l'oxygène en 1774 et défend le phlogistique toute sa vie."},
    {a:'Antoine Lavoisier (1743-1794)',d:"Fonde la chimie quantitative, explique la combustion et réforme la nomenclature."},
    {a:'Marie-Anne Paulze Lavoisier (1758-1836)',d:"Traduit les travaux anglais, dessine les appareils du Traité et participe aux expériences."}
   ],
   etrange:"La liste des éléments de Lavoisier contient la lumière et la chaleur. Pour lui, le « calorique » était un fluide sans poids qui se glisse entre les particules : la théorie qui a chassé le phlogistique reposait encore sur une substance invisible et impondérable.",
   retenir:["La théorie des quatre éléments domine jusqu'au XVIIIᵉ siècle ; l'alchimie accumule un savoir pratique important.","Le phlogistique explique la combustion par une perte, mais pas le gain de masse des métaux calcinés.","Priestley et Scheele isolent l'oxygène ; Lavoisier en comprend le rôle dans la combustion.","En pesant tout, gaz compris, Lavoisier fait de la conservation de la masse le principe de la chimie.","Son Traité (1789) définit l'élément comme ce qu'on ne sait pas décomposer et en recense 33."],
   quiz:[
    {q:"Quel fait la théorie du phlogistique expliquait-elle mal ?",c:["Que le bois brûle","Que les métaux calcinés pèsent plus lourd","Que l'eau bout","Que le fer rouille lentement"],r:1,e:"Si le métal perdait du phlogistique, il devrait s'alléger ; il s'alourdit parce qu'il fixe de l'oxygène."},
    {q:"Comment Priestley a-t-il appelé le gaz qu'il isole en 1774 ?",c:["Oxygène","Air déphlogistiqué","Air fixe","Calorique"],r:1,e:"Il l'interprétait dans le cadre du phlogistique : un air capable d'en absorber beaucoup, d'où une combustion vive."},
    {q:"Quelle est l'innovation méthodologique décisive de Lavoisier ?",c:["L'usage du microscope","La pesée systématique de tous les réactifs et produits, gaz compris","L'invention du thermomètre","La spectroscopie"],r:1,e:"Le bilan de masse en vase clos permet de trancher entre les théories."},
    {q:"Comment Lavoisier définit-il un élément ?",c:["Un des quatre éléments d'Aristote","Une substance qu'on ne sait pas décomposer davantage","Un atome","Un métal pur"],r:1,e:"C'est une définition opérationnelle et provisoire : la chaux, qu'il range parmi les éléments, sera décomposée plus tard."},
    {q:"Qu'a montré Lavoisier à propos de l'eau ?",c:["Que c'est un élément","Que c'est un composé d'hydrogène et d'oxygène","Qu'elle contient du phlogistique","Qu'elle ne se conserve pas"],r:1,e:"Avec Meusnier, il la décompose et la recompose, après la synthèse de Cavendish."},
    {q:"Pourquoi la révolution chimique intéresse-t-elle les philosophes des sciences ?",c:["Parce qu'elle a été rapide","Parce que deux savants observant le même gaz l'interprétaient dans des cadres théoriques différents","Parce qu'elle a été faite par des amateurs","Parce qu'elle n'a rien changé"],r:1,e:"Kuhn y voit un changement de paradigme ; d'autres historiens nuancent cette lecture."}
   ],
   plus:[
    {k:'Source',t:'The Chemical Revolution of Antoine-Laurent Lavoisier',s:'American Chemical Society, International Historic Chemical Landmark',url:'https://www.acs.org/education/whatischemistry/landmarks/lavoisier.html'},
    {k:'Texte',t:'Traité élémentaire de chimie (1789)',s:'A. Lavoisier, Projet Gutenberg',url:'https://www.gutenberg.org/ebooks/52489'},
    {k:'Source',t:'Joseph Priestley and the Discovery of Oxygen',s:'American Chemical Society',url:'https://www.acs.org/education/whatischemistry/landmarks/josephpriestleyoxygen.html'},
    {k:'Livre',t:'La Structure des révolutions scientifiques',s:'T. Kuhn (1962)'},
    {k:'Lien',t:'E = mc² et la masse',s:'Voir le module 3, chapitre 2.3'}
   ]},
  {id:'ch2',p:1,num:'1.2',titre:"Atomes",titreAcc:'et tableau périodique',
   accroche:"Dalton imagine des atomes pour expliquer les proportions fixes des composés ; Mendeleïev range les éléments dans un tableau assez solide pour annoncer des éléments inconnus. Il faudra pourtant un siècle pour que l'existence des atomes soit admise, et la physique quantique pour comprendre pourquoi le tableau fonctionne.",
   chiffres:[{v:'1808',u:'',l:"Dalton publie sa théorie atomique dans A New System of Chemical Philosophy"},{v:'1869',u:'',l:"Mendeleïev propose son système périodique, avec des cases vides"},{v:'5,9',u:'g/cm³',l:"Densité prédite pour l'« éka-aluminium » ; le gallium découvert en 1875 mesure 5,94"},{v:'118',u:'',l:"Éléments connus aujourd'hui, du plus léger, l'hydrogène, à l'oganesson"}],
   synthese:[
    "À la fin du XVIIIᵉ siècle, les chimistes découvrent des régularités quantitatives. Joseph Proust montre qu'un composé donné contient toujours ses éléments dans les mêmes proportions de masse, quelle que soit sa provenance. John Dalton remarque en outre que lorsque deux éléments forment plusieurs composés, les masses de l'un qui se combinent à une masse fixe de l'autre sont dans des rapports simples, comme 1 pour 2.",
    "Dalton propose l'explication la plus simple : chaque élément est fait d'atomes identiques, indivisibles, de masse caractéristique, qui se combinent en petits nombres entiers. Il présente sa théorie dans A New System of Chemical Philosophy, à partir de 1808, et dresse une première table de masses atomiques relatives à l'hydrogène. Ses masses sont souvent fausses, car il ignore combien d'atomes de chaque sorte contient une molécule : il suppose par simplicité que l'eau est HO.",
    "En 1811, Amedeo Avogadro propose deux hypothèses pour concilier Dalton avec les lois des volumes gazeux de Gay-Lussac : les gaz simples sont formés de molécules de plusieurs atomes, comme H₂ ou O₂, et des volumes égaux de gaz contiennent le même nombre de molécules. L'idée passe presque inaperçue pendant un demi-siècle. En 1860, au congrès de Karlsruhe, premier congrès international de chimie, Stanislao Cannizzaro la défend et montre qu'elle permet de fixer des masses atomiques cohérentes.",
    "Avec des masses atomiques fiables, plusieurs chimistes cherchent un ordre parmi les quelque 60 éléments connus : Döbereiner et ses triades, Newlands et sa « loi des octaves », Lothar Meyer et ses courbes de volume atomique. En 1869, le Russe Dmitri Mendeleïev, qui rédige un manuel, classe les éléments par masse croissante en regroupant ceux qui ont des propriétés semblables. Il ose deux choses : inverser l'ordre des masses quand les propriétés l'exigent, et laisser des cases vides.",
    "Pour trois de ces cases, il prédit en détail les propriétés d'éléments inconnus, qu'il nomme éka-bore, éka-aluminium et éka-silicium. En 1875, Lecoq de Boisbaudran découvre le gallium : masse et densité correspondent à l'éka-aluminium. Le scandium (1879) et le germanium (1886) confirment les deux autres prédictions. Toutes ne réussissent pas : Mendeleïev a aussi prédit des éléments qui n'existent pas, mais ses succès imposent son tableau.",
    "Le tableau a pourtant des énigmes. Pourquoi cette périodicité ? Pourquoi faut-il parfois inverser l'ordre des masses, comme pour l'argon et le potassium ? La réponse vient de la physique. En 1913, Henry Moseley mesure les rayons X émis par les éléments et montre que leur fréquence dépend d'un nombre entier, le numéro atomique, qui est la charge du noyau. C'est lui, et non la masse, qui ordonne le tableau. Les inversions de Mendeleïev étaient justes.",
    "La mécanique quantique (module 1) explique enfin la périodicité. Les électrons d'un atome occupent des couches et des sous-couches dont la capacité découle de l'équation de Schrödinger et du principe d'exclusion de Pauli : 2, 8, 8, 18… Les propriétés chimiques dépendent surtout des électrons de la couche externe ; les éléments d'une même colonne en ont le même nombre. Les gaz nobles, découverts dans les années 1890, ont une couche externe pleine, d'où leur inertie.",
    "L'existence même des atomes n'a été acceptée par tous qu'au début du XXᵉ siècle. Des chimistes et physiciens comme Berthelot, Ostwald ou Mach y voyaient une hypothèse commode mais invérifiable. En 1908, Jean Perrin mesure le mouvement brownien de petites particules en suspension et en déduit le nombre d'Avogadro par plusieurs méthodes indépendantes qui concordent ; Ostwald se rallie. Aujourd'hui, on photographie des atomes un par un au microscope à effet tunnel, et le tableau compte 118 éléments."
   ],
   textes:[
    {p:2,t:"Le New System of Chemical Philosophy de Dalton (1808-1810) est la première application de la théorie atomique à la chimie.",ref:"Britannica, « The beginnings of modern atomic theory »",url:'https://www.britannica.com/science/atom/The-beginnings-of-modern-atomic-theory'},
    {p:2,t:"Les atomes étant trop petits pour être pesés, Dalton exprime leurs masses en multiples de celle de l'hydrogène, l'élément le plus léger.",ref:"Wikipédia, « History of atomic theory »",url:'https://www.wikipedia.org/wiki/Atomic_model'},
    {p:3,t:"En 1811, Avogadro propose que les gaz élémentaires forment des molécules, et que des volumes égaux de gaz contiennent le même nombre de molécules.",ref:"Britannica, ibid.",url:'https://www.britannica.com/science/atom/The-beginnings-of-modern-atomic-theory'},
    {p:3,t:"En 1860, Cannizzaro défend l'hypothèse d'Avogadro devant les grands chimistes européens réunis au congrès de Karlsruhe.",ref:"APS News, « February 1811: Avogadro »",url:'https://aps.org/publications/apsnews/201602/physicshistory.cfm'},
    {p:5,t:"Le gallium, découvert en 1875, avait une masse atomique mesurée de 69,9 et une densité six fois celle de l'eau, comme Mendeleïev l'avait prédit pour l'éka-aluminium.",ref:"Science News",url:'https://www.sciencenews.org/?p=224440'},
    {p:5,t:"Une partie des prédictions de Mendeleïev se sont révélées fausses ; ses succès tiennent à ce qu'il a formulé des prédictions vérifiables.",ref:"« Mendeleev's predictions: success and failure », ChemTexts (2019)",url:'https://link.springer.com/article/10.1007/s40828-019-0092-5'},
    {p:6,t:"En 1913, les mesures de Moseley sur les rayons X confirment que le numéro atomique correspond au rang de l'élément dans le système périodique.",ref:"Britannica, « The first periodic table »",url:'https://www.Britannica.Com/science/periodic-table/The-first-periodic-table'},
    {p:8,t:"Après les travaux de Perrin, un savant nota que cela mettait fin à la longue lutte sur la réalité physique des molécules.",ref:"R. Williams, APS News",url:'https://edisciplinas.usp.br/mod/resource/view.php?id=503665'}
   ],
   figs:['ch2-dalton','ch2-avogadro','ch2-predict','ch2-blocks'],
   sim:'tableau',
   formules:[{f:'CO : 12 g C + 16 g O ;  CO₂ : 12 g C + 32 g O',d:"Loi des proportions multiples : pour une même masse de carbone, les masses d'oxygène sont dans le rapport simple 1 : 2. Dalton y voit des atomes entiers."},{f:'2 H₂ + O₂ → 2 H₂O  (2 vol + 1 vol → 2 vol)',d:"Les volumes de Gay-Lussac s'expliquent si les gaz simples sont des molécules diatomiques et si des volumes égaux contiennent autant de molécules."},{f:'N_A = 6,022 140 76 × 10²³ mol⁻¹',d:"Le nombre d'Avogadro, mesuré par Perrin en 1908 et fixé exactement depuis 2019 dans le Système international."}],
   experiences:[
    {y:'1808',t:'Dalton',d:"Atomes et masses relatives.",ref:'A New System of Chemical Philosophy',url:'https://www.britannica.com/science/atom/The-beginnings-of-modern-atomic-theory'},
    {y:'1811',t:'Avogadro',d:"Molécules et volumes égaux.",ref:'Journal de physique',url:'https://aps.org/publications/apsnews/201602/physicshistory.cfm'},
    {y:'1860',t:'Karlsruhe',d:"Cannizzaro fixe les masses atomiques.",ref:'Premier congrès international de chimie',url:'https://aps.org/publications/apsnews/201602/physicshistory.cfm'},
    {y:'1869',t:'Mendeleïev',d:"Le système périodique, avec des cases vides.",ref:'Société russe de chimie',url:'https://periodic-table.rsc.org/about'},
    {y:'1875',t:'Gallium',d:"Première prédiction confirmée.",ref:'Lecoq de Boisbaudran',url:'https://chemed.chem.purdue.edu/genchem/history/mendeleeff.html'},
    {y:'1913',t:'Moseley',d:"Le numéro atomique ordonne le tableau.",ref:'Philosophical Magazine',url:'https://www.Britannica.Com/science/periodic-table/The-first-periodic-table'}
   ],
   debats:[
    {t:"Mendeleïev a-t-il inventé le tableau périodique ?",statut:'debattu',d:"Newlands, Meyer, de Chancourtois et d'autres ont vu la périodicité avant ou en même temps. Le crédit qu'on lui accorde tient surtout à ses prédictions audacieuses, et à leur confirmation."},
    {t:"Les prédictions comptent-elles plus que les explications ?",statut:'debattu',d:"Le tableau expliquait déjà les propriétés connues ; ce sont pourtant les prédictions vérifiées qui ont convaincu. Les philosophes des sciences discutent de la valeur particulière accordée aux prédictions nouvelles."},
    {t:"Quelle est la meilleure forme du tableau ?",statut:'debattu',d:"La place de l'hydrogène, de l'hélium, du lanthane et de l'actinium fait encore débat, et l'Union internationale de chimie a ouvert un groupe de travail sur la composition du groupe 3."},
    {t:"Y a-t-il des éléments au-delà de 118 ?",statut:'probable',d:"Les physiciens tentent de synthétiser les éléments 119 et 120. Leur durée de vie serait infime ; des calculs suggèrent un « îlot de stabilité » autour de certains noyaux plus lourds, encore hypothétique."}
   ],
   notions:[
    {t:'Atome',d:"Plus petite unité d'un élément chimique : un noyau de protons et de neutrons entouré d'électrons."},
    {t:'Proportions définies',d:"Un composé contient toujours ses éléments dans les mêmes proportions de masse (Proust)."},
    {t:'Proportions multiples',d:"Quand deux éléments forment plusieurs composés, leurs masses combinées sont dans des rapports simples (Dalton)."},
    {t:'Molécule',d:"Assemblage d'atomes liés, plus petite unité d'un composé qui en garde les propriétés."},
    {t:"Hypothèse d'Avogadro",d:"Des volumes égaux de gaz, à même température et pression, contiennent le même nombre de molécules."},
    {t:'Mole',d:"Quantité de matière contenant 6,022 × 10²³ entités ; elle relie l'échelle des atomes à celle de la balance."},
    {t:'Numéro atomique',d:"Nombre de protons du noyau ; il définit l'élément et ordonne le tableau périodique."},
    {t:'Tableau périodique',d:"Classement des éléments par numéro atomique, en lignes (périodes) et colonnes (groupes) de propriétés voisines."},
    {t:'Couche électronique',d:"Niveau d'énergie occupé par les électrons ; la couche externe détermine les propriétés chimiques."},
    {t:'Gaz noble',d:"Élément de la dernière colonne, à couche externe pleine, très peu réactif."}
   ],
   auteurs:[
    {a:'Joseph Proust (1754-1826)',d:"Énonce la loi des proportions définies."},
    {a:'John Dalton (1766-1844)',d:"Fonde la théorie atomique chimique (1808)."},
    {a:'Amedeo Avogadro (1776-1856)',d:"Propose en 1811 l'hypothèse des molécules et des volumes égaux."},
    {a:'Stanislao Cannizzaro (1826-1910)',d:"Impose l'hypothèse d'Avogadro au congrès de Karlsruhe (1860)."},
    {a:'Dmitri Mendeleïev (1834-1907)',d:"Propose le système périodique et prédit des éléments inconnus (1869-1871)."},
    {a:'Henry Moseley (1887-1915)',d:"Établit le numéro atomique par les rayons X ; tué à Gallipoli."},
    {a:'Jean Perrin (1870-1942)',d:"Prouve expérimentalement l'existence des atomes (1908) ; prix Nobel 1926."}
   ],
   etrange:"Quand Lecoq de Boisbaudran publie la densité du gallium, il trouve 4,7. Mendeleïev lui écrit que la valeur doit être proche de 5,9 et que l'échantillon est sans doute impur. Le chimiste purifie son métal, remesure, et trouve 5,94 : le théoricien avait corrigé l'expérimentateur sur un élément qu'il n'avait jamais vu.",
   retenir:["Les lois des proportions définies et multiples conduisent Dalton à la théorie atomique (1808).","L'hypothèse d'Avogadro, défendue par Cannizzaro en 1860, permet des masses atomiques cohérentes.","Mendeleïev (1869) classe les éléments, laisse des cases vides et prédit le gallium, le scandium et le germanium.","Moseley (1913) montre que le numéro atomique, la charge du noyau, ordonne le tableau.","La mécanique quantique explique la périodicité par les couches électroniques ; Perrin prouve l'existence des atomes en 1908."],
   quiz:[
    {q:"Quelle observation conduit Dalton à l'hypothèse atomique ?",c:["Le mouvement brownien","Les rapports simples entre masses dans des composés différents des mêmes éléments","Les rayons X","La radioactivité"],r:1,e:"Dans CO et CO₂, la même masse de carbone se combine à des masses d'oxygène dans le rapport 1 : 2."},
    {q:"Pourquoi les masses atomiques de Dalton étaient-elles souvent fausses ?",c:["Ses balances étaient imprécises","Il ignorait combien d'atomes de chaque sorte contient une molécule","Il ne connaissait pas l'hydrogène","Il travaillait en volumes"],r:1,e:"Il supposait par exemple l'eau HO ; l'hypothèse d'Avogadro permet de lever cette ambiguïté."},
    {q:"Qu'est-ce qui a surtout imposé le tableau de Mendeleïev ?",c:["Sa beauté","Ses prédictions d'éléments inconnus, confirmées","Le soutien de Lavoisier","L'usage des numéros atomiques"],r:1,e:"Le gallium (1875), le scandium (1879) et le germanium (1886) correspondent aux cases qu'il avait laissées vides."},
    {q:"Qu'est-ce qui ordonne vraiment le tableau périodique ?",c:["La masse atomique","Le numéro atomique, nombre de protons du noyau","La densité","La date de découverte"],r:1,e:"Moseley le montre en 1913 ; d'où les quelques inversions de masse que Mendeleïev avait faites à juste titre."},
    {q:"Pourquoi les éléments d'une même colonne se ressemblent-ils ?",c:["Ils ont la même masse","Ils ont le même nombre d'électrons sur leur couche externe","Ils ont été découverts ensemble","Ils ont le même noyau"],r:1,e:"La mécanique quantique et le principe de Pauli expliquent la structure en couches."},
    {q:"Quand l'existence des atomes a-t-elle été largement acceptée ?",c:["Dès Démocrite","Dès Dalton en 1808","Au début du XXᵉ siècle, après les mesures de Perrin","En 1980"],r:2,e:"Pendant tout le XIXᵉ siècle, de nombreux savants y voyaient une hypothèse commode mais non prouvée."}
   ],
   plus:[
    {k:'Source',t:'The periodic table: formation',s:'Royal Society of Chemistry',url:'https://periodic-table.rsc.org/about'},
    {k:'Article',t:"Mendeleev's predictions: success and failure",s:'ChemTexts (2019)',url:'https://link.springer.com/article/10.1007/s40828-019-0092-5'},
    {k:'Source',t:'John Dalton and the Scientific Method',s:'Science History Institute, Distillations',url:'https://sciencehistory.org/distillations/john-dalton-and-the-scientific-method'},
    {k:'Livre',t:'Les Atomes',s:'J. Perrin (1913)'},
    {k:'Lien',t:"L'atome quantique",s:'Voir le module 1'}
   ]},
  {id:'ch3',p:1,num:'1.3',titre:"La liaison",titreAcc:'chimique',
   accroche:"Qu'est-ce qui tient deux atomes ensemble ? En 1916, Lewis propose une réponse d'une simplicité désarmante : une paire d'électrons partagée. En 1927, la mécanique quantique explique pourquoi ce partage abaisse l'énergie. De la liaison découlent la forme des molécules, et presque toutes leurs propriétés.",
   chiffres:[{v:'1916',u:'',l:"Lewis publie « L'atome et la molécule » : la liaison est une paire d'électrons partagée"},{v:'1927',u:'',l:"Heitler et London calculent la liaison de la molécule d'hydrogène par la mécanique quantique"},{v:'104,5°',u:'',l:"Angle entre les deux liaisons de la molécule d'eau"},{v:'436',u:'kJ/mol',l:"Énergie nécessaire pour casser la liaison H–H"}],
   synthese:[
    "Au XIXᵉ siècle, les chimistes savent que chaque élément forme un nombre caractéristique de liaisons, sa valence : le carbone quatre, l'oxygène deux, l'hydrogène une. Kekulé et Couper dessinent les premières formules de structure, où des traits relient les atomes. Mais on ignore ce que représentent ces traits. La découverte de l'électron par Thomson en 1897 suggère qu'ils jouent un rôle.",
    "En 1916, deux propositions paraissent la même année. L'Allemand Walther Kossel explique les composés comme le sel par un transfert d'électrons : le sodium cède un électron au chlore, et les ions de charges opposées s'attirent. L'Américain Gilbert N. Lewis, dans « L'atome et la molécule », propose qu'une liaison peut aussi être une paire d'électrons mise en commun entre deux atomes. Chaque atome tend à s'entourer de huit électrons externes, comme un gaz noble : c'est la règle de l'octet, que Langmuir popularise.",
    "Les structures de Lewis, où les électrons externes sont représentés par des points ou des traits, restent l'outil de base de tout chimiste. Elles prévoient les liaisons doubles (O=O) et triples (N≡N), les paires d'électrons non liantes de l'oxygène dans l'eau, les charges portées par certains atomes. Elles ont pourtant des limites : la règle de l'octet souffre de nombreuses exceptions, et le modèle ne dit pas pourquoi partager des électrons attache les atomes.",
    "La réponse vient de la mécanique quantique, à peine née. En 1927, Walter Heitler et Fritz London appliquent l'équation de Schrödinger à la molécule d'hydrogène. Quand deux atomes d'hydrogène s'approchent, et si leurs électrons ont des spins opposés, l'énergie du système diminue jusqu'à un minimum, à une distance de 74 picomètres : c'est la liaison. L'effet est purement quantique ; il n'a pas d'équivalent en physique classique. Le chimiste Linus Pauling généralise cette approche dans La Nature de la liaison chimique (1939).",
    "Une autre description, les orbitales moléculaires de Hund et Mulliken, considère que les électrons occupent des orbitales étendues à toute la molécule. Elle explique des faits que la paire localisée de Lewis manque, comme le magnétisme de l'oxygène. Les deux approches donnent les mêmes résultats quand on les pousse assez loin. Elles illustrent une situation fréquente en chimie : plusieurs modèles, chacun utile pour certaines questions, sans qu'aucun soit « la » vraie image.",
    "Entre la liaison covalente pure, où deux atomes identiques partagent également leurs électrons, et la liaison ionique, où un électron passe d'un atome à l'autre, il existe tous les intermédiaires. Pauling introduit l'électronégativité, qui mesure la tendance d'un atome à attirer les électrons d'une liaison. Plus la différence d'électronégativité est grande, plus la liaison est polarisée. Dans l'eau, l'oxygène, très électronégatif, porte une charge partielle négative, et les hydrogènes une charge positive.",
    "La forme des molécules découle de la répulsion entre paires d'électrons. Le modèle VSEPR, formalisé par Gillespie et Nyholm en 1957, prédit que les paires autour d'un atome central s'écartent au maximum : quatre paires forment un tétraèdre, d'où l'angle de 109,5° du méthane. Dans l'eau, deux paires sont non liantes et compriment l'angle à 104,5°. Cette molécule coudée et polaire explique une grande partie des propriétés exceptionnelles de l'eau.",
    "À côté des liaisons fortes, des interactions plus faibles entre molécules jouent un rôle immense. La liaison hydrogène, qui unit un hydrogène lié à un atome très électronégatif à un autre atome électronégatif, explique que l'eau soit liquide à température ambiante, que la glace flotte, et que les deux brins de l'ADN s'apparient. Les forces de van der Waals, plus faibles encore, permettent aux geckos de marcher au plafond. La chimie se joue ainsi à plusieurs échelles d'énergie."
   ],
   textes:[
    {p:2,t:"En 1916, Kossel avance sa théorie de la liaison ionique, avancée indépendamment la même année ; Lewis propose qu'une liaison se forme par le partage de deux électrons.",ref:"Wikipédia, « Valence bond theory »",url:'https://www.wikipedia.org/wiki/Valence_bond'},
    {p:2,t:"En 1916, Lewis publie son article fondateur, qui suggère qu'une liaison chimique est une paire d'électrons partagée par deux atomes.",ref:"Science History Institute",url:'https://www.sciencehistory.org/discover/online-resources/chemistry-in-history/themes/molecular-synthesis-structure-and-bonding/lewis.aspx'},
    {p:2,t:"La règle de l'octet a surtout été promue par Langmuir, qui est aussi à l'origine du terme « liaison covalente ».",ref:"R. J. Gillespie et E. A. Robinson, J. Comput. Chem. 28 (2007)",url:'https://amyd.quimica.unam.mx/mod/resource/view.php?id=2010'},
    {p:4,t:"En 1927, Heitler et London publient à Zurich une étude quantique de la liaison dans H₂, considérée comme la naissance de la compréhension physique de la liaison covalente.",ref:"« Pauling's conceptions of hybridization and resonance », PMC8348226",url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8348226'},
    {p:4,t:"Pauling transforme l'approche quantique en modèle de la liaison de valence et en fait le sujet de son livre classique, The Nature of the Chemical Bond (1939).",ref:"Britannica, « Gilbert N. Lewis »",url:'https://britannica.com/biography/Gilbert-N-Lewis/Chemical-bonding-theory'},
    {p:7,t:"Le modèle VSEPR, proposé en 1957 par Gillespie et Nyholm, suppose que les paires d'électrons de valence d'un atome central s'écartent autant que possible.",ref:"LibreTexts, « Valence Shell Electron Pair Repulsion »",url:'https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Chemistry_of_the_Main_Group_Elements_(Barron)/01%3A_General_Concepts_and_Trends/1.05%3A_Structure_and_Bonding_-_Valence_Shell_Electron_Pair_Repulsion_(VSEPR)_Theory'},
    {p:7,t:"L'angle de liaison de la molécule d'eau est de 104,5°.",ref:"Wikipédia, « VSEPR theory »",url:'https://www.wikiwand.com/en/articles/VSEPR'}
   ],
   figs:['ch3-lewis','ch3-ionic','ch3-h2','ch3-polar'],
   sim:'vsepr',
   formules:[{f:'H· + ·H → H:H   (H–H)',d:"Structure de Lewis : chaque hydrogène apporte un électron, la paire partagée forme la liaison."},{f:'Δχ = |χ(A) − χ(B)|',d:"Différence d'électronégativité (échelle de Pauling) : 0 pour H–H, 1,4 pour O–H, 2,1 pour Na–Cl. Au-delà d'environ 1,7, on parle de liaison surtout ionique."},{f:'E(r) minimale à r = 74 pm',d:"Courbe d'énergie de H₂ : trop loin, pas d'attraction ; trop près, répulsion des noyaux. Le creux, profond de 436 kJ/mol, est la liaison."}],
   experiences:[
    {y:'1858',t:'Kekulé, Couper',d:"Formules de structure et valence.",ref:'Liebigs Annalen',url:'https://www.nobelprize.org/uploads/2018/06/pauling-lecture.pdf'},
    {y:'1916',t:'Lewis',d:"La paire d'électrons partagée.",ref:'Journal of the American Chemical Society',url:'https://www.aip.org/library/how-do-elements-fit-together'},
    {y:'1916',t:'Kossel',d:"La liaison ionique.",ref:'Annalen der Physik',url:'https://www.wikipedia.org/wiki/Valence_bond'},
    {y:'1927',t:'Heitler et London',d:"La liaison expliquée par la mécanique quantique.",ref:'Zeitschrift für Physik',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8348226'},
    {y:'1939',t:'Pauling',d:"La Nature de la liaison chimique.",ref:'Cornell University Press',url:'https://www.ebsco.com/research-starters/history/pauling-develops-his-theory-chemical-bond'},
    {y:'1957',t:'Gillespie et Nyholm',d:"Le modèle VSEPR.",ref:'Quarterly Reviews',url:'https://www.ebsco.com/research-starters/science/valence-shell-electron-pair-repulsion-vsepr-theory'}
   ],
   debats:[
    {t:"La liaison chimique existe-t-elle vraiment ?",statut:'debattu',d:"En mécanique quantique, une molécule est un ensemble de noyaux et d'électrons décrit par une fonction d'onde ; la « liaison » n'y apparaît pas comme un objet. Pour certains chimistes et philosophes, c'est un concept indispensable mais construit ; pour d'autres, il correspond à des régions réelles de densité électronique."},
    {t:"Liaison de valence ou orbitales moléculaires ?",statut:'etabli',d:"Les deux théories sont des approximations d'une même équation et convergent quand on les raffine. La première parle mieux aux chimistes, la seconde se prête mieux au calcul."},
    {t:"Faut-il abandonner la règle de l'octet ?",statut:'debattu',d:"Elle a de nombreuses exceptions, mais reste un guide efficace pour les éléments légers. Gillespie lui-même jugeait la paire d'électrons plus fondamentale que l'octet."}
   ],
   notions:[
    {t:'Valence',d:"Nombre de liaisons qu'un atome forme habituellement."},
    {t:'Liaison covalente',d:"Mise en commun d'une ou plusieurs paires d'électrons entre deux atomes."},
    {t:'Liaison ionique',d:"Attraction électrostatique entre ions de charges opposées, formés par transfert d'électrons."},
    {t:'Structure de Lewis',d:"Représentation des électrons externes d'une molécule, en paires liantes et non liantes."},
    {t:"Règle de l'octet",d:"Tendance des atomes légers à s'entourer de huit électrons externes."},
    {t:'Électronégativité',d:"Tendance d'un atome à attirer vers lui les électrons d'une liaison (échelle de Pauling)."},
    {t:'Liaison polaire',d:"Liaison covalente où les électrons sont partagés inégalement, créant des charges partielles."},
    {t:'VSEPR',d:"Modèle prédisant la forme des molécules par la répulsion des paires d'électrons autour d'un atome central."},
    {t:'Orbitale moléculaire',d:"Fonction d'onde d'un électron étendue à toute la molécule."},
    {t:'Liaison hydrogène',d:"Interaction entre un hydrogène lié à un atome électronégatif et un autre atome électronégatif ; elle structure l'eau et l'ADN."}
   ],
   auteurs:[
    {a:'August Kekulé (1829-1896)',d:"Fonde la théorie structurale : valence quatre du carbone, formules de structure."},
    {a:'Gilbert N. Lewis (1875-1946)',d:"Propose la liaison par paire d'électrons (1916) et une définition générale des acides et des bases."},
    {a:'Walther Kossel (1888-1956)',d:"Explique la liaison ionique par transfert d'électrons (1916)."},
    {a:'Irving Langmuir (1881-1957)',d:"Popularise la règle de l'octet et le terme de liaison covalente."},
    {a:'Walter Heitler (1904-1981) et Fritz London (1900-1954)',d:"Expliquent la liaison de H₂ par la mécanique quantique (1927)."},
    {a:'Linus Pauling (1901-1994)',d:"Théorie de la liaison de valence, électronégativité ; Nobel 1954."},
    {a:'Robert Mulliken (1896-1986)',d:"Développe la théorie des orbitales moléculaires ; Nobel 1966."}
   ],
   etrange:"Rien dans la physique classique ne permet à deux atomes neutres d'hydrogène de se lier aussi fortement. La liaison chimique, base de toute la matière qui nous entoure, est un effet de la mécanique quantique : de la symétrie des fonctions d'onde des électrons et de leurs spins.",
   retenir:["Kossel (liaison ionique) et Lewis (paire d'électrons partagée) proposent en 1916 les deux grands types de liaisons.","Les structures de Lewis et la règle de l'octet restent des outils de base, malgré leurs exceptions.","Heitler et London (1927) montrent que la liaison est un effet quantique ; Pauling en fait une théorie chimique.","L'électronégativité mesure la polarité d'une liaison, entre covalence pure et ionicité.","La répulsion des paires d'électrons (VSEPR) prédit la forme des molécules, comme l'eau coudée à 104,5°."],
   quiz:[
    {q:"Que propose Lewis en 1916 ?",c:["Que les atomes sont indivisibles","Qu'une liaison est une paire d'électrons partagée","Que les électrons tournent en orbite","Que la liaison est magnétique"],r:1,e:"Son modèle de la paire partagée fonde la notion de liaison covalente."},
    {q:"Que se passe-t-il dans une liaison ionique ?",c:["Les électrons sont partagés également","Un électron passe d'un atome à l'autre, et les ions formés s'attirent","Les noyaux fusionnent","Aucun électron n'est concerné"],r:1,e:"Dans le sel, le sodium cède un électron au chlore."},
    {q:"Qu'ont montré Heitler et London en 1927 ?",c:["Que la liaison est électrostatique classique","Que la liaison de H₂ s'explique par la mécanique quantique","Que l'hydrogène est un gaz noble","Que les électrons n'existent pas"],r:1,e:"L'énergie baisse quand les électrons de spins opposés sont partagés : un effet sans équivalent classique."},
    {q:"Pourquoi la molécule d'eau est-elle coudée ?",c:["À cause de la gravité","Parce que les deux paires non liantes de l'oxygène repoussent les liaisons","Parce que l'hydrogène est lourd","Par hasard"],r:1,e:"Quatre paires autour de l'oxygène forment un tétraèdre déformé ; l'angle H–O–H vaut 104,5°."},
    {q:"Que mesure l'électronégativité ?",c:["La masse d'un atome","La tendance d'un atome à attirer les électrons d'une liaison","La charge du noyau","La taille d'une molécule"],r:1,e:"Une grande différence d'électronégativité rend la liaison polaire, voire ionique."},
    {q:"Pourquoi dit-on que la chimie utilise plusieurs modèles de la liaison ?",c:["Parce qu'aucun ne marche","Parce que différents modèles (Lewis, liaison de valence, orbitales moléculaires) éclairent différentes questions","Parce que les chimistes ne sont pas d'accord sur les faits","Parce que les modèles sont interdits"],r:1,e:"Ils sont des approximations complémentaires d'une même théorie quantique."}
   ],
   plus:[
    {k:'Source',t:'Gilbert Newton Lewis',s:'Science History Institute',url:'https://www.sciencehistory.org/discover/online-resources/chemistry-in-history/themes/molecular-synthesis-structure-and-bonding/lewis.aspx'},
    {k:'Source',t:'Modern structural chemistry',s:'L. Pauling, conférence Nobel (1954)',url:'https://www.nobelprize.org/uploads/2018/06/pauling-lecture.pdf'},
    {k:'Article',t:'G. N. Lewis and the Chemical Bond',s:'R. J. Gillespie et E. A. Robinson (2007)',url:'https://amyd.quimica.unam.mx/mod/resource/view.php?id=2010'},
    {k:'Lien',t:"L'atome quantique et le principe de Pauli",s:'Voir le module 1'},
    {k:'Lien',t:'Les molécules dans l\'espace',s:'Voir le chapitre 3.1'}
   ]},
  {id:'ch4',p:2,num:'2.1',titre:"Énergie",titreAcc:'et spontanéité',
   accroche:"Pourquoi le bois brûle-t-il alors que la cendre ne redevient jamais du bois ? Pourquoi un sachet de froid instantané se refroidit-il tout seul ? La thermodynamique chimique répond avec deux grandeurs, l'énergie et l'entropie, réunies par Gibbs en une seule : l'énergie libre.",
   chiffres:[{v:'−890',u:'kJ/mol',l:"Chaleur libérée par la combustion d'une mole de méthane (16 g)"},{v:'1876',u:'',l:"Gibbs publie « Sur l'équilibre des substances hétérogènes », 300 pages fondatrices"},{v:'ΔG < 0',u:'',l:"Condition pour qu'une réaction puisse se produire spontanément à température et pression constantes"},{v:'−11',u:'°C',l:"Température atteinte par un sachet de froid au nitrate d'ammonium, réaction pourtant spontanée"}],
   synthese:[
    "Les réactions chimiques échangent de l'énergie avec leur environnement. La plupart libèrent de la chaleur : on les dit exothermiques, comme la combustion du méthane qui chauffe nos cuisines. D'autres en absorbent : elles sont endothermiques. En 1840, Germain Hess établit que la chaleur dégagée par une réaction ne dépend que de l'état initial et de l'état final, et non des étapes intermédiaires. On peut ainsi calculer la chaleur d'une réaction impossible à mesurer en combinant celles d'autres réactions.",
    "Cette loi annonce le premier principe de la thermodynamique, énoncé dans les années 1840 par Mayer, Joule et Helmholtz : l'énergie se conserve. Les chimistes en tirent une grandeur commode, l'enthalpie, dont la variation ΔH mesure la chaleur échangée à pression constante. Les énergies des liaisons rompues et formées en rendent compte : une réaction est exothermique quand les liaisons formées sont plus fortes que les liaisons rompues.",
    "Dans les années 1850-1870, le Danois Julius Thomsen et le Français Marcellin Berthelot mesurent des milliers de chaleurs de réaction. Berthelot en tire son « principe du travail maximum » : toute réaction chimique spontanée dégagerait de la chaleur. L'idée est intuitive, une bille roule vers le bas, et elle marche souvent. Mais elle est fausse. Le sel se dissout dans l'eau en la refroidissant légèrement, le nitrate d'ammonium la refroidit fortement, et la glace fond spontanément à température ambiante en absorbant de la chaleur.",
    "Il manquait l'entropie. Rudolf Clausius l'introduit en 1865 pour formuler le second principe : l'entropie d'un système isolé ne peut qu'augmenter. Ludwig Boltzmann en donne le sens microscopique : l'entropie mesure le nombre de configurations des molécules compatibles avec l'état observé. Un gaz qui se répand, un cristal qui se dissout, une molécule qui se casse en plusieurs fragments : l'entropie augmente, car les arrangements possibles se multiplient.",
    "Une réaction peut donc être spontanée pour deux raisons : parce qu'elle libère de l'énergie, qui se disperse dans l'environnement et en augmente l'entropie, ou parce qu'elle augmente l'entropie du système lui-même. Le physicien américain Josiah Willard Gibbs réunit les deux en une seule grandeur, publiée entre 1876 et 1878 dans un long mémoire paru dans une revue obscure du Connecticut : l'énergie libre G = H − TS. À température et pression constantes, une réaction n'est possible spontanément que si G diminue.",
    "Le signe de ΔG = ΔH − TΔS dépend de la température. Une réaction exothermique qui crée de l'ordre, comme la synthèse de l'ammoniac, est favorisée à basse température. Une réaction endothermique qui crée du désordre, comme la fusion de la glace, l'est à haute température : au-dessus de 0 °C, le terme d'entropie l'emporte. L'énergie libre permet aussi de calculer l'état d'équilibre d'une réaction, la tension d'une pile électrique, ou la quantité de travail que peut fournir un carburant.",
    "Le travail de Gibbs reste longtemps méconnu, jusqu'à ses traductions par Ostwald en allemand et par Le Chatelier en français. Henry Le Chatelier énonce en 1884 son principe : un système à l'équilibre réagit à une perturbation de façon à l'atténuer. Augmenter la pression favorise la réaction qui diminue le nombre de molécules de gaz ; chauffer favorise la réaction endothermique. Ces règles guident encore la conduite des procédés industriels.",
    "La thermodynamique dit ce qui est possible, pas ce qui va se produire ni quand. Le diamant devrait se transformer en graphite, plus stable ; le sucre devrait brûler dans l'air ; le corps humain, plein de molécules riches en énergie, devrait se dégrader spontanément. Rien de tout cela n'arrive à notre échelle de temps : les réactions sont freinées par des barrières d'énergie. C'est l'objet de la cinétique, au chapitre suivant. La vie elle-même exploite ce décalage entre ce qui est possible et ce qui est rapide."
   ],
   textes:[
    {p:1,t:"La loi de sommation constante des chaleurs est proposée en 1840 par le thermochimiste suisse-russe Germain Hess.",ref:"W. B. Jensen, université de Cincinnati",url:'https://homepages.uc.edu/~jensenwb/reprints/169.%20Horstmann%20(3)%20.pdf'},
    {p:3,t:"Berthelot énonce un principe selon lequel toute réaction chimique pure s'accompagne d'un dégagement de chaleur.",ref:"Wikipédia, « Principle of maximum work »",url:'https://Www.Wikipedia.org/wiki/Principle_of_maximum_work'},
    {p:3,t:"L'existence de réactions qui s'inversent pour une légère modification des conditions invalide aussitôt ce principe.",ref:"Wikipédia, ibid.",url:'https://en.wikipedia.org/wiki/Principle_of_maximum_work'},
    {p:3,t:"La dissolution du nitrate d'ammonium dans l'eau, endothermique, est pourtant spontanée.",ref:"Gonzaga University, « Entropy »",url:'https://web02.gonzaga.edu/faculty/cronk/chem101pub/entropy.html'},
    {p:4,t:"La relation entre l'entropie d'un système et le nombre de ses micro-états possibles est S = k ln W.",ref:"JoVE, « Entropy and Boltzmann's theory of microstates »",url:'https://moodle.tau.ac.il/2023/pluginfile.php/211657/mod_imscp/content/1/wiki_content/11423_Entropy.html'},
    {p:5,t:"Le mémoire de Gibbs, publié dans les Transactions of the Connecticut Academy entre 1875 et 1878, reste peu connu jusqu'à ses traductions par Ostwald et Le Chatelier.",ref:"Wikipédia, « On the Equilibrium of Heterogeneous Substances »",url:'https://wikipedia.com/wiki/On_the_Equilibrium_of_Heterogeneous_Substances'},
    {p:5,t:"L'énergie de Gibbs est minimale à l'équilibre à pression et température constantes ; sa diminution est nécessaire pour qu'une réaction soit spontanée.",ref:"Wikipédia, « Gibbs free energy »",url:'https://en.wikipedia.com/wiki/%CE%94G'},
    {p:7,t:"Les sachets de froid au nitrate d'ammonium descendent à environ −11 °C.",ref:"Purdue University, démonstration 5.2",url:'https://chemed.chem.purdue.edu/genchem/demosheets/5.2.html'}
   ],
   figs:['ch4-profile','ch4-hess','ch4-micro','ch4-quadrant'],
   sim:'gibbs',
   formules:[{f:'ΔG = ΔH − T ΔS',d:"Énergie libre de Gibbs : ΔH est la chaleur échangée, ΔS la variation d'entropie, T la température absolue. La réaction est spontanée si ΔG < 0."},{f:'S = k ln W',d:"Formule de Boltzmann : l'entropie est proportionnelle au logarithme du nombre W de configurations microscopiques compatibles avec l'état observé."},{f:'ΔG° = − R T ln K',d:"Lien entre énergie libre standard et constante d'équilibre K : une réaction très favorable (ΔG° très négatif) est quasi totale."}],
   experiences:[
    {y:'1840',t:'Hess',d:"La chaleur ne dépend pas du chemin.",ref:'Loi de Hess',url:'https://homepages.uc.edu/~jensenwb/reprints/169.%20Horstmann%20(3)%20.pdf'},
    {y:'1865',t:'Clausius',d:"L'entropie et le second principe.",ref:'Annalen der Physik',url:'https://web02.gonzaga.edu/faculty/cronk/CHEM101pub/entropy.html'},
    {y:'1875',t:'Berthelot',d:"Principe du travail maximum, réfuté.",ref:'Thermochimie',url:'https://Www.Wikipedia.org/wiki/Principle_of_maximum_work'},
    {y:'1876',t:'Gibbs',d:"L'énergie libre.",ref:'Transactions of the Connecticut Academy',url:'https://wikipedia.com/wiki/On_the_Equilibrium_of_Heterogeneous_Substances'},
    {y:'1877',t:'Boltzmann',d:"L'entropie comme nombre de configurations.",ref:'Wiener Berichte',url:'https://www.bohrium.com/en/sciencepedia/feynman/keyword/s_=_k_b_ln_w'},
    {y:'1884',t:'Le Chatelier',d:"Le déplacement des équilibres.",ref:'Comptes rendus',url:'https://wikipedia.com/wiki/On_the_Equilibrium_of_Heterogeneous_Substances'}
   ],
   debats:[
    {t:"L'entropie mesure-t-elle le désordre ?",statut:'debattu',d:"L'image du désordre est commode mais trompeuse : certains systèmes s'ordonnent spontanément en augmentant l'entropie totale (cristallisation, repliement des protéines). Beaucoup de chimistes préfèrent parler de dispersion de l'énergie ou de nombre de configurations."},
    {t:"Pourquoi l'entropie augmente-t-elle vers le futur ?",statut:'debattu',d:"Les lois microscopiques sont réversibles ; la flèche du temps viendrait de l'état de très basse entropie de l'Univers primitif. L'explication de cette condition initiale reste ouverte (module 2)."},
    {t:"La vie contredit-elle le second principe ?",statut:'etabli',d:"Non : un organisme maintient son ordre interne en augmentant l'entropie de son environnement, grâce à l'énergie qu'il consomme (lumière, nourriture). Le bilan global obéit au second principe."}
   ],
   notions:[
    {t:'Réaction exothermique',d:"Réaction qui libère de la chaleur (ΔH < 0)."},
    {t:'Réaction endothermique',d:"Réaction qui absorbe de la chaleur (ΔH > 0)."},
    {t:'Enthalpie',d:"Grandeur dont la variation ΔH est la chaleur échangée à pression constante."},
    {t:'Loi de Hess',d:"La chaleur d'une réaction ne dépend que des états initial et final."},
    {t:'Entropie',d:"Mesure du nombre de configurations microscopiques d'un système ; elle augmente dans tout processus spontané isolé."},
    {t:'Second principe',d:"L'entropie d'un système isolé ne peut qu'augmenter."},
    {t:'Énergie libre de Gibbs',d:"G = H − TS ; à T et P constantes, une transformation spontanée fait diminuer G."},
    {t:'Spontanéité',d:"Possibilité thermodynamique qu'une réaction se produise sans apport extérieur de travail ; elle ne dit rien de sa vitesse."},
    {t:'Équilibre chimique',d:"État où les réactions directe et inverse se compensent ; l'énergie libre y est minimale."},
    {t:'Principe de Le Chatelier',d:"Un équilibre perturbé se déplace dans le sens qui atténue la perturbation."}
   ],
   auteurs:[
    {a:'Germain Hess (1802-1850)',d:"Établit en 1840 l'additivité des chaleurs de réaction."},
    {a:'Marcellin Berthelot (1827-1907)',d:"Thermochimiste, défend le principe du travail maximum."},
    {a:'Rudolf Clausius (1822-1888)',d:"Introduit l'entropie et formule le second principe (1865)."},
    {a:'Ludwig Boltzmann (1844-1906)',d:"Interprète l'entropie par le nombre de configurations microscopiques."},
    {a:'Josiah Willard Gibbs (1839-1903)',d:"Fonde la thermodynamique chimique et définit l'énergie libre (1876-1878)."},
    {a:'Henry Le Chatelier (1850-1936)',d:"Énonce le principe de déplacement des équilibres (1884)."}
   ],
   etrange:"Un sachet de froid instantané contient du nitrate d'ammonium et de l'eau. Quand on les mélange, la réaction absorbe de la chaleur et descend sous zéro, tout en se produisant d'elle-même. Elle ne cherche pas l'énergie la plus basse : elle est poussée par l'entropie, le nombre immense de façons dont les ions peuvent se disperser dans l'eau.",
   retenir:["La chaleur d'une réaction ne dépend que des états initial et final (Hess, 1840).","Berthelot pensait que seules les réactions exothermiques étaient spontanées : c'est faux.","L'entropie mesure le nombre de configurations microscopiques ; elle augmente dans les processus spontanés.","Gibbs réunit énergie et entropie : une réaction est spontanée à T et P constantes si ΔG = ΔH − TΔS < 0.","La thermodynamique dit ce qui est possible, pas à quelle vitesse cela se produit."],
   quiz:[
    {q:"Que dit la loi de Hess ?",c:["La chaleur d'une réaction dépend du chemin suivi","La chaleur d'une réaction ne dépend que des états initial et final","Les réactions dégagent toujours de la chaleur","L'entropie diminue"],r:1,e:"On peut donc combiner des réactions connues pour calculer la chaleur d'une autre."},
    {q:"Quel fait réfute le principe de Berthelot ?",c:["La combustion du bois","La dissolution spontanée du nitrate d'ammonium, qui refroidit l'eau","La rouille du fer","L'explosion de la poudre"],r:1,e:"Cette réaction est endothermique et pourtant spontanée : l'entropie la pousse."},
    {q:"Que mesure l'entropie selon Boltzmann ?",c:["La température","Le nombre de configurations microscopiques compatibles avec l'état observé","La masse des molécules","La vitesse de réaction"],r:1,e:"S = k ln W : plus il y a d'arrangements possibles, plus l'entropie est grande."},
    {q:"Pourquoi la glace fond-elle spontanément à 20 °C mais pas à −20 °C ?",c:["Parce que la fusion dégage de la chaleur","Parce que le terme TΔS l'emporte sur ΔH au-dessus de 0 °C","Parce que l'eau liquide est plus dense","Par hasard"],r:1,e:"La fusion absorbe de la chaleur (ΔH > 0) mais augmente l'entropie (ΔS > 0) ; ΔG change de signe à 0 °C."},
    {q:"Une réaction avec ΔG très négatif se produit-elle forcément vite ?",c:["Oui, immédiatement","Non : la thermodynamique ne dit rien de la vitesse","Oui, si elle est exothermique","Seulement en présence de lumière"],r:1,e:"Le diamant devrait devenir graphite, mais la réaction est infiniment lente : c'est le domaine de la cinétique."},
    {q:"Que prévoit le principe de Le Chatelier si l'on comprime un mélange N₂ + 3 H₂ ⇌ 2 NH₃ ?",c:["Moins d'ammoniac","Plus d'ammoniac, car la réaction diminue le nombre de molécules de gaz","Aucun changement","La disparition de l'azote"],r:1,e:"Quatre molécules de gaz en donnent deux : la compression favorise la formation d'ammoniac, d'où les hautes pressions du procédé Haber-Bosch."}
   ],
   plus:[
    {k:'Source',t:'Entropy',s:'Gonzaga University, cours de chimie générale',url:'https://web02.gonzaga.edu/faculty/cronk/chem101pub/entropy.html'},
    {k:'Source',t:'On the Equilibrium of Heterogeneous Substances',s:'J. W. Gibbs (1876-1878)',url:'https://wikipedia.com/wiki/On_the_Equilibrium_of_Heterogeneous_Substances'},
    {k:'Article',t:'Horstmann and the early history of chemical thermodynamics',s:'W. B. Jensen, université de Cincinnati',url:'https://homepages.uc.edu/~jensenwb/reprints/169.%20Horstmann%20(3)%20.pdf'},
    {k:'Lien',t:'Vitesse et catalyse',s:'Voir le chapitre 2.2'},
    {k:'Lien',t:'La flèche du temps',s:'Voir le module 2, astrophysique'}
   ]},
  {id:'ch5',p:2,num:'2.2',titre:"Vitesse",titreAcc:'et catalyse',accroche:"Un diamant devrait se transformer en graphite, mais il faudrait des milliards d'années. La cinétique étudie la vitesse des réactions ; les catalyseurs, du procédé Haber-Bosch aux enzymes, les accélèrent sans être consommés.",soon:true},
  {id:'ch6',p:2,num:'2.3',titre:"Acides, bases",titreAcc:'et électrons',accroche:"Du vinaigre à la pile électrique, deux grandes familles de réactions échangent des protons ou des électrons. Elles expliquent la corrosion, la respiration cellulaire et les batteries de nos téléphones.",soon:true},
  {id:'ch7',p:3,num:'3.1',titre:"Les molécules",titreAcc:'dans l\'espace',accroche:"Deux molécules faites des mêmes atomes peuvent être images l'une de l'autre dans un miroir, comme nos mains, et avoir des effets opposés. Pasteur découvre la chiralité ; la thalidomide en révèle le danger.",soon:true},
  {id:'ch8',p:3,num:'3.2',titre:"États",titreAcc:'et matériaux',accroche:"Cristaux, verres, liquides, polymères : les mêmes atomes donnent des matériaux très différents selon leur arrangement. Du graphène aux plastiques, la chimie conçoit des matériaux sur mesure.",soon:true},
  {id:'ch9',p:3,num:'3.3',titre:"La chimie",titreAcc:'du carbone',accroche:"En 1828, Wöhler synthétise l'urée sans organisme vivant. La chimie organique apprend à construire des millions de molécules, des colorants aux médicaments, grâce à la capacité unique du carbone à former des chaînes.",soon:true},
  {id:'ch10',p:4,num:'4.1',titre:"La chimie",titreAcc:'du vivant',accroche:"Protéines, ADN, membranes : la vie est une chimie d'une complexité vertigineuse. Comment une chaîne d'acides aminés se replie-t-elle en machine moléculaire ? AlphaFold a changé la donne en 2020.",soon:true},
  {id:'ch11',p:4,num:'4.2',titre:"Chimie",titreAcc:'et environnement',accroche:"Les CFC ont percé la couche d'ozone, les plastiques et les PFAS s'accumulent partout. Mais le protocole de Montréal montre qu'une action collective fondée sur la chimie peut réparer. Vers une chimie verte ?",soon:true},
  {id:'ch12',p:4,num:'4.3',titre:"La chimie",titreAcc:'se réduit-elle à la physique ?',accroche:"Dirac affirmait en 1929 que la chimie était en principe entièrement contenue dans la mécanique quantique. Les chimistes et les philosophes en discutent encore : réduction, émergence et autonomie d'une science.",soon:true}
  ]
});
