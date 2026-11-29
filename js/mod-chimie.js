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
  {id:'ch5',p:2,num:'2.2',titre:"Vitesse",titreAcc:'et catalyse',
   accroche:"Le diamant devrait se transformer en graphite, et notre corps brûler dans l'oxygène de l'air. Rien de tel n'arrive, parce que les réactions doivent franchir une barrière d'énergie. La cinétique étudie la vitesse des réactions ; les catalyseurs, des pots d'échappement aux enzymes, abaissent ces barrières sans être consommés.",
   chiffres:[{v:'×2',u:'',l:"Ordre de grandeur de l'accélération de nombreuses réactions pour 10 °C de plus"},{v:'10¹⁷',u:'',l:"Facteur d'accélération d'une réaction par une enzyme, l'orotidine-phosphate décarboxylase"},{v:'78',u:'Ma',l:"Demi-vie de cette même réaction sans enzyme, dans l'eau à température ambiante"},{v:'~ 50 %',u:'',l:"Part de l'humanité nourrie grâce aux engrais du procédé Haber-Bosch, selon les estimations"}],
   synthese:[
    "Savoir qu'une réaction est possible ne dit pas si elle se produira en une seconde ou en un milliard d'années. Les premières mesures de vitesse datent du milieu du XIXᵉ siècle : en 1850, Ludwig Wilhelmy suit l'hydrolyse du sucre et constate que sa vitesse est proportionnelle à la quantité de sucre restante. Guldberg et Waage énoncent en 1864 la loi d'action de masse, qui relie la vitesse aux concentrations des réactifs. La cinétique chimique devient une science quantitative.",
    "Pourquoi la vitesse augmente-t-elle si fortement avec la température ? En 1889, Svante Arrhenius propose que seules les molécules dont l'énergie dépasse un seuil, l'énergie d'activation, peuvent réagir. Or la proportion de molécules assez énergétiques croît exponentiellement avec la température. C'est pourquoi la cuisson accélère, pourquoi les aliments se conservent au froid, et pourquoi beaucoup de réactions vont environ deux fois plus vite pour dix degrés de plus.",
    "Le seuil correspond à un état de transition, une configuration instable où les anciennes liaisons sont à moitié rompues et les nouvelles à moitié formées. Dans les années 1930, Eyring, Evans et Polanyi en font la théorie. Le chemin d'une réaction ressemble à un col de montagne entre deux vallées : la thermodynamique compare l'altitude des vallées, la cinétique mesure la hauteur du col. Le diamant est dans une vallée plus haute que le graphite, mais le col qui les sépare est infranchissable à température ambiante.",
    "En 1835, le chimiste suédois Berzelius nomme catalyse le phénomène par lequel certaines substances accélèrent une réaction sans être consommées. Wilhelm Ostwald, prix Nobel 1909, en donne la définition moderne : un catalyseur ouvre un autre chemin, au col plus bas. Il ne change pas l'équilibre final, seulement la vitesse pour l'atteindre. La plupart des procédés industriels reposent aujourd'hui sur des catalyseurs, des raffineries aux pots catalytiques des voitures, qui transforment les gaz toxiques en gaz inoffensifs.",
    "L'exemple le plus marquant est la synthèse de l'ammoniac. L'azote forme 78 % de l'air, mais sa molécule N₂, à liaison triple, est très inerte. Vers 1909, Fritz Haber parvient à combiner l'azote et l'hydrogène sous haute pression avec un catalyseur ; Carl Bosch, chez BASF, industrialise le procédé, avec un catalyseur au fer mis au point par Alwin Mittasch au terme de milliers d'essais. Les engrais azotés qui en sont issus nourrissent aujourd'hui près de la moitié de l'humanité, selon des estimations largement citées.",
    "Le procédé a une autre face. Pendant la Première Guerre mondiale, il permet à l'Allemagne de produire les nitrates des explosifs, malgré le blocus. Haber dirige en outre le programme allemand d'armes chimiques et supervise la première attaque au chlore, à Ypres en 1915. Son prix Nobel de 1918 suscite des protestations. Aujourd'hui, le procédé consomme environ 1 à 2 % de l'énergie mondiale, et l'excès d'azote épandu pollue les rivières et les côtes : la chimie la plus utile pose aussi les problèmes les plus vastes.",
    "Les catalyseurs les plus extraordinaires sont biologiques. Les enzymes, des protéines, accélèrent les réactions du vivant de façon prodigieuse. Richard Wolfenden a mesuré qu'une réaction de la fabrication des nucléotides, les briques de l'ADN et de l'ARN, qui prendrait 78 millions d'années pour se faire à moitié dans l'eau, se fait en quelques millisecondes avec l'enzyme adaptée : un facteur de 10¹⁷. Les enzymes y parviennent en épousant la forme de l'état de transition et en l'immobilisant, ce que Pauling avait suggéré dès 1946.",
    "Ce décalage entre possible et rapide est au cœur de la vie. Une cellule contient d'innombrables molécules qui pourraient réagir ; seules réagissent celles dont une enzyme abaisse la barrière, au moment où elle est présente. Contrôler les enzymes, c'est contrôler la chimie de la cellule. De nombreux médicaments sont des inhibiteurs d'enzymes, et la recherche conçoit aujourd'hui des enzymes artificielles, prix Nobel 2018 pour l'évolution dirigée de Frances Arnold."
   ],
   textes:[
    {p:2,t:"L'équation d'Arrhenius relie la vitesse des réactions à la température ; elle est la première description quantitative de la catalyse.",ref:"Lindau Nobel Laureate Meetings, « Catalysis »",url:'https://mediatheque.lindau-nobel.org/topics/catalysis'},
    {p:4,t:"Ostwald, « père de la catalyse », reçoit le prix Nobel de chimie en 1909 pour ses travaux sur la catalyse.",ref:"Lindau Nobel Laureate Meetings",url:'https://mediatheque.lindau-nobel.org/topics/catalysis'},
    {p:5,t:"Haber parvient à fixer l'azote de l'air sous haute pression, avec un catalyseur ; Carl Bosch, chez BASF, industrialise le procédé, considéré comme l'une des avancées techniques majeures du XXᵉ siècle.",ref:"Science History Institute, « Fritz Haber »",url:'https://sciencehistory.org/historical-profile/fritz-haber'},
    {p:5,t:"On estime qu'un tiers de la production alimentaire mondiale utilise l'ammoniac du procédé Haber-Bosch, qui fait vivre près de la moitié de la population mondiale.",ref:"Wikipédia, « Fritz Haber »",url:'https://www.wikipedia.com/wiki/Fritz_Haber'},
    {p:6,t:"Pendant la Première Guerre mondiale, l'Allemagne s'appuie sur le procédé pour fabriquer explosifs et munitions ; Haber se consacre aussi aux armes chimiques.",ref:"Karlsruher Institut für Technologie (2025)",url:'https://www.kit.edu/kit/english/202506-200-years-of-pioneering-spirit-scientific-progress-and-ethical-responsibility.php'},
    {p:7,t:"L'orotidine 5′-phosphate décarboxylase accélère sa réaction d'un facteur 10¹⁷.",ref:"A. Radzicka et R. Wolfenden, Science 267 (1995)",url:'https://cir.nii.ac.jp/crid/1363670319537338368'},
    {p:7,t:"Sans enzyme, la décarboxylation de l'acide orotique a une demi-vie de 78 millions d'années dans l'eau neutre à température ambiante.",ref:"A. Radzicka et R. Wolfenden, « A Proficient Enzyme »",url:'https://ui.adsabs.harvard.edu/abs/1995Sci...267...90R/abstract'}
   ],
   figs:['ch5-maxwell','ch5-catalyst','ch5-haber','ch5-enzymes'],
   sim:'cinetique',
   formules:[{f:'k = A e^(−Eₐ / RT)',d:"Équation d'Arrhenius : la constante de vitesse k dépend exponentiellement de l'énergie d'activation Eₐ et de la température T."},{f:'v = k [A]ᵃ [B]ᵇ',d:"Loi de vitesse : la vitesse dépend des concentrations des réactifs, avec des exposants déterminés par l'expérience."},{f:'N₂ + 3 H₂ ⇌ 2 NH₃   (Fe, ~450 °C, ~200 bar)',d:"Procédé Haber-Bosch : la haute pression favorise l'ammoniac (Le Chatelier), le catalyseur au fer rend la réaction assez rapide."}],
   experiences:[
    {y:'1835',t:'Berzelius',d:"Le mot « catalyse ».",ref:'Jahresbericht',url:'https://mediatheque.lindau-nobel.org/topics/catalysis'},
    {y:'1864',t:'Guldberg et Waage',d:"La loi d'action de masse.",ref:'Études sur les affinités chimiques',url:'https://mediatheque.lindau-nobel.org/topics/catalysis'},
    {y:'1889',t:'Arrhenius',d:"L'énergie d'activation.",ref:'Zeitschrift für physikalische Chemie',url:'https://mediatheque.lindau-nobel.org/topics/catalysis'},
    {y:'1909',t:'Haber',d:"L'ammoniac à partir de l'air.",ref:'BASF',url:'https://sciencehistory.org/historical-profile/fritz-haber'},
    {y:'1913',t:'Michaelis et Menten',d:"La cinétique des enzymes.",ref:'Biochemische Zeitschrift',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4215203'},
    {y:'1995',t:'Wolfenden',d:"Une enzyme qui accélère 10¹⁷ fois.",ref:'Science',url:'https://ui.adsabs.harvard.edu/abs/1995Sci...267...90R/abstract'}
   ],
   debats:[
    {t:"Haber : bienfaiteur ou criminel de guerre ?",statut:'debattu',d:"Son procédé nourrit des milliards de personnes ; il a aussi conçu et dirigé l'usage des gaz de combat. Son cas reste un exemple central dans les débats sur la responsabilité des scientifiques."},
    {t:"Peut-on fixer l'azote sans le procédé Haber-Bosch ?",statut:'probable',d:"Des recherches visent des catalyseurs fonctionnant à température ambiante, inspirés de l'enzyme nitrogénase des bactéries, ou des procédés électrochimiques alimentés par l'électricité renouvelable. Aucun n'est encore industriel à grande échelle."},
    {t:"Comment les enzymes sont-elles si efficaces ?",statut:'debattu',d:"La stabilisation de l'état de transition est admise. La part d'autres effets, comme la dynamique de la protéine ou l'effet tunnel quantique pour certains transferts d'hydrogène, est encore discutée."}
   ],
   notions:[
    {t:'Cinétique chimique',d:"Étude de la vitesse des réactions et de leurs mécanismes."},
    {t:'Énergie d\'activation',d:"Énergie minimale que doivent posséder les réactifs pour réagir ; hauteur du « col » à franchir."},
    {t:'État de transition',d:"Configuration instable de plus haute énergie sur le chemin d'une réaction."},
    {t:"Équation d'Arrhenius",d:"Relation exponentielle entre constante de vitesse, énergie d'activation et température."},
    {t:'Catalyseur',d:"Substance qui accélère une réaction en ouvrant un chemin de plus basse énergie, sans être consommée ni changer l'équilibre."},
    {t:'Enzyme',d:"Catalyseur biologique, le plus souvent une protéine, d'une efficacité et d'une spécificité remarquables."},
    {t:'Procédé Haber-Bosch',d:"Synthèse industrielle de l'ammoniac à partir de l'azote de l'air et d'hydrogène, sous pression, avec un catalyseur au fer."},
    {t:'Métastabilité',d:"État qui n'est pas le plus stable mais persiste parce que la barrière vers l'état stable est trop haute (le diamant)."}
   ],
   auteurs:[
    {a:'Jöns Jacob Berzelius (1779-1848)',d:"Nomme et décrit la catalyse (1835)."},
    {a:'Svante Arrhenius (1859-1927)',d:"Introduit l'énergie d'activation (1889) ; Nobel 1903."},
    {a:'Wilhelm Ostwald (1853-1932)',d:"Définit la catalyse moderne ; Nobel 1909."},
    {a:'Fritz Haber (1868-1934)',d:"Synthèse de l'ammoniac ; dirige aussi le programme allemand d'armes chimiques. Nobel 1918."},
    {a:'Carl Bosch (1874-1940)',d:"Industrialise la synthèse de l'ammoniac chez BASF ; Nobel 1931."},
    {a:'Maud Menten (1879-1960)',d:"Avec Leonor Michaelis, fonde la cinétique enzymatique (1913)."},
    {a:'Frances Arnold (née en 1956)',d:"Crée des enzymes nouvelles par évolution dirigée ; Nobel 2018."}
   ],
   etrange:"Une réaction qui mettrait 78 millions d'années à se faire à moitié dans l'eau se fait en 18 millisecondes avec l'enzyme adaptée. Sans cette accélération, la cellule ne pourrait pas fabriquer les briques de son ADN.",
   retenir:["La thermodynamique dit si une réaction est possible ; la cinétique, à quelle vitesse elle se fait.","Arrhenius (1889) : seules les molécules assez énergétiques franchissent la barrière d'activation, d'où l'effet fort de la température.","Un catalyseur ouvre un chemin de barrière plus basse sans changer l'équilibre.","Le procédé Haber-Bosch fixe l'azote de l'air et nourrit environ la moitié de l'humanité, mais a aussi servi à la guerre.","Les enzymes accélèrent les réactions du vivant jusqu'à 10¹⁷ fois en stabilisant l'état de transition."],
   quiz:[
    {q:"Pourquoi le diamant ne se transforme-t-il pas en graphite ?",c:["Parce qu'il est plus stable","Parce que la barrière d'énergie entre les deux est trop haute à température ambiante","Parce qu'il est trop dur","Parce que la réaction est endothermique"],r:1,e:"Le graphite est plus stable, mais la transformation est infiniment lente : le diamant est métastable."},
    {q:"Que propose Arrhenius en 1889 ?",c:["Que toutes les molécules réagissent","Que seules les molécules dépassant une énergie seuil réagissent","Que la vitesse ne dépend pas de la température","Que les catalyseurs sont consommés"],r:1,e:"La fraction de molécules assez énergétiques augmente exponentiellement avec la température."},
    {q:"Que fait un catalyseur ?",c:["Il déplace l'équilibre","Il ouvre un chemin de plus basse énergie d'activation, sans être consommé","Il fournit de l'énergie","Il rend possible une réaction impossible"],r:1,e:"Il accélère l'aller et le retour de la même façon ; l'équilibre final est inchangé."},
    {q:"Pourquoi l'azote de l'air est-il difficile à utiliser ?",c:["Il est rare","Sa molécule N₂, à liaison triple, est très peu réactive","Il est toxique","Il est solide"],r:1,e:"Il faut haute pression, haute température et catalyseur pour le combiner à l'hydrogène."},
    {q:"Comment une enzyme accélère-t-elle une réaction ?",c:["En chauffant la cellule","En se liant fortement à l'état de transition, ce qui abaisse la barrière","En changeant l'équilibre","En consommant les réactifs"],r:1,e:"Pauling l'avait suggéré dès 1946 ; les mesures de Wolfenden en montrent l'ampleur."},
    {q:"Quelle leçon morale le cas Haber illustre-t-il ?",c:["La chimie est toujours bénéfique","Une même science peut nourrir des milliards de personnes et servir à tuer","Les prix Nobel sont toujours justes","La guerre n'a pas besoin de science"],r:1,e:"Le procédé Haber-Bosch a soutenu à la fois l'agriculture et la production d'explosifs ; Haber a dirigé les gaz de combat."}
   ],
   plus:[
    {k:'Source',t:'Fritz Haber',s:'Science History Institute',url:'https://sciencehistory.org/historical-profile/fritz-haber'},
    {k:'Article',t:'A Proficient Enzyme',s:'A. Radzicka et R. Wolfenden, Science (1995)',url:'https://ui.adsabs.harvard.edu/abs/1995Sci...267...90R/abstract'},
    {k:'Source',t:'Catalysis',s:'Lindau Nobel Laureate Meetings, médiathèque',url:'https://mediatheque.lindau-nobel.org/topics/catalysis'},
    {k:'Livre',t:'Enriching the Earth',s:'V. Smil (2001), sur l\'histoire et l\'impact du procédé Haber-Bosch'},
    {k:'Lien',t:'La chimie du vivant',s:'Voir le chapitre 4.1'}
   ]},
  {id:'ch6',p:2,num:'2.3',titre:"Acides, bases",titreAcc:'et électrons',
   accroche:"Du vinaigre à l'eau de Javel, du sang aux océans, l'acidité règle une grande partie de la chimie. Et de la rouille à la respiration, de la pile de Volta aux batteries de nos téléphones, d'innombrables réactions consistent à faire passer des électrons d'un atome à un autre. Deux grandes familles de réactions, qui échangent des protons ou des électrons.",
   chiffres:[{v:'1800',u:'',l:"Volta décrit sa pile, première source de courant électrique continu"},{v:'1909',u:'',l:"Sørensen invente l'échelle de pH au laboratoire de la brasserie Carlsberg"},{v:'7,4',u:'',l:"pH du sang humain, maintenu dans une fourchette très étroite"},{v:'2019',u:'',l:"Prix Nobel de chimie pour les batteries lithium-ion"}],
   synthese:[
    "Depuis l'Antiquité, on reconnaît les acides à leur goût aigre et à leur capacité d'attaquer les métaux, les bases à leur toucher savonneux, et l'on sait qu'ils se neutralisent l'un l'autre. Lavoisier croit que tous les acides contiennent de l'oxygène, d'où son nom, « qui engendre l'acide » ; Davy montre en 1810 que l'acide chlorhydrique n'en contient pas, et Liebig propose que l'hydrogène est l'élément commun aux acides.",
    "En 1884, Svante Arrhenius soutient une thèse audacieuse, accueillie avec une note à peine passable : dissous dans l'eau, les sels, les acides et les bases se séparent en ions. Un acide libère des ions hydrogène H⁺, une base des ions hydroxyde OH⁻, et la neutralisation forme de l'eau. Cette théorie de la dissociation ionique lui vaut le prix Nobel en 1903. Elle est pourtant limitée à l'eau, et n'explique pas pourquoi l'ammoniac, qui ne contient pas d'OH, est une base.",
    "En 1923, le Danois Johannes Brønsted et l'Anglais Thomas Lowry proposent indépendamment une définition plus générale : un acide est un donneur de proton, une base un accepteur de proton. Une réaction acide-base est un transfert de proton. L'eau peut jouer les deux rôles, et chaque acide a sa base conjuguée. La même année, Lewis élargit encore la notion : une base cède une paire d'électrons, un acide l'accepte. Les trois définitions coexistent, chacune adaptée à un usage.",
    "Pour mesurer l'acidité, le chimiste danois Søren Sørensen, qui étudie les protéines au laboratoire Carlsberg, introduit en 1909 le pH : le logarithme négatif de la concentration en ions hydrogène. L'échelle va en général de 0 à 14 ; 7 est neutre à 25 °C. Chaque unité correspond à un facteur dix. Le jus de citron a un pH de 2 environ, le sang de 7,4, l'eau de Javel de 12 à 13. Les organismes tiennent leur pH dans des fourchettes étroites grâce à des solutions tampons, qui absorbent les ajouts d'acide ou de base.",
    "La seconde grande famille de réactions échange des électrons : ce sont les réactions d'oxydoréduction. Le mot « oxydation » vient de la combinaison avec l'oxygène étudiée par Lavoisier ; on l'étend aujourd'hui à toute perte d'électrons, la réduction étant le gain. Le fer qui rouille cède des électrons à l'oxygène ; le glucose de nos cellules aussi, au terme d'une longue chaîne d'étapes : la respiration est une combustion lente, contrôlée par des enzymes.",
    "Si l'on sépare dans l'espace l'oxydation et la réduction, les électrons doivent passer par un fil : on obtient un courant électrique. C'est le principe de la pile, inventée par Alessandro Volta en 1800 en empilant des disques de zinc et de cuivre séparés par du carton imbibé de saumure, à la suite d'une controverse avec Galvani sur l'« électricité animale ». En 1834, Faraday établit les lois de l'électrolyse : la quantité de matière transformée est proportionnelle à l'électricité qui passe.",
    "L'électrochimie est partout. L'électrolyse produit l'aluminium, le chlore et l'hydrogène ; la corrosion coûte chaque année plusieurs pour cent du produit intérieur brut des pays industrialisés. Les batteries lithium-ion, développées par Whittingham dans les années 1970, puis Goodenough et Yoshino, commercialisées en 1991, alimentent téléphones, ordinateurs et voitures électriques ; elles ont reçu le prix Nobel de chimie 2019. Le stockage de l'électricité renouvelable dépend largement de leurs successeurs.",
    "Ces deux chimies se rejoignent à l'échelle de la planète. Les océans absorbent une partie du CO₂ que nous émettons ; il y forme de l'acide carbonique, qui abaisse le pH. Depuis le début de l'ère industrielle, le pH moyen de surface est passé d'environ 8,2 à 8,1, soit une hausse d'environ 30 % de la concentration en ions hydrogène. Cette acidification gêne les organismes qui construisent des coquilles et des squelettes calcaires, comme les coraux et certains planctons."
   ],
   textes:[
    {p:2,t:"Arrhenius présente ces idées en 1884 dans sa thèse, qui rencontre des résistances : ses examinateurs lui attribuent la plus basse note admissible.",ref:"Oklahoma State University, « Acids and bases: history »",url:'https://intro.chem.okstate.edu/ChemSource/Acidandbase/acidHistandhumor.html'},
    {p:3,t:"En 1923, Brønsted propose que les acides cèdent un proton et que les bases en acceptent ; Lowry propose indépendamment la même définition.",ref:"Oklahoma State University, ibid.",url:'https://intro.chem.okstate.edu/ChemSource/Acidandbase/acidHistandhumor.html'},
    {p:3,t:"Lewis, la même année, définit un acide comme une substance capable de recevoir une paire d'électrons.",ref:"« Acids and bases », chronologie, CORE",url:'https://core.ac.uk/download/189162663.pdf'},
    {p:4,t:"En 1909, Sørensen, biochimiste danois et directeur de recherche, introduit le concept de pH, mesure de l'acidité et de la basicité.",ref:"M. F. Camões, Chemistry International (2010)",url:'https://www.degruyterbrill.com/document/doi/10.1515/ci.2010.32.2.3/pdf'},
    {p:4,t:"Après son introduction par Sørensen en 1909, le pH s'impose en une à deux décennies en physiologie, biochimie, médecine et chimie industrielle.",ref:"Foundations of Chemistry (2025)",url:'https://link.springer.com/article/10.1007/s10698-025-09532-6'},
    {p:7,t:"Goodenough et Yoshino s'appuient sur les travaux de Whittingham des années 1970 ; les batteries lithium-ion arrivent sur le marché en 1991.",ref:"MRS Bulletin (2019)",url:'https://resolve.cambridge.org/core/journals/mrs-bulletin/news/2019-nobel-prize-in-chemistry-goes-to-inventors-of-lithium-ion-batteries'},
    {p:7,t:"Le prix Nobel 2019 récompense Goodenough, Whittingham et Yoshino « pour le développement des batteries lithium-ion ».",ref:"APS Physics",url:'https://physics.aps.org/2019-nobel-prize-in-chemistry'}
   ],
   figs:['ch6-scale','ch6-proton','ch6-pile','ch6-redox'],
   sim:'titrage',
   formules:[{f:'pH = − log₁₀ [H₃O⁺]',d:"Définition de Sørensen : un pH de 3 correspond à 10⁻³ mole d'ions hydrogène par litre ; chaque unité est un facteur dix."},{f:'HA + H₂O ⇌ A⁻ + H₃O⁺',d:"Selon Brønsted et Lowry, un acide cède un proton à l'eau ; A⁻ est sa base conjuguée. Ka mesure la force de l'acide."},{f:'Zn + Cu²⁺ → Zn²⁺ + Cu   (≈ 1,1 V)',d:"Pile Daniell : le zinc s'oxyde, les ions cuivre se réduisent. Séparées par un pont, les deux moitiés poussent les électrons dans un fil."}],
   experiences:[
    {y:'1800',t:'Volta',d:"La pile électrique.",ref:'Philosophical Transactions',url:'https://ocw.uca.es/mod/resource/view.php?id=1896'},
    {y:'1834',t:'Faraday',d:"Les lois de l'électrolyse.",ref:'Philosophical Transactions',url:'https://ocw.uca.es/mod/resource/view.php?id=1896'},
    {y:'1884',t:'Arrhenius',d:"Les ions en solution.",ref:'Thèse, Uppsala',url:'https://intro.chem.okstate.edu/ChemSource/Acidandbase/acidHistandhumor.html'},
    {y:'1909',t:'Sørensen',d:"L'échelle de pH.",ref:'Comptes rendus du laboratoire Carlsberg',url:'https://www.degruyterbrill.com/document/doi/10.1515/ci.2010.32.2.3/pdf'},
    {y:'1923',t:'Brønsted et Lowry',d:"L'acide, donneur de proton.",ref:'Recueil des travaux chimiques des Pays-Bas',url:'https://chemistryviews.org/?p=88191'},
    {y:'1991',t:'Lithium-ion',d:"Les batteries arrivent sur le marché.",ref:'Sony, Asahi Kasei',url:'https://resolve.cambridge.org/core/journals/mrs-bulletin/news/2019-nobel-prize-in-chemistry-goes-to-inventors-of-lithium-ion-batteries'}
   ],
   debats:[
    {t:"Quelle est la bonne définition d'un acide ?",statut:'etabli',d:"Arrhenius, Brønsted-Lowry et Lewis donnent des définitions emboîtées, de la plus étroite à la plus large. Elles ne s'opposent pas : chacune est adaptée à un domaine."},
    {t:"Quelles conséquences aura l'acidification des océans ?",statut:'probable',d:"La baisse du pH est mesurée et son origine établie. Ses effets sur les écosystèmes marins, documentés pour certains coraux, mollusques et planctons, sont plus incertains selon les espèces et les régions (module 9)."},
    {t:"Quelle batterie après le lithium-ion ?",statut:'debattu',d:"Batteries solides, sodium-ion, lithium-soufre, flux : plusieurs voies sont explorées pour la sécurité, le coût et la disponibilité des matériaux. Aucune ne s'est encore imposée à grande échelle."}
   ],
   notions:[
    {t:'Acide (Brønsted)',d:"Espèce qui cède un proton H⁺."},
    {t:'Base (Brønsted)',d:"Espèce qui accepte un proton H⁺."},
    {t:'Acide et base de Lewis',d:"Accepteur et donneur d'une paire d'électrons ; définition la plus générale."},
    {t:'pH',d:"Mesure de l'acidité : moins le logarithme décimal de la concentration en ions hydrogène."},
    {t:'Solution tampon',d:"Solution dont le pH varie peu malgré l'ajout d'acide ou de base ; le sang en est une."},
    {t:'Neutralisation',d:"Réaction d'un acide et d'une base, qui forme de l'eau et un sel."},
    {t:'Oxydation',d:"Perte d'électrons par une espèce chimique."},
    {t:'Réduction',d:"Gain d'électrons par une espèce chimique."},
    {t:'Pile électrochimique',d:"Dispositif où une réaction d'oxydoréduction, séparée en deux moitiés, produit un courant."},
    {t:'Électrolyse',d:"Réaction d'oxydoréduction forcée par un courant électrique, comme la production d'aluminium."}
   ],
   auteurs:[
    {a:'Alessandro Volta (1745-1827)',d:"Invente la pile électrique (1800)."},
    {a:'Michael Faraday (1791-1867)',d:"Établit les lois de l'électrolyse (1834) et en crée le vocabulaire : électrode, ion, anode, cathode."},
    {a:'Svante Arrhenius (1859-1927)',d:"Théorie de la dissociation ionique (1884) ; Nobel 1903."},
    {a:'Søren Sørensen (1868-1939)',d:"Invente le pH (1909)."},
    {a:'Johannes Brønsted (1879-1947) et Thomas Lowry (1874-1936)',d:"Définissent l'acide comme donneur de proton (1923)."},
    {a:'John Goodenough (1922-2023)',d:"Cathode à l'oxyde de cobalt des batteries lithium-ion ; Nobel 2019, à 97 ans."}
   ],
   etrange:"Notre respiration et la rouille d'un clou sont la même réaction de fond : des électrons qui passent à l'oxygène. La cellule le fait en une trentaine d'étapes, chacune contrôlée par une enzyme, pour récupérer l'énergie par petites quantités au lieu de la perdre en chaleur d'un coup.",
   retenir:["Arrhenius (1884) explique acides et bases par les ions en solution ; Brønsted et Lowry (1923) par le transfert de proton.","Le pH, introduit par Sørensen en 1909, mesure l'acidité sur une échelle logarithmique.","L'oxydoréduction est un transfert d'électrons : corrosion, combustion, respiration.","Une pile sépare oxydation et réduction pour faire passer les électrons dans un circuit (Volta, 1800).","Les batteries lithium-ion (Nobel 2019) et l'acidification des océans montrent l'enjeu actuel de ces réactions."],
   quiz:[
    {q:"Selon Brønsted et Lowry, qu'est-ce qu'un acide ?",c:["Une substance qui contient de l'oxygène","Un donneur de proton","Un accepteur de proton","Un donneur d'électrons"],r:1,e:"Une réaction acide-base est un transfert de proton H⁺."},
    {q:"Combien de fois plus d'ions hydrogène contient une solution à pH 3 qu'une solution à pH 6 ?",c:["2 fois","3 fois","1 000 fois","30 fois"],r:2,e:"Chaque unité de pH correspond à un facteur dix : 10³ = 1 000."},
    {q:"Qu'est-ce qu'une oxydation ?",c:["Un gain d'oxygène uniquement","Une perte d'électrons","Un gain de protons","Une baisse du pH"],r:1,e:"La définition s'est étendue de la combinaison avec l'oxygène à toute perte d'électrons."},
    {q:"Quel est le principe d'une pile ?",c:["Stocker de l'électricité statique","Séparer oxydation et réduction pour faire circuler les électrons dans un fil","Chauffer un métal","Transformer la lumière en courant"],r:1,e:"Volta empile zinc et cuivre séparés par un électrolyte ; Daniell perfectionne le dispositif en 1836."},
    {q:"Pourquoi l'ammoniac posait-il problème à la théorie d'Arrhenius ?",c:["Parce qu'il est acide","Parce qu'il est basique sans contenir d'ions OH⁻","Parce qu'il est gazeux","Parce qu'il est toxique"],r:1,e:"Selon Brønsted, l'ammoniac est une base car il accepte un proton de l'eau."},
    {q:"Pourquoi l'acidification des océans menace-t-elle les coraux ?",c:["Parce que l'eau devient trop chaude","Parce que la baisse du pH gêne la formation des squelettes calcaires","Parce que les coraux respirent du CO₂","Parce que le sel disparaît"],r:1,e:"Le CO₂ dissous forme de l'acide carbonique ; le pH de surface a baissé d'environ 0,1 depuis l'ère préindustrielle."}
   ],
   plus:[
    {k:'Source',t:'History of acids and bases',s:'Oklahoma State University',url:'https://intro.chem.okstate.edu/ChemSource/Acidandbase/acidHistandhumor.html'},
    {k:'Article',t:'Centenary of the pH concept',s:'M. F. Camões, Chemistry International (2010)',url:'https://www.degruyterbrill.com/document/doi/10.1515/ci.2010.32.2.3/pdf'},
    {k:'Source',t:'2019 Nobel Prize in Chemistry',s:'APS Physics',url:'https://physics.aps.org/2019-nobel-prize-in-chemistry'},
    {k:'Institution',t:'Ocean acidification',s:'NOAA',url:'https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-acidification'},
    {k:'Lien',t:'Écologie et climat',s:'Voir le module 9 (à venir)'}
   ]},
  {id:'ch7',p:3,num:'3.1',titre:"Les molécules",titreAcc:'dans l\'espace',
   accroche:"Certaines molécules existent en deux versions, images l'une de l'autre dans un miroir, comme une main gauche et une main droite. Elles ont la même formule, presque les mêmes propriétés, mais notre nez et nos cellules les distinguent. De Pasteur au drame de la thalidomide, la chiralité montre que la forme d'une molécule compte autant que sa composition.",
   chiffres:[{v:'1848',u:'',l:"Pasteur sépare à la pince les cristaux « droits » et « gauches » d'un sel de l'acide tartrique"},{v:'1874',u:'',l:"Van 't Hoff et Le Bel proposent, chacun de leur côté, le carbone tétraédrique"},{v:'> 10 000',u:'',l:"Enfants nés avec de graves malformations après la prise de thalidomide par leur mère, vers 1957-1962"},{v:'19 / 20',u:'',l:"Acides aminés des protéines qui sont chiraux, tous de la même forme « gauche » (L) dans le vivant"}],
   synthese:[
    "En 1815, le physicien Jean-Baptiste Biot observe que certaines substances organiques, comme le sucre ou l'essence de térébenthine, font tourner le plan de polarisation de la lumière, même en solution. Cette activité optique ne peut donc pas venir de l'arrangement d'un cristal : elle appartient aux molécules elles-mêmes. Certaines la font tourner vers la droite, d'autres vers la gauche.",
    "En 1848, Louis Pasteur, alors jeune chimiste à l'École normale supérieure, examine des cristaux d'un sel de l'acide racémique, une forme de l'acide tartrique du vin qui ne fait pas tourner la lumière. Il remarque deux sortes de cristaux, images l'une de l'autre dans un miroir, et les trie patiemment à la pince. Dissous séparément, les deux tas font tourner la lumière du même angle, en sens opposés ; mélangés à parts égales, ils s'annulent. Pasteur en conclut que les molécules elles-mêmes doivent être dissymétriques.",
    "Il faut attendre 1874 pour en comprendre la raison. Le Néerlandais Jacobus van 't Hoff et le Français Joseph Le Bel proposent indépendamment que les quatre liaisons du carbone pointent vers les sommets d'un tétraèdre. Un carbone qui porte quatre groupes différents peut alors exister sous deux formes non superposables. L'idée est d'abord raillée par le chimiste Hermann Kolbe, qui y voit une spéculation sans fondement ; elle fonde pourtant la stéréochimie, et van 't Hoff reçoit en 1901 le premier prix Nobel de chimie, pour d'autres travaux.",
    "Lord Kelvin nomme cette propriété chiralité, du grec kheir, la main : un objet est chiral s'il n'est pas superposable à son image dans un miroir. Les deux formes d'une molécule chirale s'appellent des énantiomères. Elles ont les mêmes températures de fusion, la même solubilité, la même énergie. Elles ne diffèrent que dans leurs interactions avec d'autres objets chiraux : la lumière polarisée, et surtout les molécules du vivant, elles-mêmes chirales.",
    "Car le vivant a choisi un côté. Les acides aminés des protéines sont presque tous de la forme L, les sucres de l'ADN et de l'ARN de la forme D. Une enzyme ou un récepteur reconnaît une molécule comme une main reconnaît un gant. Le même composé, la carvone, sent la menthe verte sous une forme et le carvi sous l'autre. Pour un médicament, un énantiomère peut être actif, l'autre inactif ou toxique. Pourquoi la vie est-elle homochirale ? La question reste ouverte.",
    "La thalidomide en a donné la leçon la plus tragique. Commercialisée à partir de 1957 en Allemagne comme sédatif, prescrite contre les nausées de la grossesse, elle provoque plus de dix mille naissances d'enfants aux membres gravement atteints avant son retrait en 1961-1962. On répète souvent qu'un seul énantiomère était dangereux et qu'il aurait suffi de vendre l'autre. C'est inexact : les deux formes de la thalidomide se convertissent rapidement l'une en l'autre dans l'organisme. Le drame tient surtout à l'absence de tests sur la grossesse.",
    "Le drame a transformé la réglementation du médicament dans le monde, aux États-Unis où Frances Kelsey, de la FDA, avait refusé l'autorisation, comme en Europe. Il a aussi stimulé l'art de fabriquer un seul énantiomère. Les prix Nobel 2001 (Knowles, Noyori, Sharpless) récompensent la catalyse asymétrique par des métaux, ceux de 2021 (List, MacMillan) l'organocatalyse. Une petite quantité de catalyseur chiral suffit pour orienter la fabrication de grandes quantités d'une seule forme.",
    "La forme compte au-delà de la chiralité. Deux molécules de même formule peuvent différer par l'enchaînement de leurs atomes, ou seulement par leur disposition dans l'espace : c'est l'isomérie. Les molécules ne sont pas figées non plus : elles vibrent, tournent autour de leurs liaisons simples, changent de conformation. Les protéines, en se repliant, tirent de cette géométrie leurs fonctions ; c'est le sujet du chapitre 4.1."
   ],
   textes:[
    {p:2,t:"En 1848, Pasteur, observant des cristaux de tartrate double de sodium et d'ammonium, remarque qu'il y en a deux sortes, images l'une de l'autre, et les sépare à la pince.",ref:"McGill Office for Science and Society, « The Chemical Legacy of Louis Pasteur »",url:'https://mcgill.ca/x/5ez'},
    {p:2,t:"Le mélange de départ, à parts égales, est optiquement inactif ; les solutions de chaque tas font tourner la lumière du même angle, en sens opposés.",ref:"OpenStax, Organic Chemistry, 5.4",url:'https://openstax.org/books/organic-chemistry/pages/5-4-pasteurs-discovery-of-enantiomers'},
    {p:2,t:"Pasteur : « Recherches sur les relations qui peuvent exister entre la forme cristalline, la composition chimique et le sens de la polarisation rotatoire » (1848).",ref:"BibNum, « Pasteur and Molecular Chirality », A. Sevin",url:'https://journals.openedition.org/bibnum/459'},
    {p:3,t:"La structure tétraédrique asymétrique du carbone est proposée par van 't Hoff et Le Bel en 1874.",ref:"Chirality 33 (2021), « Pasteur and chirality »",url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9291139'},
    {p:6,t:"Les deux énantiomères de la thalidomide s'interconvertissent rapidement (racémisation) dans les fluides et les tissus du corps.",ref:"N. Vargesson, Birth Defects Research C (2015)",url:'https://pmc.ncbi.nlm.nih.gov/articles/4737249'},
    {p:6,t:"Le nombre total d'enfants gravement atteints est estimé à plus de 10 000 ; le médicament est retiré du marché européen en 1961.",ref:"Wikipédia, « Thalidomide »",url:'https://en.wikipedia.org/wiki/Thalidomide'}
   ],
   figs:['ch7-mirror','ch7-pasteur','ch7-isomers','ch7-pairs'],
   sim:'miroir',
   formules:[{f:'C*(a, b, c, d)  ⟹  deux énantiomères',d:"Un carbone portant quatre groupes différents est un centre chiral (dit asymétrique) : la molécule et son image ne se superposent pas."},{f:'α = [α] · l · c',d:"Loi de Biot : l'angle de rotation de la lumière polarisée est proportionnel à la longueur traversée l et à la concentration c ; [α] est le pouvoir rotatoire."},{f:'2ⁿ stéréo-isomères au plus',d:"Une molécule à n centres chiraux a au plus 2ⁿ stéréo-isomères : le glucose, avec 4 centres dans sa forme ouverte, en a 16."}],
   experiences:[
    {y:'1815',t:'Biot',d:"L'activité optique des solutions.",ref:'OpenStax, Organic Chemistry',url:'https://openstax.org/books/organic-chemistry/pages/5-4-pasteurs-discovery-of-enantiomers'},
    {y:'1848',t:'Pasteur',d:"Les cristaux droits et gauches.",ref:'Annales de chimie et de physique',url:'https://journals.openedition.org/bibnum/459'},
    {y:'1874',t:"Van 't Hoff et Le Bel",d:"Le carbone tétraédrique.",ref:'Archives néerlandaises ; Bulletin de la Société chimique',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9291139'},
    {y:'1961',t:'Thalidomide',d:"Le retrait du marché.",ref:'Vargesson (2015)',url:'https://pmc.ncbi.nlm.nih.gov/articles/4737249'},
    {y:'2001',t:'Knowles, Noyori, Sharpless',d:"La catalyse asymétrique.",ref:'Prix Nobel',url:'https://www.nobelprize.org/prizes/chemistry/2001/summary/'},
    {y:'2021',t:'List et MacMillan',d:"L'organocatalyse asymétrique.",ref:'Prix Nobel',url:'https://www.nobelprize.org/prizes/chemistry/2021/summary/'}
   ],
   debats:[
    {t:"Pourquoi le vivant n'utilise-t-il qu'une seule forme ?",statut:'debattu',d:"L'homochiralité est nécessaire au fonctionnement des protéines et de l'ADN, mais l'origine du choix est discutée : hasard amplifié, lumière polarisée dans l'espace, petits excès d'acides aminés L trouvés dans certaines météorites, effets magnétiques. Aucune hypothèse ne fait consensus."},
    {t:"Un seul énantiomère aurait-il évité le drame de la thalidomide ?",statut:'etabli',d:"Non : les deux formes s'interconvertissent dans le corps. L'idée, encore répandue dans les manuels, est un mythe ; la leçon principale porte sur les tests de toxicité pendant la grossesse."},
    {t:"Faut-il vendre les médicaments sous une seule forme ?",statut:'probable',d:"Les agences encouragent depuis les années 1990 l'étude séparée des deux énantiomères. Le passage à une forme unique améliore parfois l'effet ; il sert aussi à prolonger des brevets, avec un bénéfice parfois discuté."}
   ],
   notions:[
    {t:'Chiralité',d:"Propriété d'un objet non superposable à son image dans un miroir, comme une main."},
    {t:'Énantiomères',d:"Les deux formes, images miroir l'une de l'autre, d'une molécule chirale."},
    {t:'Carbone asymétrique',d:"Carbone lié à quatre groupes différents ; centre de chiralité le plus courant."},
    {t:'Activité optique',d:"Capacité d'une substance chirale à faire tourner le plan de polarisation de la lumière."},
    {t:'Mélange racémique',d:"Mélange à parts égales des deux énantiomères, sans activité optique."},
    {t:'Isomères',d:"Molécules de même formule brute mais de structures différentes."},
    {t:'Stéréochimie',d:"Étude de l'arrangement des atomes des molécules dans l'espace."},
    {t:'Homochiralité',d:"Usage par le vivant d'une seule forme des molécules chirales (acides aminés L, sucres D)."},
    {t:'Catalyse asymétrique',d:"Fabrication sélective d'un seul énantiomère grâce à un catalyseur chiral."}
   ],
   auteurs:[
    {a:'Jean-Baptiste Biot (1774-1862)',d:"Découvre l'activité optique des solutions (1815)."},
    {a:'Louis Pasteur (1822-1895)',d:"Sépare les deux formes de l'acide tartrique (1848) et relie activité optique et dissymétrie moléculaire."},
    {a:"Jacobus van 't Hoff (1852-1911)",d:"Propose le carbone tétraédrique (1874) ; premier Nobel de chimie (1901)."},
    {a:'Joseph Achille Le Bel (1847-1930)',d:"Propose indépendamment la même idée en 1874."},
    {a:'Frances Kelsey (1914-2015)',d:"À la FDA, refuse d'autoriser la thalidomide aux États-Unis."},
    {a:'Ryōji Noyori (né en 1938)',d:"Catalyse asymétrique d'hydrogénation ; Nobel 2001 avec Knowles et Sharpless."}
   ],
   etrange:"Deux énantiomères sont aussi semblables que deux molécules peuvent l'être : même formule, même énergie, mêmes températures de fusion. Pourtant la (R)-carvone sent la menthe verte et la (S)-carvone le carvi, parce que les récepteurs de notre nez sont eux-mêmes chiraux.",
   retenir:["Une molécule chirale n'est pas superposable à son image dans un miroir ; ses deux formes sont des énantiomères.","Pasteur sépare en 1848 les deux formes d'un sel de l'acide tartrique ; van 't Hoff et Le Bel expliquent le phénomène en 1874 par le carbone tétraédrique.","Les énantiomères ne diffèrent que face à d'autres objets chiraux : lumière polarisée, enzymes, récepteurs.","Le vivant est homochiral ; l'origine de ce choix reste débattue.","Le drame de la thalidomide tient surtout à l'absence de tests, car ses deux formes s'interconvertissent dans le corps."],
   quiz:[
    {q:"Qu'est-ce qu'une molécule chirale ?",c:["Une molécule qui contient du carbone","Une molécule non superposable à son image dans un miroir","Une molécule qui absorbe la lumière","Une molécule symétrique"],r:1,e:"Comme une main droite et une main gauche ; le mot vient du grec kheir, la main."},
    {q:"Qu'a observé Pasteur en 1848 ?",c:["La structure de l'ADN","Deux sortes de cristaux, images miroir l'une de l'autre, qu'il a séparées à la pince","La fermentation","Le carbone tétraédrique"],r:1,e:"Les deux tas, dissous, font tourner la lumière en sens opposés."},
    {q:"Pourquoi le carbone tétraédrique explique-t-il la chiralité ?",c:["Parce qu'il est plat","Parce qu'avec quatre groupes différents, deux dispositions non superposables sont possibles","Parce qu'il est radioactif","Parce qu'il forme des doubles liaisons"],r:1,e:"Une molécule plane serait toujours superposable à son image ; un tétraèdre à quatre sommets différents ne l'est pas."},
    {q:"En quoi deux énantiomères diffèrent-ils ?",c:["Par leur formule","Par leur température de fusion","Par leur action sur la lumière polarisée et sur les molécules chirales du vivant","Par leur masse"],r:2,e:"Face à un environnement non chiral, ils se comportent de la même façon."},
    {q:"Pourquoi vendre un seul énantiomère de la thalidomide n'aurait-il pas suffi ?",c:["Parce qu'il était trop cher","Parce que les deux formes se convertissent l'une en l'autre dans l'organisme","Parce que les deux formes sont identiques","Parce que la chiralité était inconnue"],r:1,e:"La racémisation in vivo reconstitue le mélange ; l'idée inverse est un mythe des manuels."},
    {q:"Que montre la carvone ?",c:["Que les énantiomères ont la même odeur","Que nos récepteurs olfactifs, chiraux, distinguent les deux formes","Que les odeurs ne sont pas chimiques","Que la menthe contient du carvi"],r:1,e:"Une forme sent la menthe verte, l'autre le carvi."}
   ],
   plus:[
    {k:'Source',t:'Pasteur and Molecular Chirality',s:'A. Sevin, BibNum (texte de Pasteur commenté)',url:'https://journals.openedition.org/bibnum/459'},
    {k:'Article',t:'Pasteur and chirality',s:'Chirality (2021)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC9291139'},
    {k:'Article',t:'Thalidomide-induced teratogenesis',s:'N. Vargesson, Birth Defects Research C (2015)',url:'https://pmc.ncbi.nlm.nih.gov/articles/4737249'},
    {k:'Livre',t:"L'Univers ambidextre",s:'M. Gardner, sur la symétrie et la chiralité, de la physique au vivant'},
    {k:'Lien',t:'Symétries et structures',s:'Voir le chapitre 2.3 du module Maths'}
   ]},
  {id:'ch8',p:3,num:'3.2',titre:"États",titreAcc:'et matériaux',
   accroche:"Solide, liquide, gaz : ces trois états dépendent de la température et de la pression, et la frontière entre eux peut s'effacer. Au-delà, la matière prend des formes plus étranges, cristaux liquides, verres, polymères, quasi-cristaux. Comprendre l'arrangement des atomes a permis de concevoir les matériaux qui font notre monde.",
   chiffres:[{v:'0,01',u:'°C',l:"Point triple de l'eau : glace, eau liquide et vapeur coexistent, sous 611,657 Pa"},{v:'374',u:'°C',l:"Point critique de l'eau (sous 220 bar) : au-delà, plus de différence entre liquide et gaz"},{v:'4,2',u:'K',l:"Température d'ébullition de l'hélium, liquéfié pour la première fois en 1908"},{v:'1982',u:'',l:"Shechtman observe un cristal à symétrie d'ordre 5, jugée impossible"}],
   synthese:[
    "Qu'une même substance soit glace, eau ou vapeur dépend de deux grandeurs : la température et la pression. Un diagramme de phases montre quel état est stable selon ces conditions. Les frontières sont des lignes de coexistence, qui se rejoignent au point triple, où les trois états coexistent. Pour l'eau, il se trouve à 0,01 °C sous une pression de 611,657 pascals, soit environ 0,6 % de la pression atmosphérique ; il a longtemps servi à définir le kelvin.",
    "La ligne entre liquide et gaz s'arrête en un point critique, découvert par Cagniard de la Tour en 1822 et étudié par Thomas Andrews en 1869 pour le dioxyde de carbone. Au-delà, on passe continûment du liquide au gaz sans ébullition : c'est un fluide supercritique. En 1873, dans sa thèse, Johannes van der Waals propose une équation qui tient compte du volume des molécules et de leurs attractions ; elle explique l'existence du point critique et la liquéfaction des gaz. Il reçoit le prix Nobel de physique en 1910.",
    "L'eau a des propriétés singulières. Sa glace est moins dense que le liquide et flotte, parce que les liaisons hydrogène imposent un réseau ouvert. Sa ligne de fusion penche donc vers la gauche : une pression assez forte fait fondre la glace. Ces liaisons hydrogène expliquent aussi sa température d'ébullition élevée pour une si petite molécule. La glace elle-même a une vingtaine de formes cristallines connues, la plupart sous haute pression.",
    "La liquéfaction des gaz devient une course au froid. Après l'oxygène et l'azote (1877-1883), puis l'hydrogène liquéfié par Dewar en 1898, Heike Kamerlingh Onnes liquéfie l'hélium à Leyde le 10 juillet 1908, à 4,2 kelvins. En 1911, il découvre que la résistance électrique du mercure disparaît brusquement sous cette température : la supraconductivité. Il reçoit le prix Nobel de physique en 1913. Aux très basses températures, la matière révèle des comportements quantiques, superfluidité ou condensats.",
    "Pour voir l'arrangement des atomes dans un solide, il fallait une lumière de longueur d'onde comparable aux distances atomiques. En 1912, Max von Laue montre que les cristaux diffractent les rayons X ; William Henry et William Lawrence Bragg en tirent dès 1913 une méthode pour déterminer les structures. La cristallographie révèle le sel, le diamant, puis les protéines et l'ADN. Un cristal est un motif répété périodiquement ; un verre, un solide désordonné comme un liquide figé.",
    "En 1982, Dan Shechtman observe au microscope électronique un alliage d'aluminium et de manganèse dont la figure de diffraction a une symétrie d'ordre dix, interdite pour un cristal périodique. Il est longtemps moqué : Linus Pauling affirme qu'il n'y a pas de quasi-cristaux, seulement des « quasi-scientifiques ». Ces solides ordonnés mais non périodiques, analogues aux pavages de Penrose, sont pourtant réels ; Shechtman reçoit le prix Nobel de chimie en 2011, et la définition officielle du cristal a été changée.",
    "D'autres états intermédiaires abondent. Les cristaux liquides, découverts en 1888 par Friedrich Reinitzer, coulent comme des liquides mais orientent leurs molécules ; ils font fonctionner nos écrans. Les polymères sont de très longues chaînes : en 1920, Hermann Staudinger affirme que le caoutchouc, la cellulose et les protéines sont des macromolécules, et non des agrégats de petites molécules. L'idée est combattue pendant dix ans ; Staudinger reçoit le prix Nobel en 1953, quand les plastiques ont déjà envahi le monde.",
    "La science des matériaux conçoit désormais des solides à la carte. Le carbone seul donne le diamant, le graphite, les fullerènes (1985), les nanotubes et le graphène, isolé en 2004. Les réseaux métallo-organiques, faits d'ions métalliques reliés par des molécules organiques, contiennent d'immenses cavités qui captent l'eau de l'air du désert ou le CO₂ : ils ont valu le prix Nobel de chimie 2025 à Susumu Kitagawa, Richard Robson et Omar Yaghi. La structure, plus que la composition, fait la propriété."
   ],
   textes:[
    {p:2,t:"Van der Waals propose en 1873 une équation d'état pour les gaz et les liquides ; il reçoit le prix Nobel de physique en 1910.",ref:"NobelPrize.org, « Johannes Diderik van der Waals »",url:'https://www.nobelprize.org/prizes/physics/1910/summary/'},
    {p:4,t:"Le 10 juillet 1908, à l'université de Leyde, Kamerlingh Onnes liquéfie l'hélium pour la première fois.",ref:"D. van Delft et P. Kes, Physics Today (2010)",url:'https://physicstoday.aip.org/features/the-discovery-of-superconductivity'},
    {p:4,t:"En 1911, il découvre que la résistance électrique du mercure disparaît complètement à quelques degrés au-dessus du zéro absolu.",ref:"NobelPrize.org, « Heike Kamerlingh Onnes »",url:'https://nobelprize.org/laureate/18'},
    {p:6,t:"Le 8 avril 1982, Shechtman observe une figure de diffraction à symétrie d'ordre dix ; le terme quasi-cristal est forgé peu après par Levine et Steinhardt.",ref:"Physics Today (2011)",url:'https://physicstoday.aip.org/news/nobel-prize-in-chemistry-honors-the-discovery-of-quasicrystals'},
    {p:6,t:"Pauling : « There is no such thing as quasicrystals, only quasi-scientists. »",ref:"Britannica, « Dan Shechtman »",url:'https://www.britannica.com/print/article/539368'},
    {p:7,t:"En 1920, Staudinger propose dans « Über Polymerisation » que le caoutchouc et d'autres matériaux sont faits de molécules de très haute masse.",ref:"American Chemical Society, National Historic Chemical Landmark",url:'https://acs.org/education/whatischemistry/landmarks/staudingerpolymerscience.html'},
    {p:8,t:"Le prix Nobel de chimie 2025 récompense Kitagawa, Robson et Yaghi « pour le développement des réseaux métallo-organiques ».",ref:"NobelPrize.org, communiqué du 8 octobre 2025",url:'https://www.nobelprize.org/prizes/chemistry/2025/press-release/'}
   ],
   figs:['ch8-phases','ch8-order','ch8-carbon','ch8-frise'],
   sim:'phases',
   formules:[{f:'(P + a n²/V²)(V − n b) = n R T',d:"Équation de van der Waals : b corrige le volume propre des molécules, a leurs attractions mutuelles."},{f:'dP / dT = L / (T ΔV)',d:"Relation de Clapeyron : la pente d'une ligne de changement d'état dépend de la chaleur latente L et de la variation de volume ΔV. Pour l'eau, ΔV < 0 à la fusion : la pente est négative."},{f:'n λ = 2 d sin θ',d:"Loi de Bragg (1913) : les rayons X de longueur d'onde λ se renforcent pour les angles θ liés à l'espacement d des plans atomiques."}],
   experiences:[
    {y:'1869',t:'Andrews',d:"Le point critique du CO₂.",ref:'Philosophical Transactions',url:'https://en.wikipedia.org/wiki/Thomas_Andrews_(scientist)'},
    {y:'1888',t:'Reinitzer',d:"Les cristaux liquides.",ref:'Monatshefte für Chemie',url:'https://en.wikipedia.org/wiki/Liquid_crystal'},
    {y:'1908',t:'Kamerlingh Onnes',d:"L'hélium liquide.",ref:'Leyde',url:'https://physicstoday.aip.org/features/the-discovery-of-superconductivity'},
    {y:'1912',t:'Laue, puis les Bragg',d:"La diffraction des rayons X.",ref:'Prix Nobel 1914 et 1915',url:'https://www.nobelprize.org/prizes/physics/1915/summary/'},
    {y:'1920',t:'Staudinger',d:"Les macromolécules.",ref:'Berichte',url:'https://www.sciencehistory.org/historical-profile/hermann-staudinger'},
    {y:'1982',t:'Shechtman',d:"Les quasi-cristaux.",ref:'Physical Review Letters (1984)',url:'https://physicstoday.aip.org/news/nobel-prize-in-chemistry-honors-the-discovery-of-quasicrystals'}
   ],
   debats:[
    {t:"Le verre est-il un liquide qui coule très lentement ?",statut:'etabli',d:"Non : les vitraux plus épais en bas s'expliquent par leur fabrication. Le verre est un solide amorphe ; sa viscosité à température ambiante est si grande qu'aucun écoulement ne serait visible en des milliards d'années. La nature exacte de la transition vitreuse reste en revanche un problème ouvert de physique."},
    {t:"Existe-t-il un supraconducteur à température ambiante ?",statut:'speculatif',d:"Plusieurs annonces récentes (2020, 2023) ont été rétractées ou réfutées. Les records confirmés concernent des hydrures sous des pressions énormes, ou des cuprates à environ −140 °C à pression ordinaire."},
    {t:"Combien d'états de la matière ?",statut:'debattu',d:"Au-delà des trois états usuels, on compte plasmas, cristaux liquides, superfluides, condensats, phases topologiques… La notion de « phase », définie par les symétries et l'ordre, est plus précise que celle d'« état »."}
   ],
   notions:[
    {t:'Diagramme de phases',d:"Carte des états stables d'une substance selon la température et la pression."},
    {t:'Point triple',d:"Conditions uniques où solide, liquide et gaz coexistent."},
    {t:'Point critique',d:"Fin de la ligne liquide-gaz ; au-delà, le fluide est supercritique."},
    {t:'Liaison hydrogène',d:"Attraction entre un hydrogène lié à un atome électronégatif et un autre atome électronégatif ; elle structure l'eau et la glace."},
    {t:'Cristal',d:"Solide dont les atomes forment un motif ordonné ; périodique, sauf pour les quasi-cristaux."},
    {t:'Solide amorphe',d:"Solide sans ordre à longue distance, comme le verre."},
    {t:'Quasi-cristal',d:"Solide ordonné mais non périodique, aux symétries interdites aux cristaux ordinaires."},
    {t:'Cristal liquide',d:"Phase fluide dont les molécules gardent une orientation commune."},
    {t:'Polymère',d:"Macromolécule formée par la répétition d'un motif, naturelle (cellulose) ou synthétique (plastiques)."},
    {t:'Supraconductivité',d:"Disparition de la résistance électrique d'un matériau sous une température critique."},
    {t:'Allotropie',d:"Existence d'un même élément sous plusieurs structures : diamant, graphite, graphène pour le carbone."}
   ],
   auteurs:[
    {a:'Johannes van der Waals (1837-1923)',d:"Équation d'état des fluides (1873) ; Nobel de physique 1910."},
    {a:'Heike Kamerlingh Onnes (1853-1926)',d:"Liquéfie l'hélium (1908), découvre la supraconductivité (1911) ; Nobel 1913."},
    {a:'William Henry (1862-1942) et William Lawrence Bragg (1890-1971)',d:"Fondent la cristallographie aux rayons X ; Nobel 1915."},
    {a:'Hermann Staudinger (1881-1965)',d:"Fonde la chimie des macromolécules (1920) ; Nobel 1953."},
    {a:'Dan Shechtman (né en 1941)',d:"Découvre les quasi-cristaux (1982) ; Nobel 2011."},
    {a:'Omar Yaghi (né en 1965)',d:"Conçoit les réseaux métallo-organiques ; Nobel 2025 avec Kitagawa et Robson."}
   ],
   etrange:"Au-dessus de 374 °C et 220 bar, l'eau n'est ni liquide ni gaz. On peut faire passer de l'eau liquide à l'état de vapeur sans jamais la voir bouillir, en contournant le point critique.",
   retenir:["L'état d'une substance dépend de la température et de la pression, résumées dans un diagramme de phases.","Au-delà du point critique, liquide et gaz ne se distinguent plus (Andrews, van der Waals).","La diffraction des rayons X (Laue, Bragg, 1912-1913) révèle l'arrangement des atomes dans les solides.","Quasi-cristaux, verres, cristaux liquides et polymères montrent des formes d'ordre intermédiaires.","Les propriétés d'un matériau tiennent à sa structure : le carbone donne le diamant comme le graphène."],
   quiz:[
    {q:"Que représente le point triple de l'eau ?",c:["La température d'ébullition","Les conditions où glace, eau et vapeur coexistent","Le point où l'eau est la plus dense","La température de la glace la plus froide"],r:1,e:"0,01 °C sous 611,657 Pa."},
    {q:"Que se passe-t-il au-delà du point critique ?",c:["La matière devient solide","Il n'y a plus de différence entre liquide et gaz","L'eau se décompose","La pression devient nulle"],r:1,e:"On parle de fluide supercritique."},
    {q:"Pourquoi la glace flotte-t-elle ?",c:["Parce qu'elle contient de l'air","Parce que les liaisons hydrogène imposent un réseau ouvert, moins dense que le liquide","Parce qu'elle est plus chaude","Parce que l'eau de mer est salée"],r:1,e:"C'est aussi pourquoi la ligne de fusion de l'eau a une pente négative."},
    {q:"Qu'a découvert Kamerlingh Onnes en 1911 ?",c:["L'hélium","La supraconductivité du mercure","Les rayons X","Le point critique"],r:1,e:"La résistance du mercure disparaît sous 4,2 K."},
    {q:"Pourquoi la découverte des quasi-cristaux a-t-elle été contestée ?",c:["Parce que l'expérience était truquée","Parce qu'une symétrie d'ordre cinq semblait incompatible avec un cristal périodique","Parce que Shechtman n'était pas chimiste","Parce que l'alliage n'existait pas"],r:1,e:"On ne peut pas paver le plan avec des pentagones ; les quasi-cristaux sont ordonnés sans être périodiques."},
    {q:"Que soutenait Staudinger en 1920 ?",c:["Que les polymères sont des agrégats de petites molécules","Que le caoutchouc et la cellulose sont de très grandes molécules","Que les plastiques sont des métaux","Que les cristaux liquides n'existent pas"],r:1,e:"L'hypothèse des macromolécules, longtemps combattue, est couronnée par le Nobel 1953."}
   ],
   plus:[
    {k:'Article',t:'The discovery of superconductivity',s:'D. van Delft et P. Kes, Physics Today (2010)',url:'https://physicstoday.aip.org/features/the-discovery-of-superconductivity'},
    {k:'Source',t:'Hermann Staudinger and the Foundation of Polymer Science',s:'American Chemical Society',url:'https://acs.org/education/whatischemistry/landmarks/staudingerpolymerscience.html'},
    {k:'Source',t:'Nobel Prize in Chemistry 2025',s:'NobelPrize.org',url:'https://www.nobelprize.org/prizes/chemistry/2025/press-release/'},
    {k:'Article',t:'Quasicrystals Nobel',s:'Physics Today (2011)',url:'https://physicstoday.aip.org/news/nobel-prize-in-chemistry-honors-the-discovery-of-quasicrystals'},
    {k:'Lien',t:'Le quantique dans la matière',s:'Voir le module 1, Quantique'}
   ]},
  {id:'ch9',p:3,num:'3.3',titre:"La chimie",titreAcc:'du carbone',
   accroche:"Le carbone peut former quatre liaisons et s'enchaîner avec lui-même presque sans limite : chaînes, cycles, ramifications. De là vient l'immense diversité de la chimie organique, des colorants aux médicaments, des carburants aux plastiques. Son histoire commence par une synthèse célèbre, l'urée de Wöhler en 1828, entourée d'une légende tenace.",
   chiffres:[{v:'1828',u:'',l:"Wöhler obtient de l'urée à partir de cyanate d'ammonium, sans organisme vivant"},{v:'> 290',u:'M',l:"Substances chimiques recensées par le registre CAS en 2025, en très grande majorité organiques"},{v:'366 319',u:'',l:"Isomères de constitution possibles pour un alcane à 20 atomes de carbone"},{v:'~ 460',u:'Mt',l:"Production mondiale de plastiques en 2019, contre environ 2 Mt en 1950"}],
   synthese:[
    "Au début du XIXᵉ siècle, on distingue les substances minérales et les substances organiques, tirées des êtres vivants. Berzelius pense que ces dernières exigent l'intervention d'une force vitale. En 1828, son élève Friedrich Wöhler chauffe du cyanate d'ammonium, un sel minéral, et obtient de l'urée, une substance de l'urine. Il écrit à Berzelius qu'il sait faire de l'urée sans avoir besoin de reins, ni d'un animal.",
    "La légende veut que cette expérience ait tué le vitalisme d'un coup. Les historiens l'ont corrigée : en 1944 déjà, Douglas McKie montrait dans Nature que le vitalisme a survécu des décennies, d'autant que le cyanate de départ venait lui-même de matières animales. Une enquête de Peter Ramberg (2000) a trouvé que 90 % des manuels répètent une version de ce mythe. Ce qui a vraiment déclassé la force vitale, c'est l'accumulation de synthèses, comme celle de l'acide acétique par Kolbe en 1845, puis la chimie de Berthelot.",
    "L'expérience de Wöhler compte pourtant pour une autre raison : l'urée et le cyanate d'ammonium ont exactement la même composition. Avec d'autres cas, elle impose l'idée d'isomérie, que Berzelius nomme en 1830 : la composition ne suffit pas, il faut connaître l'arrangement des atomes. En 1858, August Kekulé et Archibald Couper proposent que le carbone a quatre liaisons et peut se lier à lui-même en chaînes. En 1865, Kekulé propose pour le benzène une structure en anneau de six carbones.",
    "Ces idées donnent une grammaire. Une molécule organique est un squelette de carbones et d'hydrogènes, porteur de groupes fonctionnels qui déterminent sa réactivité : alcools, acides, amines, esters, cétones. Le nombre de combinaisons explose : un alcane à 10 carbones a 75 isomères, à 20 carbones plus de 366 000. Le registre de la Chemical Abstracts Service recense aujourd'hui plus de 290 millions de substances décrites dans la littérature, et en ajoute des milliers chaque jour.",
    "La chimie organique devient vite une industrie. En 1856, à dix-huit ans, William Perkin cherche à synthétiser la quinine et obtient par hasard un colorant violet, la mauvéine. L'industrie des colorants de synthèse naît, surtout en Allemagne (BASF, Bayer, Hoechst), et avec elle la chimie pharmaceutique : l'aspirine est commercialisée par Bayer en 1899. Les mêmes entreprises produiront engrais, explosifs et gaz de combat.",
    "Au XXᵉ siècle, la synthèse devient un art de l'architecture moléculaire. Robert Burns Woodward synthétise la quinine (1944, avec Doering), le cholestérol, la chlorophylle, puis la vitamine B12 avec Albert Eschenmoser (1972), au terme de onze années de travail collectif. Elias James Corey formalise l'analyse rétrosynthétique : partir de la molécule cible et la découper mentalement en fragments plus simples. Les prix Nobel 2022 récompensent la chimie « click », des réactions simples et fiables pour assembler des molécules comme des briques.",
    "La pétrochimie fournit la plupart des matières premières. Le pétrole et le gaz, mélanges d'hydrocarbures issus d'organismes fossiles, sont distillés et craqués en molécules simples, comme l'éthylène, que l'on assemble en polymères. La Bakélite (1907), le nylon de Carothers (1935), le polyéthylène, le PVC transforment la vie quotidienne. La production mondiale de plastiques passe d'environ 2 millions de tonnes en 1950 à près de 460 millions en 2019, dont moins de 10 % sont recyclés.",
    "Cette réussite pose les questions du chapitre 4.2. Les plastiques se fragmentent en microplastiques présents jusque dans les océans profonds et le corps humain. La combustion des hydrocarbures est la première source de CO₂. La chimie organique cherche donc d'autres matières premières (biomasse, CO₂ lui-même), des polymères recyclables ou biodégradables, et des procédés moins gourmands : la chimie du carbone est aussi l'instrument de sa propre réforme."
   ],
   textes:[
    {p:2,t:"Que Wöhler ait synthétisé l'urée en 1828 et sonné ainsi le glas du vitalisme est une légende aussi établie que celle de Galilée à Pise ; les faits sont autres.",ref:"D. McKie, Nature 153 (1944)",url:'https://www.nature.com/articles/153608a0'},
    {p:2,t:"Une enquête de l'historien Peter Ramberg (2000) a trouvé que 90 % des manuels de chimie répètent une version du mythe de Wöhler.",ref:"Wikipédia, « Wöhler synthesis »",url:'https://en.wikipedia.org/wiki/W%C3%B6hler_synthesis'},
    {p:1,t:"Wöhler annonce en février 1828 à Berzelius qu'il sait faire de l'urée en laboratoire sans l'aide d'un rein vivant.",ref:"Britannica, « Friedrich Wöhler »",url:'https://www.britannica.com/biography/Friedrich-Wohler'},
    {p:3,t:"Wöhler remarque aussi que l'urée a exactement la même composition que le cyanate d'ammonium.",ref:"Britannica, ibid.",url:'https://www.britannica.com/biography/Friedrich-Wohler'},
    {p:4,t:"Le registre CAS couvre plus de 294 millions de substances organiques et inorganiques (mars 2025).",ref:"CAS, fiche du registre REGISTRY (avril 2025)",url:'https://cas-stnext.zendesk.com/hc/article_attachments/38964003725069'},
    {p:7,t:"La production mondiale de plastiques a doublé entre 2000 et 2019 pour atteindre 460 millions de tonnes ; moins de 10 % sont recyclés.",ref:"OCDE, Global Plastics Outlook (2022)",url:'https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en.html'}
   ],
   figs:['ch9-wohler','ch9-benzene','ch9-groups','ch9-plastics'],
   sim:'alcanes',
   formules:[{f:'NH₄⁺OCN⁻  →  (NH₂)₂CO',d:"Synthèse de Wöhler : le cyanate d'ammonium se réarrange en urée. Même formule, CH₄N₂O, deux structures : des isomères."},{f:'CₙH₂ₙ₊₂',d:"Formule des alcanes, hydrocarbures à liaisons simples : méthane (n = 1), propane (3), octane (8)…"},{f:'n CH₂=CH₂  →  –(CH₂–CH₂)ₙ–',d:"Polymérisation de l'éthylène en polyéthylène, le plastique le plus produit."}],
   experiences:[
    {y:'1828',t:'Wöhler',d:"L'urée de synthèse.",ref:'Annalen der Physik',url:'https://www.nature.com/articles/153608a0'},
    {y:'1856',t:'Perkin',d:"La mauvéine, premier colorant de synthèse.",ref:'Brevet',url:'https://en.wikipedia.org/wiki/Mauveine'},
    {y:'1858',t:'Kekulé et Couper',d:"Le carbone tétravalent.",ref:'Annalen der Chemie',url:'https://en.wikipedia.org/wiki/August_Kekul%C3%A9'},
    {y:'1865',t:'Kekulé',d:"Le cycle du benzène.",ref:'Bulletin de la Société chimique de Paris',url:'https://en.wikipedia.org/wiki/August_Kekul%C3%A9'},
    {y:'1972',t:'Woodward et Eschenmoser',d:"La vitamine B12.",ref:'Pure and Applied Chemistry',url:'https://en.wikipedia.org/wiki/Vitamin_B12_total_synthesis'},
    {y:'2022',t:'Chimie click',d:"Bertozzi, Meldal, Sharpless.",ref:'Prix Nobel',url:'https://www.nobelprize.org/prizes/chemistry/2022/summary/'}
   ],
   debats:[
    {t:"La synthèse de Wöhler a-t-elle réfuté le vitalisme ?",statut:'etabli',d:"Non, pas à elle seule : c'est un consensus des historiens. Le vitalisme a décliné lentement, au fil de nombreuses synthèses et de changements plus larges en physiologie."},
    {t:"Le rêve de Kekulé est-il authentique ?",statut:'debattu',d:"Kekulé raconte en 1890 avoir vu en rêve un serpent se mordant la queue. Certains historiens y voient une reconstruction tardive, peut-être pour masquer des influences (Laurent, Loschmidt)."},
    {t:"Faut-il sortir des plastiques ou mieux les recycler ?",statut:'debattu',d:"Un traité international sur la pollution plastique est en négociation depuis 2022. Les positions divergent entre limiter la production et miser sur la collecte et le recyclage."}
   ],
   notions:[
    {t:'Chimie organique',d:"Chimie des composés du carbone, à l'exception de quelques composés simples (CO₂, carbonates)."},
    {t:'Vitalisme',d:"Doctrine selon laquelle les substances du vivant exigent une force vitale pour être produites."},
    {t:'Isomérie',d:"Existence de composés de même formule et de structures différentes."},
    {t:'Tétravalence du carbone',d:"Capacité du carbone à former quatre liaisons, y compris avec d'autres carbones."},
    {t:'Groupe fonctionnel',d:"Groupe d'atomes qui donne à une molécule sa réactivité caractéristique : alcool, acide, amine, ester…"},
    {t:'Hydrocarbure',d:"Composé formé seulement de carbone et d'hydrogène : alcanes, alcènes, aromatiques."},
    {t:'Composé aromatique',d:"Molécule cyclique aux électrons délocalisés, comme le benzène, particulièrement stable."},
    {t:'Rétrosynthèse',d:"Méthode qui part de la molécule cible et la découpe en précurseurs plus simples (Corey)."},
    {t:'Pétrochimie',d:"Industrie qui transforme pétrole et gaz en produits chimiques de base."},
    {t:'Polymérisation',d:"Réaction qui enchaîne de petites molécules (monomères) en macromolécules."}
   ],
   auteurs:[
    {a:'Friedrich Wöhler (1800-1882)',d:"Synthèse de l'urée (1828) ; isole aussi l'aluminium."},
    {a:'August Kekulé (1829-1896)',d:"Tétravalence du carbone (1858) et structure cyclique du benzène (1865)."},
    {a:'Marcellin Berthelot (1827-1907)',d:"Multiplie les synthèses organiques à partir des éléments ; homme politique français."},
    {a:'William Henry Perkin (1838-1907)',d:"Découvre la mauvéine à dix-huit ans (1856)."},
    {a:'Robert Burns Woodward (1917-1979)',d:"Maître de la synthèse totale ; Nobel 1965."},
    {a:'Elias James Corey (né en 1928)',d:"Analyse rétrosynthétique ; Nobel 1990."},
    {a:'Carolyn Bertozzi (née en 1966)',d:"Chimie bio-orthogonale, réactions click dans les cellules vivantes ; Nobel 2022."}
   ],
   etrange:"L'urée de Wöhler et le cyanate d'ammonium dont il est parti ont exactement les mêmes atomes. Seul leur arrangement diffère, et l'un est un sel minéral, l'autre une substance de l'urine.",
   retenir:["La synthèse de l'urée par Wöhler (1828) n'a pas tué le vitalisme à elle seule : c'est une légende des manuels.","Elle a surtout contribué à l'idée d'isomérie : même composition, structures différentes.","Le carbone, tétravalent, s'enchaîne en chaînes et en cycles (Kekulé, 1858-1865), d'où une diversité presque illimitée.","Les groupes fonctionnels déterminent la réactivité ; la synthèse est devenue un art (Woodward, Corey).","La pétrochimie et les plastiques ont transformé le monde, et posent aujourd'hui des problèmes de pollution et de climat."],
   quiz:[
    {q:"Qu'a fait Wöhler en 1828 ?",c:["Il a découvert le carbone","Il a obtenu de l'urée à partir d'un sel minéral, le cyanate d'ammonium","Il a synthétisé une protéine","Il a inventé le plastique"],r:1,e:"Il l'écrit à Berzelius : de l'urée sans reins."},
    {q:"Que disent les historiens du « mythe de Wöhler » ?",c:["Qu'il est exact","Que le vitalisme a survécu longtemps après 1828 et a décliné progressivement","Que Wöhler n'a jamais existé","Que l'urée était déjà connue comme minérale"],r:1,e:"McKie (1944) et Ramberg (2000) ont montré la construction de la légende."},
    {q:"Pourquoi le carbone donne-t-il tant de molécules ?",c:["Parce qu'il est abondant","Parce qu'il forme quatre liaisons et s'enchaîne avec lui-même","Parce qu'il est radioactif","Parce qu'il est métallique"],r:1,e:"Chaînes, cycles, ramifications : les combinaisons explosent avec la taille."},
    {q:"Que sont des isomères ?",c:["Des atomes du même élément","Des composés de même formule mais de structures différentes","Des molécules de même masse et de même odeur","Des polymères"],r:1,e:"Urée et cyanate d'ammonium en sont un exemple."},
    {q:"Qu'est-ce que la rétrosynthèse ?",c:["Défaire une molécule par la chaleur","Partir de la molécule voulue et la découper mentalement en fragments plus simples","Recycler les plastiques","Revenir aux méthodes anciennes"],r:1,e:"La méthode de Corey organise la planification des synthèses."},
    {q:"Combien de plastiques sont recyclés dans le monde ?",c:["Plus de 80 %","Environ la moitié","Moins de 10 %","Tous"],r:2,e:"Selon l'OCDE (2022), la plupart finissent en décharge, incinérés ou dans l'environnement."}
   ],
   plus:[
    {k:'Article',t:"Wöhler's 'Synthetic' Urea and the Rejection of Vitalism",s:'D. McKie, Nature (1944)',url:'https://www.nature.com/articles/153608a0'},
    {k:'Rapport',t:'Global Plastics Outlook',s:'OCDE (2022)',url:'https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en.html'},
    {k:'Livre',t:'Mauve',s:'S. Garfield (2000), sur Perkin et la naissance des colorants de synthèse'},
    {k:'Source',t:'Nobel Prize in Chemistry 2022',s:'NobelPrize.org',url:'https://www.nobelprize.org/prizes/chemistry/2022/summary/'},
    {k:'Lien',t:'Chimie et environnement',s:'Voir le chapitre 4.2'}
   ]},
  {id:'ch10',p:4,num:'4.1',titre:"La chimie",titreAcc:'du vivant',
   accroche:"Une cellule est un réacteur chimique qui fabrique ses propres catalyseurs, copie ses propres plans et tire son énergie de réactions soigneusement contrôlées. Ses acteurs sont de grandes molécules : protéines, acides nucléiques, lipides, sucres. Comprendre leur forme a pris un siècle, et l'intelligence artificielle a changé la donne en 2020.",
   chiffres:[{v:'20',u:'',l:"Acides aminés courants, assemblés en chaînes pour former les protéines"},{v:'1953',u:'',l:"Structure en double hélice de l'ADN, à partir notamment des clichés de Rosalind Franklin"},{v:'~ 200',u:'M',l:"Structures de protéines prédites par AlphaFold, presque toutes celles connues"},{v:'2024',u:'',l:"Prix Nobel de chimie pour la prédiction et la conception des protéines"}],
   synthese:[
    "Le vivant est fait des mêmes atomes que le reste du monde, surtout carbone, hydrogène, oxygène et azote, avec du phosphore et du soufre. Ce qui le distingue, c'est l'organisation : de grandes molécules aux formes précises, dans l'eau, qui réagissent selon un ordre contrôlé. On en distingue quatre familles : les glucides (sucres, amidon, cellulose), les lipides (graisses, membranes), les protéines et les acides nucléiques (ADN, ARN).",
    "Les protéines sont les machines de la cellule. Ce sont des chaînes d'acides aminés, vingt sortes courantes, qui se replient en une forme tridimensionnelle précise. En 1894, Emil Fischer compare l'action d'une enzyme sur son substrat à celle d'une clé dans une serrure. En 1926, James Sumner cristallise une enzyme, l'uréase, et montre qu'elle est une protéine, contre l'avis dominant ; il reçoit le prix Nobel en 1946.",
    "Comment ces chaînes se replient-elles ? En 1951, Linus Pauling prédit, à partir de la géométrie des liaisons et des liaisons hydrogène, deux motifs fréquents : l'hélice α et le feuillet β. En 1955, Frederick Sanger établit la séquence complète de l'insuline, preuve qu'une protéine a une séquence définie. En 1958, John Kendrew obtient par cristallographie aux rayons X la première structure 3D d'une protéine, la myoglobine, suivie de l'hémoglobine de Max Perutz.",
    "L'ADN, isolé par Friedrich Miescher dès 1869, n'est reconnu comme support de l'hérédité qu'en 1944 (Avery). En 1953, James Watson et Francis Crick proposent la double hélice, en s'appuyant sur les données de diffraction de Rosalind Franklin et Maurice Wilkins, utilisées sans que Franklin le sache. Deux brins complémentaires, où A s'apparie avec T et G avec C : la structure suggère d'elle-même le mécanisme de copie. L'ADN est transcrit en ARN, traduit en protéine par un code de triplets, déchiffré entre 1961 et 1966.",
    "Christian Anfinsen montre au début des années 1960 qu'une enzyme dépliée, la ribonucléase, se replie spontanément dans sa forme active : la séquence contient l'information de la forme. Mais comment ? En 1969, Cyrus Levinthal remarque qu'une protéine ne peut pas essayer toutes les conformations possibles : il y en a tant que l'exploration prendrait plus que l'âge de l'Univers. Le repliement suit donc un chemin guidé, sur un « paysage d'énergie » en entonnoir.",
    "Prédire la forme à partir de la séquence est resté un grand problème pendant cinquante ans. En 2020, au concours CASP14, AlphaFold2, développé par Demis Hassabis et John Jumper chez DeepMind, atteint une précision comparable à celle des expériences pour une grande partie des cibles. Ses prédictions, rendues publiques, couvrent environ 200 millions de protéines. Le prix Nobel 2024 l'a récompensé, avec David Baker, qui conçoit des protéines entièrement nouvelles.",
    "Le vivant doit aussi gérer son énergie. La molécule d'ATP sert de monnaie énergétique : sa réaction avec l'eau libère de l'énergie, que des enzymes couplent à des réactions qui en demandent. Comment la respiration fabrique-t-elle l'ATP ? En 1961, Peter Mitchell propose une hypothèse jugée étrange : la cellule pompe des protons à travers une membrane, puis les laisse revenir à travers une turbine moléculaire, l'ATP synthase. Longtemps contestée, l'hypothèse chimio-osmotique lui vaut le Nobel en 1978.",
    "D'où vient cette chimie ? En 1953, Stanley Miller fait passer des étincelles dans un mélange de gaz censé imiter l'atmosphère primitive et obtient des acides aminés. Les recherches sur l'origine de la vie explorent depuis la chimie prébiotique, l'hypothèse d'un « monde à ARN » où une même molécule aurait porté l'information et catalysé des réactions, et le rôle des sources hydrothermales. Aucun scénario complet ne fait consensus (module 7)."
   ],
   textes:[
    {p:2,t:"Fischer compare la spécificité d'une enzyme à celle d'une clé et d'une serrure (1894).",ref:"E. Fischer, Berichte der deutschen chemischen Gesellschaft 27 (1894)",url:'https://en.wikipedia.org/wiki/Emil_Fischer'},
    {p:6,t:"En 2020, Hassabis et Jumper présentent AlphaFold2 ; il permet de prédire la structure de presque toutes les 200 millions de protéines identifiées.",ref:"Université d'Utrecht, à propos du Nobel 2024",url:'https://www.uu.nl/en/news/nobel-prize-in-chemistry-2024-for-alphafold2-and-protein-design'},
    {p:6,t:"Le Nobel 2024 va pour moitié à David Baker « pour la conception computationnelle de protéines », pour moitié à Hassabis et Jumper « pour la prédiction de la structure des protéines ».",ref:"EMBL (2024)",url:'https://www.embl.org/news/science/alphafold-wins-nobel-prize-chemistry-2024/'},
    {p:6,t:"Le comité Nobel parle de réaliser un rêve vieux de cinquante ans : prédire la structure des protéines à partir de leur séquence.",ref:"NobelPrize.org, communiqué du 9 octobre 2024",url:'https://www.nobelprize.org/prizes/chemistry/2024/press-release/'},
    {p:3,t:"Sanger reçoit en 1958 le prix Nobel pour ses travaux sur la structure des protéines, en particulier de l'insuline.",ref:"NobelPrize.org",url:'https://www.nobelprize.org/prizes/chemistry/1958/summary/'},
    {p:5,t:"Anfinsen reçoit en 1972 le prix Nobel pour ses travaux sur la ribonucléase, montrant le lien entre séquence et conformation active.",ref:"NobelPrize.org",url:'https://www.nobelprize.org/prizes/chemistry/1972/summary/'}
   ],
   figs:['ch10-families','ch10-dogma','ch10-folding','ch10-frise'],
   sim:'code',
   formules:[{f:'ATP + H₂O → ADP + Pᵢ   (ΔG ≈ −30 kJ/mol)',d:"Hydrolyse de l'ATP, dans les conditions standard biochimiques ; dans la cellule, l'énergie libérée est plutôt de −50 kJ/mol."},{f:'4³ = 64 codons pour 20 acides aminés',d:"Trois bases parmi quatre donnent 64 combinaisons : le code génétique est redondant, avec trois codons « stop »."},{f:'A = T,  G ≡ C',d:"Appariement des bases de l'ADN par deux ou trois liaisons hydrogène (règles de Chargaff et de Watson-Crick)."}],
   experiences:[
    {y:'1926',t:'Sumner',d:"Une enzyme est une protéine.",ref:'Journal of Biological Chemistry',url:'https://www.nobelprize.org/prizes/chemistry/1946/summary/'},
    {y:'1951',t:'Pauling et Corey',d:"L'hélice α et le feuillet β.",ref:'PNAS',url:'https://en.wikipedia.org/wiki/Alpha_helix'},
    {y:'1953',t:'Franklin, Watson et Crick',d:"La double hélice.",ref:'Nature',url:'https://www.nature.com/articles/171737a0'},
    {y:'1958',t:'Kendrew',d:"La première structure de protéine.",ref:'Nature',url:'https://www.nobelprize.org/prizes/chemistry/1962/summary/'},
    {y:'1961',t:'Mitchell',d:"L'hypothèse chimio-osmotique.",ref:'Nature',url:'https://www.nobelprize.org/prizes/chemistry/1978/summary/'},
    {y:'2020',t:'AlphaFold2',d:"La prédiction des structures.",ref:'CASP14 ; Nature (2021)',url:'https://www.nobelprize.org/prizes/chemistry/2024/press-release/'}
   ],
   debats:[
    {t:"AlphaFold a-t-il « résolu » le repliement des protéines ?",statut:'debattu',d:"Il prédit très bien la forme finale de nombreuses protéines, mais moins bien les régions désordonnées, les changements de forme, les complexes et l'effet des mutations. Il ne décrit pas le mécanisme physique du repliement."},
    {t:"Le monde à ARN a-t-il existé ?",statut:'probable',d:"Le ribosome, dont le cœur catalytique est fait d'ARN, et les ribozymes plaident en sa faveur. La synthèse prébiotique des briques de l'ARN et la longueur des chaînes restent des difficultés."},
    {t:"Le rôle de Rosalind Franklin",statut:'etabli',d:"Ses données, notamment le cliché 51 et un rapport non publié, ont été décisives et utilisées à son insu. Morte en 1958, elle ne pouvait pas recevoir le Nobel de 1962."}
   ],
   notions:[
    {t:'Protéine',d:"Chaîne d'acides aminés repliée en une forme précise, qui catalyse, transporte, structure ou signale."},
    {t:'Acide aminé',d:"Molécule portant un groupe amine et un groupe acide ; vingt sortes forment les protéines."},
    {t:'Repliement',d:"Processus par lequel une chaîne protéique adopte sa forme tridimensionnelle fonctionnelle."},
    {t:'Hélice α et feuillet β',d:"Motifs de structure secondaire des protéines, stabilisés par des liaisons hydrogène."},
    {t:'ADN',d:"Acide désoxyribonucléique, double hélice qui porte l'information génétique."},
    {t:'Code génétique',d:"Correspondance entre triplets de bases (codons) et acides aminés."},
    {t:'ATP',d:"Adénosine triphosphate, monnaie énergétique de la cellule."},
    {t:'Paradoxe de Levinthal',d:"Une protéine ne peut pas explorer au hasard toutes ses conformations : le repliement est guidé."},
    {t:'Monde à ARN',d:"Hypothèse d'une étape primitive où l'ARN portait l'information et catalysait les réactions."}
   ],
   auteurs:[
    {a:'Emil Fischer (1852-1919)',d:"Sucres, purines, modèle clé-serrure (1894) ; Nobel 1902."},
    {a:'Linus Pauling (1901-1994)',d:"Nature de la liaison chimique, hélice α ; Nobel de chimie 1954 et de la paix 1962."},
    {a:'Rosalind Franklin (1920-1958)',d:"Clichés de diffraction de l'ADN décisifs pour la double hélice ; travaux sur les virus."},
    {a:'Frederick Sanger (1918-2013)',d:"Séquence de l'insuline puis séquençage de l'ADN ; deux prix Nobel (1958, 1980)."},
    {a:'Christian Anfinsen (1916-1995)',d:"La séquence détermine la forme ; Nobel 1972."},
    {a:'Peter Mitchell (1920-1992)',d:"Hypothèse chimio-osmotique ; Nobel 1978."},
    {a:'John Jumper (né en 1985)',d:"Codéveloppe AlphaFold2 ; Nobel 2024 avec Demis Hassabis et David Baker."}
   ],
   etrange:"Une protéine de 100 acides aminés pourrait adopter de l'ordre de 10⁴⁷ conformations. En essayer une par picoseconde prendrait bien plus que l'âge de l'Univers ; elle se replie pourtant en une fraction de seconde.",
   retenir:["Le vivant est une chimie de grandes molécules : glucides, lipides, protéines, acides nucléiques.","Les protéines sont des chaînes d'acides aminés dont la forme, dictée par la séquence (Anfinsen), détermine la fonction.","La double hélice de l'ADN (1953) explique la copie de l'information ; le code génétique traduit les triplets en acides aminés.","AlphaFold2 (2020) prédit la structure de la plupart des protéines ; Nobel 2024.","L'ATP et les gradients de protons (Mitchell) organisent l'énergie de la cellule ; l'origine de cette chimie reste ouverte."],
   quiz:[
    {q:"Qu'a montré Sumner en 1926 ?",c:["Que l'ADN porte l'hérédité","Qu'une enzyme, l'uréase, est une protéine","Que les protéines sont des sucres","Que la vie vient de l'espace"],r:1,e:"Il cristallise l'enzyme, contre l'opinion dominante ; Nobel 1946."},
    {q:"Qu'a montré Anfinsen avec la ribonucléase ?",c:["Que les protéines ne se replient jamais seules","Que la séquence contient l'information de la forme","Que l'ARN catalyse les réactions","Que les enzymes sont des sucres"],r:1,e:"Dépliée puis remise en conditions normales, l'enzyme retrouve sa forme active."},
    {q:"Que dit le paradoxe de Levinthal ?",c:["Que les protéines sont trop petites","Qu'une recherche au hasard de la bonne forme prendrait un temps astronomique","Que l'ADN est instable","Que les enzymes sont lentes"],r:1,e:"Le repliement suit donc un chemin guidé par l'énergie."},
    {q:"Combien de codons le code génétique compte-t-il ?",c:["20","32","64","4"],r:2,e:"4³ = 64 triplets, dont 61 codent des acides aminés et 3 sont des signaux d'arrêt."},
    {q:"Pourquoi le Nobel 2024 a-t-il récompensé AlphaFold ?",c:["Pour avoir séquencé l'ADN","Pour avoir résolu la prédiction de la structure des protéines à partir de leur séquence","Pour avoir créé la vie","Pour avoir découvert les enzymes"],r:1,e:"Un problème ouvert depuis les années 1970 ; ses limites restent discutées."},
    {q:"Que propose Mitchell en 1961 ?",c:["Que l'ATP est un sucre","Que la cellule fabrique l'ATP grâce à un gradient de protons à travers une membrane","Que les protéines sont des catalyseurs","Que la vie est née dans l'espace"],r:1,e:"L'hypothèse chimio-osmotique, longtemps contestée, est aujourd'hui établie."}
   ],
   plus:[
    {k:'Source',t:'Nobel Prize in Chemistry 2024',s:'NobelPrize.org, communiqué et dossier scientifique',url:'https://www.nobelprize.org/prizes/chemistry/2024/press-release/'},
    {k:'Article',t:'Molecular Structure of Nucleic Acids',s:'J. Watson et F. Crick, Nature (1953)',url:'https://www.nature.com/articles/171737a0'},
    {k:'Livre',t:'Rosalind Franklin : The Dark Lady of DNA',s:'B. Maddox (2002)'},
    {k:'Base',t:'AlphaFold Protein Structure Database',s:'EMBL-EBI et Google DeepMind',url:'https://alphafold.ebi.ac.uk/'},
    {k:'Lien',t:'Le vivant ; Évolution',s:'Voir les modules 6 et 7 (à venir)'}
   ]},
  {id:'ch11',p:4,num:'4.2',titre:"Chimie",titreAcc:'et environnement',
   accroche:"Les CFC ont percé la couche d'ozone, le plomb de l'essence a contaminé la planète, les plastiques et les PFAS s'accumulent partout. Mais l'histoire de l'ozone montre aussi qu'une science bien établie et un accord international peuvent réparer un dommage global. La chimie verte cherche à concevoir des produits qui ne créent pas ces problèmes.",
   chiffres:[{v:'1987',u:'',l:"Signature du protocole de Montréal, premier traité de l'ONU ratifié par tous les États"},{v:'~ 99 %',u:'',l:"Part des substances appauvrissant l'ozone visées par le protocole qui ont été éliminées"},{v:'2066',u:'',l:"Date prévue du retour de l'ozone antarctique à son niveau de 1980"},{v:'~ 430',u:'ppm',l:"Concentration de CO₂ mesurée à Mauna Loa au printemps 2025, contre 280 avant l'ère industrielle"}],
   synthese:[
    "Le chimiste américain Thomas Midgley a eu deux idées qui semblaient brillantes. En 1921, il découvre que le plomb tétraéthyle empêche le cliquetis des moteurs ; l'essence au plomb se répand dans le monde entier. Vers 1930, il met au point les chlorofluorocarbures (CFC), gaz réfrigérants stables, ininflammables et non toxiques. Ces deux inventions ont causé parmi les plus grands dommages environnementaux de l'histoire.",
    "Le géochimiste Clair Patterson, en cherchant à dater la Terre par le plomb (4,55 milliards d'années, 1956), découvre que la contamination au plomb est partout, jusque dans les glaces du Groenland. Il mène une longue bataille contre l'industrie. Le plomb, toxique pour le cerveau des enfants même à faible dose, est retiré progressivement de l'essence ; le dernier pays à en vendre, l'Algérie, cesse en 2021 selon le Programme des Nations unies pour l'environnement.",
    "En 1974, Mario Molina et Sherwood Rowland montrent que les CFC, trop stables pour être détruits dans la basse atmosphère, montent jusqu'à la stratosphère. Les ultraviolets y libèrent des atomes de chlore, qui détruisent l'ozone par une réaction en chaîne : un seul atome peut détruire des milliers de molécules. En 1985, Joseph Farman et ses collègues du British Antarctic Survey publient la découverte d'un « trou » saisonnier dans l'ozone au-dessus de l'Antarctique, bien plus profond que prévu.",
    "La réponse est rapide. Le protocole de Montréal, signé en 1987, organise l'élimination progressive des CFC et d'autres substances ; il est renforcé à mesure que la science progresse, et devient le premier traité de l'ONU ratifié par tous les États. Molina, Rowland et Paul Crutzen reçoivent le prix Nobel de chimie en 1995. Selon l'évaluation scientifique de 2022, près de 99 % des substances visées ont été éliminées ; l'ozone devrait retrouver son niveau de 1980 vers 2040 dans la plupart des régions et vers 2066 au-dessus de l'Antarctique.",
    "Le succès a des conditions : un mécanisme chimique clair, des mesures convaincantes, des substituts disponibles et un nombre limité de producteurs. Le climat est un problème plus difficile, car le CO₂ vient de toute l'activité énergétique. Sa concentration est passée d'environ 280 ppm avant l'ère industrielle à plus de 430 ppm au printemps 2025 à Mauna Loa. Une partie du CO₂ émis reste dans l'atmosphère pendant des siècles à des millénaires (module 9).",
    "D'autres substances posent un problème de persistance. Les PFAS, substances per- et polyfluoroalkylées, sont des milliers de composés aux liaisons carbone-fluor, parmi les plus solides de la chimie. Utilisés dans les poêles antiadhésives, les mousses anti-incendie, les textiles imperméables, ils ne se dégradent presque pas : on les surnomme « polluants éternels ». On en trouve dans l'eau potable, les sols et le sang de la plupart des humains. Certains sont associés à des effets sur la santé, d'autres sont encore mal étudiés.",
    "La réglementation s'adapte. En Europe, le règlement REACH (2007) impose aux industriels de démontrer la sécurité de leurs substances. En France, la loi du 27 février 2025 interdit depuis le 1er janvier 2026 les PFAS dans les cosmétiques, les farts, les vêtements et les chaussures, et les étendra à tous les textiles en 2030. Une restriction générale des PFAS est discutée au niveau européen. Côté plastiques, un traité international est en négociation depuis 2022.",
    "La chimie verte, formalisée par Paul Anastas et John Warner en 1998 en douze principes, propose de prévenir plutôt que traiter : éviter les déchets, utiliser des matières premières renouvelables, préférer les catalyseurs, concevoir des produits qui se dégradent après usage. L'économie d'atomes, introduite par Barry Trost en 1991, mesure la part des atomes des réactifs qui se retrouvent dans le produit utile. Le défi est de rendre ces procédés aussi efficaces et bon marché que ceux qu'ils remplacent."
   ],
   textes:[
    {p:4,t:"Le rapport d'évaluation scientifique confirme l'élimination de près de 99 % des substances appauvrissant l'ozone interdites.",ref:"PNUE et OMM, évaluation scientifique 2022 (communiqué de janvier 2023)",url:'https://www.unep.org/index.php/news-and-stories/press-release/ozone-layer-recovery-track-helping-avoid-global-warming-05degc'},
    {p:4,t:"Si les politiques actuelles sont maintenues, l'ozone retrouvera ses valeurs de 1980 vers 2066 au-dessus de l'Antarctique, 2045 en Arctique et 2040 ailleurs.",ref:"PNUE, ibid.",url:'https://www.unep.org/index.php/news-and-stories/press-release/ozone-layer-recovery-track-helping-avoid-global-warming-05degc'},
    {p:4,t:"Le trou d'ozone antarctique de 2025 a été le plus petit depuis cinq ans et s'est refermé le 1er décembre, confirmant la tendance au rétablissement.",ref:"OMM, 12 décembre 2025",url:'https://wmo.int/media/news/small-and-short-lived-2025-ozone-hole-confirms-long-term-recovery-trend'},
    {p:5,t:"En mai 2025, la moyenne mensuelle de CO₂ à Mauna Loa atteint 430,5 ppm selon la NOAA, une hausse de 3,6 ppm en un an.",ref:"Scripps Institution of Oceanography (2025)",url:'https://scripps.ucsd.edu/news/annual-carbon-dioxide-peak-passes-another-milestone'},
    {p:7,t:"Depuis le 1er janvier 2026, la loi interdit les cosmétiques, les vêtements, les chaussures et les farts pour skis contenant des PFAS.",ref:"Ministère de la Transition écologique",url:'https://www.ecologie.gouv.fr/politiques-publiques/proteger-population-risques-lies-aux-pfas-loi-du-27-fevrier-2025'},
    {p:7,t:"En 2030, tous les textiles contenant des PFAS seront interdits.",ref:"Vie-publique.fr",url:'https://www.vie-publique.fr/loi/293656-pfas-polluants-eternels-loi-ecologiste-du-27-fevrier-2025'}
   ],
   figs:['ch11-ozone','ch11-frise','ch11-pfas','ch11-green'],
   sim:'persistance',
   formules:[{f:'Cl + O₃ → ClO + O₂ ;  ClO + O → Cl + O₂',d:"Cycle catalytique du chlore : l'atome de chlore est régénéré à chaque tour et peut détruire des milliers de molécules d'ozone."},{f:'économie d\'atomes = M(produit) / Σ M(réactifs)',d:"Indicateur de Trost (1991) : la part de la masse des réactifs qui finit dans le produit voulu."},{f:'C(t) = C₀ · e^(−t/τ)',d:"Décroissance d'un polluant de durée de vie τ une fois les émissions arrêtées ; le CO₂ ne suit pas une seule exponentielle."}],
   experiences:[
    {y:'1956',t:'Patterson',d:"L'âge de la Terre et la pollution au plomb.",ref:'Geochimica et Cosmochimica Acta',url:'https://en.wikipedia.org/wiki/Clair_Cameron_Patterson'},
    {y:'1962',t:'Carson',d:"Printemps silencieux, sur le DDT.",ref:'Houghton Mifflin',url:'https://en.wikipedia.org/wiki/Silent_Spring'},
    {y:'1974',t:'Molina et Rowland',d:"Les CFC menacent l'ozone.",ref:'Nature 249',url:'https://www.nobelprize.org/prizes/chemistry/1995/summary/'},
    {y:'1985',t:'Farman, Gardiner, Shanklin',d:"Le trou d'ozone.",ref:'Nature 315',url:'https://www.nature.com/articles/315207a0'},
    {y:'1987',t:'Montréal',d:"Le protocole sur l'ozone.",ref:'PNUE',url:'https://ozone.unep.org/treaties/montreal-protocol'},
    {y:'1998',t:'Anastas et Warner',d:"Les douze principes de la chimie verte.",ref:'Oxford University Press',url:'https://www.acs.org/greenchemistry/principles/12-principles-of-green-chemistry.html'}
   ],
   debats:[
    {t:"Le succès de Montréal peut-il servir de modèle pour le climat ?",statut:'debattu',d:"Le traité a montré l'efficacité d'une action fondée sur la science, et ses amendements (Kigali, 2016) limitent aussi des gaz à effet de serre. Mais les CFC concernaient peu de producteurs et avaient des substituts ; le CO₂ touche toute l'économie."},
    {t:"Faut-il interdire les PFAS par famille entière ?",statut:'debattu',d:"Les autorités de plusieurs pays européens défendent une restriction de la famille entière, faute de pouvoir évaluer des milliers de composés un à un. Des industriels plaident pour des exemptions d'usages jugés essentiels (santé, énergie, électronique)."},
    {t:"Les émissions de CFC-11 ont-elles repris ?",statut:'etabli',d:"Une hausse inattendue détectée en 2018 a été attribuée à une production illégale dans l'est de la Chine. Après intervention, les émissions ont de nouveau diminué : la surveillance atmosphérique a servi de contrôle."}
   ],
   notions:[
    {t:'Couche d\'ozone',d:"Région de la stratosphère riche en ozone (O₃), qui absorbe la plus grande partie des ultraviolets solaires."},
    {t:'CFC',d:"Chlorofluorocarbures : gaz stables, utilisés comme réfrigérants et propulseurs, qui libèrent du chlore dans la stratosphère."},
    {t:'Protocole de Montréal',d:"Traité de 1987 sur l'élimination des substances qui appauvrissent la couche d'ozone."},
    {t:'Polluant persistant',d:"Substance qui se dégrade très lentement et s'accumule dans l'environnement et les organismes."},
    {t:'PFAS',d:"Substances per- et polyfluoroalkylées, à liaisons carbone-fluor très stables, surnommées « polluants éternels »."},
    {t:'Durée de vie atmosphérique',d:"Temps caractéristique d'élimination d'un gaz de l'atmosphère après l'arrêt des émissions."},
    {t:'Chimie verte',d:"Conception de produits et de procédés qui réduisent ou éliminent l'usage et la production de substances dangereuses."},
    {t:'Économie d\'atomes',d:"Part de la masse des réactifs incorporée dans le produit désiré (Trost, 1991)."},
    {t:'REACH',d:"Règlement européen (2007) sur l'enregistrement, l'évaluation et l'autorisation des substances chimiques."}
   ],
   auteurs:[
    {a:'Thomas Midgley (1889-1944)',d:"Invente l'essence au plomb (1921) et les CFC (années 1930)."},
    {a:'Clair Patterson (1922-1995)',d:"Date la Terre et révèle la pollution mondiale au plomb."},
    {a:'Rachel Carson (1907-1964)',d:"Printemps silencieux (1962), sur les effets des pesticides."},
    {a:'Mario Molina (1943-2020)',d:"Avec Rowland, montre la menace des CFC (1974) ; Nobel 1995."},
    {a:'Paul Crutzen (1933-2021)',d:"Chimie de l'ozone et des oxydes d'azote ; Nobel 1995 ; popularise le mot « anthropocène »."},
    {a:'Paul Anastas (né en 1962)',d:"Coauteur des douze principes de la chimie verte (1998)."}
   ],
   etrange:"Un même chimiste, Thomas Midgley, a inventé l'essence au plomb et les CFC. L'historien John McNeill a écrit qu'il avait eu plus d'impact sur l'atmosphère que n'importe quel autre organisme de l'histoire de la Terre.",
   retenir:["Les CFC libèrent du chlore dans la stratosphère, qui détruit l'ozone par un cycle catalytique (Molina et Rowland, 1974).","Le protocole de Montréal (1987) a permis d'éliminer près de 99 % des substances visées ; l'ozone se rétablit d'ici 2040 à 2066.","Le plomb de l'essence, retiré partout en 2021, et les PFAS montrent le coût des substances persistantes.","Le CO₂ a dépassé 430 ppm ; le problème climatique est plus difficile car il touche toute l'énergie.","La chimie verte vise à prévenir les pollutions dès la conception des molécules et des procédés."],
   quiz:[
    {q:"Pourquoi les CFC atteignent-ils la stratosphère ?",c:["Parce qu'ils sont plus légers que l'air","Parce qu'ils sont si stables qu'ils ne sont pas détruits dans la basse atmosphère","Parce qu'ils sont produits en altitude","Parce qu'ils réagissent avec la pluie"],r:1,e:"Leur stabilité, qui les rendait sûrs, les laisse monter jusqu'aux ultraviolets qui les décomposent."},
    {q:"Pourquoi un seul atome de chlore détruit-il tant d'ozone ?",c:["Parce qu'il est radioactif","Parce qu'il agit comme catalyseur et est régénéré à chaque cycle","Parce qu'il est très lourd","Parce qu'il réchauffe l'air"],r:1,e:"Cl + O₃ → ClO + O₂, puis ClO + O → Cl + O₂ : le chlore revient."},
    {q:"Qu'a établi le protocole de Montréal ?",c:["Une taxe carbone","L'élimination progressive des substances qui appauvrissent la couche d'ozone","L'interdiction des plastiques","Le recyclage obligatoire"],r:1,e:"Signé en 1987, ratifié par tous les États, régulièrement renforcé."},
    {q:"Pourquoi appelle-t-on les PFAS « polluants éternels » ?",c:["Parce qu'ils sont radioactifs","Parce que leurs liaisons carbone-fluor sont très difficiles à rompre","Parce qu'ils sont fabriqués depuis l'Antiquité","Parce qu'ils sont invisibles"],r:1,e:"Ils se dégradent extrêmement lentement et s'accumulent."},
    {q:"Pourquoi le climat est-il plus difficile à traiter que l'ozone ?",c:["Parce que le CO₂ n'est pas mesurable","Parce que le CO₂ vient de toute l'activité énergétique, sans substitut simple","Parce que l'ozone n'a pas d'importance","Parce qu'il n'y a pas de traité"],r:1,e:"Les CFC concernaient quelques produits et producteurs ; l'énergie fossile concerne tout."},
    {q:"Que mesure l'économie d'atomes ?",c:["Le prix des réactifs","La part de la masse des réactifs qui se retrouve dans le produit voulu","Le nombre d'atomes d'une molécule","L'énergie d'une réaction"],r:1,e:"Un procédé à forte économie d'atomes produit moins de déchets."}
   ],
   plus:[
    {k:'Source',t:'Scientific Assessment of Ozone Depletion 2022',s:'OMM et PNUE',url:'https://www.unep.org/index.php/news-and-stories/press-release/ozone-layer-recovery-track-helping-avoid-global-warming-05degc'},
    {k:'Article',t:'Large losses of total ozone in Antarctica',s:'J. Farman et al., Nature (1985)',url:'https://www.nature.com/articles/315207a0'},
    {k:'Loi',t:'Loi du 27 février 2025 sur les PFAS',s:'Vie-publique.fr',url:'https://www.vie-publique.fr/loi/293656-pfas-polluants-eternels-loi-ecologiste-du-27-fevrier-2025'},
    {k:'Source',t:'12 Principles of Green Chemistry',s:'American Chemical Society',url:'https://www.acs.org/greenchemistry/principles/12-principles-of-green-chemistry.html'},
    {k:'Lien',t:'Écologie et climat',s:'Voir le module 9 (à venir)'}
   ]},,
  {id:'ch12',p:4,num:'4.3',titre:"La chimie",titreAcc:'se réduit-elle à la physique ?',
   accroche:"En 1929, Paul Dirac affirme que les lois nécessaires à « toute la chimie » sont désormais connues : il ne resterait qu'à calculer. Près d'un siècle plus tard, les ordinateurs calculent des molécules avec une grande précision, mais les chimistes pensent toujours en liaisons, en formes et en réactions. La chimie est-elle de la physique appliquée, ou une science autonome ?",
   chiffres:[{v:'1929',u:'',l:"Dirac écrit que les lois de « toute la chimie » sont connues, mais les équations trop complexes"},{v:'1927',u:'',l:"Heitler et London expliquent la liaison de H₂ par la mécanique quantique"},{v:'1998',u:'',l:"Prix Nobel de chimie à Walter Kohn et John Pople pour la chimie quantique numérique"},{v:'~ 10¹⁸',u:'',l:"Opérations par seconde d'un supercalculateur exaflopique, encore insuffisant pour un calcul exact de grosse molécule"}],
   synthese:[
    "Dès le XIXᵉ siècle, Auguste Comte classe les sciences en une hiérarchie où chacune dépend de la précédente : mathématiques, astronomie, physique, chimie, biologie, sociologie. La question se précise au XXᵉ siècle. Si les atomes sont faits de noyaux et d'électrons obéissant à la mécanique quantique, les propriétés chimiques ne devraient-elles pas s'en déduire ? La chimie serait alors une branche de la physique, comme la thermodynamique s'explique par la mécanique statistique.",
    "En 1927, Walter Heitler et Fritz London calculent la liaison de la molécule d'hydrogène à partir de l'équation de Schrödinger : la liaison chimique devient un phénomène quantique. Deux ans plus tard, Dirac écrit que les lois physiques nécessaires à une grande partie de la physique et à « toute la chimie » sont complètement connues ; la seule difficulté est que les équations sont beaucoup trop compliquées pour être résolues. Il appelle à développer des méthodes approchées.",
    "C'est ce qui se passe. Linus Pauling, Robert Mulliken et d'autres construisent dans les années 1930 des théories de la liaison (liaison de valence, orbitales moléculaires) qui mêlent mécanique quantique et intuitions chimiques. Avec les ordinateurs, la chimie quantique devient calculatoire : méthodes de Hartree-Fock, puis théorie de la fonctionnelle de la densité (Kohn, années 1960), reconnues par le Nobel 1998 avec John Pople. En 2013, Karplus, Levitt et Warshel sont récompensés pour des modèles multi-échelles des grandes molécules.",
    "Le calcul exact reste pourtant hors de portée pour la plupart des molécules : la complexité de l'équation de Schrödinger croît exponentiellement avec le nombre d'électrons. Les méthodes utilisées sont des approximations, choisies et calibrées par des chimistes en fonction du problème. Un calcul ne remplace pas l'expérience ; il est validé par elle. Les ordinateurs quantiques sont espérés pour certains problèmes, comme le site actif de la nitrogénase, sans résultat décisif à ce jour.",
    "Les philosophes de la chimie distinguent plusieurs sens de la réduction. La réduction ontologique dit que les molécules ne sont rien d'autre que des noyaux et des électrons : peu de chimistes la contestent. La réduction épistémologique dit que les théories et concepts chimiques se déduisent de la physique : elle est beaucoup plus discutée. Eric Scerri a montré que l'ordre de remplissage des couches électroniques, qui explique le tableau périodique, n'est pas strictement déduit de la mécanique quantique mais en partie ajusté aux données.",
    "Un problème plus profond concerne la forme des molécules. En 1978, Guy Woolley demande dans le Journal of the American Chemical Society si une molécule doit avoir une forme. Dans la mécanique quantique d'une molécule isolée, les noyaux ne sont pas fixés : la structure, centrale pour les chimistes, apparaît quand on « fige » les noyaux (approximation de Born-Oppenheimer) ou quand la molécule interagit avec son environnement. La chiralité pose une énigme semblable : l'état d'énergie le plus bas devrait mélanger les deux énantiomères.",
    "Certains, comme le philosophe Robin Hendry, y voient de l'émergence : des propriétés et des causes propres au niveau moléculaire, qui ne se laissent pas dériver du niveau inférieur. D'autres, comme Scerri, jugent cette conclusion excessive : l'impossibilité pratique du calcul ne prouve pas une autonomie de principe. En France, Gaston Bachelard avait déjà décrit dans Le Pluralisme cohérent de la chimie moderne (1932) une science qui organise la diversité de ses substances par des concepts propres.",
    "La chimie a aussi une particularité que la physique n'a pas au même degré : elle crée ses objets. Selon le chimiste Marcellin Berthelot, elle « crée son objet », en fabriquant des millions de substances qui n'existaient pas. Ses concepts, liaison, groupe fonctionnel, acidité, aromaticité, sont des outils de classification et de conception plus que des déductions. Qu'on parle de réduction ou d'autonomie, la chimie montre comment une science peut reposer sur une autre sans s'y dissoudre."
   ],
   textes:[
    {p:2,t:"Dirac : les lois physiques nécessaires pour « the whole of chemistry are thus completely known ».",ref:"P. A. M. Dirac, Proc. R. Soc. A 123 (1929), p. 714",url:'https://doi.org/10.1098/rspa.1929.0094'},
    {p:2,t:"Trois ans seulement après la naissance de la mécanique quantique, Dirac fait sa célèbre déclaration, alors qu'aucune application moléculaire précise n'existe encore.",ref:"C. A. Coulson, Pure and Applied Chemistry (1976)",url:'https://joomla.iupac.org/publications/pac/1976/pdf/4701x0041.pdf'},
    {p:5,t:"La réduction de la chimie à la physique quantique a longtemps été présentée comme la question centrale de la philosophie de la chimie.",ref:"« Reframing the Reduction/Emergence Debate around Chemistry », PhilSci Archive",url:'https://philsci-archive.pitt.edu/25553/1/Reframing%20the%20Reduction_Emergence%20Debate%20around%20Chemistry%20Preprint.pdf'},
    {p:6,t:"R. G. Woolley, « Must a Molecule Have a Shape? », Journal of the American Chemical Society 100 (1978), p. 1073-1078.",ref:"Références citées dans Foundations of Chemistry (2017)",url:'https://link.springer.com/doi/10.1007/s10698-017-9284-5'},
    {p:7,t:"Scerri juge « plutôt extravagante » la conclusion de Hendry en faveur de l'émergence.",ref:"E. Scerri, « A Commentary on Robin Hendry's Views » (2024)",url:'https://philarchive.org/archive/SCEACO-5'}
   ],
   figs:['ch12-ladder','ch12-cost','ch12-shape','ch12-positions'],
   sim:'calcul',
   formules:[{f:'Ĥ Ψ = E Ψ',d:"L'équation de Schrödinger d'une molécule contient, en principe, toute sa chimie ; elle n'est résoluble exactement que pour les systèmes les plus simples."},{f:'Ψ(r₁, …, r_N) : 3N variables',d:"La fonction d'onde de N électrons dépend de 3N coordonnées : la difficulté croît exponentiellement avec N."},{f:'E[ρ]',d:"Théorie de la fonctionnelle de la densité (Hohenberg, Kohn, Sham) : l'énergie s'écrit en fonction de la densité électronique, qui ne dépend que de 3 variables."}],
   experiences:[
    {y:'1927',t:'Heitler et London',d:"La liaison de H₂ calculée.",ref:'Zeitschrift für Physik',url:'https://wucj.lab.westlake.edu.cn/Others/classic-literature-reading/Between_Accuracy_and_Manageability.pdf'},
    {y:'1929',t:'Dirac',d:"« Toute la chimie » est connue en principe.",ref:'Proc. R. Soc. A 123',url:'https://doi.org/10.1098/rspa.1929.0094'},
    {y:'1932',t:'Bachelard',d:"Le Pluralisme cohérent de la chimie moderne.",ref:'Vrin',url:'https://fr.wikipedia.org/wiki/Le_Pluralisme_coh%C3%A9rent_de_la_chimie_moderne'},
    {y:'1964',t:'Hohenberg et Kohn',d:"La fonctionnelle de la densité.",ref:'Physical Review',url:'https://www.nobelprize.org/prizes/chemistry/1998/summary/'},
    {y:'1978',t:'Woolley',d:"Une molécule doit-elle avoir une forme ?",ref:'JACS 100',url:'https://doi.org/10.1021/ja00472a009'},
    {y:'2013',t:'Karplus, Levitt, Warshel',d:"Les modèles multi-échelles.",ref:'Prix Nobel',url:'https://www.nobelprize.org/prizes/chemistry/2013/summary/'}
   ],
   debats:[
    {t:"La chimie est-elle ontologiquement réductible à la physique ?",statut:'probable',d:"La plupart des chimistes et philosophes admettent que les molécules ne sont faites que de noyaux et d'électrons obéissant à la physique. Quelques auteurs défendent une émergence forte, avec des causes propres au niveau chimique."},
    {t:"Les concepts chimiques se déduisent-ils de la mécanique quantique ?",statut:'debattu',d:"Liaison, structure moléculaire, aromaticité ou électronégativité n'ont pas de définition unique en mécanique quantique. Pour les uns, c'est une limite pratique ; pour les autres, le signe d'une autonomie conceptuelle."},
    {t:"Les ordinateurs quantiques révolutionneront-ils la chimie ?",statut:'speculatif',d:"La simulation de molécules est l'une de leurs applications les plus attendues. Les machines actuelles restent trop bruitées pour dépasser les méthodes classiques sur des problèmes chimiques utiles."}
   ],
   notions:[
    {t:'Réduction',d:"Relation par laquelle une théorie ou une science est expliquée, ou déduite, à partir d'une autre plus fondamentale."},
    {t:'Réduction ontologique',d:"Thèse selon laquelle les entités d'un niveau ne sont rien d'autre que celles du niveau inférieur."},
    {t:'Réduction épistémologique',d:"Thèse selon laquelle les lois et concepts d'une science se déduisent de ceux d'une autre."},
    {t:'Émergence',d:"Apparition, à un niveau d'organisation, de propriétés qui ne se laissent pas déduire du niveau inférieur."},
    {t:'Chimie quantique',d:"Application de la mécanique quantique au calcul des propriétés des atomes et des molécules."},
    {t:'Approximation de Born-Oppenheimer',d:"Traitement séparé des noyaux, lents, et des électrons, rapides ; elle donne sens à la notion de forme moléculaire."},
    {t:'Fonctionnelle de la densité',d:"Méthode de calcul fondée sur la densité électronique, la plus utilisée en chimie numérique."},
    {t:'Explosion combinatoire',d:"Croissance exponentielle de la complexité d'un calcul exact avec le nombre d'électrons."}
   ],
   auteurs:[
    {a:'Auguste Comte (1798-1857)',d:"Classification hiérarchique des sciences."},
    {a:'Paul Dirac (1902-1984)',d:"Déclaration de 1929 sur la chimie et la mécanique quantique."},
    {a:'Walter Kohn (1923-2016)',d:"Théorie de la fonctionnelle de la densité ; Nobel 1998."},
    {a:'Gaston Bachelard (1884-1962)',d:"Le Pluralisme cohérent de la chimie moderne (1932)."},
    {a:'Eric Scerri (né en 1953)',d:"Philosophe et historien de la chimie, spécialiste du tableau périodique et de la réduction."},
    {a:'Robin Hendry',d:"Philosophe de la chimie, défenseur d'une émergence de la structure moléculaire."}
   ],
   etrange:"Pour la mécanique quantique, une molécule isolée et parfaitement immobile n'aurait pas de forme définie, ni de « gauche » ou de « droite ». Pourtant, c'est par leur forme que les chimistes expliquent presque tout.",
   retenir:["Dirac (1929) : les lois de « toute la chimie » seraient connues ; seules les équations sont trop complexes.","La chimie quantique calcule les molécules par des méthodes approchées, de Heitler-London (1927) à la DFT (Nobel 1998).","La réduction ontologique est largement admise ; la réduction épistémologique des concepts chimiques est débattue.","La forme moléculaire et la chiralité posent des problèmes conceptuels à la mécanique quantique (Woolley, 1978).","Réduction ou émergence : la chimie illustre comment une science s'appuie sur une autre en gardant ses propres concepts."],
   quiz:[
    {q:"Qu'affirme Dirac en 1929 ?",c:["Que la chimie est inutile","Que les lois de toute la chimie sont connues, mais que les équations sont trop compliquées à résoudre","Que la mécanique quantique est fausse","Que la chimie ne peut pas être calculée"],r:1,e:"Il appelle à développer des méthodes approchées."},
    {q:"Pourquoi le calcul exact d'une molécule est-il si difficile ?",c:["Parce que les électrons sont invisibles","Parce que la complexité croît exponentiellement avec le nombre d'électrons","Parce que les ordinateurs sont lents par nature","Parce que les noyaux sont trop lourds"],r:1,e:"La fonction d'onde dépend de 3N coordonnées."},
    {q:"Quelle différence entre réduction ontologique et épistémologique ?",c:["Aucune","L'une porte sur ce que sont les choses, l'autre sur la déduction des théories et concepts","L'une est française, l'autre anglaise","L'une concerne la biologie, l'autre la chimie"],r:1,e:"On peut admettre la première sans la seconde."},
    {q:"Quelle question pose Woolley en 1978 ?",c:["Faut-il interdire les CFC ?","Une molécule doit-elle avoir une forme ?","Les atomes existent-ils ?","Le tableau périodique est-il complet ?"],r:1,e:"La forme apparaît quand on fige les noyaux ou que la molécule interagit avec son environnement."},
    {q:"Que récompense le Nobel 1998 de Kohn et Pople ?",c:["La synthèse de l'urée","Les méthodes de calcul de la chimie quantique","La découverte de l'ozone","Les quasi-cristaux"],r:1,e:"La DFT de Kohn et les méthodes de calcul de Pople sont devenues des outils quotidiens."},
    {q:"Pourquoi certains philosophes parlent-ils d'émergence en chimie ?",c:["Parce que les molécules sont vivantes","Parce que des propriétés comme la structure moléculaire semblent ne pas se déduire simplement de la physique","Parce que la chimie est plus ancienne que la physique","Parce que les chimistes refusent la mécanique quantique"],r:1,e:"La thèse est contestée, notamment par Scerri."}
   ],
   plus:[
    {k:'Article',t:'Quantum Mechanics of Many-Electron Systems',s:'P. A. M. Dirac, Proc. R. Soc. A (1929)',url:'https://doi.org/10.1098/rspa.1929.0094'},
    {k:'Article',t:'Must a Molecule Have a Shape?',s:'R. G. Woolley, JACS (1978)',url:'https://doi.org/10.1021/ja00472a009'},
    {k:'Livre',t:'Le Pluralisme cohérent de la chimie moderne',s:'G. Bachelard (1932)'},
    {k:'Encyclopédie',t:'Philosophy of Chemistry',s:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/chemistry/'},
    {k:'Lien',t:'Le quantique ; Les mathématiques',s:'Voir les modules 1 et 4'}
   ]}
  ]
});
