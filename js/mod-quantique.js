/* Module 1 · Physique quantique.
   Identifiants préfixés « qa » (uniques sur toute la plateforme).
   Statuts : etabli · probable · debattu · speculatif. */
window.MODULES = window.MODULES || [];
window.MODULES.push({
  id:'quantique', num:'1', ray:'fond', court:'Quantique', titre:'Physique quantique', sc:'#0B1B33', ac:'#2EE0CF', prep:'de Planck aux ordinateurs',
  couv:{kick:'Module 1 · Physique quantique', t1:'Avant la mesure,', t2:'où est la particule ?',
    lead:"De Planck aux ordinateurs quantiques : ce que la théorie la mieux vérifiée de la physique dit du réel, comment on le sait, et ce qui reste ouvert."},
  lead:"Le module suit l'histoire du problème : la naissance des quanta, les ondes de matière, le formalisme, l'intrication, puis les interprétations et les technologies. Chaque chapitre distingue ce qui est établi, probable, débattu ou spéculatif.",
  parts:{1:'Naissance des quanta',2:'Ondes de matière',3:'Le formalisme',4:"L'intrication",5:'Mesure et interprétations',6:'Technologies quantiques'},
  chapitres:[
  {id:'qa1',p:1,num:'1.1',titre:"Le corps noir et",titreAcc:"l'acte de désespoir de Planck",
   accroche:"À la fin du XIXᵉ siècle, aucune théorie ne parvient à décrire la lumière qu'émet un corps chauffé. Pour y arriver, Max Planck découpe l'énergie en petits paquets. Il y voit un artifice de calcul : c'est la naissance de la physique quantique.",
   chiffres:[{v:'1900',l:"Le 14 décembre, Planck justifie sa loi devant la Société allemande de physique"},{v:'6,626',u:'×10⁻³⁴ J·s',l:"La constante de Planck h, fixée exactement depuis 2019 pour définir le kilogramme"},{v:'2,725',u:'K',l:"Température du fond diffus cosmologique, le corps noir le plus parfait jamais mesuré"},{v:'500',u:'nm',l:"Longueur d'onde où culmine le rayonnement du Soleil, autour de 5 800 K"}],
   synthese:[
    "Tout corps chaud rayonne : une braise rougeoie, un filament de lampe blanchit, notre peau émet dans l'infrarouge. En 1859-1860, Gustav Kirchhoff montre que le rayonnement d'un corps idéal qui absorberait toute la lumière, un « corps noir », ne dépend que de sa température. Il existe donc une fonction universelle qui donne l'intensité émise à chaque longueur d'onde. En pratique, on l'approche avec une cavité fermée percée d'un petit trou.",
    "À la fin des années 1890, les physiciens de l'Institut impérial de physique et de technique de Berlin (Lummer, Pringsheim, Rubens, Kurlbaum) mesurent ce spectre avec une grande précision, en partie pour l'industrie de l'éclairage. On connaît des lois partielles : la puissance totale croît comme la puissance quatrième de la température (Stefan et Boltzmann), et le pic se déplace vers les courtes longueurs d'onde quand on chauffe (Wien, 1893). Mais la formule complète proposée par Wien en 1896 échoue dans l'infrarouge lointain.",
    "La physique classique fait pire. En répartissant l'énergie à parts égales entre toutes les ondes possibles dans la cavité, Rayleigh (1900) puis Jeans obtiennent une intensité qui grandit sans limite vers les courtes longueurs d'onde : l'énergie totale serait infinie. Paul Ehrenfest baptisera ce désastre « catastrophe ultraviolette » en 1911. Contrairement à un récit répandu, ce n'est pas lui qui a guidé Planck en 1900.",
    "En octobre 1900, Planck trouve par interpolation une formule qui reproduit toutes les mesures. Il cherche ensuite à la justifier. Le 14 décembre, il présente une dérivation qui reprend la méthode statistique de Boltzmann : pour compter les façons de répartir l'énergie entre des oscillateurs, il la découpe en éléments finis de taille ε = hν, proportionnelle à la fréquence. La constante h vient d'entrer en physique.",
    "Planck décrira plus tard ce pas comme « un acte de désespoir », pris parce qu'il fallait un résultat à tout prix. Il le considère alors comme une hypothèse formelle, et cherchera pendant des années à réconcilier ses quanta avec la physique classique. Les historiens discutent encore de ce qu'il croyait exactement en 1900.",
    "Ce sont d'autres, à commencer par Einstein en 1905, qui prennent les quanta au sérieux comme une propriété réelle de la nature. En 1911, le premier Conseil Solvay, à Bruxelles, réunit l'élite de la physique autour d'un seul thème : le rayonnement et les quanta. La rupture est désormais reconnue.",
    "La loi de Planck contient les autres comme cas limites : elle redonne la formule de Rayleigh-Jeans aux grandes longueurs d'onde et celle de Wien aux courtes. Planck en tire aussi des valeurs précises de h et de la constante de Boltzmann k. Depuis 2019, la valeur de h est fixée exactement dans le Système international, et c'est elle qui définit le kilogramme.",
    "Le plus beau corps noir est l'univers lui-même. En 1990, l'instrument FIRAS du satellite COBE mesure le fond diffus cosmologique, la lumière émise quand l'univers avait environ 380 000 ans. Son spectre suit la loi de Planck avec une précision remarquable, pour une température d'environ 2,725 K. Ce résultat vaut le prix Nobel 2006 à John Mather et George Smoot."
   ],
   textes:[
    {p:4,t:"Planck qualifie après coup son hypothèse d'« act of desperation » (« acte de désespoir »).",ref:"Lettre de M. Planck à R. W. Wood, 7 octobre 1931 ; citée par M. Robotti et M. Badino, Annals of Science (2001)",url:'https://fisica.unipv.it/percorsi/pdf/robotti-badino.pdf'},
    {p:3,t:"Le 14 décembre 1900, Planck communique la dérivation de sa formule ; cette date est souvent tenue pour l'acte de naissance de la théorie quantique.",ref:"D. Giulini et N. Straumann, « …I didn't reflect much on what I was doing… », arXiv:quant-ph/0010008 (2000)",url:'https://arxiv.org/abs/quant-ph/0010008'},
    {p:1,t:"Planck se tourne vers le rayonnement du corps noir en 1897 ; la loi recherchée doit être indépendante du matériau et ne dépendre que de constantes universelles.",ref:"Société Max-Planck, « Energy in packets – What did Planck discover? »",url:'https://www.mpg.de/19252749/what-did-max-planck-discover'},
    {p:5,t:"Pour Planck, pendant dix ans, rien en physique ne l'a autant stimulé que les quanta d'action (lettre à Nernst, 1910).",ref:"M. J. Klein, « Thermodynamics and quanta in Planck's work », Physics Today 19, 23 (1966)",url:'https://physicstoday.aip.org/features/thermodynamics-and-quanta-in-plancks-work'},
    {p:7,t:"Le spectre du fond diffus cosmologique mesuré par COBE suit la loi de Planck ; prix Nobel 2006 à Mather et Smoot.",ref:"Nobel Prize in Physics 2006, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/2006/summary/'}
   ],
   figs:['qa1-curves','qa1-cavity','qa1-steps','qa1-wien'],
   sim:'corpsnoir',
   formules:[{f:'E = hν',d:"Énergie d'un quantum : proportionnelle à la fréquence ν. h ≈ 6,626 × 10⁻³⁴ J·s. Un quantum de lumière verte transporte environ 4 × 10⁻¹⁹ J."},{f:'λmax · T ≈ 2,898 mm·K',d:"Loi de déplacement de Wien : plus un corps est chaud, plus son pic d'émission se déplace vers les courtes longueurs d'onde."}],
   experiences:[
    {y:'1859-1860',t:'Kirchhoff et le corps noir',d:"Le rayonnement d'un absorbeur parfait ne dépend que de la température : une fonction universelle à trouver.",ref:'Kirchhoff, Annalen der Physik (1860)'},
    {y:'1893-1896',t:'Wien',d:"Loi de déplacement du pic, puis formule complète, juste aux courtes longueurs d'onde.",ref:'Nobel de physique 1911',url:'https://www.nobelprize.org/prizes/physics/1911/summary/'},
    {y:'1899-1900',t:'Les mesures de Berlin',d:"Lummer, Pringsheim, Rubens et Kurlbaum montrent que la formule de Wien échoue dans l'infrarouge lointain.",ref:'Société Max-Planck',url:'https://www.mpg.de/19252749/what-did-max-planck-discover'},
    {y:'1900',t:'Planck',d:"19 octobre : la formule ; 14 décembre : sa justification par des éléments d'énergie hν.",ref:'Verhandlungen der DPG 2 (1900)',url:'https://arxiv.org/abs/quant-ph/0010008'},
    {y:'1990',t:'COBE / FIRAS',d:"Le fond diffus cosmologique suit un spectre de corps noir à environ 2,725 K.",ref:'Nobel de physique 2006',url:'https://www.nobelprize.org/prizes/physics/2006/summary/'}
   ],
   debats:[
    {t:'Planck croyait-il aux quanta en 1900 ?',statut:'debattu',d:"Pour Thomas Kuhn (1978), Planck n'introduit pas de vraie discontinuité en 1900 : il ne l'accepte que vers 1906-1908, sous l'influence d'Einstein et d'Ehrenfest. D'autres historiens lisent les textes de 1900 autrement. Le débat porte sur ce que signifiait « découper l'énergie » dans son calcul."},
    {t:'La catastrophe ultraviolette a-t-elle déclenché la révolution ?',statut:'etabli',d:"Non. Le terme date de 1911, et Planck ne raisonnait pas à partir de la formule de Rayleigh-Jeans. Le récit scolaire qui relie les deux est une reconstruction a posteriori."},
    {t:'Les quanta : artifice de calcul ou réalité ?',statut:'etabli',d:"Ce qui passait pour un artifice est devenu un fait central : effet photoélectrique, spectres atomiques, capacité calorifique des solides. La question a changé de forme : ce qui est quantifié, ce sont les échanges d'énergie et les états liés."}
   ],
   notions:[
    {t:'Corps noir',d:"Objet idéal qui absorbe tout rayonnement ; son émission ne dépend que de sa température."},
    {t:'Spectre',d:"Répartition de l'intensité lumineuse selon la longueur d'onde ou la fréquence."},
    {t:'Quantum d\'énergie',d:"Paquet indivisible d'énergie hν échangé par un oscillateur de fréquence ν."},
    {t:'Constante de Planck',d:"h ≈ 6,626 × 10⁻³⁴ J·s, l'échelle à laquelle la nature devient « granuleuse »."},
    {t:'Catastrophe ultraviolette',d:"Prédiction classique absurde d'une énergie infinie aux courtes longueurs d'onde (terme d'Ehrenfest, 1911)."},
    {t:'Loi de Wien',d:"Le pic d'émission est inversement proportionnel à la température : λmax·T ≈ 2,898 mm·K."},
    {t:'Équipartition',d:"Principe classique qui attribue la même énergie moyenne à chaque mode ; il échoue pour le rayonnement."}
   ],
   auteurs:[
    {a:'Max Planck (1858-1947)',d:"Introduit les éléments d'énergie hν en 1900 ; Nobel 1918."},
    {a:'Gustav Kirchhoff (1824-1887)',d:"Pose le problème du corps noir et fonde l'analyse spectrale avec Bunsen."},
    {a:'Wilhelm Wien (1864-1928)',d:"Loi de déplacement et première formule du spectre ; Nobel 1911."},
    {a:'Lord Rayleigh (1842-1919)',d:"Formule classique du rayonnement aux grandes longueurs d'onde (1900)."},
    {a:'Paul Ehrenfest (1880-1933)',d:"Nomme la « catastrophe ultraviolette » et clarifie le rôle des quanta."},
    {a:'John Mather et George Smoot',d:"Mesurent avec COBE le spectre de corps noir du fond cosmologique ; Nobel 2006."}
   ],
   etrange:"Planck lui-même a longtemps résisté à sa propre découverte. Il a passé plus d'une décennie à chercher comment faire rentrer h dans la physique classique, et il s'est montré sceptique envers les quanta de lumière d'Einstein.",
   retenir:["Le spectre du corps noir ne dépend que de la température : c'est un problème universel.","La physique classique prédit une énergie infinie aux courtes longueurs d'onde.","Planck obtient la bonne loi en découpant l'énergie en éléments hν, qu'il voit d'abord comme un artifice.","La loi de Planck décrit aujourd'hui aussi bien les étoiles que le fond diffus cosmologique."],
   quiz:[
    {q:"Qu'est-ce qui rend le problème du corps noir si important pour les physiciens de 1900 ?",c:["Son spectre ne dépend que de la température : c'est une loi universelle","Il permet de fabriquer des lampes plus brillantes","Il prouve l'existence des atomes","Il mesure la vitesse de la lumière"],r:0,e:"Kirchhoff a montré que le spectre d'un corps noir est indépendant du matériau : trouver cette fonction, c'est toucher à une loi fondamentale."},
    {q:"Que prédit la physique classique (Rayleigh-Jeans) aux courtes longueurs d'onde ?",c:["Une intensité nulle","Une intensité qui croît sans limite","Un pic unique à 500 nm","Une intensité constante"],r:1,e:"En attribuant la même énergie à chaque mode, il y a de plus en plus de modes aux courtes longueurs d'onde : l'énergie totale diverge."},
    {q:"Quelle hypothèse Planck introduit-il le 14 décembre 1900 ?",c:["La lumière est faite de photons","L'énergie des oscillateurs se découpe en éléments ε = hν","L'électron tourne sur des orbites","La vitesse de la lumière est constante"],r:1,e:"Planck quantifie l'énergie des oscillateurs de la cavité, sans encore parler de quanta de lumière : c'est Einstein qui franchira ce pas en 1905."},
    {q:"Un corps passe de 3 000 K à 6 000 K. Son pic d'émission…",c:["reste à la même longueur d'onde","se déplace vers une longueur d'onde deux fois plus courte","se déplace vers une longueur d'onde deux fois plus longue","disparaît"],r:1,e:"Loi de Wien : λmax·T est constant. Doubler T divise λmax par deux."},
    {q:"Pourquoi le fond diffus cosmologique est-il un résultat marquant pour la loi de Planck ?",c:["Il est plus chaud que le Soleil","Son spectre suit la loi de Planck avec une précision remarquable","Il a été découvert par Planck","Il prouve que h varie dans le temps"],r:1,e:"COBE a mesuré un spectre de corps noir quasi parfait à environ 2,725 K : la loi de 1900 décrit la lumière la plus ancienne de l'univers."}
   ],
   plus:[
    {k:'Histoire',t:'What did Max Planck discover?',s:'Société Max-Planck',url:'https://www.mpg.de/19252749/what-did-max-planck-discover'},
    {k:'Article',t:'Comment Planck a trouvé sa formule',s:'Giulini et Straumann, arXiv (2000)',url:'https://arxiv.org/abs/quant-ph/0010008'},
    {k:'Article',t:'Thermodynamics and quanta in Planck\'s work',s:'M. J. Klein, Physics Today (1966)',url:'https://physicstoday.aip.org/features/thermodynamics-and-quanta-in-plancks-work'},
    {k:'Livre',t:'Black-Body Theory and the Quantum Discontinuity',s:'T. S. Kuhn, 1978 : la thèse contestée sur Planck'},
    {k:'Question ouverte',t:"Pourquoi l'énergie s'échange-t-elle par paquets ?",s:'La réponse moderne passe par la quantification des champs'}
   ]},

  {id:'qa2',p:1,num:'1.2',titre:'La lumière',titreAcc:'en grains',
   accroche:"Éclairée par une lumière bleue, une plaque de métal libère des électrons. Éclairée en rouge, rien, même très fort. En 1905, Einstein ose une explication que presque personne n'accepte : la lumière s'échange par grains.",
   chiffres:[{v:'1905',l:"Einstein propose les « quanta de lumière » dans les Annalen der Physik"},{v:'1916',l:"Millikan confirme l'équation d'Einstein, tout en rejetant son interprétation"},{v:'1923',l:"Compton : les rayons X rebondissent sur les électrons comme des billes"},{v:'1986',l:"À Orsay, un photon unique n'est détecté qu'une seule fois"}],
   synthese:[
    "En 1887, Heinrich Hertz remarque qu'une étincelle jaillit plus facilement entre deux électrodes éclairées par de l'ultraviolet. Philipp Lenard montre ensuite (1902) que la lumière arrache des électrons au métal, et il fait une observation déroutante : l'énergie des électrons ne dépend pas de l'intensité de la lumière, mais de sa couleur. En dessous d'une certaine fréquence, aucun électron ne sort, quelle que soit la puissance de la lampe.",
    "Pour la théorie ondulatoire, c'est incompréhensible. Une onde plus intense transporte plus d'énergie : elle devrait arracher des électrons plus rapides, et finir par en arracher à n'importe quelle fréquence, en laissant au métal le temps d'accumuler l'énergie.",
    "En mars 1905, Albert Einstein, employé au bureau des brevets de Berne, publie un article qu'il qualifie lui-même de « point de vue heuristique ». Son argument principal vient de la thermodynamique : dans certaines conditions, l'entropie du rayonnement se comporte comme celle d'un gaz de particules. Il en conclut que la lumière s'échange par quanta d'énergie hν. L'effet photoélectrique devient une conséquence simple : un quantum donne toute son énergie à un électron, qui en dépense une partie W pour sortir du métal.",
    "L'hypothèse est accueillie très froidement. Planck, qui a pourtant introduit h, la juge excessive. En 1913, lorsqu'ils recommandent Einstein à l'Académie de Prusse, ses soutiens présentent encore les quanta de lumière comme une spéculation qu'on peut lui pardonner.",
    "Robert Millikan entreprend de vérifier l'équation d'Einstein, convaincu qu'elle est fausse. En 1916, ses mesures soigneuses la confirment : l'énergie des électrons croît en ligne droite avec la fréquence, et la pente donne une valeur précise de h. Millikan continue pourtant de refuser l'idée de grains de lumière.",
    "Le prix Nobel attribué à Einstein en 1922, au titre de 1921, récompense « ses services à la physique théorique, et spécialement sa découverte de la loi de l'effet photoélectrique ». Le comité récompense la loi, sans se prononcer sur les quanta de lumière.",
    "Le tournant vient en 1923. Arthur Compton envoie des rayons X sur des électrons et constate que la lumière diffusée a une longueur d'onde plus grande, d'autant plus que l'angle est grand. Le calcul est celui d'une collision entre deux billes, où la lumière porte une impulsion h/λ. Une tentative de Bohr, Kramers et Slater (1924) pour sauver une lumière purement ondulatoire est réfutée dès 1925 par des expériences de coïncidence. En 1926, le chimiste Gilbert Lewis popularise le mot « photon ».",
    "Un point subtil demeure : l'effet photoélectrique, à lui seul, ne prouve pas les photons. Dès 1927, puis en 1969 avec Willis Lamb et Marlan Scully, on montre qu'une lumière classique agissant sur des électrons quantiques reproduit l'essentiel de l'effet. La preuve directe vient en 1986 à Orsay : Philippe Grangier, Gérard Roger et Alain Aspect envoient des photons uniques sur une lame semi-réfléchissante, et un seul des deux détecteurs se déclenche à chaque fois. Aucune onde classique ne produit cette anticorrélation."
   ],
   textes:[
    {p:2,t:"Article du 17 mars 1905 sur un « point de vue heuristique » concernant la production et la transformation de la lumière.",ref:"A. Einstein, Annalen der Physik 17, 132 (1905)"},
    {p:5,t:"Motivation du prix : « for his services to Theoretical Physics, and especially for his discovery of the law of the photoelectric effect ». Prix 1921 remis en 1922.",ref:"Nobel Prize in Physics 1921, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/1921/summary/'},
    {p:4,t:"Millikan vérifie l'équation photoélectrique et mesure h.",ref:"R. A. Millikan, Physical Review 7, 355 (1916)"},
    {p:6,t:"Diffusion des rayons X par les électrons : décalage de longueur d'onde selon l'angle.",ref:"A. H. Compton, Physical Review 21, 483 (1923)"},
    {p:7,t:"Lamb et Scully décrivent l'effet photoélectrique avec un champ classique agissant sur des électrons quantifiés.",ref:"W. E. Lamb et M. O. Scully, « The photoelectric effect without photons » (1969), NASA NTRS",url:'https://ntrs.nasa.gov/citations/19690054849'},
    {p:7,t:"Un photon unique sur une lame séparatrice : forte anticorrélation des détections, incompatible avec toute onde classique.",ref:"P. Grangier, G. Roger, A. Aspect, Europhysics Letters 1, 173 (1986)",url:'https://doi.org/10.1209/0295-5075/1/4/004'}
   ],
   figs:['qa2-cell','qa2-line','qa2-compton','qa2-split'],
   sim:'photo',
   formules:[{f:'E = hν − W',d:"Équation d'Einstein : E, l'énergie maximale de l'électron éjecté, égale l'énergie du photon moins le travail d'extraction W du métal. En dessous de la fréquence seuil W/h, rien ne sort."},{f:'Δλ = (h / mc)(1 − cos θ)',d:"Effet Compton : allongement de la longueur d'onde d'un photon diffusé d'un angle θ par un électron de masse m. h/mc ≈ 2,43 pm."}],
   experiences:[
    {y:'1887',t:'Hertz',d:"L'ultraviolet facilite les étincelles : premier signe de l'effet photoélectrique.",ref:'Annalen der Physik (1887)'},
    {y:'1902',t:'Lenard',d:"L'énergie des électrons dépend de la fréquence, pas de l'intensité.",ref:'Nobel de physique 1905',url:'https://www.nobelprize.org/prizes/physics/1905/summary/'},
    {y:'1916',t:'Millikan',d:"L'équation d'Einstein est vérifiée ; la pente donne h.",ref:'Phys. Rev. 7, 355'},
    {y:'1923',t:'Compton',d:"Les rayons X diffusés changent de longueur d'onde comme dans une collision.",ref:'Phys. Rev. 21, 483 ; Nobel 1927',url:'https://www.nobelprize.org/prizes/physics/1927/summary/'},
    {y:'1986',t:'Orsay',d:"Un photon unique n'est détecté qu'une fois après une lame séparatrice.",ref:'Europhys. Lett. 1, 173',url:'https://doi.org/10.1209/0295-5075/1/4/004'}
   ],
   debats:[
    {t:"L'effet photoélectrique prouve-t-il les photons ?",statut:'etabli',d:"Pas à lui seul : une lumière classique agissant sur une matière quantique en rend compte pour l'essentiel. Les preuves directes de la granularité de la lumière sont l'effet Compton et surtout les expériences d'anticorrélation à photon unique."},
    {t:"Un photon est-il une petite bille ?",statut:'etabli',d:"En théorie quantique des champs, un photon est une excitation d'un mode du champ électromagnétique. Il n'a pas de position au sens habituel ; l'image de la bille de lumière est une commodité qui marche pour les échanges d'énergie et d'impulsion."},
    {t:"Bohr pouvait-il se passer des photons ?",statut:'etabli',d:"En 1924, Bohr, Kramers et Slater proposent une théorie où l'énergie n'est conservée qu'en moyenne, pour garder une lumière ondulatoire. Les expériences de Bothe et Geiger, et de Compton et Simon, montrent en 1925 que la conservation vaut événement par événement."}
   ],
   notions:[
    {t:'Effet photoélectrique',d:"Émission d'électrons par un matériau éclairé, à partir d'une fréquence seuil."},
    {t:'Photon',d:"Quantum du champ électromagnétique, d'énergie hν et d'impulsion h/λ."},
    {t:"Travail d'extraction",d:"Énergie minimale W pour arracher un électron à un métal, de l'ordre de quelques électronvolts."},
    {t:'Fréquence seuil',d:"ν₀ = W/h : en dessous, aucun électron n'est émis, quelle que soit l'intensité."},
    {t:'Effet Compton',d:"Allongement de la longueur d'onde d'un photon diffusé par un électron."},
    {t:'Anticorrélation',d:"Un photon unique ne déclenche qu'un seul des deux détecteurs placés après une lame séparatrice."},
    {t:'Électronvolt',d:"Unité d'énergie : 1 eV ≈ 1,602 × 10⁻¹⁹ J. Un photon de 500 nm porte environ 2,5 eV."}
   ],
   auteurs:[
    {a:'Albert Einstein (1879-1955)',d:"Propose les quanta de lumière (1905) ; Nobel 1921 pour la loi de l'effet photoélectrique."},
    {a:'Heinrich Hertz (1857-1894)',d:"Découvre l'effet en 1887 en étudiant les ondes électromagnétiques."},
    {a:'Philipp Lenard (1862-1947)',d:"Caractérise l'effet photoélectrique ; Nobel 1905."},
    {a:'Robert Millikan (1868-1953)',d:"Vérifie l'équation d'Einstein et mesure h (1916) ; Nobel 1923."},
    {a:'Arthur Compton (1892-1962)',d:"Montre que la lumière porte une impulsion (1923) ; Nobel 1927."},
    {a:'Alain Aspect',d:"Avec Grangier et Roger, démontre l'anticorrélation à photon unique (1986) ; Nobel 2022."}
   ],
   etrange:"Millikan a passé une dizaine d'années à vouloir réfuter Einstein. Ses mesures sont devenues l'une des meilleures confirmations de l'équation, et lui ont valu son propre prix Nobel.",
   retenir:["L'énergie des électrons éjectés dépend de la fréquence de la lumière, pas de son intensité.","Einstein l'explique en 1905 par des quanta d'énergie hν : E = hν − W.","L'idée reste rejetée jusqu'à l'effet Compton (1923), qui montre que la lumière porte une impulsion.","La preuve directe du photon unique date de 1986 : un photon n'est détecté qu'une fois."],
   quiz:[
    {q:"On éclaire un métal en rouge, très fort, et aucun électron ne sort. Que faut-il changer ?",c:["Augmenter encore l'intensité","Prendre une lumière de fréquence plus élevée, plus bleue","Attendre plus longtemps","Refroidir la lampe"],r:1,e:"Seule la fréquence compte pour franchir le seuil : chaque photon doit apporter au moins l'énergie W."},
    {q:"Que change l'intensité de la lumière, au-dessus du seuil ?",c:["L'énergie de chaque électron","Le nombre d'électrons éjectés","La couleur des électrons","Le travail d'extraction du métal"],r:1,e:"Plus d'intensité, c'est plus de photons, donc plus d'électrons, mais chacun garde la même énergie maximale."},
    {q:"Que récompense exactement le Nobel d'Einstein ?",c:["La relativité restreinte","Les quanta de lumière","La loi de l'effet photoélectrique et ses services à la physique théorique","La relation E = mc²"],r:2,e:"La motivation officielle mentionne la loi de l'effet photoélectrique, pas l'hypothèse des quanta de lumière, encore discutée."},
    {q:"Pourquoi l'effet Compton a-t-il davantage convaincu que l'effet photoélectrique ?",c:["Il est plus facile à mesurer","Il montre que la lumière porte une impulsion, comme dans une collision de particules","Il fonctionne avec la lumière visible","Il a été découvert par Einstein"],r:1,e:"Le décalage de longueur d'onde selon l'angle s'explique par une collision où le photon a une impulsion h/λ."},
    {q:"Que montre l'expérience d'Orsay de 1986 ?",c:["Que la lumière est seulement une onde","Qu'un photon unique ne déclenche qu'un des deux détecteurs après une lame séparatrice","Que les photons ont une masse","Que l'effet photoélectrique n'existe pas"],r:1,e:"Cette anticorrélation est impossible pour une onde classique, qui se partagerait entre les deux voies."}
   ],
   plus:[
    {k:'Nobel',t:'Le prix Nobel 1921 d\'Einstein',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1921/summary/'},
    {k:'Article',t:'Grangier, Roger et Aspect, 1986',s:'Europhysics Letters',url:'https://doi.org/10.1209/0295-5075/1/4/004'},
    {k:'Débat',t:'The photoelectric effect without photons',s:'Lamb et Scully, 1969',url:'https://ntrs.nasa.gov/citations/19690054849'},
    {k:'Lien',t:'Les photons interfèrent aussi',s:'Voir le chapitre 2.2, les fentes de Young'},
    {k:'Question ouverte',t:"Qu'est-ce qu'un photon, exactement ?",s:'Excitation d\'un champ, sans position au sens classique'}
   ]},

  {id:'qa3',p:1,num:'1.3',titre:"L'atome de Bohr",titreAcc:'et ses raies',
   accroche:"Chaque élément émet une lumière faite de quelques couleurs précises, comme un code-barres. En 1913, Niels Bohr explique celui de l'hydrogène avec un modèle à moitié classique, à moitié quantique. Faux dans le détail, il ouvre la voie à toute la physique atomique.",
   chiffres:[{v:'656,3',u:'nm',l:"La raie rouge Hα de l'hydrogène, la plus brillante de la série de Balmer"},{v:'13,6',u:'eV',l:"Énergie qu'il faut pour arracher l'électron d'un atome d'hydrogène"},{v:'52,9',u:'pm',l:"Le rayon de Bohr, taille typique de l'atome d'hydrogène"},{v:'4,9',u:'eV',l:"Paquet d'énergie que perdent les électrons dans la vapeur de mercure (Franck et Hertz, 1914)"}],
   synthese:[
    "Au milieu du XIXᵉ siècle, Gustav Kirchhoff et Robert Bunsen découvrent que chaque élément chauffé émet une lumière faite de raies fines, à des longueurs d'onde qui lui sont propres. La spectroscopie devient un outil d'identification puissant : elle révèle de nouveaux éléments et la composition du Soleil. Mais personne ne sait pourquoi les raies sont là.",
    "En 1885, Johann Balmer, professeur dans un lycée de jeunes filles à Bâle, trouve une formule qui reproduit les quatre raies visibles de l'hydrogène. Johannes Rydberg la généralise peu après : l'inverse de la longueur d'onde s'écrit comme une différence de deux termes en 1/n². La formule est exacte, et totalement mystérieuse.",
    "En 1911, Ernest Rutherford interprète les expériences de Geiger et Marsden : des particules alpha rebondissent parfois presque en arrière sur une feuille d'or. L'atome contient donc un noyau minuscule et dense, autour duquel tournent les électrons. Mais selon l'électromagnétisme classique, un électron en orbite rayonne de l'énergie et devrait tomber sur le noyau en une fraction de nanoseconde, en émettant un spectre continu. La matière ne devrait pas être stable.",
    "En 1913, le jeune Niels Bohr publie dans le Philosophical Magazine une trilogie qui tranche par des postulats. L'électron ne peut occuper que certaines orbites, dites stationnaires, où il ne rayonne pas ; son moment cinétique y vaut un multiple entier de ħ. La lumière est émise ou absorbée seulement quand l'électron saute d'une orbite à une autre, sous la forme d'un quantum d'énergie égale à la différence des deux niveaux.",
    "Le succès est spectaculaire. À partir de la charge et de la masse de l'électron et de la constante de Planck, Bohr calcule la constante de Rydberg et retrouve la formule de Balmer. Les niveaux d'énergie de l'hydrogène valent −13,6 eV divisé par n². Le modèle rend compte des séries de Lyman dans l'ultraviolet et de Paschen dans l'infrarouge, et Bohr attribue correctement certaines raies mystérieuses à l'hélium ionisé.",
    "En 1914, James Franck et Gustav Hertz envoient des électrons à travers de la vapeur de mercure : ils perdent leur énergie par paquets de 4,9 eV, et le mercure émet alors une raie ultraviolette correspondante. Les niveaux d'énergie discrets sont confirmés directement. Franck et Hertz reçoivent le prix Nobel en 1925, Bohr en 1922.",
    "Le modèle est pourtant un hybride bancal : il mélange des orbites classiques et des règles de quantification posées à la main. Il échoue pour l'hélium, à deux électrons, ne prédit pas l'intensité des raies, et bute sur certains effets magnétiques. Sommerfeld l'améliore en 1916 avec des orbites elliptiques et la relativité. Bohr formule le principe de correspondance : pour les grands nombres quantiques, les résultats doivent rejoindre la physique classique.",
    "En 1925 et 1926, la mécanique quantique de Heisenberg et Schrödinger remplace les orbites par des fonctions d'onde, sans trajectoire. Les niveaux d'énergie de Bohr survivent pourtant tels quels pour l'hydrogène, et le rayon de Bohr reste la taille typique de l'atome. Le modèle de 1913 demeure enseigné partout : un cas d'école de modèle faux et pourtant fécond."
   ],
   textes:[
    {p:3,t:"Trilogie « On the constitution of atoms and molecules » : orbites stationnaires et sauts entre niveaux.",ref:"N. Bohr, Philosophical Magazine 26, 1, 476 et 857 (1913)"},
    {p:1,t:"Formule empirique des raies visibles de l'hydrogène.",ref:"J. J. Balmer, Annalen der Physik 25, 80 (1885)"},
    {p:2,t:"Le noyau atomique, à partir de la diffusion des particules alpha.",ref:"E. Rutherford, Philosophical Magazine 21, 669 (1911)"},
    {p:5,t:"Pertes d'énergie par paquets de 4,9 eV dans la vapeur de mercure ; Nobel 1925.",ref:"J. Franck et G. Hertz, Verh. Dtsch. Phys. Ges. 16, 457 (1914)",url:'https://www.nobelprize.org/prizes/physics/1925/summary/'},
    {p:7,t:"Bohr reçoit le Nobel 1922 pour ses travaux sur la structure des atomes et le rayonnement qu'ils émettent.",ref:"Nobel Prize in Physics 1922, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/1922/summary/'}
   ],
   figs:['qa3-lines','qa3-levels','qa3-models','qa3-fall'],
   sim:'bohr',
   formules:[{f:'E(n) = −13,6 eV / n²',d:"Niveaux d'énergie de l'hydrogène. n = 1 est l'état fondamental ; au-delà de E = 0, l'électron est libre."},{f:'1/λ = R (1/n₁² − 1/n₂²)',d:"Formule de Rydberg : longueur d'onde du photon émis quand l'électron passe du niveau n₂ au niveau n₁. R ≈ 1,097 × 10⁷ m⁻¹."}],
   experiences:[
    {y:'1859',t:'Kirchhoff et Bunsen',d:"Chaque élément a son spectre de raies : naissance de l'analyse spectrale.",ref:'Annalen der Physik (1860)'},
    {y:'1885',t:'Balmer',d:"Une formule exacte pour les raies visibles de l'hydrogène, sans explication.",ref:'Ann. Phys. 25, 80'},
    {y:'1909-1911',t:'Geiger, Marsden, Rutherford',d:"Des particules alpha rebondissent : l'atome a un noyau.",ref:'Phil. Mag. 21, 669'},
    {y:'1913',t:'Bohr',d:"Orbites stationnaires et sauts quantiques ; la constante de Rydberg est calculée.",ref:'Phil. Mag. 26'},
    {y:'1914',t:'Franck et Hertz',d:"Les électrons perdent leur énergie par paquets de 4,9 eV dans le mercure.",ref:'Nobel 1925',url:'https://www.nobelprize.org/prizes/physics/1925/summary/'}
   ],
   debats:[
    {t:'Les orbites de Bohr existent-elles ?',statut:'etabli',d:"Non. La mécanique quantique ne connaît pas de trajectoire pour l'électron, seulement des probabilités de présence. Les niveaux d'énergie, eux, sont bien réels et mesurés avec une précision extrême."},
    {t:'Un modèle faux peut-il être scientifiquement fécond ?',statut:'debattu',d:"Pour une lecture réaliste, le modèle de Bohr était une approximation partiellement vraie (les niveaux). Pour une lecture instrumentaliste, un modèle se juge à ce qu'il permet de prédire, non à sa vérité. Le cas de Bohr nourrit ce débat de philosophie des sciences."},
    {t:'Les sauts quantiques sont-ils instantanés ?',statut:'etabli',d:"Chez Bohr, le saut est brutal et inexplicable. En 2019, une expérience sur un circuit supraconducteur a montré qu'un saut peut être anticipé, suivi pendant son déroulement et même inversé : il a une durée et une dynamique."}
   ],
   notions:[
    {t:'Raie spectrale',d:"Longueur d'onde précise émise ou absorbée par un atome ; l'ensemble forme son « code-barres »."},
    {t:'Orbite stationnaire',d:"Dans le modèle de Bohr, orbite permise où l'électron ne rayonne pas."},
    {t:"Niveau d'énergie",d:"Valeur d'énergie permise pour un électron lié ; pour l'hydrogène, −13,6 eV/n²."},
    {t:'Saut quantique',d:"Passage d'un niveau à un autre, accompagné de l'émission ou de l'absorption d'un photon."},
    {t:'Constante de Rydberg',d:"R ≈ 1,097 × 10⁷ m⁻¹, calculée par Bohr à partir de constantes fondamentales."},
    {t:'Principe de correspondance',d:"Pour les grands nombres quantiques, la physique quantique doit rejoindre la physique classique."},
    {t:'Rayon de Bohr',d:"a₀ ≈ 52,9 pm, rayon de la première orbite et taille typique de l'atome d'hydrogène."}
   ],
   auteurs:[
    {a:'Niels Bohr (1885-1962)',d:"Modèle quantique de l'atome (1913) ; Nobel 1922."},
    {a:'Johann Balmer (1825-1898)',d:"Trouve en 1885 la formule des raies visibles de l'hydrogène."},
    {a:'Johannes Rydberg (1854-1919)',d:"Généralise la formule de Balmer ; sa constante porte son nom."},
    {a:'Ernest Rutherford (1871-1937)',d:"Découvre le noyau atomique (1911)."},
    {a:'James Franck et Gustav Hertz',d:"Confirment les niveaux discrets par collisions d'électrons (1914) ; Nobel 1925."},
    {a:'Arnold Sommerfeld (1868-1951)',d:"Étend le modèle avec des orbites elliptiques et la relativité (1916)."}
   ],
   etrange:"L'hélium a d'abord été découvert dans le Soleil, par une raie jaune inconnue observée lors de l'éclipse de 1868, avant d'être trouvé sur Terre en 1895. Son nom vient du grec hêlios, le Soleil.",
   retenir:["Chaque élément émet des raies précises ; Balmer et Rydberg en donnent la formule pour l'hydrogène, sans explication.","Un atome classique avec un noyau devrait s'effondrer en une fraction de nanoseconde.","Bohr postule des orbites stationnaires et des sauts : il retrouve les raies et la constante de Rydberg.","Les orbites ont disparu en 1926, mais les niveaux d'énergie et le rayon de Bohr sont restés."],
   quiz:[
    {q:"Quel problème le modèle planétaire de Rutherford pose-t-il à la physique classique ?",c:["Le noyau serait trop lourd","Un électron en orbite rayonne et devrait tomber sur le noyau","Les électrons iraient plus vite que la lumière","Il n'explique pas la masse de l'atome"],r:1,e:"Une charge accélérée rayonne : l'électron perdrait son énergie en spirale, en une fraction de nanoseconde."},
    {q:"Que se passe-t-il quand l'électron passe du niveau n = 3 au niveau n = 2 ?",c:["Il absorbe un photon","Il émet un photon rouge, la raie Hα à 656 nm","Il quitte l'atome","Rien de visible"],r:1,e:"La différence d'énergie, environ 1,9 eV, part sous forme d'un photon de 656 nm : la raie rouge de Balmer."},
    {q:"Quel est le grand succès quantitatif de Bohr en 1913 ?",c:["Prédire le spectre de l'hélium neutre","Calculer la constante de Rydberg à partir de e, m et h","Mesurer la taille du noyau","Expliquer le spin"],r:1,e:"Une constante mesurée par les spectroscopistes sortait d'un calcul théorique : un accord frappant."},
    {q:"Que montre l'expérience de Franck et Hertz ?",c:["Que l'électron est une onde","Que les atomes absorbent l'énergie par paquets précis","Que le noyau est positif","Que la lumière est faite de photons"],r:1,e:"Les électrons perdent 4,9 eV d'un coup dans le mercure : les niveaux d'énergie sont discrets."},
    {q:"Pourquoi enseigne-t-on encore le modèle de Bohr, alors qu'il est faux ?",c:["Par tradition uniquement","Parce que ses niveaux d'énergie et ses ordres de grandeur restent justes pour l'hydrogène","Parce qu'il est plus exact que Schrödinger","Parce qu'il explique tous les atomes"],r:1,e:"Les niveaux −13,6 eV/n² et le rayon de Bohr survivent dans la théorie moderne ; seules les orbites ont disparu."}
   ],
   plus:[
    {k:'Nobel',t:'Le prix Nobel de Bohr, 1922',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1922/summary/'},
    {k:'Nobel',t:'Franck et Hertz, 1925',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1925/summary/'},
    {k:'Article',t:'To catch and reverse a quantum jump mid-flight',s:'Minev et al., Nature 570 (2019)',url:'https://doi.org/10.1038/s41586-019-1287-z'},
    {k:'Lien',t:"Pourquoi l'atome a-t-il une taille ?",s:'Voir le chapitre 2.3, le principe d\'incertitude'},
    {k:'Question ouverte',t:'Que veut dire « expliquer » une formule exacte ?',s:'Balmer avait la loi, Bohr un mécanisme, Schrödinger une théorie'}
   ]},

  {id:'qa4',p:2,num:'2.1',titre:'La matière',titreAcc:'est aussi une onde',
   accroche:"En 1924, un jeune aristocrate parisien propose dans sa thèse que toute particule soit accompagnée d'une onde. L'idée paraît folle. Trois ans plus tard, des électrons se diffractent sur un cristal de nickel, et un microscope d'un genre nouveau devient possible.",
   chiffres:[{v:'1924',l:"Louis de Broglie soutient sa thèse « Recherches sur la théorie des quanta » à Paris"},{v:'1927',l:"Davisson et Germer, puis G. P. Thomson, observent la diffraction des électrons"},{v:'0,12',u:'nm',l:"Longueur d'onde d'un électron de 100 eV : la taille d'un atome"},{v:'10⁻³⁴',u:'m',l:"Longueur d'onde d'une balle de tennis lancée à 50 km/h : indétectable"}],
   synthese:[
    "Louis de Broglie a d'abord étudié l'histoire avant de se tourner vers la physique, dans le sillage de son frère Maurice, spécialiste des rayons X. En 1923, il publie plusieurs notes, puis soutient en novembre 1924 sa thèse, « Recherches sur la théorie des quanta ». Son raisonnement est une symétrie : si la lumière, connue comme onde, se comporte aussi comme un ensemble de grains (Einstein), alors la matière, connue comme grains, doit aussi se comporter comme une onde.",
    "Il associe à toute particule d'impulsion p une onde de longueur λ = h/p. Pour un électron d'énergie modeste, λ est de l'ordre d'un dixième de nanomètre ; pour un objet de la vie courante, elle est des milliards de milliards de fois plus petite qu'un noyau atomique.",
    "L'idée donne une explication élégante aux orbites de Bohr. Une orbite est permise quand un nombre entier de longueurs d'onde tient exactement sur sa circonférence : l'onde se referme sur elle-même, comme une corde vibrante. Cette condition redonne la règle de quantification que Bohr avait posée à la main.",
    "Le jury est perplexe. Paul Langevin envoie la thèse à Einstein, qui la juge importante et la mentionne dans ses propres travaux sur les gaz quantiques. Sans le soutien de ces deux figures, l'idée aurait pu passer inaperçue. C'est par Einstein qu'Erwin Schrödinger la découvre, et il en tirera son équation en 1926.",
    "La confirmation vient par hasard. Aux laboratoires de la Western Electric à New York, Clinton Davisson et Lester Germer étudient comment des électrons rebondissent sur du nickel. En 1925, un accident oxyde leur échantillon ; en le chauffant pour le nettoyer, ils le transforment sans le savoir en quelques gros cristaux. Les électrons repartent alors dans des directions privilégiées. Davisson n'apprend l'existence de l'hypothèse de de Broglie qu'en 1926, lors d'un congrès en Angleterre.",
    "En 1927, Davisson et Germer publient leurs mesures : des électrons de 54 eV produisent un pic de diffraction exactement là où l'onde de de Broglie le prévoit. La même année, George Paget Thomson, à Aberdeen, fait traverser des feuilles métalliques minces à des électrons rapides et obtient des anneaux de diffraction. Ironie de l'histoire : son père, J. J. Thomson, avait reçu le Nobel 1906 pour avoir établi que l'électron est une particule ; le fils partage celui de 1937 avec Davisson pour avoir montré qu'il est aussi une onde. De Broglie reçoit le sien en 1929.",
    "Parce que la longueur d'onde des électrons rapides est bien plus courte que celle de la lumière, on peut s'en servir pour voir beaucoup plus petit. Ernst Ruska construit le premier microscope électronique au début des années 1930 (Nobel 1986). Ses descendants montrent aujourd'hui les atomes, et la cryo-microscopie électronique révèle la forme des protéines, ce qui a valu le Nobel de chimie 2017 au Suisse Jacques Dubochet et à deux collègues.",
    "Reste à savoir ce qu'est cette onde. De Broglie imagine en 1927 une « onde pilote » qui guide une particule bien réelle ; critiquée au Conseil Solvay, il l'abandonne. David Bohm la reprend et la complète en 1952. La lecture qui s'impose est celle de Max Born : l'onde donne la probabilité de trouver la particule. Le débat sur sa nature exacte n'est pas clos."
   ],
   textes:[
    {p:3,t:"Sans l'intervention de Langevin et d'Einstein, qui en ont reconnu l'importance, la théorie de de Broglie manquait de tout appui expérimental direct.",ref:"Physics Today 27, 38 (1974), sur la naissance des ondes de matière",url:'https://aip.brightspotcdn.com/PTO.v27.i2.38_1.online.pdf'},
    {p:5,t:"« The Scattering of Electrons by a Single Crystal of Nickel ».",ref:"C. Davisson et L. H. Germer, Nature 119, 558 (1927)",url:'https://doi.org/10.1038/119558a0'},
    {p:4,t:"Dans sa conférence Nobel, Davisson reconnaît que l'histoire réelle doit plus au hasard qu'à la clairvoyance.",ref:"C. J. Davisson, conférence Nobel, 13 décembre 1937",url:'https://www.nobelprize.org/prizes/physics/1937/summary/'},
    {p:0,t:"Thèse « Recherches sur la théorie des quanta », Paris, 1924.",ref:"L. de Broglie, thèse de doctorat (1924) ; Nobel 1929",url:'https://www.nobelprize.org/prizes/physics/1929/summary/'},
    {p:6,t:"Ernst Ruska, Nobel 1986 pour la conception du premier microscope électronique.",ref:"Nobel Prize in Physics 1986, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/1986/summary/'}
   ],
   figs:['qa4-standing','qa4-dg','qa4-scale','qa4-thomson'],
   sim:'debroglie',
   formules:[{f:'λ = h / p = h / mv',d:"Relation de de Broglie : la longueur d'onde est inversement proportionnelle à l'impulsion. Plus l'objet est lourd ou rapide, plus son onde est courte."},{f:'n λ = 2π r',d:"Condition d'onde stationnaire : un nombre entier de longueurs d'onde tient sur l'orbite. Elle équivaut à la règle de Bohr L = nħ."}],
   experiences:[
    {y:'1924',t:'La thèse de de Broglie',d:"À toute particule est associée une onde de longueur h/p.",ref:'Nobel 1929',url:'https://www.nobelprize.org/prizes/physics/1929/summary/'},
    {y:'1925',t:"L'accident du nickel",d:"Un échantillon oxydé puis chauffé devient cristallin : les électrons diffusés changent de comportement.",ref:'Davisson, conférence Nobel (1937)'},
    {y:'1927',t:'Davisson et Germer',d:"Pic de diffraction à 54 eV, conforme à λ = h/p.",ref:'Nature 119, 558',url:'https://doi.org/10.1038/119558a0'},
    {y:'1927',t:'G. P. Thomson',d:"Anneaux de diffraction d'électrons à travers des feuilles minces.",ref:'Nobel 1937',url:'https://www.nobelprize.org/prizes/physics/1937/summary/'},
    {y:'1931-1933',t:'Ruska',d:"Le premier microscope électronique dépasse la résolution des microscopes optiques.",ref:'Nobel 1986',url:'https://www.nobelprize.org/prizes/physics/1986/summary/'}
   ],
   debats:[
    {t:"L'onde de matière est-elle réelle ?",statut:'debattu',d:"Pour de Broglie puis Bohm, l'onde existe et guide une particule réelle. Pour la lecture probabiliste de Born, elle code des probabilités. Pour Everett, elle est toute la réalité. Les prédictions sont les mêmes ; l'ontologie diffère."},
    {t:'Tout objet a-t-il une onde ?',statut:'etabli',d:"En principe, oui : on a fait interférer des molécules de 2 000 atomes. En pratique, pour un objet macroscopique, la longueur d'onde est infime et les interactions avec l'environnement brouillent toute interférence (voir le chapitre 5.1)."},
    {t:"Davisson cherchait-il à vérifier de Broglie ?",statut:'etabli',d:"Non. Il étudiait la surface du nickel pour l'industrie téléphonique ; un accident a rendu son échantillon cristallin, et il n'a connu l'hypothèse qu'après coup. Une découverte majeure peut naître d'un programme de recherche appliquée."}
   ],
   notions:[
    {t:'Onde de matière',d:"Onde associée à toute particule, de longueur λ = h/p."},
    {t:'Longueur d\'onde de de Broglie',d:"λ = h/p ; environ 0,12 nm pour un électron de 100 eV."},
    {t:'Diffraction',d:"Déviation d'une onde par des obstacles de taille comparable à sa longueur d'onde, produisant des directions privilégiées."},
    {t:'Onde stationnaire',d:"Onde qui se referme sur elle-même avec un nombre entier de longueurs d'onde ; elle explique les orbites permises."},
    {t:'Dualité onde-corpuscule',d:"Propriété des objets quantiques qui se manifestent comme ondes ou comme corpuscules selon le dispositif."},
    {t:'Onde pilote',d:"Interprétation de de Broglie (1927) puis Bohm (1952) : une onde réelle guide une particule réelle."},
    {t:'Microscope électronique',d:"Instrument qui utilise la courte longueur d'onde des électrons pour voir jusqu'à l'échelle atomique."}
   ],
   auteurs:[
    {a:'Louis de Broglie (1892-1987)',d:"Propose les ondes de matière (1924) ; Nobel 1929."},
    {a:'Clinton Davisson (1881-1958)',d:"Observe la diffraction des électrons sur le nickel (1927) ; Nobel 1937."},
    {a:'George Paget Thomson (1892-1975)',d:"Diffraction des électrons par des feuilles minces (1927) ; Nobel 1937."},
    {a:'Paul Langevin (1872-1946)',d:"Transmet la thèse de de Broglie à Einstein."},
    {a:'Ernst Ruska (1906-1988)',d:"Construit le premier microscope électronique ; Nobel 1986."},
    {a:'David Bohm (1917-1992)',d:"Reprend et complète l'onde pilote en 1952."}
   ],
   etrange:"Le père a montré que l'électron est une particule, le fils qu'il est une onde : J. J. Thomson et G. P. Thomson ont chacun reçu le prix Nobel pour l'une des deux faces du même objet.",
   retenir:["De Broglie associe à toute particule une onde de longueur λ = h/p (1924).","L'onde stationnaire explique les orbites permises de Bohr.","La diffraction des électrons est observée en 1927, en partie par accident.","La nature de cette onde (réelle ou probabiliste) reste débattue."],
   quiz:[
    {q:"Sur quel raisonnement de Broglie s'appuie-t-il ?",c:["Une symétrie : si la lumière a des aspects corpusculaires, la matière doit avoir des aspects ondulatoires","Une mesure de diffraction réalisée par son frère","Un calcul de la vitesse de la lumière","L'observation des orbites des planètes"],r:0,e:"De Broglie étend à la matière la dualité qu'Einstein avait proposée pour la lumière."},
    {q:"Pourquoi ne voit-on jamais une balle de tennis se diffracter ?",c:["Elle est chargée","Sa longueur d'onde, environ 10⁻³⁴ m, est infiniment plus petite que tout obstacle","Elle va trop vite pour avoir une onde","Les balles n'obéissent pas à la physique quantique"],r:1,e:"λ = h/mv devient minuscule pour une masse de 57 g : aucun réseau ne peut la révéler."},
    {q:"Comment l'onde de de Broglie explique-t-elle les orbites de Bohr ?",c:["Elle ralentit l'électron","Un nombre entier de longueurs d'onde doit tenir sur la circonférence","Elle repousse l'électron du noyau","Elle émet des photons en continu"],r:1,e:"Une onde qui se referme sur elle-même sans se détruire impose nλ = 2πr, qui redonne la quantification de Bohr."},
    {q:"Si l'on double la vitesse d'un électron, sa longueur d'onde…",c:["double","est divisée par deux","ne change pas","est divisée par quatre"],r:1,e:"λ = h/mv : doubler v divise λ par deux (dans le régime non relativiste)."},
    {q:"Qu'a de remarquable la découverte de Davisson et Germer ?",c:["Elle était le but d'un programme dédié depuis 1919","Elle doit beaucoup à un accident et à une recherche appliquée","Elle a été réalisée avec de la lumière","Elle a réfuté de Broglie"],r:1,e:"Un échantillon accidentellement recristallisé et une étude industrielle de surface ont mené à la confirmation."}
   ],
   plus:[
    {k:'Article',t:'The Scattering of Electrons by a Single Crystal of Nickel',s:'Davisson et Germer, Nature (1927)',url:'https://doi.org/10.1038/119558a0'},
    {k:'Nobel',t:'Davisson et Thomson, 1937',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1937/summary/'},
    {k:'Nobel',t:'De Broglie, 1929',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1929/summary/'},
    {k:'Lien',t:'Les fentes de Young avec des molécules',s:'Voir le chapitre 2.2'},
    {k:'Question ouverte',t:'Une onde de quoi ?',s:'Voir le chapitre 3.1, la fonction d\'onde et la règle de Born'}
   ]},

  {id:'qa5',p:2,num:'2.2',titre:'Les fentes de Young',titreAcc:'une particule à la fois',
   accroche:"On envoie des électrons un par un vers deux fentes. Chacun laisse un point unique sur l'écran, et pourtant, point après point, des franges d'interférence apparaissent. Cette expérience résume à elle seule l'étrangeté quantique.",
   chiffres:[{v:'1961',l:"Première interférence d'électrons à travers des fentes fabriquées (Jönsson, Tübingen)"},{v:'1989',l:"Franges construites électron par électron, filmées chez Hitachi (Tonomura)"},{v:'25 000',u:'u',l:"Masse des plus grosses molécules à avoir interféré (environ 2 000 atomes, 2019)"},{v:'53',u:'fm',l:"Leur longueur d'onde de de Broglie, cent mille fois plus petite qu'elles"}],
   synthese:[
    "Au début du XIXᵉ siècle, Thomas Young fait passer la lumière par deux ouvertures voisines et observe sur un écran une alternance de bandes claires et sombres. Le phénomène s'explique si la lumière est une onde : les deux ondelettes issues des fentes s'additionnent là où elles arrivent en phase et s'annulent là où elles arrivent en opposition. L'expérience devient l'argument central de l'optique ondulatoire.",
    "Un siècle plus tard, la physique quantique bouleverse ce tableau dans les deux sens. La lumière se révèle aussi faite de grains d'énergie, les photons. Et Louis de Broglie propose en 1924 que les particules matérielles, comme l'électron, soient elles aussi associées à une onde, de longueur d'onde λ = h/p. Si c'est vrai, des électrons envoyés vers deux fentes doivent produire des franges.",
    "Claus Jönsson réalise cette expérience à Tübingen et la publie en 1961 : des électrons traversant des fentes microscopiques fabriquées en laboratoire dessinent bien des franges d'interférence. Richard Feynman, qui enseigne au même moment l'expérience comme une expérience de pensée, la présente comme impossible à expliquer de façon classique et contenant « le seul mystère » de la mécanique quantique.",
    "Le mystère apparaît pleinement quand on envoie les électrons un par un. En 1974 à Bologne (Merli, Missiroli et Pozzi), puis en 1989 chez Hitachi (Tonomura et ses collègues), on observe chaque électron arriver en un point précis de l'écran, comme une particule. Mais les points ne tombent pas n'importe où : en s'accumulant, ils reconstituent les franges. L'interférence n'est donc pas un effet collectif entre électrons. Elle concerne chaque électron isolé.",
    "La théorie quantique décrit cette situation ainsi : l'état de l'électron est une superposition de « passé par la fente gauche » et « passé par la fente droite ». La fonction d'onde évolue de façon parfaitement déterministe. Le hasard n'intervient qu'à la détection : la probabilité de trouver l'électron en un point est donnée par le carré de l'amplitude totale, somme des deux amplitudes. C'est cette somme, avant élévation au carré, qui crée les franges (règle de Born).",
    "Si l'on installe un dispositif capable de dire par quelle fente l'électron est passé, les franges disparaissent : on obtient la simple somme de deux taches. Il suffit même que l'information soit disponible en principe. Niels Bohr voit là un cas de complémentarité : l'aspect ondulatoire (les franges) et l'aspect corpusculaire (le chemin) se manifestent dans des dispositifs expérimentaux qui s'excluent mutuellement.",
    "John Wheeler pousse le paradoxe en 1978 avec le « choix retardé » : décider de mesurer le chemin ou les franges après que la particule est entrée dans l'appareil. L'expérience est réalisée avec des photons uniques en 2007 par l'équipe de Jean-François Roch et Alain Aspect : les résultats suivent exactement la prédiction quantique. Ce que l'on conclut de ce résultat dépend de l'interprétation adoptée.",
    "Depuis, l'interférence a été observée avec des neutrons, des atomes, des fullerènes C₆₀ (1999) et, en 2019 à Vienne, des molécules de plus de 25 000 unités de masse atomique. Chaque record resserre l'étau sur les théories qui prévoient une limite de taille au comportement quantique. À ce jour, aucune limite n'a été observée."
   ],
   textes:[
    {p:2,t:"Feynman présente l'expérience des deux fentes comme impossible à expliquer de façon classique : « In reality, it contains the only mystery. »",ref:"R. Feynman, The Feynman Lectures on Physics, vol. III, chap. 1-1 (1963)",url:'https://www.feynmanlectures.caltech.edu/III_01.html'},
    {p:2,t:"Jönsson publie la première interférence d'électrons à travers plusieurs fentes artificielles.",ref:"C. Jönsson, Zeitschrift für Physik 161, 454–474 (1961)",url:'https://doi.org/10.1007/BF01342460'},
    {p:3,t:"Tonomura et ses collègues filment la construction des franges, électron après électron.",ref:"A. Tonomura et al., « Demonstration of single-electron buildup of an interference pattern », Am. J. Phys. 57, 117 (1989)",url:'https://doi.org/10.1119/1.16104'},
    {p:7,t:"Interférence de molécules de plus de 25 000 u et jusqu'à 2 000 atomes, longueur d'onde jusqu'à 53 fm.",ref:"Y. Fein et al., « Quantum superposition of molecules beyond 25 kDa », Nature Physics 15, 1242 (2019)",url:'https://ui.adsabs.harvard.edu/abs/2019NatPh..15.1242F'},
    {p:6,t:"Choix retardé de Wheeler réalisé avec des photons uniques, choix fait par un générateur quantique aléatoire.",ref:"V. Jacques et al., Science 315, 966 (2007)",url:'https://doi.org/10.1126/science.1136303'},
    {p:3,t:"En 2002, les lecteurs de Physics World élisent l'interférence d'électrons uniques « plus belle expérience de la physique ».",ref:"R. P. Crease, Physics World (2002) ; voir aussi Rosa, Physics in Perspective (2012)",url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4617474'}
   ],
   figs:['qa5-tri','qa5-build','qa5-which','qa5-scale'],
   sim:'fentes',
   formules:[{f:'i = λD / a',d:"Interfrange : distance entre deux franges brillantes, pour une longueur d'onde λ, un écran à la distance D et des fentes séparées de a."},{f:'λ = h / p',d:"Relation de de Broglie : plus une particule a d'impulsion p, plus sa longueur d'onde est courte, et plus les franges sont serrées."}],
   experiences:[
    {y:'1801-1803',t:'Young et la lumière',d:"Thomas Young produit des franges avec la lumière et défend la théorie ondulatoire face à l'autorité de Newton.",ref:"T. Young, Bakerian Lecture, Phil. Trans. R. Soc. (1804)"},
    {y:'1961',t:'Jönsson : des électrons et des fentes',d:"Premières franges d'électrons à travers des fentes fabriquées, à Tübingen dans l'équipe de G. Möllenstedt.",ref:'Z. Phys. 161, 454',url:'https://doi.org/10.1007/BF01342460'},
    {y:'1974',t:'Bologne : un électron à la fois',d:"Merli, Missiroli et Pozzi montrent l'aspect statistique de l'interférence avec un faisceau très faible.",ref:'Am. J. Phys. 44, 306 (1976)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4617474'},
    {y:'1989',t:'Hitachi : les franges se construisent',d:"Tonomura filme l'arrivée des électrons un à un : l'image passe d'un semis de points à des franges nettes.",ref:'Am. J. Phys. 57, 117',url:'https://doi.org/10.1119/1.16104'},
    {y:'2007',t:'Palaiseau et Cachan : choix retardé',d:"Le choix de l'appareil est fait après l'entrée du photon. Les prédictions quantiques sont vérifiées.",ref:'Science 315, 966',url:'https://doi.org/10.1126/science.1136303'},
    {y:'2019',t:'Vienne : 2 000 atomes',d:"Des molécules de plus de 25 000 u interfèrent avec plus de 90 % du contraste attendu.",ref:'Nature Physics 15, 1242',url:'https://ui.adsabs.harvard.edu/abs/2019NatPh..15.1242F'}
   ],
   debats:[
    {t:"Par quelle fente l'électron est-il « vraiment » passé ?",statut:'debattu',d:"Pour la lecture de Copenhague, la question n'a pas de sens hors d'un dispositif qui mesure le chemin. Pour la théorie de de Broglie-Bohm, l'électron passe par une seule fente, guidé par une onde qui passe par les deux. Pour Everett, toutes les branches coexistent. Les trois lectures prédisent les mêmes franges : l'expérience ne tranche pas entre elles."},
    {t:'Le choix retardé agit-il sur le passé ?',statut:'etabli',d:"Les résultats de 2007 sont établis et conformes à la théorie. L'idée d'une action rétroactive n'en découle pas : les auteurs notent que la théorie de l'onde pilote, qui attribue à la fois une onde et une particule, rend compte de l'expérience sans aucune rétrocausalité."},
    {t:'Existe-t-il une taille au-delà de laquelle le quantique cesse ?',statut:'speculatif',d:"Des modèles d'effondrement objectif (Ghirardi-Rimini-Weber, Penrose-Diósi) prévoient que les superpositions d'objets massifs se détruisent spontanément. Les records d'interférence de molécules réduisent l'espace où ces modèles peuvent encore vivre. Aucun effondrement spontané n'a été observé."}
   ],
   notions:[
    {t:'Interférence',d:"Addition de deux ondes qui se renforcent ou s'annulent selon leur décalage ; elle produit des franges alternées."},
    {t:'Superposition',d:"État quantique qui combine plusieurs possibilités, par exemple les deux chemins, avec des amplitudes complexes."},
    {t:'Amplitude de probabilité',d:"Nombre complexe associé à chaque possibilité ; on additionne les amplitudes, puis on élève au carré pour obtenir une probabilité."},
    {t:'Règle de Born',d:"La probabilité d'un résultat de mesure est le carré du module de l'amplitude correspondante (Born, 1926)."},
    {t:'Information de chemin',d:"Toute trace, même non lue, permettant de savoir par quelle fente la particule est passée ; sa présence efface les franges."},
    {t:'Complémentarité',d:"Thèse de Bohr : les aspects ondulatoire et corpusculaire se manifestent dans des dispositifs expérimentaux qui s'excluent."},
    {t:"Longueur d'onde de de Broglie",d:"λ = h/p, longueur d'onde associée à une particule d'impulsion p."}
   ],
   auteurs:[
    {a:'Thomas Young (1773-1829)',d:"Médecin et physicien anglais ; ses franges lumineuses fondent la théorie ondulatoire de la lumière."},
    {a:'Louis de Broglie (1892-1987)',d:"Propose en 1924 l'onde associée à toute particule ; Nobel 1929."},
    {a:'Claus Jönsson (1930-2024)',d:"Réalise à Tübingen la première interférence d'électrons à travers des fentes artificielles (1961)."},
    {a:'Akira Tonomura (1942-2012)',d:"Filme chez Hitachi la construction des franges électron par électron (1989)."},
    {a:'Richard Feynman (1918-1988)',d:"Fait de l'expérience des deux fentes le point d'entrée de son cours de mécanique quantique."},
    {a:'John A. Wheeler (1911-2008)',d:"Imagine l'expérience à choix retardé (1978) pour pousser la complémentarité à ses limites."},
    {a:'Markus Arndt',d:"Dirige à Vienne les expériences d'interférence de molécules toujours plus massives."}
   ],
   etrange:"Les molécules du record de 2019 mesurent plusieurs nanomètres, alors que leur longueur d'onde descend à 53 femtomètres. Elles interfèrent quand même : la « taille » de l'onde n'a rien à voir avec la taille de l'objet.",
   retenir:["Chaque particule arrive en un point, mais la distribution des points dessine des franges : l'interférence concerne chaque particule isolée.","On additionne des amplitudes, puis on élève au carré : c'est le terme croisé qui crée les franges.","Une information de chemin, même non consultée, détruit les franges.","Les expériences sont établies ; leur interprétation (que fait la particule entre la source et l'écran ?) reste débattue."],
   quiz:[
    {q:"Dans l'expérience de Tonomura (1989), que voit-on aux premiers instants ?",c:["Des franges faibles qui se renforcent","Des points isolés répartis sans motif apparent","Deux taches face aux fentes","Rien, jusqu'à ce que des milliers d'électrons arrivent ensemble"],r:1,e:"Chaque électron laisse un impact ponctuel. Les franges n'apparaissent qu'en accumulant des milliers d'impacts."},
    {q:"Pourquoi le fait d'envoyer les électrons un par un est-il décisif ?",c:["Il augmente le contraste des franges","Il montre que l'interférence n'est pas due à des interactions entre électrons","Il permet de mesurer la vitesse de chaque électron","Il supprime l'effet de la gravité"],r:1,e:"S'il n'y a qu'un électron à la fois dans l'appareil, les franges ne peuvent venir de collisions entre électrons : chacun « interfère avec lui-même »."},
    {q:"Que se passe-t-il si l'on place un détecteur qui révèle la fente traversée ?",c:["Les franges se resserrent","Les franges disparaissent, il reste deux taches","Les électrons rebroussent chemin","Rien ne change"],r:1,e:"L'information de chemin rend les deux possibilités distinguables : on additionne alors des probabilités et non plus des amplitudes, et le terme d'interférence disparaît."},
    {q:"Si l'on double la vitesse des électrons, l'interfrange…",c:["double","est divisé par deux environ","ne change pas","disparaît"],r:1,e:"λ = h/p : doubler l'impulsion divise la longueur d'onde par deux, et i = λD/a diminue d'autant (dans la limite non relativiste)."},
    {q:"Que permet de conclure le choix retardé réalisé en 2007 ?",c:["Que le futur agit sur le passé","Que les prédictions quantiques tiennent même quand le choix de l'appareil est fait après l'entrée du photon","Que la théorie de Bohm est réfutée","Que les photons sont des ondes classiques"],r:1,e:"L'expérience confirme les prédictions. Elle ne prouve pas la rétrocausalité : d'autres lectures, comme l'onde pilote, l'expliquent sans action sur le passé."}
   ],
   plus:[
    {k:'Cours',t:'Feynman Lectures, vol. III, chap. 1',s:'Caltech, accès libre',url:'https://www.feynmanlectures.caltech.edu/III_01.html'},
    {k:'Histoire',t:'Physics World : « The double-slit experiment »',s:'R. P. Crease, 2002',url:'https://physicsworld.com/a/the-double-slit-experiment/'},
    {k:'Article',t:'Tonomura et al., 1989',s:'American Journal of Physics',url:'https://doi.org/10.1119/1.16104'},
    {k:'Article',t:'Fein et al., 2019 : 2 000 atomes en superposition',s:'Nature Physics',url:'https://ui.adsabs.harvard.edu/abs/2019NatPh..15.1242F'},
    {k:'Question ouverte',t:"Que fait l'électron entre la source et l'écran ?",s:'À reprendre au chapitre 5.2, sur les interprétations'}
   ],
   liens:['qa6']},

  {id:'qa6',p:2,num:'2.3',titre:"On ne peut pas tout savoir",titreAcc:'à la fois',
   accroche:"Plus on précise la position d'une particule, plus son impulsion devient floue, et inversement. Heisenberg l'énonce en 1927. Près d'un siècle plus tard, on débat encore de ce que cette limite signifie exactement.",
   chiffres:[{v:'1927',l:"Heisenberg publie ses relations d'incertitude dans la Zeitschrift für Physik"},{v:'ħ/2',l:"Borne inférieure du produit des écarts types de position et d'impulsion"},{v:'580',u:'km/s',l:"Flou minimal sur la vitesse d'un électron confiné dans 0,1 nm (taille d'un atome)"},{v:'5×10⁻²⁰',u:'m/s',l:"Flou minimal pour un grain de poussière d'un microgramme localisé au micromètre : imperceptible"}],
   synthese:[
    "En mars 1927, Werner Heisenberg publie dans la Zeitschrift für Physik un article sur le « contenu intuitif » de la nouvelle mécanique quantique. Il y défend une idée exigeante : une grandeur n'a de sens que si l'on peut décrire une expérience qui la mesure. Il examine alors ce que serait la mesure de la position d'un électron.",
    "Son exemple est un microscope éclairé par des rayons gamma. Pour localiser l'électron finement, il faut une lumière de très courte longueur d'onde. Mais un photon de courte longueur d'onde transporte une forte impulsion : en heurtant l'électron, il le fait reculer de façon imprévisible (effet Compton). Heisenberg en tire une relation approchée : le produit de l'imprécision sur la position et de celle sur l'impulsion est de l'ordre de la constante de Planck.",
    "Niels Bohr, qui relit l'article avant publication, conteste cette présentation. Pour lui, le point n'est pas que la mesure perturbe un électron qui aurait par ailleurs une position et une impulsion précises. Le point est que la position et l'impulsion requièrent des dispositifs expérimentaux qui s'excluent : un cadre rigide fixé pour l'une, un instrument mobile pour l'autre. Bohr dérive les relations de la nature ondulatoire de la matière et y voit l'expression de la complémentarité.",
    "La même année, Earle Kennard démontre la version exacte que l'on enseigne aujourd'hui : pour tout état quantique, le produit des écarts types de la position et de l'impulsion est au moins égal à ħ/2. En 1929, Howard Robertson la généralise à n'importe quel couple de grandeurs dont les opérateurs ne commutent pas. Ces inégalités sont des théorèmes du formalisme : elles portent sur la dispersion des résultats quand on mesure séparément, sur de nombreux systèmes préparés de la même façon, soit la position, soit l'impulsion.",
    "Cette version concerne donc la préparation d'un état, et pas directement l'erreur d'un instrument ou la perturbation qu'il cause. L'intuition originale de Heisenberg, celle d'un compromis entre précision et perturbation, est une autre affirmation. En 2003, Masanao Ozawa montre qu'elle n'est pas universellement vraie sous sa forme naïve et propose une relation corrigée, qui comporte des termes supplémentaires.",
    "En 2012, une équipe de l'université technique de Vienne teste ces relations sur le spin de neutrons : la relation d'Ozawa est vérifiée, la forme naïve de Heisenberg est violée dans certaines configurations. D'autres physiciens (Busch, Lahti et Werner, 2013) définissent l'erreur et la perturbation autrement et obtiennent une relation qui « réhabilite » Heisenberg. Les deux résultats ne se contredisent pas : ils ne mesurent pas la même chose, et le débat porte sur les grandeurs qui traduisent le mieux l'idée de départ.",
    "Reste la question philosophique. Les relations limitent-elles ce que l'on peut savoir, ce que l'on peut mesurer, ou ce qui existe ? Heisenberg glissait de l'une à l'autre. Une lecture minimale, défendue par Jos Uffink, s'en tient aux dispersions mesurées et laisse ouverte la question de savoir si la particule possède des valeurs précises. La théorie de de Broglie-Bohm, où la particule a toujours une position, respecte parfaitement ces relations.",
    "À l'échelle quotidienne, la limite est invisible. Pour un grain de poussière d'un microgramme localisé au micromètre près, le flou minimal sur la vitesse est d'environ 5 × 10⁻²⁰ m/s. Pour un électron confiné dans un atome, il atteint des centaines de kilomètres par seconde : c'est pourquoi l'électron ne peut pas « tomber » sur le noyau, et pourquoi les atomes ont une taille."
   ],
   textes:[
    {p:0,t:"Article fondateur : « Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik ».",ref:"W. Heisenberg, Zeitschrift für Physik 43, 172–198 (1927)",url:'https://plato.stanford.edu/entries/qt-uncertainty/'},
    {p:2,t:"Bohr voit dans la complémentarité « a rational generalization of the very ideal of causality ».",ref:"N. Bohr, conférence de Côme (1927), publiée en 1928 ; cité par J. Uffink, Stanford Encyclopedia of Philosophy",url:'https://plato.stanford.edu/entries/qt-uncertainty/'},
    {p:3,t:"Kennard démontre σx·σp ≥ ħ/2 ; Robertson généralise en 1929 à toute paire d'observables.",ref:"E. H. Kennard, Z. Phys. 44, 326 (1927) ; H. P. Robertson, Phys. Rev. 34, 163 (1929)",url:'https://plato.stanford.edu/entries/qt-uncertainty/'},
    {p:4,t:"Ozawa propose une relation erreur-perturbation universellement valide, avec deux termes de corrélation supplémentaires.",ref:"M. Ozawa, Phys. Rev. A 67, 042105 (2003)",url:'https://www.nature.com/articles/srep02221'},
    {p:5,t:"Test sur des spins de neutrons : la relation d'Ozawa tient, la forme naïve de Heisenberg est violée.",ref:"J. Erhart et al., Nature Physics 8, 185 (2012)",url:'https://arxiv.org/abs/1201.1833'},
    {p:6,t:"Synthèse de référence sur l'histoire et les lectures du principe.",ref:"J. Uffink, « The Uncertainty Principle », Stanford Encyclopedia of Philosophy (rév. 2016)",url:'https://plato.stanford.edu/entries/qt-uncertainty/'}
   ],
   figs:['qa6-pairs','qa6-micro','qa6-scale','qa6-lect'],
   sim:'incert',
   formules:[{f:'σx · σp ≥ ħ/2',d:"Relation de Kennard (1927) : σ désigne l'écart type des résultats quand on mesure, sur des systèmes préparés de la même façon, la position ou l'impulsion. ħ = h/2π ≈ 1,055 × 10⁻³⁴ J·s."},{f:'σ(A) · σ(B) ≥ ½ |⟨[A,B]⟩|',d:"Généralisation de Robertson (1929) à deux grandeurs quelconques : la borne dépend de leur commutateur. Si A et B commutent, aucune borne."}],
   experiences:[
    {y:'1927',t:'Le microscope de Heisenberg',d:"Expérience de pensée : localiser un électron avec des rayons gamma lui communique un recul imprévisible.",ref:'Z. Phys. 43, 172',url:'https://plato.stanford.edu/entries/qt-uncertainty/'},
    {y:'1927-1929',t:'Kennard puis Robertson',d:"La relation devient un théorème sur les écarts types, valable pour tout état.",ref:'Z. Phys. 44 ; Phys. Rev. 34',url:'https://plato.stanford.edu/entries/qt-uncertainty/'},
    {y:'2003',t:'Ozawa',d:"Relation erreur-perturbation universelle ; la forme naïve de Heisenberg peut être violée.",ref:'Phys. Rev. A 67',url:'https://www.nature.com/articles/srep02221'},
    {y:'2012',t:'Neutrons à Vienne',d:"Erhart, Sponar, Hasegawa et Ozawa mesurent erreur et perturbation sur des spins de neutrons.",ref:'Nature Physics 8, 185',url:'https://arxiv.org/abs/1201.1833'},
    {y:'2013',t:'Busch, Lahti, Werner',d:"Avec d'autres définitions de l'erreur, une relation de type Heisenberg est démontrée.",ref:'Phys. Rev. Lett. 111 (2013)',url:'https://plato.stanford.edu/entries/qt-uncertainty/'}
   ],
   debats:[
    {t:'Perturbation par la mesure, ou indétermination de l\'état ?',statut:'etabli',d:"La relation de Kennard-Robertson porte sur la dispersion d'un état préparé et ne dit rien d'une perturbation. C'est un théorème. Le lien avec la perturbation causée par un instrument relève d'une autre famille de relations."},
    {t:'Heisenberg avait-il tort sur la perturbation ?',statut:'debattu',d:"Selon les définitions d'Ozawa, la forme naïve peut être violée, et l'expérience de 2012 le confirme. Selon celles de Busch, Lahti et Werner, une relation de type Heisenberg tient. Le désaccord porte sur la meilleure façon de définir « erreur » et « perturbation »."},
    {t:'Savoir, mesurer ou exister ?',statut:'debattu',d:"Les relations limitent-elles notre connaissance, nos mesures, ou l'existence même de valeurs précises ? La réponse dépend de l'interprétation : la théorie de Bohm attribue une position précise à tout instant et respecte pourtant les relations."},
    {t:'Et entre énergie et temps ?',statut:'etabli',d:"La relation énergie-temps n'a pas le même statut : le temps n'est pas une observable comme la position. Elle se formule autrement, par exemple comme lien entre la dispersion en énergie et la vitesse d'évolution d'un état (Mandelstam et Tamm, 1945)."}
   ],
   notions:[
    {t:'Écart type',d:"Mesure de la dispersion des résultats autour de leur moyenne ; c'est le σ des relations de Kennard et Robertson."},
    {t:'Paquet d\'onde',d:"Onde localisée obtenue en superposant des ondes de longueurs d'onde voisines ; plus il est étroit, plus il faut de longueurs d'onde différentes."},
    {t:'Observables qui ne commutent pas',d:"Deux grandeurs dont l'ordre des opérations compte ([A,B] ≠ 0) ; elles ne peuvent pas avoir simultanément des valeurs nettes."},
    {t:'Relation de préparation',d:"Borne sur les dispersions d'un même état, mesurées séparément sur des copies identiques (Kennard, Robertson)."},
    {t:'Relation erreur-perturbation',d:"Borne reliant l'erreur d'une mesure à la perturbation qu'elle cause sur une autre grandeur (Heisenberg, Ozawa, Busch-Lahti-Werner)."},
    {t:'Constante de Planck réduite',d:"ħ = h/2π ≈ 1,055 × 10⁻³⁴ J·s, l'échelle à laquelle les effets quantiques deviennent visibles."},
    {t:'Complémentarité',d:"Pour Bohr, position et impulsion exigent des dispositifs mutuellement exclusifs ; leurs descriptions se complètent sans se combiner."}
   ],
   auteurs:[
    {a:'Werner Heisenberg (1901-1976)',d:"Fondateur de la mécanique des matrices (1925) ; publie les relations d'incertitude en 1927 ; Nobel 1932."},
    {a:'Niels Bohr (1885-1962)',d:"Interprète les relations comme expression de la complémentarité (Côme, 1927)."},
    {a:'Earle H. Kennard (1885-1968)',d:"Démontre en 1927 la relation exacte σx·σp ≥ ħ/2."},
    {a:'Howard P. Robertson (1903-1961)',d:"Généralise la relation à toute paire d'observables (1929)."},
    {a:'Masanao Ozawa',d:"Propose en 2003 une relation erreur-perturbation universellement valide."},
    {a:'Karl Popper (1902-1994)',d:"Conteste que ces relations soient un « principe » puisqu'elles se déduisent de la théorie."}
   ],
   etrange:"Le principe d'incertitude explique pourquoi la matière ne s'effondre pas. Un électron qui se rapprocherait du noyau verrait son impulsion, et donc son énergie cinétique, augmenter. La taille des atomes résulte de l'équilibre entre cette agitation forcée et l'attraction électrique.",
   retenir:["La relation enseignée (Kennard, 1927) porte sur les écarts types d'un état préparé : σx·σp ≥ ħ/2.","Elle n'est pas due à des instruments imparfaits ; c'est un théorème du formalisme.","L'idée de Heisenberg d'un compromis précision-perturbation relève d'autres relations, dont la forme exacte est discutée (Ozawa, Busch-Lahti-Werner).","Que la particule ait ou non une position précise non mesurée dépend de l'interprétation."],
   quiz:[
    {q:"Que borne exactement la relation de Kennard σx·σp ≥ ħ/2 ?",c:["L'erreur d'un microscope","Le produit des écarts types de position et d'impulsion d'un même état, mesurés séparément","La perturbation causée par toute mesure","La vitesse maximale d'un électron"],r:1,e:"Elle porte sur la dispersion des résultats sur des copies identiquement préparées. C'est une relation de préparation."},
    {q:"Quel était le cœur de l'objection de Bohr à l'argument du microscope ?",c:["Le microscope est trop imprécis","Position et impulsion demandent des dispositifs expérimentaux qui s'excluent","Les rayons gamma n'existent pas","Heisenberg avait oublié la relativité"],r:1,e:"Pour Bohr, il ne s'agit pas d'une perturbation d'un électron aux propriétés bien définies, mais de la complémentarité des dispositifs."},
    {q:"Pourquoi ne perçoit-on pas l'incertitude quantique sur une balle de tennis ?",c:["Elle ne s'applique pas aux objets chargés","ħ est minuscule : pour une masse macroscopique, le flou sur la vitesse est négligeable","Les balles sont trop rapides","Elle s'applique, mais seulement la nuit"],r:1,e:"Δv ≥ ħ/(2mΔx) : avec une masse de l'ordre du gramme, le résultat est infime."},
    {q:"Que montre l'expérience sur les neutrons de 2012 ?",c:["Que la mécanique quantique est fausse","Que la relation erreur-perturbation d'Ozawa tient alors que la forme naïve de Heisenberg peut être violée","Que les neutrons n'ont pas de spin","Que Kennard s'était trompé"],r:1,e:"La relation de Kennard n'est pas en cause : c'est la relation entre erreur et perturbation qui est testée."},
    {q:"La théorie de de Broglie-Bohm, où la particule a toujours une position précise, contredit-elle les relations d'incertitude ?",c:["Oui, frontalement","Non : elle reproduit les mêmes dispersions de résultats","Oui, mais seulement pour l'énergie","La question n'a pas de sens"],r:1,e:"Elle prédit les mêmes statistiques. Cela montre que les relations, lues de façon minimale, ne tranchent pas la question de l'existence de valeurs précises."},
    {q:"Si l'on confine un électron dans une boîte deux fois plus petite, son flou minimal sur l'impulsion…",c:["est divisé par deux","double","ne change pas","devient nul"],r:1,e:"σp ≥ ħ/(2σx) : diviser σx par deux double la borne sur σp."}
   ],
   plus:[
    {k:'Encyclopédie',t:'« The Uncertainty Principle »',s:'J. Uffink, Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/qt-uncertainty/'},
    {k:'Article',t:'Erhart et al. 2012 : erreur et perturbation sur des neutrons',s:'arXiv, accès libre',url:'https://arxiv.org/abs/1201.1833'},
    {k:'Vulgarisation',t:"Neutrons revive Heisenberg's first take on uncertainty",s:'Physics World, 2012',url:'https://physicsworld.com/a/neutrons-revive-heisenbergs-first-take-on-uncertainty/'},
    {k:'Cours',t:'Feynman Lectures, vol. III, section 1-8',s:'Caltech, accès libre',url:'https://www.feynmanlectures.caltech.edu/III_01.html'},
    {k:'Question ouverte',t:"Une limite « espace-temps » pour les électrons ?",s:'Voir la fiche d\'actualité liée (Nature Photonics, 2026)'}
   ],
   liens:['qa5']},

  {id:'qa7',p:3,num:'3.1',titre:"La fonction d'onde",titreAcc:'et la règle de Born',
   accroche:"En 1926, Schrödinger écrit l'équation qui gouverne les ondes de matière, et retrouve sans artifice les niveaux de l'hydrogène. Reste une question vertigineuse : de quoi cette onde est-elle faite ? La réponse de Born introduit le hasard au cœur de la physique.",
   chiffres:[{v:'1926',l:"Schrödinger publie son équation en quatre communications dans les Annalen der Physik"},{v:'|ψ|²',l:"La probabilité est le carré de l'amplitude : une note ajoutée par Born sur les épreuves"},{v:'28',u:'ans',l:"Délai entre l'article de Born (1926) et son prix Nobel (1954)"},{v:'2012',l:"Théorème de Pusey, Barrett et Rudolph sur la réalité de la fonction d'onde"}],
   synthese:[
    "À la fin de 1925, Erwin Schrödinger, professeur à Zurich, prend au sérieux l'idée de de Broglie : si l'électron est une onde, il doit obéir à une équation d'onde. Entre janvier et juin 1926, il publie quatre communications intitulées « La quantification comme problème aux valeurs propres ». Son équation décrit l'évolution d'une fonction ψ, et les niveaux d'énergie de l'hydrogène en sortent naturellement, comme les fréquences propres d'une corde vibrante, sans aucune règle posée à la main.",
    "Une autre théorie existe déjà : la mécanique des matrices de Heisenberg, Born et Jordan (1925), abstraite et sans image. Schrödinger montre en 1926 que les deux formalismes sont mathématiquement équivalents. La plupart des physiciens adoptent pourtant la version ondulatoire, qui utilise des outils qu'ils maîtrisent.",
    "Pour Schrödinger, ψ décrit une matière réellement étalée : l'électron serait une densité de charge diffuse. L'image se heurte vite à deux obstacles. Un paquet d'onde libre s'étale avec le temps, alors qu'on détecte toujours l'électron en un point. Et pour deux particules, ψ ne vit plus dans l'espace ordinaire mais dans un espace abstrait à six dimensions, celui de toutes les configurations possibles.",
    "En juin 1926, Max Born, qui étudie les collisions entre électrons et atomes, propose une autre lecture : ψ ne décrit pas la matière, elle détermine la probabilité d'un résultat. Dans le corps de l'article, il dit que l'amplitude elle-même donne la probabilité ; une note ajoutée sur les épreuves corrige : la probabilité est proportionnelle à son carré. C'est la règle de Born, qui lui vaudra le prix Nobel en 1954.",
    "La physique change alors de nature. L'équation de Schrödinger est parfaitement déterministe : connaissant ψ aujourd'hui, on connaît ψ demain. Mais elle ne prédit que des probabilités de résultats. Einstein écrit à Born en décembre 1926 qu'il reste convaincu que « le Vieux » ne joue pas aux dés. Le désaccord entre les deux amis durera toute leur vie.",
    "Résolue pour l'atome d'hydrogène, l'équation donne des orbitales : des nuages de probabilité aux formes précises, sphériques (s), en haltères (p), en trèfles (d). Leur remplissage par les électrons explique le tableau périodique et la façon dont les atomes se lient. Toute la chimie quantique repose sur ce calcul.",
    "Que représente vraiment ψ ? Une réalité physique, ou seulement notre information sur le système ? En 2012, Matthew Pusey, Jonathan Barrett et Terry Rudolph démontrent un théorème : si des systèmes préparés indépendamment ont des états physiques indépendants, alors deux fonctions d'onde différentes correspondent toujours à deux réalités différentes. Les partisans d'une lecture informationnelle, comme le QBism, répondent en contestant les hypothèses du théorème.",
    "La règle de Born elle-même est-elle un postulat, ou peut-on la déduire de principes plus simples ? Le théorème de Gleason (1957) montre qu'elle est la seule règle compatible avec la structure mathématique de la théorie, sous certaines hypothèses. Des tentatives de dérivation existent aussi dans l'interprétation d'Everett. Expérimentalement, la règle tient : en 2010, une expérience à trois fentes n'a trouvé aucune trace des interférences d'ordre supérieur qu'une règle différente produirait."
   ],
   textes:[
    {p:3,t:"Le corps de l'article dit que l'amplitude « détermine la probabilité » ; la note ajoutée sur épreuves précise que la probabilité est proportionnelle à son carré.",ref:"M. Born, « Zur Quantenmechanik der Stoßvorgänge », Z. Phys. 37, 863 (1926)",url:'https://www.neo-classical-physics.info/uploads/3/0/6/5/3065888/born_-_qm_for_collisions_i.pdf'},
    {p:3,t:"Born reçoit le prix Nobel 1954 pour ses recherches fondamentales en mécanique quantique, en particulier l'interprétation statistique de la fonction d'onde.",ref:"Nobel Prize in Physics 1954, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/1954/summary/'},
    {p:6,t:"Si les prédictions de la théorie quantique sont confirmées, des états quantiques distincts doivent correspondre à des états de réalité physiquement distincts.",ref:"M. F. Pusey, J. Barrett, T. Rudolph, « On the reality of the quantum state », Nature Physics 8, 475 (2012)",url:'https://arxiv.org/abs/1111.3328'},
    {p:0,t:"« Quantisierung als Eigenwertproblem », quatre communications.",ref:"E. Schrödinger, Annalen der Physik 79-81 (1926) ; Nobel 1933",url:'https://www.nobelprize.org/prizes/physics/1933/summary/'},
    {p:7,t:"Une expérience à trois fentes exclut les interférences d'ordre supérieur au niveau de précision atteint.",ref:"U. Sinha et al., « Ruling out multi-order interference in quantum mechanics », Science 329, 418 (2010)"}
   ],
   figs:['qa7-eq','qa7-born','qa7-orb','qa7-config'],
   sim:'puits',
   formules:[{f:'iħ ∂ψ/∂t = Ĥ ψ',d:"Équation de Schrödinger : elle dit comment la fonction d'onde ψ évolue dans le temps. Ĥ, l'hamiltonien, encode l'énergie du système."},{f:'P(x) = |ψ(x)|²',d:"Règle de Born : la densité de probabilité de trouver la particule en x est le carré du module de la fonction d'onde."}],
   experiences:[
    {y:'1926',t:'Schrödinger',d:"Une équation d'onde donne les niveaux de l'hydrogène comme valeurs propres.",ref:'Ann. Phys. (1926) ; Nobel 1933',url:'https://www.nobelprize.org/prizes/physics/1933/summary/'},
    {y:'1926',t:'Born',d:"La fonction d'onde donne des probabilités : |ψ|².",ref:'Z. Phys. 37, 863',url:'https://www.neo-classical-physics.info/uploads/3/0/6/5/3065888/born_-_qm_for_collisions_i.pdf'},
    {y:'1957',t:'Gleason',d:"Sous des hypothèses générales, la règle de Born est la seule mesure de probabilité possible.",ref:'J. Math. Mech. 6 (1957)'},
    {y:'2010',t:'Trois fentes',d:"Pas d'interférence d'ordre trois : la règle de Born tient.",ref:'Science 329, 418'},
    {y:'2012',t:'Pusey, Barrett, Rudolph',d:"Théorème sur la réalité de la fonction d'onde.",ref:'Nature Physics 8, 475',url:'https://arxiv.org/abs/1111.3328'}
   ],
   debats:[
    {t:'La fonction d\'onde est-elle réelle ?',statut:'debattu',d:"Les lectures « ontiques » (Bohm, Everett, effondrement objectif) y voient une réalité physique. Les lectures « épistémiques » (QBism, certaines lectures de Copenhague) y voient une information. Le théorème PBR restreint la seconde option, sous des hypothèses que ses adversaires contestent."},
    {t:'Le hasard est-il fondamental ?',statut:'debattu',d:"Dans la lecture standard, oui : seul le résultat probabiliste est accessible. La théorie de Bohm est entièrement déterministe et reproduit les mêmes statistiques, en attribuant le hasard à notre ignorance des positions initiales."},
    {t:'Peut-on déduire la règle de Born ?',statut:'debattu',d:"Gleason montre qu'elle est la seule compatible avec la structure de la théorie, sous hypothèses. Des dérivations ont été proposées dans le cadre d'Everett (Deutsch, Wallace) ou par Zurek ; aucune ne fait l'unanimité."}
   ],
   notions:[
    {t:'Fonction d\'onde',d:"Fonction ψ qui décrit l'état d'un système quantique et évolue selon l'équation de Schrödinger."},
    {t:'Équation de Schrödinger',d:"Équation déterministe qui donne l'évolution de ψ dans le temps (1926)."},
    {t:'Règle de Born',d:"La probabilité d'un résultat est le carré du module de l'amplitude correspondante."},
    {t:'Valeur propre',d:"Valeur qu'une grandeur peut prendre à coup sûr ; les niveaux d'énergie sont les valeurs propres de l'hamiltonien."},
    {t:'Orbitale',d:"Solution stationnaire de l'équation pour un électron dans un atome : un nuage de probabilité de forme définie."},
    {t:'Espace des configurations',d:"Espace abstrait de toutes les positions possibles de toutes les particules ; c'est là que vit ψ."},
    {t:'État ontique ou épistémique',d:"Débat : ψ décrit-elle la réalité (ontique) ou notre connaissance (épistémique) ?"}
   ],
   auteurs:[
    {a:'Erwin Schrödinger (1887-1961)',d:"Écrit l'équation d'onde (1926) ; Nobel 1933."},
    {a:'Max Born (1882-1970)',d:"Interprétation probabiliste de ψ (1926) ; Nobel 1954."},
    {a:'Werner Heisenberg (1901-1976)',d:"Fonde la mécanique des matrices (1925)."},
    {a:'Andrew Gleason (1921-2008)',d:"Démontre l'unicité de la règle de Born sous hypothèses (1957)."},
    {a:'Matthew Pusey, Jonathan Barrett, Terry Rudolph',d:"Théorème PBR sur la réalité de la fonction d'onde (2012)."}
   ],
   etrange:"Pour deux électrons, la fonction d'onde ne vit pas dans notre espace à trois dimensions mais dans un espace à six dimensions. Pour une molécule d'eau, avec ses dix électrons et trois noyaux, il en faut trente-neuf.",
   retenir:["L'équation de Schrödinger (1926) donne l'évolution déterministe de ψ et retrouve les niveaux de l'hydrogène.","Born interprète ψ en termes de probabilités : P = |ψ|².","ψ vit dans l'espace des configurations, pas dans l'espace ordinaire.","La nature de ψ (réalité ou information) reste un débat ouvert, que le théorème PBR a recadré."],
   quiz:[
    {q:"Qu'apporte l'équation de Schrödinger par rapport au modèle de Bohr ?",c:["Elle remet les orbites au centre","Elle obtient les niveaux de l'hydrogène sans règle posée à la main","Elle supprime la constante de Planck","Elle prouve que l'électron est une bille"],r:1,e:"Les niveaux apparaissent comme les valeurs propres de l'équation, comme les fréquences d'une corde vibrante."},
    {q:"Que dit la règle de Born ?",c:["ψ est la densité de charge de l'électron","La probabilité d'un résultat est le carré du module de l'amplitude","L'électron tourne sur des orbites","L'énergie est toujours conservée"],r:1,e:"P = |ψ|² : c'est par là que les probabilités entrent dans la théorie."},
    {q:"Pourquoi l'idée d'un électron « étalé » comme une onde de matière pose-t-elle problème ?",c:["Parce qu'on le détecte toujours en un point, et que ψ vit dans un espace abstrait pour plusieurs particules","Parce que l'électron n'a pas de masse","Parce que l'équation de Schrödinger est fausse","Parce que les ondes ne transportent pas d'énergie"],r:0,e:"Le paquet s'étale alors que les détections restent ponctuelles, et ψ à plusieurs particules n'est pas une onde dans notre espace."},
    {q:"L'équation de Schrödinger est-elle déterministe ?",c:["Non, elle est aléatoire","Oui : ψ évolue de façon déterministe ; le hasard n'intervient qu'aux résultats de mesure","Seulement pour l'hydrogène","Seulement à basse température"],r:1,e:"C'est la combinaison d'une évolution déterministe et d'une règle probabiliste qui fait la singularité de la théorie."},
    {q:"Que montre le théorème PBR (2012), sous ses hypothèses ?",c:["Que ψ n'est qu'une information","Que deux fonctions d'onde différentes correspondent à deux réalités physiques différentes","Que la règle de Born est fausse","Que les variables cachées sont impossibles"],r:1,e:"Il exclut une large classe de lectures purement informationnelles de ψ, si l'on admet l'indépendance des préparations."}
   ],
   plus:[
    {k:'Article',t:'On the reality of the quantum state',s:'Pusey, Barrett et Rudolph, 2012 (arXiv)',url:'https://arxiv.org/abs/1111.3328'},
    {k:'Nobel',t:'Max Born, 1954',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1954/summary/'},
    {k:'Nobel',t:'Schrödinger et Dirac, 1933',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/1933/summary/'},
    {k:'Lien',t:'Les interprétations rivales',s:'Voir le chapitre 5.2'},
    {k:'Question ouverte',t:'Probabilité de quoi, pour qui ?',s:'Fréquences, degrés de croyance ou propension physique ?'}
   ]},

  {id:'qa8',p:3,num:'3.2',titre:'Le spin',titreAcc:'et l\'expérience de Stern-Gerlach',
   accroche:"En 1922, à Francfort, un jet d'atomes d'argent traverse un aimant et se sépare en deux taches nettes. Les auteurs croient confirmer la théorie de Bohr. Ils viennent en réalité de mesurer une grandeur dont personne ne soupçonne encore l'existence : le spin.",
   chiffres:[{v:'1922',l:"En février, Gerlach observe la séparation du jet d'atomes d'argent"},{v:'2',l:"Taches sur la plaque : la mesure ne donne que deux valeurs possibles"},{v:'½',l:"Le spin de l'électron, en unités de ħ"},{v:'720°',l:"Rotation nécessaire pour qu'une particule de spin ½ retrouve son état initial"}],
   synthese:[
    "Au début des années 1920, le modèle de Bohr, complété par Sommerfeld, prédit une « quantification spatiale » : l'orientation du moment magnétique d'un atome ne pourrait prendre que quelques valeurs discrètes. Otto Stern est sceptique au point d'avoir promis de quitter la physique si cette idée se révélait juste. Il imagine une expérience pour la tester, que Walther Gerlach réalise à Francfort.",
    "Le principe est simple. On vaporise de l'argent dans un four à plus de 1 000 °C, on forme un jet fin d'atomes, et on le fait passer entre les pôles d'un aimant au champ très inhomogène. Si les moments magnétiques sont orientés au hasard, les atomes doivent former une bande continue sur la plaque de détection. Si l'orientation est quantifiée, on doit voir des taches séparées.",
    "Le dépôt d'argent est si mince qu'il est invisible. Selon le récit de Stern, c'est la fumée de ses cigares bon marché, riches en soufre, qui a noirci l'argent en sulfure et fait apparaître la trace. En 2003, Bretislav Friedrich et Dudley Herschbach ont rejoué la scène et confirmé l'effet. En février 1922, Gerlach observe deux taches nettes ; il envoie à Bohr une carte postale de félicitations.",
    "L'interprétation de l'époque est fausse, pour une raison que personne ne pouvait connaître. L'atome d'argent n'a, dans son état fondamental, aucun moment cinétique orbital. Les deux taches viennent d'une propriété intrinsèque de son électron externe. Par une coïncidence que Friedrich et Herschbach qualifient de « conspiration de la nature », l'ampleur de la séparation correspond exactement à ce qu'attendait la théorie de Bohr.",
    "En 1925, George Uhlenbeck et Samuel Goudsmit proposent que l'électron possède un moment cinétique propre, le spin, valant ½ħ. La même année, Wolfgang Pauli énonce son principe d'exclusion : deux électrons ne peuvent occuper exactement le même état. Avec le spin, il explique la structure du tableau périodique. En 1928, l'équation relativiste de Dirac fait apparaître le spin naturellement.",
    "Le spin n'est pas une rotation. L'électron est, pour autant qu'on sache, ponctuel : rien ne tourne. Le spin est une propriété sans équivalent classique, qui se comporte mathématiquement comme un moment cinétique mais avec des règles étranges. Pour une particule de spin ½, une rotation de 360° change le signe de la fonction d'onde : il faut 720° pour revenir à l'état de départ. Des expériences d'interférométrie à neutrons l'ont vérifié en 1975.",
    "Enchaîner plusieurs appareils de Stern-Gerlach révèle la logique quantique de la mesure. On sélectionne les atomes « haut » selon l'axe vertical ; un second appareil, orienté horizontalement, les sépare à 50 % gauche et 50 % droite. Si l'on remesure ensuite selon la verticale, on retrouve 50 % haut et 50 % bas : la mesure horizontale a effacé l'information verticale. Les deux grandeurs ne commutent pas, comme position et impulsion.",
    "Le spin est partout dans la technologie. L'imagerie par résonance magnétique (IRM) lit le spin des noyaux d'hydrogène de notre corps. La magnétorésistance géante, découverte en 1988 par Albert Fert et Peter Grünberg (Nobel 2007), a permis de multiplier la capacité des disques durs. Et un spin ½, avec ses deux états, est l'exemple type d'un qubit."
   ],
   textes:[
    {p:2,t:"L'histoire comprend un lit chaud, un mauvais cigare, une carte postale opportune, une grève des chemins de fer et une étrange conspiration de la nature.",ref:"B. Friedrich et D. Herschbach, « Stern and Gerlach: How a bad cigar helped reorient atomic physics », Physics Today 56(12), 53 (2003)",url:'https://physicstoday.aip.org/features/stern-and-gerlach-how-a-bad-cigar-helped-reorient-atomic-physics'},
    {p:0,t:"Stern avait promis de quitter la physique si le modèle de Bohr se révélait correct.",ref:"Quanta Magazine, « The often-overlooked experiment that revealed the quantum world » (2023)",url:'https://www.quantamagazine.org/the-often-overlooked-experiment-that-revealed-the-quantum-world-20231205/'},
    {p:2,t:"Les cigares bon marché, riches en soufre, ont transformé l'argent en sulfure noir et visible ; la scène a été reconstituée avec succès.",ref:"International Spin Physics 2014 Summary, arXiv:1502.01925",url:'https://arxiv.org/abs/1502.01925'},
    {p:4,t:"Spin de l'électron proposé en 1925 ; principe d'exclusion de Pauli (Nobel 1945).",ref:"Uhlenbeck et Goudsmit, Naturwissenschaften 13 (1925) ; Nobel 1945",url:'https://www.nobelprize.org/prizes/physics/1945/summary/'},
    {p:7,t:"Découverte de la magnétorésistance géante par Albert Fert et Peter Grünberg.",ref:"Nobel Prize in Physics 2007, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/2007/summary/'}
   ],
   figs:['qa8-setup','qa8-chain','qa8-rot','qa8-pauli'],
   sim:'stern',
   formules:[{f:'S = ± ½ ħ',d:"Les deux seules valeurs possibles du spin d'un électron mesuré selon un axe, quel que soit l'axe choisi."},{f:'P(+) = cos²(θ/2)',d:"Probabilité de trouver « + » selon un axe incliné de θ par rapport à celui de la préparation : 50 % à 90°, 0 % à 180°."}],
   experiences:[
    {y:'1922',t:'Stern et Gerlach',d:"Le jet d'atomes d'argent se sépare en deux taches.",ref:'Physics Today 56(12), 53 (2003)',url:'https://physicstoday.aip.org/features/stern-and-gerlach-how-a-bad-cigar-helped-reorient-atomic-physics'},
    {y:'1925',t:'Uhlenbeck et Goudsmit',d:"L'électron possède un moment cinétique propre de ½ħ.",ref:'Naturwissenschaften 13 (1925)'},
    {y:'1928',t:'Dirac',d:"Le spin découle de l'équation relativiste de l'électron.",ref:'Nobel 1933',url:'https://www.nobelprize.org/prizes/physics/1933/summary/'},
    {y:'1975',t:'Neutrons à 720°',d:"L'interférométrie à neutrons montre le changement de signe après 360°.",ref:'Rauch et al. ; Werner et al. (1975)'},
    {y:'1988',t:'Fert et Grünberg',d:"La magnétorésistance géante ouvre l'électronique de spin.",ref:'Nobel 2007',url:'https://www.nobelprize.org/prizes/physics/2007/summary/'}
   ],
   debats:[
    {t:'Le spin est-il une rotation ?',statut:'etabli',d:"Non. Une sphère chargée de la taille de l'électron devrait tourner plus vite que la lumière pour produire son moment magnétique. Le spin est une propriété quantique intrinsèque, qui se manipule comme un moment cinétique."},
    {t:'Stern et Gerlach ont-ils vu le spin ?',statut:'etabli',d:"Oui, sans le savoir. Ils ont mesuré le spin de l'électron externe de l'argent trois ans avant qu'on le conçoive, et l'ont interprété comme une confirmation de la quantification spatiale de Bohr."},
    {t:'La mesure crée-t-elle la valeur du spin ?',statut:'debattu',d:"Selon le théorème de Kochen-Specker, on ne peut pas attribuer à toutes les grandeurs des valeurs préexistantes indépendantes de ce qu'on mesure en même temps. Que la mesure « crée » ou « révèle » dépend de l'interprétation."}
   ],
   notions:[
    {t:'Spin',d:"Moment cinétique intrinsèque d'une particule, sans équivalent classique ; ½ħ pour l'électron."},
    {t:'Quantification spatiale',d:"Idée que l'orientation d'un moment magnétique ne prend que des valeurs discrètes."},
    {t:'Champ inhomogène',d:"Champ magnétique qui varie dans l'espace ; il dévie les atomes selon leur moment magnétique."},
    {t:"Principe d'exclusion",d:"Deux électrons ne peuvent occuper le même état quantique (Pauli, 1925)."},
    {t:'Spineur',d:"Objet mathématique qui décrit un spin ½ et change de signe après une rotation de 360°."},
    {t:'Qubit',d:"Système quantique à deux états, comme un spin ½, unité de base de l'information quantique."},
    {t:'Résonance magnétique',d:"Technique qui manipule et lit les spins nucléaires, base de l'IRM."}
   ],
   auteurs:[
    {a:'Otto Stern (1888-1969)',d:"Conçoit l'expérience de 1922 ; Nobel 1943."},
    {a:'Walther Gerlach (1889-1979)',d:"Réalise l'expérience à Francfort."},
    {a:'Wolfgang Pauli (1900-1958)',d:"Principe d'exclusion (1925) ; Nobel 1945."},
    {a:'George Uhlenbeck et Samuel Goudsmit',d:"Proposent le spin de l'électron (1925)."},
    {a:'Paul Dirac (1902-1984)',d:"Équation relativiste qui contient le spin (1928) ; Nobel 1933."},
    {a:'Albert Fert',d:"Magnétorésistance géante (1988), avec Peter Grünberg ; Nobel 2007."}
   ],
   etrange:"Le signal de l'expérience de 1922 était invisible. Il est apparu grâce à la fumée soufrée des cigares bon marché de Stern, qui a noirci l'argent déposé sur la plaque.",
   retenir:["Un jet d'atomes d'argent se sépare en deux taches : la mesure ne donne que deux valeurs.","L'effet vient du spin de l'électron, conçu seulement en 1925.","Le spin n'est pas une rotation ; une particule de spin ½ revient à son état après 720°.","Des mesures successives selon des axes différents effacent l'information précédente."],
   quiz:[
    {q:"Que prédit la physique classique pour un jet d'atomes aux aimants orientés au hasard ?",c:["Deux taches","Une bande continue","Aucune déviation","Trois taches"],r:1,e:"Toutes les orientations étant possibles, les déviations formeraient une trace continue."},
    {q:"D'où viennent réellement les deux taches de l'argent ?",c:["Du moment orbital de l'atome","Du spin de l'électron externe","Du noyau d'argent","De la gravité"],r:1,e:"L'argent n'a pas de moment orbital dans son état fondamental : c'est le spin ½ de son électron externe qui est mesuré."},
    {q:"On sélectionne des atomes « haut » selon z, puis on mesure selon x, puis à nouveau selon z. Que trouve-t-on à la fin ?",c:["100 % haut","50 % haut, 50 % bas","100 % bas","Rien ne sort"],r:1,e:"La mesure selon x a effacé l'information sur z : les deux grandeurs ne commutent pas."},
    {q:"Pourquoi le spin n'est-il pas une vraie rotation ?",c:["Parce que l'électron est trop lourd","Parce qu'un électron de taille classique devrait tourner plus vite que la lumière, et qu'il semble ponctuel","Parce que le spin est toujours nul","Parce qu'il ne crée aucun magnétisme"],r:1,e:"Le spin est une propriété intrinsèque, sans objet qui tourne."},
    {q:"Quelle technologie médicale repose sur le spin ?",c:["La radiographie","L'IRM","L'échographie","Le scanner à rayons X"],r:1,e:"L'imagerie par résonance magnétique manipule et lit les spins des noyaux d'hydrogène."}
   ],
   plus:[
    {k:'Histoire',t:'How a bad cigar helped reorient atomic physics',s:'Physics Today, 2003',url:'https://physicstoday.aip.org/features/stern-and-gerlach-how-a-bad-cigar-helped-reorient-atomic-physics'},
    {k:'Vulgarisation',t:"The often-overlooked experiment that revealed the quantum world",s:'Quanta Magazine, 2023',url:'https://www.quantamagazine.org/the-often-overlooked-experiment-that-revealed-the-quantum-world-20231205/'},
    {k:'Nobel',t:'Albert Fert et Peter Grünberg, 2007',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/2007/summary/'},
    {k:'Lien',t:'Le spin et l\'intrication',s:'Voir le chapitre 4.2, Bell'},
    {k:'Question ouverte',t:'Que signifie une propriété sans valeur avant la mesure ?',s:'Contextualité et théorème de Kochen-Specker'}
   ]},

  {id:'qa9',p:3,num:'3.3',titre:"L'effet",titreAcc:'tunnel',
   accroche:"Une bille sans assez d'élan ne franchit jamais une colline. Une particule quantique, si : elle traverse parfois des barrières qu'elle ne pourrait pas escalader. Sans cet effet, le Soleil ne brillerait pas, et nos téléphones n'auraient pas de mémoire.",
   chiffres:[{v:'1928',l:"Gamow, puis Gurney et Condon, expliquent la radioactivité alpha par l'effet tunnel"},{v:'1981',l:"Binnig et Rohrer construisent le microscope à effet tunnel, qui montre les atomes"},{v:'2025',l:"Prix Nobel pour l'effet tunnel macroscopique dans un circuit électrique"},{v:'0,6',u:'ms',l:"Temps moyen passé par des atomes de rubidium dans une barrière (Toronto, 2020)"}],
   synthese:[
    "Lancez une bille vers une colline sans lui donner assez d'énergie : elle remonte, s'arrête et redescend. La physique classique est formelle, la bille ne passe jamais. Pour une particule quantique, la fonction d'onde ne s'arrête pas net au pied de la barrière : elle y pénètre en s'atténuant très vite. Si la barrière est assez mince, une petite partie de l'onde ressort de l'autre côté, et la particule a une probabilité non nulle d'y être détectée.",
    "La probabilité de passage chute de façon exponentielle avec l'épaisseur de la barrière et avec la racine de la masse de la particule et de l'énergie manquante. Pour un électron et une barrière d'un nanomètre, l'effet est courant. Pour une balle de tennis et un mur, il est si improbable qu'il ne s'est sans doute jamais produit dans l'histoire de l'univers.",
    "La première grande application est une énigme nucléaire. Certains noyaux, comme l'uranium, émettent des particules alpha, alors que celles-ci n'ont pas assez d'énergie pour franchir la barrière électrique qui les retient. En 1928, George Gamow, et indépendamment Ronald Gurney et Edward Condon, expliquent le phénomène : la particule alpha traverse la barrière par effet tunnel. Le calcul rend compte de la loi de Geiger et Nuttall, qui relie l'énergie des particules à des demi-vies s'étendant sur des dizaines d'ordres de grandeur.",
    "Le Soleil en dépend aussi. Au cœur de l'étoile, les protons ne sont pas assez énergétiques pour vaincre leur répulsion électrique. Ils fusionnent pourtant, parce qu'ils traversent cette barrière par effet tunnel. Sans lui, pas de fusion, pas de lumière solaire.",
    "L'électronique l'a domestiqué. En 1957, Leo Esaki invente la diode à effet tunnel ; il partage le Nobel 1973 avec Ivar Giaever et Brian Josephson, qui ont étudié le tunnel dans les supraconducteurs. Dans les mémoires flash de nos téléphones et clés USB, des électrons traversent par effet tunnel une fine couche d'oxyde pour être stockés ou effacés.",
    "En 1981, Gerd Binnig et Heinrich Rohrer, chez IBM à Zurich, construisent le microscope à effet tunnel. Une pointe très fine balaie une surface à moins d'un nanomètre de distance ; le courant tunnel varie si fortement avec la distance qu'il suffit à cartographier les atomes un par un. Le prix Nobel leur est attribué dès 1986.",
    "L'effet tunnel n'est pas réservé aux particules isolées. Au milieu des années 1980, John Clarke, Michel Devoret et John Martinis montrent qu'un circuit supraconducteur entier, contenant des milliards de paires d'électrons, peut passer par effet tunnel d'un état à un autre et possède des niveaux d'énergie quantifiés. Ce travail, base des qubits supraconducteurs, leur vaut le prix Nobel de physique 2025.",
    "Combien de temps dure la traversée ? La question fait l'objet d'une controverse de plusieurs décennies, car il existe plusieurs définitions raisonnables du temps passé dans la barrière. En 2020, l'équipe d'Aephraim Steinberg à Toronto a utilisé le spin d'atomes de rubidium ultrafroids comme une horloge qui ne tourne que dans la barrière : ils y passent en moyenne environ 0,6 milliseconde. Le passage n'est donc pas instantané, mais le débat sur la bonne définition continue."
   ],
   textes:[
    {p:6,t:"Motivation : « for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit ».",ref:"Nobel Prize in Physics 2025 (Clarke, Devoret, Martinis), nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/2025/summary/'},
    {p:7,t:"Des atomes de rubidium condensés traversent une barrière optique de 1,3 µm ; la précession de leur spin sert d'horloge.",ref:"R. Ramos et al., « Measuring the time a tunnelling atom spends in the barrier », Nature 583, 529 (2020)",url:'https://arxiv.org/abs/1907.13523'},
    {p:7,t:"Environ 0,6 ms passées dans la région « interdite » : première mesure directe pour des particules massives.",ref:"Chemistry World, sur Ramos et al. (2020)",url:'https://chemistryworld.com/news/rubidium-atoms-tunnelling-time-measured-with-quantum-stopwatch/4012213.article'},
    {p:3,t:"Les premières étapes de la fusion dans le Soleil exigent qu'un noyau passe par effet tunnel dans un autre.",ref:"Université de Toronto, communiqué (2020)",url:'https://www.artsci.utoronto.ca/node/4246'},
    {p:5,t:"Binnig et Rohrer reçoivent le Nobel 1986 pour la conception du microscope à effet tunnel.",ref:"Nobel Prize in Physics 1986, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/1986/summary/'}
   ],
   figs:['qa9-barrier','qa9-alpha','qa9-stm','qa9-uses'],
   sim:'tunnel',
   formules:[{f:'T ≈ e^(−2κa)',d:"Probabilité de passage approchée pour une barrière épaisse de largeur a. κ = √(2m(V − E)) / ħ grandit avec la masse et avec l'énergie qui manque."},{f:'κ ≈ 5 nm⁻¹',d:"Ordre de grandeur pour un électron auquel il manque 1 eV : chaque dixième de nanomètre supplémentaire divise la probabilité par environ 2,8."}],
   experiences:[
    {y:'1928',t:'Gamow ; Gurney et Condon',d:"La radioactivité alpha s'explique par la traversée d'une barrière.",ref:'Z. Phys. 51 ; Nature 122 (1928)'},
    {y:'1957',t:'Esaki',d:"La diode tunnel : l'effet devient un composant électronique.",ref:'Nobel 1973',url:'https://www.nobelprize.org/prizes/physics/1973/summary/'},
    {y:'1981',t:'Binnig et Rohrer',d:"Le microscope à effet tunnel montre les atomes un par un.",ref:'Nobel 1986',url:'https://www.nobelprize.org/prizes/physics/1986/summary/'},
    {y:'1985',t:'Clarke, Devoret, Martinis',d:"Un circuit supraconducteur entier passe par effet tunnel.",ref:'Nobel 2025',url:'https://www.nobelprize.org/prizes/physics/2025/summary/'},
    {y:'2020',t:'Toronto',d:"Le temps passé dans la barrière est mesuré avec une horloge de spin.",ref:'Nature 583, 529',url:'https://arxiv.org/abs/1907.13523'}
   ],
   debats:[
    {t:'Combien de temps dure le passage ?',statut:'debattu',d:"Plusieurs définitions coexistent (temps de groupe, temps de Larmor, temps mesurés par « attohorloge »). Elles ne mesurent pas la même chose, et certaines expériences sur des atomes ionisés donnent des temps quasi nuls. L'expérience de Toronto en privilégie une, sans clore le débat."},
    {t:'Le tunnel permet-il de dépasser la vitesse de la lumière ?',statut:'etabli',d:"Certains temps de groupe paraissent « superluminaux », mais aucune information ne voyage plus vite que la lumière : le paquet transmis est fortement atténué et remodelé. La relativité n'est pas violée."},
    {t:'Un objet macroscopique peut-il passer par effet tunnel ?',statut:'etabli',d:"Un degré de liberté collectif, comme le courant d'un circuit supraconducteur, oui : c'est le Nobel 2025. Un objet ordinaire traversant un mur, en pratique jamais : la probabilité est inconcevablement faible."}
   ],
   notions:[
    {t:'Effet tunnel',d:"Traversée d'une barrière d'énergie par une particule qui n'a pas assez d'énergie pour la franchir classiquement."},
    {t:'Barrière de potentiel',d:"Région où l'énergie potentielle dépasse l'énergie de la particule."},
    {t:'Onde évanescente',d:"Partie de la fonction d'onde qui décroît exponentiellement à l'intérieur de la barrière."},
    {t:'Radioactivité alpha',d:"Émission d'un noyau d'hélium par un noyau lourd, expliquée par l'effet tunnel (1928)."},
    {t:'Microscope à effet tunnel',d:"Instrument qui cartographie une surface atome par atome grâce au courant tunnel (1981)."},
    {t:'Jonction Josephson',d:"Fine barrière isolante entre deux supraconducteurs, traversée par effet tunnel ; brique des qubits supraconducteurs."},
    {t:'Temps tunnel',d:"Durée du passage dans la barrière, dont la définition fait débat."}
   ],
   auteurs:[
    {a:'George Gamow (1904-1968)',d:"Explique la radioactivité alpha par l'effet tunnel (1928)."},
    {a:'Ronald Gurney et Edward Condon',d:"Même explication, indépendamment (1928)."},
    {a:'Leo Esaki',d:"Diode tunnel (1957) ; Nobel 1973."},
    {a:'Gerd Binnig et Heinrich Rohrer',d:"Microscope à effet tunnel (1981) ; Nobel 1986."},
    {a:'John Clarke, Michel Devoret, John Martinis',d:"Effet tunnel macroscopique dans un circuit (années 1980) ; Nobel 2025."},
    {a:'Aephraim Steinberg',d:"Mesure en 2020 le temps passé par des atomes dans une barrière."}
   ],
   etrange:"Chaque seconde, le Soleil transforme environ 600 millions de tonnes d'hydrogène en hélium. Chacune de ces fusions commence par un effet tunnel : sans ce passage « interdit », le Soleil serait une boule froide.",
   retenir:["Une onde quantique pénètre une barrière en s'atténuant ; si celle-ci est mince, la particule peut la traverser.","La probabilité chute exponentiellement avec l'épaisseur, la masse et l'énergie manquante.","L'effet explique la radioactivité alpha et la fusion solaire, et sert dans les mémoires flash et le microscope à effet tunnel.","Un circuit supraconducteur entier peut passer par effet tunnel (Nobel 2025) ; la durée du passage reste discutée."],
   quiz:[
    {q:"Que fait la fonction d'onde quand elle rencontre une barrière plus haute que l'énergie de la particule ?",c:["Elle s'arrête net","Elle pénètre la barrière en décroissant exponentiellement","Elle double d'amplitude","Elle se réfléchit entièrement, toujours"],r:1,e:"C'est cette onde évanescente qui, si la barrière est mince, ressort de l'autre côté."},
    {q:"On double l'épaisseur d'une barrière épaisse. La probabilité de passage…",c:["est divisée par deux","est élevée au carré, donc devient beaucoup plus petite","double","ne change pas"],r:1,e:"T ≈ e^(−2κa) : doubler a revient à élever T au carré. Pour T = 1 %, on passe à 0,01 %."},
    {q:"Quel phénomène Gamow explique-t-il en 1928 ?",c:["La supraconductivité","La radioactivité alpha","L'effet photoélectrique","Le laser"],r:1,e:"La particule alpha traverse la barrière électrique du noyau par effet tunnel."},
    {q:"Pourquoi le microscope à effet tunnel est-il si sensible ?",c:["Parce qu'il utilise de la lumière ultraviolette","Parce que le courant tunnel varie exponentiellement avec la distance pointe-surface","Parce que la pointe est en or","Parce qu'il fonctionne dans le vide spatial"],r:1,e:"Une variation de distance d'une fraction d'atome change fortement le courant : on « sent » chaque atome."},
    {q:"Qu'a récompensé le prix Nobel de physique 2025 ?",c:["La mesure du temps tunnel","L'effet tunnel macroscopique et la quantification de l'énergie dans un circuit électrique","La diode tunnel","La fusion nucléaire contrôlée"],r:1,e:"Clarke, Devoret et Martinis ont montré qu'un circuit supraconducteur entier se comporte comme un objet quantique."}
   ],
   plus:[
    {k:'Nobel',t:'Clarke, Devoret et Martinis, 2025',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/2025/summary/'},
    {k:'Article',t:'Measuring the time a tunnelling atom spends in the barrier',s:'Ramos et al., 2020 (arXiv)',url:'https://arxiv.org/abs/1907.13523'},
    {k:'Vulgarisation',t:'Quantum-tunnelling time is measured using ultracold atoms',s:'Physics World, 2020',url:'https://physicsworld.com/a/quantum-tunnelling-time-is-measured-using-ultracold-atoms/'},
    {k:'Lien',t:'Les qubits supraconducteurs',s:'Voir le chapitre 6.1'},
    {k:'Question ouverte',t:'Que signifie « être dans » une région interdite ?',s:'Le débat sur le temps tunnel touche au statut de la mesure'}
   ]},

  {id:'qa10',p:4,num:'4.1',titre:'Le paradoxe',titreAcc:'EPR',
   accroche:"En 1935, Einstein et deux jeunes collègues imaginent deux particules qui se sont rencontrées puis séparées. En mesurant l'une, on devine l'autre sans la toucher. Leur conclusion : la mécanique quantique ne dit pas tout. Bohr répond aussitôt. Le débat a fondé la physique de l'intrication.",
   chiffres:[{v:'1935',l:"Einstein, Podolsky et Rosen publient leur article dans Physical Review, le 15 mai"},{v:'4',u:'pages',l:"Un article court, devenu l'un des plus influents de l'histoire de la revue"},{v:'0,70',l:"Produit d'incertitudes mesuré en 1992, sous la limite de 1 qui signe le paradoxe"},{v:'1 400',u:'atomes',l:"Répartis en deux condensats séparés, ils montrent le paradoxe EPR (Bâle, 2023)"}],
   synthese:[
    "À la fin des années 1920, Einstein cherche d'abord à prendre la mécanique quantique en défaut. Lors des congrès Solvay de 1927 et 1930, il propose à Bohr des expériences de pensée censées contourner les relations d'incertitude, et Bohr les réfute une à une. Einstein change alors d'angle. Il ne dit plus que la théorie est fausse ou contradictoire. Il soutient qu'elle est incomplète : juste dans ses prédictions, mais muette sur une partie de la réalité.",
    "L'attaque paraît le 15 mai 1935 dans Physical Review, sous un titre en forme de question : la description quantique de la réalité physique peut-elle être considérée comme complète ? Einstein la signe avec Boris Podolsky et Nathan Rosen, deux chercheurs qu'il a fait venir à l'Institute for Advanced Study de Princeton. L'affaire est publique avant même la parution : le 4 mai, le New York Times titre qu'Einstein attaque la théorie quantique.",
    "L'article pose deux définitions. Une théorie est complète si chaque élément de la réalité physique y a un correspondant. Et il propose un critère suffisant de réalité : si l'on peut prédire avec certitude la valeur d'une grandeur sans perturber le système en aucune façon, alors cette grandeur correspond à un élément de réalité. Le critère paraît modeste. Tout l'argument repose sur lui.",
    "Vient l'expérience de pensée. Deux particules interagissent puis s'éloignent l'une de l'autre. Leur état est tel que la distance qui les sépare et leur impulsion totale sont fixées, ce que la théorie autorise. Si Alice mesure la position de la particule 1, elle connaît aussitôt celle de la particule 2. Si elle mesure plutôt son impulsion, elle connaît celle de la particule 2. Elle n'a jamais touché la particule 2, qui peut être très loin. Selon le critère, la position et l'impulsion de la particule 2 sont donc toutes deux réelles. Or la fonction d'onde ne peut jamais leur attribuer une valeur à la fois. Elle est donc incomplète.",
    "Einstein n'aimait pas la façon dont l'article était écrit. C'est Podolsky qui l'a rédigé, et Einstein se plaint à Schrödinger, en juin 1935, que l'essentiel y soit enseveli sous l'érudition. Dans ses propres versions, plus tardives, il insiste sur un principe de séparation : l'état réel d'un système éloigné ne peut pas dépendre de ce qu'on fait ici. Accepter la complétude, c'est selon lui admettre ce qu'il appellera en 1947, dans une lettre à Max Born, des actions fantômes à distance.",
    "Bohr répond par un article de même titre, reçu par la revue le 13 juillet et publié le 15 octobre 1935. Il concède qu'aucune perturbation mécanique n'atteint la particule 2. Mais, écrit-il, la mesure d'Alice influe sur les conditions mêmes qui définissent les prédictions possibles. On ne peut pas mesurer position et impulsion avec le même dispositif. Parler de la réalité d'une grandeur en dehors du dispositif qui la mesure n'a donc pas de sens. Le critère d'EPR serait ambigu. Les historiens et philosophes débattent encore de la solidité de cette réponse.",
    "Schrödinger, lui, voit dans l'article un trait fondamental de la théorie. Dans un texte de la même année, il forge le mot intrication (Verschränkung en allemand) pour désigner ces systèmes qui, après avoir interagi, ne peuvent plus être décrits séparément. Il y voit le trait caractéristique de la mécanique quantique. Il note aussi qu'Alice peut, par le choix de sa mesure, « piloter » l'état qu'elle attribue à la particule lointaine. C'est dans cette réflexion qu'il imagine son célèbre chat. En 1951, David Bohm reformule l'expérience avec deux spins ½, beaucoup plus simple à réaliser.",
    "En 1935, la question semble purement philosophique : les deux camps acceptent les mêmes prédictions. Tout change en 1964 quand John Bell montre qu'elle a des conséquences mesurables (chapitre 4.2). Entre-temps, une chose est démontrée : ces corrélations ne permettent pas d'envoyer un message plus vite que la lumière. Le paradoxe lui-même est réalisé en laboratoire. Avec des faisceaux de lumière en 1992 d'abord, avec des nuages d'atomes ultrafroids ensuite. En 2023, une équipe de Bâle l'observe entre deux condensats séparés d'environ 700 atomes chacun."
   ],
   textes:[
    {p:2,t:"Critère de réalité : « If, without in any way disturbing a system, we can predict with certainty… », alors il existe un élément de réalité.",ref:"A. Einstein, B. Podolsky, N. Rosen, Phys. Rev. 47, 777 (1935)",url:'https://doi.org/10.1103/PhysRev.47.777'},
    {p:1,t:"Le New York Times du 4 mai 1935 titre « Einstein Attacks Quantum Theory ».",ref:"Institute for Advanced Study, « The Advent and Fallout of EPR » (2013)",url:'https://www.ias.edu/ideas/2013/epr-fallout'},
    {p:4,t:"Rédigé par Podolsky après de nombreuses discussions, l'article ne satisfait pas Einstein, qui juge l'essentiel enseveli sous l'érudition (Gelehrsamkeit).",ref:"Lettre d'Einstein à Schrödinger, juin 1935 ; d'après arXiv 2507.11736",url:'https://arxiv.org/abs/2507.11736'},
    {p:5,t:"Bohr : la mesure exerce « an influence on the very conditions which define the possible types of predictions ».",ref:"N. Bohr, Phys. Rev. 48, 696 (1935)",url:'https://doi.org/10.1103/PhysRev.48.696'},
    {p:6,t:"Schrödinger sur l'intrication : « not one but rather the characteristic trait of quantum mechanics ».",ref:"E. Schrödinger, Proc. Cambridge Phil. Soc. 31, 555 (1935)",url:'https://doi.org/10.1017/S0305004100013554'},
    {p:4,t:"Einstein refuse une physique qui admettrait des « spukhafte Fernwirkungen » (actions fantômes à distance).",ref:"Lettre à Max Born, 3 mars 1947, Born-Einstein Letters (1971)"},
    {p:7,t:"Produit des variances d'inférence mesuré : 0,70 ± 0,01, sous la limite de 1 requise pour démontrer le paradoxe.",ref:"Z. Y. Ou, S. F. Pereira, H. J. Kimble, K. C. Peng, Phys. Rev. Lett. 68, 3663 (1992)",url:'https://resolver.caltech.edu/CaltechAUTHORS:OUZprl92'},
    {p:7,t:"Deux condensats de Bose-Einstein spatialement séparés, d'environ 700 atomes de rubidium chacun : première observation du paradoxe EPR avec des systèmes massifs à plusieurs particules.",ref:"P. Colciaghi, Y. Li, P. Treutlein, T. Zibold, Phys. Rev. X 13, 021031 (2023)",url:'https://doi.org/10.1103/PhysRevX.13.021031'}
   ],
   figs:['qa10-setup','qa10-logic','qa10-bohm','qa10-gloves'],
   sim:'epr',
   formules:[{f:'x₁ − x₂ = L   et   p₁ + p₂ = 0',d:"L'état imaginé par EPR. Ces deux combinaisons peuvent être fixées ensemble, alors que la position et l'impulsion d'une même particule ne le peuvent pas."},{f:'|ψ⟩ = (|↑↓⟩ − |↓↑⟩) / √2',d:"L'état singulet de Bohm. Aucune particule n'a de spin défini, mais la paire a un spin total nul : les deux résultats sont toujours opposés selon un même axe."},{f:'P(opposés) = cos²(θ/2)',d:"Pour deux axes de mesure séparés d'un angle θ. Ce sont ces corrélations, intermédiaires entre 0° et 90°, que Bell exploitera."}],
   experiences:[
    {y:'1935',t:'Einstein, Podolsky, Rosen',d:"L'expérience de pensée et l'argument d'incomplétude.",ref:'Phys. Rev. 47, 777',url:'https://doi.org/10.1103/PhysRev.47.777'},
    {y:'1935',t:'Bohr ; Schrödinger',d:"La réponse de Bohr, et le mot intrication chez Schrödinger.",ref:'Phys. Rev. 48, 696 ; Proc. Camb. Phil. Soc. 31, 555',url:'https://doi.org/10.1103/PhysRev.48.696'},
    {y:'1951',t:'Bohm',d:"La version avec deux spins, base de toutes les expériences ultérieures.",ref:'Quantum Theory, Prentice-Hall'},
    {y:'1992',t:'Kimble et coll., Caltech',d:"Le paradoxe EPR réalisé avec des faisceaux lumineux corrélés.",ref:'Phys. Rev. Lett. 68, 3663',url:'https://resolver.caltech.edu/CaltechAUTHORS:OUZprl92'},
    {y:'2018',t:'Bâle et Heidelberg',d:"Pilotage EPR entre régions d'un nuage d'atomes ultrafroids.",ref:'Science 360, 409 et 413',url:'https://www.unibas.ch/en/News-Events/News/Uni-Research/Einstein-Podolsky-Rosen-paradox.html'},
    {y:'2023',t:'Bâle',d:"Le paradoxe entre deux condensats séparés.",ref:'Phys. Rev. X 13, 021031',url:'https://doi.org/10.1103/PhysRevX.13.021031'}
   ],
   debats:[
    {t:'Bohr a-t-il vraiment répondu à EPR ?',statut:'debattu',d:"La légende veut que Bohr ait gagné. Des philosophes comme Arthur Fine et Mara Beller jugent sa réponse obscure, voire à côté du sujet. D'autres, comme Hans Halvorson et Rob Clifton, la reconstruisent comme un argument cohérent. Le désaccord porte sur ce qu'on attend d'une théorie physique."},
    {t:'La mesure d’Alice agit-elle sur la particule de Bob ?',statut:'debattu',d:"Cela dépend de l'interprétation. Dans la lecture avec effondrement, l'état de la particule lointaine change aussitôt. Dans d'autres lectures, rien ne se propage : seules les corrélations sont réelles. Les expériences ne tranchent pas entre ces récits."},
    {t:'Peut-on s’en servir pour envoyer un message instantané ?',statut:'etabli',d:"Non. Ce que voit Bob seul reste parfaitement aléatoire, quel que soit le choix d'Alice. La corrélation n'apparaît qu'en comparant les listes, ce qui exige un canal ordinaire. C'est le théorème de non-signalement (Ghirardi, Rimini et Weber, 1980, entre autres)."},
    {t:'EPR a-t-il été réfuté ?',statut:'etabli',d:"Pas exactement. Les prédictions quantiques invoquées par EPR sont confirmées. Ce que les tests de Bell réfutent, c'est la façon dont Einstein voulait compléter la théorie : des propriétés locales, fixées à l'avance. Que la fonction d'onde soit complète reste une question d'interprétation."}
   ],
   notions:[
    {t:'Paradoxe EPR',d:"Argument de 1935 selon lequel la mécanique quantique est incomplète, fondé sur des corrélations entre particules séparées."},
    {t:'Élément de réalité',d:"Pour EPR, toute grandeur dont on peut prédire la valeur avec certitude sans perturber le système."},
    {t:'Complétude',d:"Propriété d'une théorie dont chaque élément de la réalité a un correspondant dans la description."},
    {t:'Localité',d:"Hypothèse selon laquelle une action en un lieu ne peut pas modifier instantanément l'état réel d'un système éloigné."},
    {t:'Intrication',d:"État d'un système composé qui ne peut pas s'écrire comme un produit d'états de ses parties ; mot forgé par Schrödinger en 1935."},
    {t:'État singulet',d:"État de deux spins ½ de spin total nul : selon n'importe quel axe commun, les résultats sont opposés."},
    {t:'Pilotage EPR',d:"Capacité d'Alice à déterminer, par le choix de sa mesure, l'état qu'elle attribue à la particule de Bob (steering, Schrödinger 1935)."},
    {t:'Non-signalement',d:"Théorème selon lequel les corrélations quantiques ne permettent pas de transmettre d'information plus vite que la lumière."},
    {t:'Variables cachées',d:"Propriétés supplémentaires, absentes de la fonction d'onde, qui fixeraient à l'avance les résultats de mesure."}
   ],
   auteurs:[
    {a:'Albert Einstein (1879-1955)',d:"Conteste la complétude de la mécanique quantique et inspire l'argument EPR (1935)."},
    {a:'Boris Podolsky (1896-1966)',d:"Rédige l'article EPR à l'Institute for Advanced Study."},
    {a:'Nathan Rosen (1909-1995)',d:"Coauteur d'EPR ; travaille aussi avec Einstein sur les « ponts » de la relativité générale."},
    {a:'Niels Bohr (1885-1962)',d:"Répond à EPR au nom de la complémentarité (1935)."},
    {a:'Erwin Schrödinger (1887-1961)',d:"Forge le mot intrication et la notion de pilotage (1935)."},
    {a:'David Bohm (1917-1992)',d:"Reformule l'expérience avec des spins (1951)."},
    {a:'H. Jeff Kimble',d:"Dirige l'équipe de Caltech qui réalise le paradoxe avec de la lumière (1992)."},
    {a:'Philipp Treutlein',d:"Dirige l'équipe de Bâle qui observe le paradoxe avec des condensats d'atomes (2018, 2023)."}
   ],
   etrange:"Einstein trouvait l'article EPR mal écrit. Il est devenu l'un des dix articles les plus influents de l'histoire des revues Physical Review, et les corrélations qu'il voulait utiliser contre la théorie servent aujourd'hui à fabriquer des clés de chiffrement.",
   retenir:["EPR (1935) : si l'on peut prédire une grandeur sans perturber le système, elle est réelle.","Deux particules corrélées permettent de prédire au choix la position ou l'impulsion de la plus lointaine : selon EPR, les deux sont réelles, et la théorie est incomplète.","Bohr répond que la réalité d'une grandeur ne se sépare pas du dispositif qui la mesure ; Schrödinger nomme l'intrication.","Les corrélations ne transmettent aucun message ; le paradoxe est réalisé en laboratoire depuis 1992, jusqu'avec des centaines d'atomes."],
   quiz:[
    {q:"Que soutiennent Einstein, Podolsky et Rosen en 1935 ?",c:["Que la mécanique quantique fait des prédictions fausses","Que la mécanique quantique est juste mais incomplète","Que la lumière est une onde","Que la relativité est fausse"],r:1,e:"EPR acceptent les prédictions de la théorie ; ils soutiennent qu'elle ne décrit pas toute la réalité."},
    {q:"Selon le critère d'EPR, quand une grandeur est-elle un « élément de réalité » ?",c:["Quand on l'a mesurée deux fois","Quand on peut prédire sa valeur avec certitude sans perturber le système","Quand elle est conservée","Quand la théorie la calcule"],r:1,e:"C'est un critère suffisant : prédiction certaine, sans aucune perturbation."},
    {q:"Alice mesure la position de la particule 1 et en déduit celle de la particule 2. Quelle hypothèse permet à EPR de dire qu'elle n'a pas modifié la particule 2 ?",c:["La conservation de l'énergie","La localité : rien de ce qu'on fait ici ne change l'état réel d'un système éloigné","Le principe d'exclusion","La quantification de l'énergie"],r:1,e:"Sans localité, la mesure d'Alice pourrait « créer » la valeur à distance, et l'argument tombe."},
    {q:"Que conteste Bohr dans sa réponse ?",c:["Les prédictions de la théorie","Le sens du critère : la réalité d'une grandeur ne se sépare pas du dispositif de mesure","L'existence des électrons","La valeur de la constante de Planck"],r:1,e:"Pour Bohr, la mesure influe sur les conditions qui définissent les prédictions possibles."},
    {q:"Alice change d'axe de mesure. Bob, qui ne regarde que ses propres résultats, peut-il le savoir ?",c:["Oui, immédiatement","Non : ses résultats restent aléatoires à 50 %, et il faut comparer les listes","Oui, s'il mesure selon le même axe","Oui, mais avec un retard"],r:1,e:"C'est le non-signalement : la corrélation n'apparaît qu'après comparaison par un canal ordinaire."},
    {q:"Quel mot Schrödinger forge-t-il en 1935 ?",c:["Complémentarité","Intrication","Décohérence","Superposition"],r:1,e:"Verschränkung, traduit par entanglement en anglais et intrication en français."}
   ],
   plus:[
    {k:'Encyclopédie',t:'The Einstein-Podolsky-Rosen Argument in Quantum Theory',s:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/qt-epr/'},
    {k:'Article',t:'The Einstein-Podolsky-Rosen paradox: from concepts to applications',s:'Reid et al., Rev. Mod. Phys. 81, 1727 (2009)',url:'https://arxiv.org/abs/0806.0270'},
    {k:'Livre',t:'The Einstein Paradox : the debate on nonlocality and incompleteness in 1935',s:'G. Bacciagaluppi et E. Crull, Cambridge, 2024'},
    {k:'Histoire',t:'The Advent and Fallout of EPR',s:'Institute for Advanced Study',url:'https://www.ias.edu/ideas/2013/epr-fallout'},
    {k:'Lien',t:'Bell et la fin du réalisme local',s:'Voir le chapitre 4.2'},
    {k:'Question ouverte',t:'Que voulait dire Einstein par « réalité » ?',s:'Séparabilité, localité et réalisme ne sont pas la même hypothèse'}
   ]},
  {id:'qa11',p:4,num:'4.2',titre:'Bell et la fin',titreAcc:'du réalisme local',
   accroche:"En 1964, un physicien du CERN transforme une querelle philosophique en expérience. Si les particules emportent des instructions cachées et si rien ne voyage plus vite que la lumière, certaines corrélations ne peuvent pas dépasser un seuil. La nature le dépasse.",
   chiffres:[{v:'2',l:"Plafond de S pour toute théorie à variables cachées locales (inégalité CHSH)"},{v:'2,83',l:"Maximum quantique, 2√2 ; Orsay mesure 2,70 en 1982"},{v:'1,3',u:'km',l:"Distance entre les deux spins du premier test sans échappatoire (Delft, 2015)"},{v:'100 000',l:"Volontaires qui ont choisi les réglages de mesure du BIG Bell Test (2016)"}],
   synthese:[
    "John Stewart Bell, physicien nord-irlandais du CERN, s'intéresse aux fondements de la mécanique quantique pendant ses loisirs. Lors d'une année de congé aux États-Unis, il reprend l'argument EPR. Son article, « On the Einstein Podolsky Rosen paradox », est reçu le 4 novembre 1964 par une revue confidentielle, Physics, qui ne vivra que quatre ans. Il est presque ignoré pendant six ans.",
    "Bell part de l'hypothèse d'Einstein. Chaque paire de particules emporterait, dès la source, des instructions cachées qui fixent les résultats de toutes les mesures possibles : ce sont les gants de l'analogie du chapitre 4.1. Et le choix fait par Alice ne pourrait pas influencer ce qui se passe chez Bob. Avec ces deux hypothèses seulement, sans rien supposer sur la nature des instructions, il démontre que les corrélations entre mesures obéissent à une inégalité. La mécanique quantique prédit qu'elle est violée pour certains angles.",
    "La conclusion de Bell est nette. Si l'on ajoute des paramètres à la théorie pour fixer les résultats individuels, tout en gardant ses prédictions, alors le réglage d'un appareil doit pouvoir influencer la lecture d'un autre, aussi éloigné soit-il. En 1969, John Clauser, Michael Horne, Abner Shimony et Richard Holt en tirent une version testable, l'inégalité CHSH. On combine quatre corrélations dans un nombre S. Toute théorie locale à variables cachées donne S ≤ 2. La mécanique quantique prédit jusqu'à 2√2, environ 2,83, une borne établie par Boris Tsirelson en 1980.",
    "Pourquoi 2 ? Supposons que chaque paire porte quatre réponses fixées d'avance, valant +1 ou −1 : deux pour les réglages possibles d'Alice, deux pour ceux de Bob. La combinaison qui définit S vaut alors toujours +2 ou −2, quelles que soient les réponses. Une moyenne de nombres égaux à ±2 ne peut pas dépasser 2. Pour aller au-delà, il faut que les réponses ne soient pas toutes fixées d'avance, ou que le choix d'un côté influence l'autre.",
    "La première expérience a lieu à Berkeley en 1972. Stuart Freedman et John Clauser mesurent les polarisations de paires de photons émises par des atomes de calcium : l'inégalité est violée, en accord avec la mécanique quantique. À l'époque, ce genre de recherche passe pour marginal. Restent des failles : rien ne garantit que les deux côtés n'ont pas pu communiquer, ni que les photons détectés sont représentatifs de tous les autres.",
    "À Orsay, Alain Aspect et ses collègues Philippe Grangier, Gérard Roger et Jean Dalibard perfectionnent le dispositif. En 1982, ils mesurent S = 2,697 ± 0,015, la violation la plus nette obtenue jusque-là. Surtout, dans une troisième expérience, des commutateurs optiques changent l'orientation des mesures pendant que les photons sont en vol. Les corrélations violent encore l'inégalité. En 1998, à Innsbruck, l'équipe d'Anton Zeilinger tire ces réglages au hasard.",
    "Il faut attendre 2015 pour fermer toutes les failles principales en même temps. À Delft, l'équipe de Ronald Hanson intrique deux spins d'électrons dans des diamants distants de 1,3 kilomètre et obtient S = 2,42 ± 0,20 sur 245 essais. En décembre, deux équipes à Vienne et au NIST confirment avec des photons. Puis on s'attaque à la liberté de choix des réglages : le 30 novembre 2016, environ 100 000 volontaires les fournissent en jouant en ligne ; en 2018, la lumière de quasars émise il y a des milliards d'années décide. En 2023, une équipe de l'ETH Zurich réalise le test avec des circuits supraconducteurs reliés par un tube cryogénique de 30 mètres.",
    "Le prix Nobel 2022 récompense Aspect, Clauser et Zeilinger. Le réalisme local, au sens précis de Bell, est réfuté par l'expérience. Il faut abandonner au moins une hypothèse : la localité (comme dans la théorie de Bohm), l'idée que les résultats préexistent à la mesure (comme dans les lectures de Copenhague ou le QBism), l'unicité des résultats (Everett), ou l'indépendance des réglages (le superdéterminisme). Le choix relève des interprétations (chapitre 5.2). Les corrélations de Bell servent déjà à produire des nombres aléatoires certifiés et des clés de chiffrement."
   ],
   textes:[
    {p:0,t:"Le 4 novembre 1964, la revue Physics reçoit l'article de John Bell, théoricien du CERN. La revue a peu vécu ; l'article a fondé l'information quantique.",ref:"CERN, « Fifty years of Bell's theorem » (2014)",url:'https://home.cern/news/news/physics/fifty-years-bells-theorem'},
    {p:0,t:"L'article accumule moins d'une douzaine de citations au cours de ses six premières années.",ref:"APS News, « November 1964: John Stewart Bell Quietly Rings in New Era of Quantum Theory » (2022)",url:'https://www.aps.org/apsnews/2022/10/john-stewart-bell-quantum-theory'},
    {p:2,t:"Le réglage d'un appareil doit pouvoir influencer la lecture d'un autre : « can influence the reading of another instrument, however remote ».",ref:"J. S. Bell, Physics 1, 195 (1964)",url:'https://cds.cern.ch/record/111654/files/vol1p195-200_001.pdf'},
    {p:4,t:"Les données sur la cascade du calcium violent les restrictions des variables cachées locales avec une grande précision statistique.",ref:"S. J. Freedman, J. F. Clauser, Phys. Rev. Lett. 28, 938 (1972)",url:'https://doi.org/10.1103/PhysRevLett.28.938'},
    {p:5,t:"S = 2,697 ± 0,015, pour une prédiction quantique de 2,70 ± 0,05.",ref:"A. Aspect, P. Grangier, G. Roger, Phys. Rev. Lett. 49, 91 (1982) ; d'après arXiv 2212.05535",url:'https://arxiv.org/abs/2212.05535'},
    {p:5,t:"Avec des analyseurs qui varient dans le temps, l'inégalité de Bell est violée de 5 écarts-types.",ref:"A. Aspect, J. Dalibard, G. Roger, Phys. Rev. Lett. 49, 1804 (1982)",url:'https://doi.org/10.1103/PhysRevLett.49.1804'},
    {p:6,t:"245 essais, S = 2,42 ± 0,20, spins séparés de 1,3 km.",ref:"B. Hensen et al., Nature 526, 682 (2015)",url:'https://arxiv.org/abs/1508.05949'},
    {p:6,t:"Le 30 novembre 2016, plus de 100 000 personnes fournissent plus de 90 millions de bits pour choisir les réglages de treize expériences.",ref:"The BIG Bell Test Collaboration, Nature 557, 212 (2018) ; Max-Planck-Institut für Quantenoptik",url:'https://www.mpq.mpg.de/5650359/18_05_10'},
    {p:6,t:"Réglages choisis par la couleur de photons de quasars : toute influence locale cachée devrait remonter à au moins 7,8 milliards d'années.",ref:"D. Rauch et al., Phys. Rev. Lett. 121, 080403 (2018)",url:'https://arxiv.org/abs/1808.05966'},
    {p:6,t:"Plus d'un million d'essais, S = 2,0747 ± 0,0033, qubits reliés par un lien cryogénique de 30 mètres.",ref:"S. Storz et al., Nature 617, 265 (2023)",url:'https://doi.org/10.1038/s41586-023-05885-0'},
    {p:7,t:"Motivation : « for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science ».",ref:"Nobel Prize in Physics 2022, communiqué",url:'https://www.nobelprize.org/prizes/physics/2022/press-release/'}
   ],
   figs:['qa11-curve','qa11-scale','qa11-orsay','qa11-loopholes'],
   sim:'bell',
   formules:[{f:'S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)',d:"Le paramètre CHSH. E est la corrélation moyenne, entre −1 et +1, des résultats d'Alice et de Bob pour un couple de réglages."},{f:'|S| ≤ 2',d:"Pour toute théorie où les résultats sont fixés localement d'avance. C'est l'inégalité de Bell sous sa forme CHSH (1969)."},{f:'|S| ≤ 2√2 ≈ 2,83',d:"Le maximum permis par la mécanique quantique (Tsirelson, 1980), atteint avec des axes décalés de 45°."}],
   experiences:[
    {y:'1964',t:'Bell',d:"Le théorème : les variables cachées locales ne peuvent reproduire toutes les prédictions quantiques.",ref:'Physics 1, 195',url:'https://cds.cern.ch/record/111654/files/vol1p195-200_001.pdf'},
    {y:'1972',t:'Freedman et Clauser, Berkeley',d:"Première violation, avec des photons du calcium.",ref:'Phys. Rev. Lett. 28, 938',url:'https://doi.org/10.1103/PhysRevLett.28.938'},
    {y:'1982',t:'Aspect et coll., Orsay',d:"Violation de 40 écarts-types ; réglages changés pendant le vol.",ref:'Phys. Rev. Lett. 49, 91 et 1804',url:'https://doi.org/10.1103/PhysRevLett.49.1804'},
    {y:'2015',t:'Delft ; Vienne ; NIST',d:"Premiers tests sans échappatoire majeure.",ref:'Nature 526, 682 ; PRL 115, 250401 et 250402',url:'https://arxiv.org/abs/1508.05949'},
    {y:'2016',t:'BIG Bell Test',d:"Réglages choisis par environ 100 000 volontaires.",ref:'Nature 557, 212 (2018)',url:'https://arxiv.org/abs/1805.04431'},
    {y:'2018',t:'Cosmic Bell Test',d:"Réglages choisis par la lumière de quasars lointains.",ref:'Phys. Rev. Lett. 121, 080403',url:'https://arxiv.org/abs/1808.05966'},
    {y:'2023',t:'ETH Zurich',d:"Test sans échappatoire avec des circuits supraconducteurs.",ref:'Nature 617, 265',url:'https://doi.org/10.1038/s41586-023-05885-0'}
   ],
   debats:[
    {t:'Le réalisme local est-il réfuté ?',statut:'etabli',d:"Oui, au sens précis de Bell : aucune théorie où les résultats sont fixés localement d'avance, avec des réglages indépendants, ne reproduit les données. Depuis 2015, les failles principales sont fermées simultanément, dans des systèmes physiques très différents."},
    {t:'Que faut-il abandonner : la localité ou le réalisme ?',statut:'debattu',d:"Bell pensait que le monde lui-même est non local, et des philosophes comme Tim Maudlin défendent cette lecture. D'autres jugent que c'est l'idée de résultats préexistants qui tombe, et que la localité est sauve. Everett échappe au dilemme en refusant l'unicité des résultats."},
    {t:'Le superdéterminisme',statut:'speculatif',d:"Si les réglages et les paires étaient corrélés depuis l'origine de l'univers, l'inégalité pourrait être violée sans non-localité. L'hypothèse ne peut pas être exclue par l'expérience, mais elle est jugée peu plausible par la plupart des physiciens. Quelques chercheurs, comme Sabine Hossenfelder et Tim Palmer, la défendent."},
    {t:'La non-localité permet-elle de communiquer plus vite que la lumière ?',statut:'etabli',d:"Non. La violation n'apparaît qu'en comparant les résultats des deux côtés. Chaque côté, pris seul, voit un hasard parfait (voir le chapitre 4.1)."}
   ],
   notions:[
    {t:'Théorème de Bell',d:"Aucune théorie à variables cachées locales ne peut reproduire toutes les prédictions de la mécanique quantique (1964)."},
    {t:'Inégalité CHSH',d:"Forme testable de l'inégalité de Bell : |S| ≤ 2 pour toute théorie locale à variables cachées (1969)."},
    {t:'Réalisme local',d:"Conjonction de deux hypothèses : les résultats sont fixés avant la mesure, et aucune influence ne dépasse la vitesse de la lumière."},
    {t:'Borne de Tsirelson',d:"Valeur maximale de S en mécanique quantique : 2√2 (1980)."},
    {t:'Échappatoire de localité',d:"Possibilité qu'un signal ait informé un côté du réglage choisi de l'autre côté."},
    {t:'Échappatoire de détection',d:"Possibilité que les seules particules détectées ne soient pas représentatives de toutes les paires."},
    {t:'Liberté de choix',d:"Hypothèse que les réglages sont indépendants des paires mesurées ; sa négation est le superdéterminisme."},
    {t:'Test sans échappatoire',d:"Expérience de Bell qui ferme simultanément les failles principales (depuis 2015)."},
    {t:'Non-localité',d:"Propriété de corrélations qui ne peuvent s'expliquer par des causes locales communes."}
   ],
   auteurs:[
    {a:'John Stewart Bell (1928-1990)',d:"Démontre son théorème en 1964, au retour d'une année aux États-Unis."},
    {a:'John Clauser',d:"Coauteur de l'inégalité CHSH (1969) et de la première expérience (1972) ; Nobel 2022."},
    {a:'Stuart Freedman (1944-2012)',d:"Réalise avec Clauser le test de 1972 à Berkeley."},
    {a:'Abner Shimony (1928-2015)',d:"Physicien et philosophe, coauteur de l'inégalité CHSH."},
    {a:'Alain Aspect',d:"Mène les expériences d'Orsay (1981-1982) ; Nobel 2022."},
    {a:'Anton Zeilinger',d:"Tests de Bell avec réglages aléatoires, téléportation quantique, Cosmic Bell Test ; Nobel 2022."},
    {a:'Boris Tsirelson (1950-2020)',d:"Établit la borne quantique 2√2 (1980)."},
    {a:'Ronald Hanson',d:"Dirige à Delft le premier test sans échappatoire (2015)."}
   ],
   etrange:"Dans le Cosmic Bell Test de 2018, les réglages des mesures ont été choisis par la couleur de photons partis de quasars il y a 7,8 et 12,2 milliards d'années. Pour tricher, une conspiration locale aurait dû être préparée avant même la formation de la Terre.",
   retenir:["Bell (1964) : des instructions cachées locales imposent une limite aux corrélations ; la mécanique quantique la dépasse.","Forme CHSH : |S| ≤ 2 en théorie locale, jusqu'à 2√2 ≈ 2,83 en quantique.","Clauser (1972), Aspect (1982), puis les tests sans échappatoire de 2015 donnent tous raison à la mécanique quantique ; Nobel 2022.","Le réalisme local est réfuté ; quelle hypothèse abandonner (localité, résultats préexistants, unicité, indépendance des réglages) reste une question d'interprétation."],
   quiz:[
    {q:"Que démontre le théorème de Bell ?",c:["Que la mécanique quantique est fausse","Qu'aucune théorie à variables cachées locales ne reproduit toutes les prédictions quantiques","Qu'on peut communiquer plus vite que la lumière","Que les particules n'existent pas"],r:1,e:"Il oppose deux familles de théories sur un point testable."},
    {q:"Dans le test CHSH, quelle valeur de S aucune théorie locale à variables cachées ne peut dépasser ?",c:["1","2","2√2","4"],r:1,e:"|S| ≤ 2. La mécanique quantique va jusqu'à 2√2 ≈ 2,83."},
    {q:"Pourquoi des réponses fixées d'avance limitent-elles S à 2 ?",c:["Parce que les détecteurs sont imparfaits","Parce que la combinaison des quatre réponses ±1 vaut toujours +2 ou −2, et qu'une moyenne de ±2 ne dépasse pas 2","Parce que la lumière est trop lente","Parce que les photons se désintègrent"],r:1,e:"a(b − b′) + a′(b + b′) : un des deux termes vaut 0, l'autre ±2."},
    {q:"Qu'apporte la troisième expérience d'Orsay (1982) ?",c:["Elle utilise des électrons","Elle change l'orientation des mesures pendant le vol des photons","Elle mesure la vitesse de la lumière","Elle atteint S = 4"],r:1,e:"Elle s'attaque à l'échappatoire de localité : un côté ne peut pas être prévenu à temps du réglage de l'autre."},
    {q:"Que signifie « sans échappatoire » pour les tests de 2015 ?",c:["Qu'aucune erreur de mesure n'a été commise","Que les failles de localité et de détection sont fermées en même temps","Que les particules ne peuvent pas s'échapper du laboratoire","Que le test a été répété mille fois"],r:1,e:"Auparavant, chaque expérience devait faire au moins une hypothèse supplémentaire."},
    {q:"Le superdéterminisme permettrait d'expliquer les résultats sans non-localité. Pourquoi est-il peu populaire ?",c:["Parce qu'il contredit la relativité","Parce qu'il suppose une corrélation, présente depuis l'origine, entre les réglages choisis et les paires mesurées","Parce qu'il a été réfuté par Aspect","Parce qu'il prédit S = 3"],r:1,e:"L'hypothèse n'est pas testable de façon décisive, mais elle met en cause l'indépendance des choix expérimentaux, sur laquelle repose toute la méthode expérimentale."}
   ],
   plus:[
    {k:'Encyclopédie',t:"Bell's Theorem",s:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/bell-theorem/'},
    {k:'Nobel',t:'Aspect, Clauser et Zeilinger, 2022 : dossier scientifique',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/2022/summary/'},
    {k:'Article',t:"Bell's theorem: the naive view of an experimentalist",s:'A. Aspect (2002), arXiv',url:'https://arxiv.org/abs/quant-ph/0402001'},
    {k:'Livre',t:'Speakable and Unspeakable in Quantum Mechanics',s:'J. S. Bell, Cambridge University Press, 1987'},
    {k:'Lien',t:'Les interprétations rivales',s:'Voir le chapitre 5.2'},
    {k:'Question ouverte',t:'Qu’est-ce qu’une cause, si des corrélations ne s’expliquent pas par des causes locales ?',s:'Un débat actif en philosophie de la physique'}
   ]},
  {id:'qa12',p:5,num:'5.1',titre:'Décohérence et',titreAcc:'problème de la mesure',
   accroche:"La théorie autorise un atome à être ici et là à la fois. Rien ne l'empêche, en principe, de placer un chat dans la même situation. Pourquoi ne voit-on jamais de chat à la fois mort et vivant ? Une partie de la réponse tient à l'environnement, qui observe tout, tout le temps. L'autre partie reste ouverte.",
   chiffres:[{v:'10⁻²³',u:'s',l:"Temps de décohérence estimé pour un gramme de matière dans deux positions séparées d'un centimètre"},{v:'10⁴⁰',l:"Rapport entre son temps de relaxation et son temps de décohérence (Zurek)"},{v:'1996',l:"Serge Haroche et son équipe observent la décohérence en train de se produire"},{v:'16',u:'µg',l:"Le « chat » le plus lourd jamais préparé : un petit cristal (ETH Zurich, 2023)"}],
   synthese:[
    "L'équation de Schrödinger est linéaire : si un atome peut être dans l'état A ou dans l'état B, il peut aussi être dans une superposition des deux. Un appareil qui le mesure interagit avec lui et devrait, selon la même équation, se retrouver dans une superposition de « l'aiguille indique A » et « l'aiguille indique B ». Puis l'observateur qui regarde l'aiguille. Or on lit toujours un résultat unique. Les manuels ajoutent une seconde règle, la réduction du paquet d'ondes, formalisée par John von Neumann en 1932. Mais à quel moment s'applique-t-elle, et pourquoi ? C'est le problème de la mesure.",
    "En 1935, dans la foulée du débat EPR, Schrödinger pousse le raisonnement jusqu'à l'absurde. Un chat est enfermé dans une boîte avec un atome radioactif, un compteur Geiger et un flacon de poison. Si l'atome se désintègre, le compteur déclenche un marteau qui brise le flacon. Au bout d'une heure, la théorie appliquée sans restriction décrit le chat comme une superposition de vivant et de mort. Schrödinger qualifie ce genre de cas de burlesque : il veut montrer qu'on ne peut pas prendre la fonction d'onde pour une image littérale de la réalité.",
    "La décohérence part d'un constat simple : aucun objet n'est isolé. Des molécules d'air, des photons, et jusqu'au rayonnement fossile de l'univers rebondissent sans cesse sur lui. Chacune de ces collisions emporte une trace de sa position. La superposition ne disparaît pas : elle s'étend à l'environnement, qui devient intriqué avec l'objet. Mais les interférences entre les deux branches, qui seules signalent la superposition, deviennent inaccessibles. Vu de l'intérieur, l'objet se comporte comme s'il était soit ici, soit là. L'idée est esquissée par Dieter Zeh en 1970 et développée par Wojciech Zurek à partir de 1981.",
    "Le processus est d'une rapidité vertigineuse pour les objets ordinaires. Selon une estimation de Zurek, un gramme de matière à température ambiante, placé dans deux positions séparées d'un centimètre, perd sa cohérence environ 10⁴⁰ fois plus vite que le frottement de l'air ne freine son mouvement : de l'ordre de 10⁻²³ seconde. Même le seul rayonnement fossile suffit à décohérer un grain de poussière. Voilà pourquoi on ne voit pas de chats superposés.",
    "La décohérence explique aussi pourquoi le monde paraît fait de positions plutôt que de superpositions de positions. L'environnement interagit avec les objets à travers leur position. Seuls les états qui résistent à cette surveillance, que Zurek appelle états pointeurs, survivent. Ils laissent en outre de nombreuses copies d'eux-mêmes dans l'environnement : c'est parce que des milliards de photons portent la même information sur la position d'une tasse que tous les observateurs la voient au même endroit.",
    "La décohérence a été observée en direct. En 1996, à l'École normale supérieure, l'équipe de Serge Haroche place un champ de quelques photons, piégé dans une cavité, dans une superposition de deux phases différentes : l'équivalent d'une aiguille pointant dans deux directions. Elle voit la superposition se dégrader en mélange, d'autant plus vite que les deux états sont éloignés. Haroche partage le prix Nobel 2012 avec David Wineland. En 2003, à Vienne, des molécules de fullerène traversent un interféromètre où l'on laisse entrer un peu de gaz : le contraste des franges chute exponentiellement avec la pression, comme la théorie le prévoit.",
    "La frontière entre quantique et classique recule pourtant sans cesse. Des molécules de plus de 25 000 unités de masse atomique interfèrent avec elles-mêmes (chapitre 2.1). En 2023, une équipe de l'ETH Zurich place un cristal de 16 microgrammes, soit environ 10¹⁷ atomes, dans une superposition de deux oscillations opposées. Aucune limite fondamentale n'a été trouvée : tant que l'objet est assez isolé, la superposition tient. C'est exactement le défi des ordinateurs quantiques, qui luttent contre la décohérence (chapitre 6.1).",
    "Reste ce que la décohérence n'explique pas. Elle montre pourquoi les interférences disparaissent et quels états deviennent robustes. Mais l'état global, objet plus environnement, reste une superposition des deux branches. Rien dans ce mécanisme ne dit pourquoi on observe l'une plutôt que l'autre, ni même qu'une seule se réalise. Pour la plupart des spécialistes, y compris plusieurs pionniers du domaine, la décohérence ne résout pas à elle seule le problème de la mesure. Elle déplace la question vers les interprétations (chapitre 5.2)."
   ],
   textes:[
    {p:1,t:"Schrödinger juge qu'on peut construire des cas « ganz burleske » (tout à fait burlesques), comme celui du chat.",ref:"E. Schrödinger, « Die gegenwärtige Situation in der Quantenmechanik », Die Naturwissenschaften 23, 807 (1935)",url:'https://doi.org/10.1007/BF01491891'},
    {p:2,t:"L'idée que l'interaction avec l'environnement explique l'apparence classique est posée dès 1970.",ref:"H. D. Zeh, « On the interpretation of measurement in quantum theory », Found. Phys. 1, 69 (1970)",url:'https://doi.org/10.1007/BF00708656'},
    {p:3,t:"Pour 1 gramme, 1 centimètre et 300 K, la décohérence est environ 10⁴⁰ fois plus rapide que la relaxation : de l'ordre de 10⁻²³ seconde.",ref:"W. H. Zurek, « Decoherence and the transition from quantum to classical — revisited », Los Alamos Science 27 (2002)",url:'https://arxiv.org/abs/quant-ph/0306072'},
    {p:3,t:"Le rayonnement fossile suffit à décohérer rapidement des objets aussi petits que des grains de poussière (Joos et Zeh, 1985).",ref:"W. H. Zurek, Rev. Mod. Phys. 75, 715 (2003)",url:'https://arxiv.org/abs/quant-ph/0105127'},
    {p:5,t:"Une superposition mésoscopique de champs aux phases distinctes, l'équivalent d'un « chat de Schrödinger », se transforme en mélange statistique sous les yeux des expérimentateurs.",ref:"M. Brune et al., Phys. Rev. Lett. 77, 4887 (1996)",url:'https://doi.org/10.1103/PhysRevLett.77.4887'},
    {p:5,t:"Le contraste des franges de fullerènes C₇₀ décroît exponentiellement avec la pression du gaz, en accord quantitatif avec la théorie de la décohérence.",ref:"K. Hornberger et al., Phys. Rev. Lett. 90, 160401 (2003)",url:'https://arxiv.org/abs/quant-ph/0303093'},
    {p:6,t:"Un résonateur mécanique d'une masse effective de 16,2 µg, préparé dans des états de chat de Schrödinger.",ref:"M. Bild et al., Science 380, 274 (2023)",url:'https://arxiv.org/abs/2211.00449'},
    {p:7,t:"Les implications de la décohérence pour le problème de la mesure restent un sujet de grande controverse.",ref:"M. Schlosshauer, Rev. Mod. Phys. 76, 1267 (2004)",url:'https://arxiv.org/abs/quant-ph/0312059'}
   ],
   figs:['qa12-cat','qa12-env','qa12-fullerene','qa12-border'],
   sim:'decoh',
   formules:[{f:'a|A⟩ + b|B⟩',d:"Un objet en superposition de deux états. Les probabilités |a|² et |b|² donnent les chances de chaque résultat ; les termes croisés a·b* portent la superposition et produisent les interférences."},{f:'a·b*  →  a·b* × e^(−t/τ)',d:"La décohérence fait décroître les termes croisés en un temps τ ; les probabilités |a|² et |b|², elles, ne bougent pas."},{f:'τ ≈ T × (λ / Δx)²',d:"Estimation de Zurek : le temps de décohérence τ vaut le temps de relaxation T, multiplié par le carré du rapport entre la longueur d'onde thermique λ et la séparation Δx. Pour un objet macroscopique, ce rapport est minuscule."}],
   experiences:[
    {y:'1935',t:'Schrödinger',d:"L'expérience de pensée du chat.",ref:'Die Naturwissenschaften 23, 807',url:'https://doi.org/10.1007/BF01491891'},
    {y:'1970',t:'Zeh',d:"L'environnement comme clé de l'apparence classique.",ref:'Found. Phys. 1, 69',url:'https://doi.org/10.1007/BF00708656'},
    {y:'1996',t:'Haroche et coll., ENS',d:"La décohérence d'un « chat » de photons observée en direct.",ref:'Phys. Rev. Lett. 77, 4887',url:'https://doi.org/10.1103/PhysRevLett.77.4887'},
    {y:'2000',t:'Wineland et coll., NIST',d:"Décohérence d'ions piégés contrôlée par un réservoir artificiel.",ref:'Nature 403, 269'},
    {y:'2003',t:'Arndt, Zeilinger et coll., Vienne',d:"Décohérence par collisions sur des fullerènes.",ref:'Phys. Rev. Lett. 90, 160401',url:'https://arxiv.org/abs/quant-ph/0303093'},
    {y:'2023',t:'Chu et coll., ETH Zurich',d:"Superposition d'un cristal de 16 µg.",ref:'Science 380, 274',url:'https://arxiv.org/abs/2211.00449'}
   ],
   debats:[
    {t:'La décohérence est-elle un phénomène réel ?',statut:'etabli',d:"Oui. Elle découle de la mécanique quantique ordinaire et a été mesurée quantitativement dans des cavités, des ions piégés, des interféromètres à molécules et des circuits supraconducteurs."},
    {t:'La décohérence résout-elle le problème de la mesure ?',statut:'debattu',d:"Elle explique la disparition des interférences et le choix des états robustes, pas l'unicité du résultat. Pour les partisans d'Everett, c'est suffisant : toutes les branches existent. Pour les autres, il manque une pièce, que chaque interprétation fournit à sa façon."},
    {t:'Y a-t-il une taille au-delà de laquelle la superposition devient impossible ?',statut:'speculatif',d:"Certains modèles, dits d'effondrement objectif, le prédisent, parfois en lien avec la gravité (Diósi, Penrose). Aucune expérience n'a encore observé une telle limite ; les tests se poursuivent (chapitre 5.2)."},
    {t:'Faut-il un observateur conscient pour « réduire » la fonction d’onde ?',statut:'speculatif',d:"Cette idée, défendue par Wigner dans les années 1960, est très minoritaire. La décohérence montre que n'importe quelle interaction avec l'environnement suffit à effacer les interférences, sans observateur humain."}
   ],
   notions:[
    {t:'Problème de la mesure',d:"Contradiction apparente entre l'évolution linéaire de la fonction d'onde, qui produit des superpositions, et l'observation de résultats uniques."},
    {t:'Réduction du paquet d’ondes',d:"Règle selon laquelle la fonction d'onde « saute » vers l'état correspondant au résultat obtenu (von Neumann, 1932)."},
    {t:'Chat de Schrödinger',d:"Expérience de pensée de 1935 où un atome en superposition est relié à la vie d'un chat."},
    {t:'Décohérence',d:"Perte des interférences entre composantes d'une superposition, due à l'intrication avec l'environnement."},
    {t:'Matrice densité',d:"Description d'un système qui permet de distinguer une superposition (termes hors diagonale) d'un simple mélange."},
    {t:'États pointeurs',d:"États qui résistent à la surveillance par l'environnement, comme les positions bien définies des objets macroscopiques."},
    {t:'Darwinisme quantique',d:"Idée de Zurek selon laquelle l'environnement diffuse de multiples copies de l'information sur les états pointeurs, ce qui les rend objectifs."},
    {t:'Temps de décohérence',d:"Durée caractéristique de la perte de cohérence ; extrêmement courte pour les objets macroscopiques."}
   ],
   auteurs:[
    {a:'Erwin Schrödinger (1887-1961)',d:"Imagine le chat en 1935 pour souligner l'absurdité d'une lecture naïve de la fonction d'onde."},
    {a:'John von Neumann (1903-1957)',d:"Formalise la mesure et la réduction du paquet d'ondes (1932)."},
    {a:'Hans Dieter Zeh (1932-2018)',d:"Pose les bases de la décohérence (1970)."},
    {a:'Wojciech Zurek',d:"Développe la décohérence, les états pointeurs et le darwinisme quantique."},
    {a:'Serge Haroche',d:"Observe la décohérence d'un « chat » de photons (1996) ; Nobel 2012."},
    {a:'David Wineland',d:"Manipule des ions piégés un par un ; Nobel 2012."},
    {a:'Markus Arndt',d:"Interférences et décohérence de grosses molécules à Vienne."},
    {a:'Yiwen Chu',d:"Dirige à l'ETH Zurich l'équipe du cristal de 16 µg en superposition (2023)."}
   ],
   etrange:"Le rayonnement fossile, cette lumière refroidie émise 380 000 ans après le big bang, suffit à lui seul à détruire les superpositions d'un grain de poussière. Même au fond de l'espace intergalactique, un objet n'est jamais vraiment seul.",
   retenir:["Problème de la mesure : l'équation de Schrödinger produit des superpositions, mais on observe toujours un résultat unique.","Décohérence : l'environnement s'intrique avec l'objet et rend les interférences inaccessibles, en un temps minuscule pour les objets ordinaires.","Elle a été observée en direct (Haroche, 1996 ; Vienne, 2003) ; des objets de plus en plus lourds sont placés en superposition (16 µg en 2023).","Elle n'explique pas pourquoi un résultat unique se réalise : la question passe aux interprétations."],
   quiz:[
    {q:"Qu'est-ce que le problème de la mesure ?",c:["La difficulté de fabriquer des appareils précis","Le conflit entre l'évolution linéaire qui produit des superpositions et l'observation de résultats uniques","L'impossibilité de mesurer la vitesse de la lumière","L'erreur systématique des compteurs Geiger"],r:1,e:"La théorie, appliquée à l'appareil lui-même, prédit des superpositions qu'on n'observe jamais."},
    {q:"Que voulait montrer Schrödinger avec son chat ?",c:["Que les chats sont des objets quantiques","Qu'une lecture littérale de la fonction d'onde mène à l'absurde","Que la radioactivité est dangereuse","Que la décohérence existe"],r:1,e:"Il jugeait ce genre de cas « burlesque » : une critique, pas une description de la réalité."},
    {q:"Pourquoi les superpositions d'objets macroscopiques disparaissent-elles si vite ?",c:["Parce que la gravité les détruit toujours","Parce que d'innombrables particules de l'environnement enregistrent leur position","Parce que les objets lourds n'ont pas de fonction d'onde","Parce que la lumière les éclaire trop fort"],r:1,e:"Chaque collision emporte de l'information sur la position ; les interférences deviennent inaccessibles en un temps de l'ordre de 10⁻²³ s pour un gramme."},
    {q:"Dans l'expérience de Vienne (2003), que se passe-t-il quand on augmente la pression du gaz ?",c:["Les molécules vont plus vite","Le contraste des franges d'interférence diminue exponentiellement","Les franges deviennent plus nettes","Les molécules se brisent"],r:1,e:"Chaque collision avec le gaz trahit le chemin suivi."},
    {q:"Quelle affirmation sur la décohérence est correcte ?",c:["Elle prouve qu'un seul résultat se réalise","Elle explique la disparition des interférences, mais pas à elle seule l'unicité du résultat","Elle nécessite un observateur conscient","Elle n'a jamais été observée"],r:1,e:"C'est le point clé : la décohérence est réelle et mesurée, mais le problème de la mesure n'est pas clos pour autant."}
   ],
   plus:[
    {k:'Article',t:'Decoherence, the measurement problem, and interpretations of quantum mechanics',s:'M. Schlosshauer, Rev. Mod. Phys. (2004)',url:'https://arxiv.org/abs/quant-ph/0312059'},
    {k:'Article',t:'Decoherence and the transition from quantum to classical — revisited',s:'W. H. Zurek (2002)',url:'https://arxiv.org/abs/quant-ph/0306072'},
    {k:'Nobel',t:'Haroche et Wineland, 2012',s:'nobelprize.org',url:'https://www.nobelprize.org/prizes/physics/2012/summary/'},
    {k:'Encyclopédie',t:'The Role of Decoherence in Quantum Mechanics',s:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/qm-decoherence/'},
    {k:'Lien',t:'Les interprétations rivales',s:'Voir le chapitre 5.2'},
    {k:'Question ouverte',t:'Où passe la frontière entre le quantique et le classique, s’il y en a une ?',s:'Des tests sur des objets de plus en plus massifs sont en cours'}
   ]},
  {id:'qa13',p:5,num:'5.2',titre:'Les interprétations',titreAcc:'rivales',
   accroche:"Copenhague, mondes multiples, onde pilote, effondrement spontané, QBism : toutes ces lectures prédisent les mêmes résultats d'expérience, à une exception près. Elles décrivent pourtant des mondes radicalement différents. Un siècle après la naissance de la théorie, les physiciens ne sont toujours pas d'accord.",
   chiffres:[{v:'36',u:'%',l:"des chercheurs interrogés par Nature en 2025 préfèrent l'interprétation de Copenhague"},{v:'15',u:'%',l:"choisissent les mondes multiples d'Everett"},{v:'7',u:'%',l:"choisissent l'onde pilote de Bohm"},{v:'24',u:'%',l:"seulement se disent sûrs que leur interprétation est la bonne"}],
   synthese:[
    "La mécanique quantique est un algorithme d'une précision inégalée : on prépare un système, on calcule une fonction d'onde, on en tire des probabilités. Ce qu'elle dit du monde est une autre affaire. Que décrit ψ ? Que se passe-t-il pendant une mesure ? Pour son centenaire, en 2025, la revue Nature a interrogé plus de 1 100 chercheurs. 36 % choisissent Copenhague, 17 % une lecture épistémique comme le QBism, 15 % les mondes multiples et 7 % l'onde pilote. Seuls 24 % se disent sûrs de leur choix.",
    "L'interprétation de Copenhague n'est pas une doctrine unique, mais un ensemble de positions issues de Bohr, Heisenberg et Born dans les années 1920. Les appareils de mesure doivent être décrits en langage classique, et la fonction d'onde est un outil pour prédire des résultats, pas une image de la réalité. La mesure est un fait premier, non analysé. On lui reproche de laisser floue la frontière entre système quantique et appareil classique, la « coupure de Heisenberg ». Beaucoup de physiciens l'appliquent sans état d'âme, attitude que David Mermin a résumée en 1989 par la formule « tais-toi et calcule ».",
    "En 1957, Hugh Everett, doctorant de John Wheeler à Princeton, prend l'équation de Schrödinger au pied de la lettre : elle s'applique toujours, la fonction d'onde ne s'effondre jamais. Lors d'une mesure, l'observateur s'intrique avec le système. Chaque résultat se réalise dans une branche, et chaque branche contient une version de l'observateur qui voit ce résultat. Bryce DeWitt popularise l'idée en 1970 sous le nom de « mondes multiples ». La décohérence explique pourquoi les branches ne se voient plus. La difficulté principale : si tous les résultats se produisent, que signifie la probabilité de 50 % ?",
    "Dès 1927, Louis de Broglie propose qu'une onde guide des particules bien réelles. David Bohm reprend et complète l'idée en 1952. Les particules ont à tout instant une position définie ; la fonction d'onde, qui passe par les deux fentes, guide chacune d'elles par une seule. La théorie est déterministe : le hasard vient de notre ignorance des positions de départ. Elle reproduit toutes les prédictions quantiques, au prix d'une non-localité explicite, ce qui intéressa justement John Bell. En 2011, à Toronto, des mesures faibles ont reconstitué les trajectoires moyennes de photons dans des fentes de Young, de la forme prévue par Bohm, sans pour autant trancher en sa faveur.",
    "Une troisième voie modifie la théorie elle-même. En 1986, GianCarlo Ghirardi, Alberto Rimini et Tullio Weber ajoutent à l'équation de Schrödinger des localisations spontanées et aléatoires. Pour une particule isolée, elles sont rarissimes, environ une tous les quelques centaines de millions d'années. Mais l'aiguille d'un appareil contient quelque 10²³ particules : sa superposition s'effondre en moins d'une microseconde. Roger Penrose et Lajos Diósi relient de leur côté l'effondrement à la gravité. Ces modèles font des prédictions nouvelles, donc testables : en 2020, une expérience au laboratoire souterrain du Gran Sasso a exclu la version la plus simple, sans paramètre libre, du modèle de Diósi et Penrose.",
    "D'autres lectures font de la fonction d'onde une information plutôt qu'un objet. Pour le QBism de Christopher Fuchs, Rüdiger Schack et David Mermin, ψ exprime les degrés de croyance d'un agent sur ses expériences futures, et la réduction n'est qu'une mise à jour de ces croyances. Pour la mécanique quantique relationnelle de Carlo Rovelli (1996), les propriétés d'un système n'existent que relativement à un autre système. Ces approches dissolvent le problème de la mesure. Leurs critiques leur demandent ce qui existe, au juste, en dehors des agents ou des relations.",
    "Les débats ne sont pas que des querelles de mots. Des variantes de l'expérience de pensée de « l'ami de Wigner », où un observateur décrit un autre observateur en train de mesurer, ont donné des théorèmes : Daniela Frauchiger et Renato Renner en 2018, puis une équipe menée depuis l'Australie en 2020, montrent que certaines hypothèses en apparence anodines ne peuvent pas être toutes vraies. Chaque interprétation renonce à l'une d'elles, et des expériences à petite échelle ont déjà testé ces scénarios.",
    "Le cas illustre un problème classique de philosophie des sciences : la sous-détermination de la théorie par les données. Plusieurs théories font les mêmes prédictions ; on les départage par d'autres critères, comme la simplicité des postulats, la sobriété de ce qu'elles font exister, la compatibilité avec la relativité, ou la fécondité. Everett est économe en postulats mais prodigue en mondes ; Bohm est réaliste mais non local. Peut-être la physique future, une théorie quantique de la gravitation ou un test réussi d'effondrement, tranchera-t-elle."
   ],
   textes:[
    {p:0,t:"36 % des répondants préfèrent Copenhague, 17 % des approches épistémiques, 15 % les mondes multiples, 7 % la mécanique bohmienne ; seuls 24 % jugent leur interprétation correcte.",ref:"E. Gibney, « What does quantum mechanics say about reality? », Nature 643, 1175 (2025) ; Scientific American",url:'https://www.scientificamerican.com/article/physicists-divided-on-what-quantum-mechanics-says-about-reality/'},
    {p:0,t:"Le questionnaire a été envoyé à plus de 15 000 chercheurs ; plus de 1 100 ont répondu, surtout des physiciens.",ref:"The Quantum Insider, d'après Nature (2025)",url:'https://thequantuminsider.com/2025/08/02/a-century-into-quantum-mechanics-physicists-still-cant-agree-what-it-means-nature-survey-shows/'},
    {p:2,t:"La formulation par états relatifs : la fonction d'onde universelle évolue toujours selon l'équation de Schrödinger.",ref:"H. Everett, Rev. Mod. Phys. 29, 454 (1957)",url:'https://doi.org/10.1103/RevModPhys.29.454'},
    {p:3,t:"Une interprétation en termes de variables « cachées » qui reproduit les prédictions de la mécanique quantique.",ref:"D. Bohm, Phys. Rev. 85, 166 (1952)",url:'https://doi.org/10.1103/PhysRev.85.166'},
    {p:3,t:"Des mesures faibles de l'impulsion de photons uniques permettent de reconstituer leurs trajectoires moyennes dans un interféromètre à deux fentes.",ref:"S. Kocsis et al., Science 332, 1170 (2011)",url:'https://doi.org/10.1126/science.1202218'},
    {p:4,t:"Une dynamique unifiée pour les systèmes microscopiques et macroscopiques, par localisations spontanées.",ref:"G. C. Ghirardi, A. Rimini, T. Weber, Phys. Rev. D 34, 470 (1986)",url:'https://doi.org/10.1103/PhysRevD.34.470'},
    {p:4,t:"L'expérience du Gran Sasso exclut la version naturelle, sans paramètre, du modèle de Diósi-Penrose.",ref:"S. Donadi et al., Nature Physics 17, 74 (2021)",url:'https://doi.org/10.1038/s41567-020-1008-4'},
    {p:5,t:"Le QBism : les états quantiques expriment les croyances d'un agent sur ses expériences à venir.",ref:"C. A. Fuchs, N. D. Mermin, R. Schack, Am. J. Phys. 82, 749 (2014)",url:'https://arxiv.org/abs/1311.5253'},
    {p:5,t:"La mécanique quantique relationnelle : l'état d'un système n'a de sens que relativement à un autre système.",ref:"C. Rovelli, Int. J. Theor. Phys. 35, 1637 (1996)",url:'https://arxiv.org/abs/quant-ph/9609002'},
    {p:6,t:"Une théorie quantique ne peut pas, sous certaines hypothèses, décrire de façon cohérente des agents qui l'utilisent eux-mêmes.",ref:"D. Frauchiger, R. Renner, Nature Communications 9, 3711 (2018) ; K.-W. Bong et al., Nature Physics 16, 1199 (2020)",url:'https://doi.org/10.1038/s41467-018-05739-8'}
   ],
   figs:['qa13-map','qa13-survey','qa13-everett','qa13-bohm'],
   sim:'interp',
   formules:[{f:'v = (ħ/m) · Im(∇ψ / ψ)',d:"L'équation de guidage de Bohm : la vitesse de la particule est fixée par la forme locale de la fonction d'onde."},{f:'λ ≈ 10⁻¹⁶ par seconde',d:"Taux de localisation spontanée par particule dans le modèle GRW. Multiplié par 10²³ particules, il donne un effondrement en environ 10⁻⁷ seconde."},{f:'|Ψ⟩ = Σ cᵢ |sᵢ⟩ |observateur voit i⟩',d:"Chez Everett, l'état après mesure : chaque terme est une branche. Aucun terme ne disparaît."}],
   experiences:[
    {y:'1927',t:'De Broglie, congrès Solvay',d:"Première version de l'onde pilote, vite abandonnée.",ref:'Rapports du Ve Conseil Solvay'},
    {y:'1952',t:'Bohm',d:"L'onde pilote complète, déterministe et non locale.",ref:'Phys. Rev. 85, 166',url:'https://doi.org/10.1103/PhysRev.85.166'},
    {y:'1957',t:'Everett',d:"La formulation par états relatifs, future théorie des mondes multiples.",ref:'Rev. Mod. Phys. 29, 454',url:'https://doi.org/10.1103/RevModPhys.29.454'},
    {y:'1986',t:'Ghirardi, Rimini, Weber',d:"Un modèle d'effondrement spontané, testable.",ref:'Phys. Rev. D 34, 470',url:'https://doi.org/10.1103/PhysRevD.34.470'},
    {y:'2011',t:'Steinberg et coll., Toronto',d:"Trajectoires moyennes de photons dans des fentes de Young.",ref:'Science 332, 1170',url:'https://doi.org/10.1126/science.1202218'},
    {y:'2020',t:'Gran Sasso',d:"La version simple du modèle de Diósi-Penrose est exclue.",ref:'Nature Physics 17, 74 (2021)',url:'https://doi.org/10.1038/s41567-020-1008-4'},
    {y:'2025',t:'Enquête Nature',d:"Plus de 1 100 chercheurs, aucune interprétation majoritaire.",ref:'Nature 643, 1175',url:'https://www.scientificamerican.com/article/physicists-divided-on-what-quantum-mechanics-says-about-reality/'}
   ],
   debats:[
    {t:'Laquelle est la bonne ?',statut:'debattu',d:"Aucune ne fait consensus. Copenhague domine dans l'enseignement et la pratique ; Everett et Bohm ont des défenseurs influents en physique et en philosophie ; les approches informationnelles gagnent du terrain dans l'information quantique."},
    {t:'Copenhague, Everett et Bohm font-elles les mêmes prédictions ?',statut:'etabli',d:"Oui, pour toutes les expériences réalisables aujourd'hui. Ce sont des lectures différentes d'un même formalisme. Les modèles d'effondrement objectif, eux, modifient la théorie et prédisent des écarts mesurables."},
    {t:'Les mondes multiples peuvent-ils expliquer les probabilités ?',statut:'debattu',d:"David Deutsch et David Wallace ont proposé de dériver la règle de Born à partir de la théorie de la décision ; Wojciech Zurek, à partir de la symétrie de l'intrication. Les critiques jugent ces dérivations circulaires ou incomplètes."},
    {t:'La conscience provoque-t-elle l’effondrement ?',statut:'speculatif',d:"C'est une idée ancienne (London et Bauer, Wigner), non une thèse de Copenhague au sens de Bohr. Elle est aujourd'hui très minoritaire, et aucune expérience ne la soutient."}
   ],
   notions:[
    {t:'Interprétation de Copenhague',d:"Ensemble de positions issues de Bohr, Heisenberg et Born : la fonction d'onde sert à prédire, la mesure est un fait premier décrit en langage classique."},
    {t:'Coupure de Heisenberg',d:"Frontière, mobile et mal définie, entre le système décrit quantiquement et l'appareil décrit classiquement."},
    {t:'Mondes multiples',d:"Interprétation d'Everett : la fonction d'onde ne s'effondre jamais ; chaque résultat se réalise dans une branche."},
    {t:'Onde pilote',d:"Théorie de de Broglie et Bohm où des particules aux positions définies sont guidées par la fonction d'onde."},
    {t:'Effondrement objectif',d:"Modification de l'équation de Schrödinger qui provoque des réductions spontanées, rares pour une particule, rapides pour un objet macroscopique (GRW, Diósi-Penrose)."},
    {t:'QBism',d:"Lecture où la fonction d'onde exprime les degrés de croyance d'un agent sur ses expériences futures."},
    {t:'Mécanique quantique relationnelle',d:"Lecture de Rovelli où les propriétés n'existent que relativement à d'autres systèmes."},
    {t:'Ami de Wigner',d:"Expérience de pensée où un observateur décrit quantiquement un autre observateur en train de mesurer."},
    {t:'Sous-détermination',d:"Situation où plusieurs théories rendent compte également des mêmes données."}
   ],
   auteurs:[
    {a:'Niels Bohr (1885-1962)',d:"Figure centrale de l'interprétation de Copenhague et de la complémentarité."},
    {a:'Werner Heisenberg (1901-1976)',d:"Co-fondateur de Copenhague ; la « coupure » porte son nom."},
    {a:'Hugh Everett III (1930-1982)',d:"Propose la formulation par états relatifs (1957), puis quitte la physique."},
    {a:'Bryce DeWitt (1923-2004)',d:"Popularise les « mondes multiples » (1970)."},
    {a:'David Bohm (1917-1992)',d:"Formule la théorie de l'onde pilote (1952)."},
    {a:'GianCarlo Ghirardi (1935-2018)',d:"Co-auteur du modèle d'effondrement spontané GRW (1986)."},
    {a:'Roger Penrose',d:"Propose un effondrement lié à la gravité ; Nobel 2020 pour ses travaux sur les trous noirs."},
    {a:'Christopher Fuchs',d:"Principal artisan du QBism."},
    {a:'Carlo Rovelli',d:"Propose la mécanique quantique relationnelle (1996)."}
   ],
   etrange:"Hugh Everett, déçu par l'accueil fait à sa thèse, quitte la physique pour la recherche opérationnelle militaire. Il meurt en 1982, à 51 ans, avant que sa théorie ne devienne l'une des plus discutées de la physique.",
   retenir:["Toutes les interprétations courantes reproduisent les mêmes résultats ; elles diffèrent sur ce qui existe et sur ce qu'est une mesure.","Copenhague : ψ sert à prédire ; Everett : pas d'effondrement, des branches ; Bohm : des particules guidées par l'onde.","Les modèles d'effondrement objectif modifient la théorie et sont testables ; le plus simple lié à la gravité a été exclu en 2020.","En 2025, aucune interprétation n'est majoritaire chez les physiciens (36 % pour Copenhague)."],
   quiz:[
    {q:"Que partagent Copenhague, Everett et Bohm ?",c:["La même vision de la réalité","Les mêmes prédictions expérimentales","Le même auteur","Le refus de la fonction d'onde"],r:1,e:"Elles lisent différemment le même formalisme, ce qui rend le choix difficile à trancher par l'expérience."},
    {q:"Dans l'interprétation d'Everett, que se passe-t-il lors d'une mesure ?",c:["La fonction d'onde s'effondre","Chaque résultat se réalise dans une branche distincte","La particule choisit au hasard","La conscience de l'observateur choisit"],r:1,e:"Il n'y a jamais d'effondrement : l'observateur s'intrique avec le système."},
    {q:"Selon Bohm, d'où vient le hasard des résultats ?",c:["De la nature elle-même, irréductiblement","De notre ignorance des positions de départ des particules","De la conscience","Des erreurs de mesure"],r:1,e:"La théorie est déterministe ; les positions initiales sont distribuées selon |ψ|²."},
    {q:"Qu'est-ce qui distingue les modèles d'effondrement objectif (GRW, Diósi-Penrose) ?",c:["Ils sont purement philosophiques","Ils modifient l'équation de Schrödinger et font des prédictions testables","Ils nient l'existence des particules","Ils ont été confirmés"],r:1,e:"C'est pourquoi l'expérience du Gran Sasso a pu exclure la version la plus simple du modèle de Diósi-Penrose."},
    {q:"Pour le QBism, qu'est-ce que la fonction d'onde ?",c:["Une onde matérielle","Les degrés de croyance d'un agent sur ses expériences futures","Une erreur de la théorie","La trajectoire de la particule"],r:1,e:"La réduction devient une mise à jour des croyances, comme en probabilités bayésiennes."},
    {q:"Pourquoi parle-t-on de sous-détermination à propos des interprétations ?",c:["Parce qu'elles sont mal définies","Parce que plusieurs lectures rendent compte également des mêmes données","Parce que les expériences sont imprécises","Parce qu'elles prédisent des résultats différents"],r:1,e:"On les départage par d'autres critères : simplicité, sobriété ontologique, compatibilité avec la relativité."}
   ],
   plus:[
    {k:'Enquête',t:'Physicists divided on what quantum mechanics says about reality',s:'Scientific American, d\'après Nature (2025)',url:'https://www.scientificamerican.com/article/physicists-divided-on-what-quantum-mechanics-says-about-reality/'},
    {k:'Encyclopédie',t:'Bohmian Mechanics',s:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/qm-bohm/'},
    {k:'Encyclopédie',t:'Many-Worlds Interpretation of Quantum Mechanics',s:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/qm-manyworlds/'},
    {k:'Article',t:'Models of wave-function collapse, underlying theories, and experimental tests',s:'A. Bassi et al., Rev. Mod. Phys. 85, 471 (2013)',url:'https://arxiv.org/abs/1204.4325'},
    {k:'Article',t:'An introduction to QBism',s:'Fuchs, Mermin, Schack (2014)',url:'https://arxiv.org/abs/1311.5253'},
    {k:'Question ouverte',t:'Choisir une interprétation, est-ce encore faire de la physique ?',s:'Sous-détermination, réalisme et instrumentalisme'}
   ]},
  {id:'qa14',p:6,num:'6.1',titre:'Des lasers aux',titreAcc:'ordinateurs quantiques',
   accroche:"Transistors, lasers, IRM, horloges atomiques : la physique quantique est déjà partout dans nos vies. Une seconde révolution est en cours, qui fait de la superposition et de l'intrication des ressources techniques. Elle promet beaucoup. Il faut trier ce qui est démontré, ce qui est annoncé et ce qui relève de la publicité.",
   chiffres:[{v:'1947',l:"Invention du transistor, fruit direct de la théorie quantique des solides"},{v:'10⁻¹⁸',l:"Ordre de grandeur de l'incertitude des meilleures horloges optiques"},{v:'1 200',u:'km',l:"Distance de distribution de photons intriqués par le satellite chinois Micius (2017)"},{v:'< 1',u:'million',l:"de qubits bruités suffiraient à casser une clé RSA-2048 en moins d'une semaine (estimation de 2025)"}],
   synthese:[
    "La première révolution quantique ne manipule pas des particules une à une : elle exploite le comportement collectif de milliards d'entre elles. La théorie des bandes d'énergie explique pourquoi certains solides conduisent et d'autres non. En 1947, aux laboratoires Bell, John Bardeen, Walter Brattain et William Shockley en tirent le transistor, base de toute l'électronique. Le laser (1960) repose sur l'émission stimulée prévue par Einstein en 1917 ; l'IRM, sur le spin des noyaux d'hydrogène ; les LED, sur les niveaux d'énergie des semi-conducteurs.",
    "Les horloges atomiques comptent les oscillations de la lumière émise ou absorbée lors d'une transition entre deux niveaux d'un atome (chapitre 1.3). Depuis 1967, la seconde est définie par 9 192 631 770 oscillations d'une transition du césium 133. Le GPS en dépend : une erreur d'une microseconde sur l'horloge d'un satellite fausse la position de 300 mètres. Les horloges optiques actuelles atteignent une incertitude de l'ordre de 10⁻¹⁸ : elles dériveraient de moins d'une seconde sur l'âge de l'univers. Une redéfinition de la seconde à partir de ces horloges est envisagée.",
    "La seconde révolution commence quand on apprend à contrôler des systèmes quantiques isolés : un atome, un ion, un photon, un circuit. La superposition et l'intrication, longtemps sujets de débats philosophiques (partie 4), deviennent des outils. Le prix Nobel 2022 a d'ailleurs salué les tests de Bell comme pionniers de l'information quantique.",
    "La cryptographie quantique en est l'application la plus mûre. Dans le protocole BB84, proposé en 1984 par Charles Bennett et Gilles Brassard, Alice code des bits dans la polarisation de photons uniques. Une espionne ne peut ni copier un état quantique inconnu ni le mesurer sans risquer de le perturber : son intrusion laisse des erreurs détectables. En 2017, le satellite chinois Micius distribue des paires de photons intriqués entre deux stations distantes de 1 200 kilomètres. Des réseaux existent ; leurs limites sont la distance, le débit et la sécurité des équipements réels.",
    "L'idée de calcul quantique remonte à Richard Feynman, en 1982 : pour simuler la nature quantique, il faudrait une machine quantique. Un qubit peut être dans une superposition de 0 et de 1, et décrire N qubits demande 2ᴺ nombres. Mais une mesure ne lit que N bits. Un ordinateur quantique n'essaie donc pas toutes les réponses en parallèle : un bon algorithme fait interférer les amplitudes pour renforcer la bonne réponse. Il n'en existe que pour certains problèmes. En 1994, Peter Shor montre qu'un ordinateur quantique factoriserait les grands nombres efficacement, ce qui menace le chiffrement RSA.",
    "L'obstacle est la décohérence (chapitre 5.1). La parade est la correction d'erreurs : un qubit « logique » est encodé dans de nombreux qubits physiques, qui détectent et corrigent leurs erreurs en continu. Ce n'est efficace que si les erreurs physiques restent sous un seuil. Fin 2024, la puce Willow de Google franchit ce cap : en passant d'une grille de 3 × 3 à 7 × 7 qubits, l'erreur logique est divisée par 2,14 à chaque étape. En 2026, IBM et l'université de Chicago annoncent un calcul sur 70 qubits logiques, et Quantinuum une fidélité logique de 99,9995 %. Ce sont des annonces d'entreprises, que les publications à comité de lecture et les vérifications indépendantes devront confirmer.",
    "La menace sur le chiffrement se précise. En mai 2025, Craig Gidney (Google) estime qu'une clé RSA-2048 pourrait être cassée en moins d'une semaine par une machine de moins d'un million de qubits bruités, contre 20 millions dans son estimation de 2019. Les meilleures machines comptent quelques centaines à quelques milliers de qubits. Mais des données chiffrées aujourd'hui peuvent être stockées et déchiffrées demain. En août 2024, le NIST américain a publié ses premières normes de cryptographie post-quantique, conçues pour résister à ces attaques. La migration est en cours.",
    "Les autres promesses demandent du discernement. La simulation de molécules et de matériaux est l'application la plus crédible à moyen terme. Les gains en optimisation ou en apprentissage automatique restent largement à démontrer, et plusieurs avantages annoncés ont ensuite été rattrapés par de meilleurs algorithmes classiques. John Preskill a baptisé « NISQ » l'ère actuelle des machines bruitées de taille intermédiaire. Les capteurs quantiques (magnétomètres, gravimètres, horloges), eux, sont déjà utiles. Un siècle après les premiers quanta, la théorie la plus étrange de la physique est devenue une ingénierie."
   ],
   textes:[
    {p:0,t:"Bardeen, Brattain et Shockley reçoivent le prix Nobel 1956 pour leurs recherches sur les semi-conducteurs et la découverte de l'effet transistor.",ref:"Nobel Prize in Physics 1956, nobelprize.org",url:'https://www.nobelprize.org/prizes/physics/1956/summary/'},
    {p:1,t:"La seconde est définie par la fréquence de la transition hyperfine du césium 133 : 9 192 631 770 Hz.",ref:"BIPM, Système international d'unités",url:'https://www.bipm.org/en/si-base-units/second'},
    {p:3,t:"Distribution de paires de photons intriqués par satellite entre deux stations au sol séparées de 1 203 km.",ref:"J. Yin et al., Science 356, 1140 (2017)",url:'https://doi.org/10.1126/science.aan3211'},
    {p:4,t:"Des algorithmes en temps polynomial pour la factorisation et le logarithme discret sur un ordinateur quantique.",ref:"P. W. Shor, SIAM J. Comput. 26, 1484 (1997) ; version 1994",url:'https://arxiv.org/abs/quant-ph/9508027'},
    {p:5,t:"Deux mémoires sous le seuil ; l'erreur logique est divisée par Λ = 2,14 ± 0,02 quand la distance du code augmente de 2 ; code de distance 7 sur 101 qubits, 0,143 % d'erreur par cycle.",ref:"Google Quantum AI and Collaborators, Nature 638, 920 (2025)",url:'https://doi.org/10.1038/s41586-024-08449-y'},
    {p:5,t:"Annonce : 70 qubits logiques, 2 415 opérations logiques à deux qubits, calcul en environ 15 minutes.",ref:"IBM et université de Chicago, communiqué du 30 juillet 2026",url:'https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits'},
    {p:5,t:"Annonce : fidélité logique de 99,9995 % sur l'ordinateur à ions piégés Helios, avec un code de couleur.",ref:"Quantinuum, communiqué du 19 octobre 2026",url:'https://www.quantinuum.com/press-releases/quantinuum-breaks-error-correction-world-record-by-10x-validating-its-leading-path-to-fault-tolerant-quantum-computing-by-2029'},
    {p:6,t:"Une clé RSA de 2 048 bits pourrait être factorisée en moins d'une semaine avec moins d'un million de qubits bruités (contre 20 millions en 2019), avec un taux d'erreur de 0,1 % par porte.",ref:"C. Gidney, arXiv 2505.15917 (2025)",url:'https://arxiv.org/abs/2505.15917'},
    {p:6,t:"Le NIST publie ses trois premières normes de chiffrement post-quantique (FIPS 203, 204 et 205).",ref:"NIST, 13 août 2024",url:'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards'},
    {p:7,t:"L'ère « NISQ » : des processeurs quantiques bruités de taille intermédiaire, utiles pour explorer mais pas encore pour transformer le monde.",ref:"J. Preskill, Quantum 2, 79 (2018)",url:'https://arxiv.org/abs/1801.00862'}
   ],
   figs:['qa14-waves','qa14-qubit','qa14-qec','qa14-bb84'],
   sim:'bb84',
   formules:[{f:'|q⟩ = α|0⟩ + β|1⟩',d:"L'état d'un qubit : deux amplitudes complexes, avec |α|² + |β|² = 1. La mesure donne 0 avec la probabilité |α|², 1 avec la probabilité |β|²."},{f:'2ᴺ amplitudes',d:"Pour N qubits. À 300 qubits, c'est davantage que le nombre d'atomes de l'univers observable, mais une mesure ne livre que 300 bits."},{f:'ε ∝ (p / p*)^((d+1)/2)',d:"Sous le seuil, l'erreur logique ε décroît exponentiellement avec la distance d du code. p est l'erreur physique, p* le seuil, de l'ordre de 1 % pour le code de surface."}],
   experiences:[
    {y:'1947',t:'Bardeen, Brattain, Shockley',d:"Le transistor.",ref:'Nobel 1956',url:'https://www.nobelprize.org/prizes/physics/1956/summary/'},
    {y:'1967',t:'Conférence générale des poids et mesures',d:"La seconde définie par une transition du césium.",ref:'BIPM',url:'https://www.bipm.org/en/si-base-units/second'},
    {y:'1984',t:'Bennett et Brassard',d:"Le protocole de cryptographie quantique BB84.",ref:'Proc. IEEE Int. Conf. Computers, Systems and Signal Processing'},
    {y:'1994',t:'Shor',d:"L'algorithme de factorisation quantique.",ref:'arXiv quant-ph/9508027',url:'https://arxiv.org/abs/quant-ph/9508027'},
    {y:'2017',t:'Micius',d:"Photons intriqués distribués par satellite sur 1 200 km.",ref:'Science 356, 1140',url:'https://doi.org/10.1126/science.aan3211'},
    {y:'2024',t:'Google, Willow',d:"Correction d'erreurs sous le seuil.",ref:'Nature 638, 920 (2025)',url:'https://doi.org/10.1038/s41586-024-08449-y'},
    {y:'2026',t:'IBM ; Quantinuum',d:"70 qubits logiques ; fidélité logique de 99,9995 % (annonces).",ref:'Communiqués de juillet et octobre 2026',url:'https://newsroom.ibm.com/2026-07-30-ibm-and-the-university-of-chicago-demonstrate-quantum-advantage,-establishing-trusted-quantum-computation-on-logical-circuits'}
   ],
   debats:[
    {t:'Un ordinateur quantique essaie-t-il toutes les solutions à la fois ?',statut:'etabli',d:"Non. C'est une idée reçue. La superposition porte 2ᴺ amplitudes, mais la mesure n'en extrait qu'une réponse. L'accélération vient d'interférences soigneusement orchestrées, et n'existe que pour certains problèmes."},
    {t:'Quand un ordinateur quantique cassera-t-il RSA-2048 ?',statut:'debattu',d:"Les estimations de ressources baissent (moins d'un million de qubits en 2025), mais les machines actuelles en sont loin. Les prévisions vont de quelques années à plusieurs décennies. Les agences de sécurité recommandent de migrer sans attendre."},
    {t:'L’avantage quantique est-il démontré ?',statut:'debattu',d:"Pour des tâches conçues pour l'occasion, comme l'échantillonnage de circuits aléatoires, oui, avec des contestations. Pour un problème utile, les annonces de 2025-2026 sont prometteuses mais doivent encore être confirmées et résister aux progrès des algorithmes classiques."},
    {t:'La cryptographie quantique est-elle inviolable ?',statut:'etabli',d:"Le protocole idéal est sûr en vertu des lois physiques. Les dispositifs réels ont des failles (détecteurs, sources imparfaites) qui ont été exploitées en laboratoire. Les protocoles indépendants des appareils, fondés sur les tests de Bell, visent à les combler."}
   ],
   notions:[
    {t:'Transistor',d:"Composant qui contrôle un courant électrique grâce aux propriétés quantiques des semi-conducteurs (1947)."},
    {t:'Horloge atomique',d:"Horloge réglée sur la fréquence d'une transition entre deux niveaux d'énergie d'un atome."},
    {t:'Qubit',d:"Unité d'information quantique, pouvant être dans une superposition de 0 et de 1."},
    {t:'Algorithme de Shor',d:"Algorithme quantique qui factorise efficacement les grands nombres (1994)."},
    {t:'Correction d’erreurs quantiques',d:"Encodage d'un qubit logique dans de nombreux qubits physiques pour détecter et corriger les erreurs."},
    {t:'Seuil de tolérance aux fautes',d:"Taux d'erreur physique en dessous duquel ajouter des qubits réduit l'erreur logique."},
    {t:'BB84',d:"Protocole de distribution quantique de clés de Bennett et Brassard (1984)."},
    {t:'Non-clonage',d:"Impossibilité de copier parfaitement un état quantique inconnu ; fonde la sécurité de la cryptographie quantique."},
    {t:'Cryptographie post-quantique',d:"Algorithmes classiques conçus pour résister aux ordinateurs quantiques, normalisés par le NIST en 2024."},
    {t:'NISQ',d:"« Noisy intermediate-scale quantum » : l'ère des machines quantiques bruitées de taille intermédiaire (Preskill, 2018)."}
   ],
   auteurs:[
    {a:'John Bardeen, Walter Brattain, William Shockley',d:"Inventent le transistor (1947) ; Nobel 1956."},
    {a:'Charles Bennett et Gilles Brassard',d:"Proposent la cryptographie quantique BB84 (1984)."},
    {a:'Richard Feynman (1918-1988)',d:"Propose de simuler la physique avec des machines quantiques (1982)."},
    {a:'Peter Shor',d:"Découvre l'algorithme quantique de factorisation (1994)."},
    {a:'Pan Jianwei',d:"Dirige les expériences du satellite Micius (2017)."},
    {a:'John Preskill',d:"Théoricien de la correction d'erreurs ; nomme l'ère « NISQ » (2018)."},
    {a:'Craig Gidney',d:"Estime en 2025 les ressources nécessaires pour casser RSA-2048."}
   ],
   etrange:"Votre téléphone utilise la mécanique quantique au moins trois fois pour vous localiser : ses transistors, le laser ou la LED de certaines de ses puces, et les horloges atomiques des satellites GPS, dont les signaux ne servent qu'à mesurer des temps de trajet.",
   retenir:["Première révolution : transistors, lasers, IRM et horloges atomiques exploitent des effets quantiques collectifs.","Seconde révolution : contrôler des systèmes isolés et utiliser superposition et intrication (cryptographie, calcul, capteurs).","Un ordinateur quantique n'essaie pas toutes les réponses : il fait interférer des amplitudes, pour certains problèmes seulement.","La correction d'erreurs sous le seuil est démontrée (2024) ; RSA est menacé à terme, d'où la migration vers la cryptographie post-quantique."],
   quiz:[
    {q:"Qu'est-ce qui distingue la « seconde révolution quantique » de la première ?",c:["Elle utilise des ordinateurs classiques","Elle contrôle des systèmes quantiques isolés et exploite superposition et intrication","Elle a lieu au XIXᵉ siècle","Elle ne concerne que la lumière"],r:1,e:"La première exploite des effets collectifs (transistors, lasers) ; la seconde manipule les états un par un."},
    {q:"Pourquoi un ordinateur quantique n'essaie-t-il pas simplement « toutes les solutions en parallèle » ?",c:["Parce qu'il est trop lent","Parce qu'une mesure ne livre qu'une réponse ; il faut faire interférer les amplitudes vers la bonne","Parce qu'il n'a qu'un qubit","Parce que les qubits ne se superposent pas"],r:1,e:"C'est l'interférence, pas le parallélisme brut, qui donne l'accélération, et seulement pour certains problèmes."},
    {q:"Dans BB84, comment Alice et Bob détectent-ils une espionne ?",c:["Ils voient ses photons","Ils trouvent un taux d'erreur anormal en comparant un échantillon de leur clé","Elle doit s'annoncer","Le satellite les prévient"],r:1,e:"En devinant mal la base, l'espionne perturbe les photons : environ 25 % d'erreurs sur les bits gardés."},
    {q:"Que signifie « sous le seuil » en correction d'erreurs ?",c:["Les qubits sont refroidis sous un seuil de température","Les erreurs physiques sont assez rares pour qu'ajouter des qubits réduise l'erreur logique","Le nombre de qubits est inférieur à 100","Le calcul est plus rapide qu'un seuil donné"],r:1,e:"Au-dessus du seuil, ajouter des qubits ajouterait plus d'erreurs qu'il n'en corrige."},
    {q:"Pourquoi migrer dès maintenant vers la cryptographie post-quantique ?",c:["Parce que RSA est déjà cassé","Parce que des données chiffrées aujourd'hui peuvent être stockées et déchiffrées plus tard","Parce que c'est plus rapide","Parce que les ordinateurs quantiques sont interdits"],r:1,e:"C'est la stratégie « récolter maintenant, déchiffrer plus tard ». Le NIST a publié ses normes en 2024."}
   ],
   plus:[
    {k:'Article',t:'Quantum error correction below the surface code threshold',s:'Google Quantum AI, Nature (2025)',url:'https://doi.org/10.1038/s41586-024-08449-y'},
    {k:'Article',t:'Quantum Computing in the NISQ era and beyond',s:'J. Preskill, Quantum (2018)',url:'https://arxiv.org/abs/1801.00862'},
    {k:'Article',t:'How to factor 2048 bit RSA integers with less than a million noisy qubits',s:'C. Gidney (2025)',url:'https://arxiv.org/abs/2505.15917'},
    {k:'Institution',t:'Normes de cryptographie post-quantique',s:'NIST (2024)',url:'https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards'},
    {k:'Lien',t:'Suivre l’actualité',s:'Voir la rubrique Actualité, mise à jour chaque semaine'},
    {k:'Question ouverte',t:'Les ordinateurs quantiques nous apprendront-ils quelque chose sur les fondements ?',s:'Certains y voient un test grandeur nature d’Everett, d’autres un simple outil'}
   ]}
  ]
});

/* modules à venir : couvertures du kiosque */
window.UPCOMING = [
  {id:'relat',ray:'fond',court:'Espace, temps, gravitation',t:"Qu'est-ce que l'espace et le temps ?",k:'Module 3 · à venir',sc:'#170C2C',ac:'#B794FF'},
  {id:'maths',ray:'fond',court:'Mathématiques',t:'Pourquoi les mathématiques décrivent-elles le monde ?',k:'Module 4 · à venir',sc:'#2A0E22',ac:'#FF7AC6'},
  {id:'chimie',ray:'fond',court:'Chimie',t:"Comment les atomes s'assemblent-ils ?",k:'Module 5 · à venir',sc:'#0F2410',ac:'#B6F04A'},
  {id:'cellule',ray:'fond',court:'Le vivant',t:"Qu'est-ce qu'être vivant ?",k:'Module 6 · à venir',sc:'#2A0A0F',ac:'#FF6B7A'},
  {id:'evolution',ray:'fond',court:'Évolution',t:'Comment naît la diversité du vivant ?',k:'Module 7 · à venir',sc:'#062A1F',ac:'#3EE08F'},
  {id:'terre',ray:'fond',court:'La Terre',t:'Comment une planète se transforme-t-elle ?',k:'Module 8 · à venir',sc:'#2A1206',ac:'#FF7A2F'},
  {id:'ecologie',ray:'fond',court:'Écologie et climat',t:'Comment le vivant et son milieu se règlent-ils ?',k:'Module 9 · à venir',sc:'#0A2030',ac:'#4FA8FF'},
  {id:'neuro',ray:'fond',court:'Neurosciences',t:'Comment le cerveau produit-il la pensée ?',k:'Module 10 · à venir',sc:'#2B1A10',ac:'#FFB08A'},
  {id:'gq-age',ray:'gq',court:'Quantique, astrophysique, relativité',t:"L'univers a-t-il un âge ?",k:'Grande question · à venir',sc:'#140A2E',ac:'#B794FF'},
  {id:'gq-continents',ray:'gq',court:'La Terre, physique',t:'Les continents bougent-ils ?',k:'Grande question · à venir',sc:'#2A1206',ac:'#FF7A2F'},
  {id:'gq-vie',ray:'gq',court:'Chimie, vivant, la Terre',t:"D'où vient la vie ?",k:'Grande question · à venir',sc:'#062A1F',ac:'#3EE08F'},
  {id:'gq-seuls',ray:'gq',court:'Astrophysique, vivant',t:"Sommes-nous seuls dans l'univers ?",k:'Grande question · à venir',sc:'#1E1505',ac:'#FFC94A'},
  {id:'gq-hasard',ray:'gq',court:'Quantique, mathématiques',t:'Le hasard existe-t-il ?',k:'Grande question · à venir',sc:'#0B1B33',ac:'#2EE0CF'},
  {id:'gq-maths',ray:'gq',court:'Mathématiques, physique',t:'Les mathématiques sont-elles inventées ou découvertes ?',k:'Grande question · à venir',sc:'#2A0E22',ac:'#FF7AC6'},
  {id:'gq-climat',ray:'gq',court:'Écologie et climat, la Terre',t:'Le climat peut-il basculer ?',k:'Grande question · à venir',sc:'#0A2030',ac:'#4FA8FF'},
  {id:'gq-conscience',ray:'gq',court:'Neurosciences, vivant',t:"La conscience peut-elle s'expliquer ?",k:'Grande question · à venir',sc:'#2B1A10',ac:'#FFB08A'}
];
