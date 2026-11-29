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
  {id:'ch3',p:1,num:'1.3',titre:"La liaison",titreAcc:'chimique',accroche:"Qu'est-ce qui tient les atomes ensemble ? Lewis imagine des paires d'électrons partagées, Pauling montre que la réponse est quantique. De la liaison découlent la forme des molécules et presque toutes leurs propriétés.",soon:true},
  {id:'ch4',p:2,num:'2.1',titre:"Énergie",titreAcc:'et spontanéité',accroche:"Pourquoi certaines réactions se produisent-elles d'elles-mêmes, et d'autres jamais ? La thermodynamique chimique répond avec l'enthalpie, l'entropie et l'énergie libre de Gibbs.",soon:true},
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
