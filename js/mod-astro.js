/* Module 2 · Astrophysique.
   Identifiants préfixés « as » (uniques sur toute la plateforme).
   Statuts : etabli · probable · debattu · speculatif. */
window.MODULES = window.MODULES || [];
window.MODULES.push({
  id:'astro', num:'2', ray:'fond', court:'Astrophysique', titre:'Astrophysique', sc:'#1E1505', ac:'#FFC94A', prep:'de la parallaxe aux trous noirs',
  couv:{kick:'Module 2 · Astrophysique', t1:'Comment vivent', t2:'et meurent les étoiles ?',
    lead:"Mesurer des distances impossibles, lire la lumière, comprendre pourquoi le Soleil brille et ce que deviennent les étoiles qui s'éteignent : comment on a appris à connaître le ciel."},
  lead:"Le module suit la construction de l'astrophysique : mesurer et lire la lumière des étoiles, comprendre leur moteur, suivre leur mort, puis élargir aux planètes et aux galaxies. Chaque chapitre distingue ce qui est établi, probable, débattu ou spéculatif.",
  parts:{1:'Mesurer et lire le ciel',2:'Le moteur des étoiles',3:'La mort des étoiles',4:'Planètes et galaxies'},
  chapitres:[
  {id:'as1',p:1,num:'1.1',titre:"L'échelle",titreAcc:'des distances',
   accroche:"Le ciel nous apparaît plat : une étoile proche et une galaxie lointaine se ressemblent. Toute l'astrophysique repose pourtant sur une question simple, à quelle distance sont-elles ? La réponse a demandé deux siècles, un angle minuscule et le travail d'une calculatrice de Harvard, Henrietta Leavitt.",
   chiffres:[{v:'0,314',u:'″',l:"Premier angle de parallaxe d'une étoile, mesuré par Bessel en 1838 : 61 du Cygne"},{v:'1 777',l:"Étoiles variables repérées par Henrietta Leavitt dans les Nuages de Magellan (1908)"},{v:'1',u:'%',l:"Précision atteinte en 2019 sur la distance du Grand Nuage de Magellan"},{v:'2',u:'milliards',l:"D'objets cartographiés par le satellite Gaia entre 2014 et 2025"}],
   synthese:[
    "Mesurer une distance dans le ciel est le problème le plus ancien et le plus difficile de l'astronomie. Une étoile n'est qu'un point lumineux : rien n'indique si elle est faible et proche, ou brillante et lointaine. Dès le XVIᵉ siècle, Copernic sait que si la Terre tourne autour du Soleil, les étoiles proches doivent sembler se déplacer légèrement au fil de l'année. Personne ne voit ce mouvement, et son absence sert longtemps d'argument contre lui. Il est en fait trop petit pour les instruments de l'époque.",
    "Ce déplacement s'appelle la parallaxe. On vise une étoile en janvier, puis en juillet, depuis deux points de l'orbite terrestre distants de 300 millions de kilomètres ; l'étoile proche semble glisser devant les étoiles lointaines. L'angle mesuré donne directement la distance, par simple géométrie. En 1838, Friedrich Bessel publie le premier résultat fiable : 0,314 seconde d'arc pour l'étoile 61 du Cygne, soit environ 10 années-lumière. Thomas Henderson et Wilhelm Struve obtiennent des résultats presque au même moment. Les astronomes en tirent une unité, le parsec : la distance d'une étoile dont la parallaxe vaut une seconde d'arc, environ 3,26 années-lumière.",
    "Ces angles sont si minuscules que, depuis le sol, la méthode ne porte qu'à quelques centaines d'années-lumière. Il faut aller dans l'espace : le satellite Hipparcos (1989-1993), puis Gaia, lancé par l'Agence spatiale européenne en 2013. Jusqu'au 15 janvier 2025, Gaia a accumulé plus de trois mille milliards d'observations d'environ deux milliards d'étoiles et d'autres objets. Sa quatrième publication de données est attendue en décembre 2026.",
    "Au-delà, la géométrie ne suffit plus. On utilise alors des « chandelles standard » : des objets dont on connaît la luminosité réelle. Une lampe deux fois plus éloignée paraît quatre fois moins brillante ; si l'on sait combien de lumière elle émet, son éclat apparent révèle sa distance. Encore faut-il trouver, dans le ciel, des lampes dont on connaît la puissance.",
    "Henrietta Swan Leavitt les trouve. Employée à l'observatoire de Harvard parmi les « calculatrices », des femmes chargées de mesurer des plaques photographiques, elle étudie les étoiles variables des Nuages de Magellan, photographiées depuis la station de l'observatoire à Arequipa, au Pérou. En 1908, elle en catalogue 1 777 et remarque que les plus brillantes varient le plus lentement. En 1912, elle établit la relation sur 25 céphéides du Petit Nuage. Son raisonnement est décisif : toutes ces étoiles étant à peu près à la même distance, leurs différences d'éclat sont des différences de luminosité réelle. Il suffit donc de mesurer la période d'une céphéide pour connaître sa luminosité.",
    "Il reste à étalonner la règle, en mesurant la distance d'au moins quelques céphéides. Dès 1913, le Danois Ejnar Hertzsprung s'appuie sur des céphéides proches de notre galaxie et en déduit la distance du Petit Nuage de Magellan. Il montre qu'il se trouve hors de la Voie lactée, mais le chiffre imprimé est faux d'un facteur dix, à cause d'une erreur d'unité. Harlow Shapley reprend le calcul en 1918, et Edwin Hubble s'en servira pour mesurer la distance d'Andromède (chapitre 4.2).",
    "Chaque barreau de cette échelle des distances repose sur le précédent, et les erreurs se propagent. En 1952, Walter Baade montre qu'il existe deux familles de céphéides, de luminosités différentes, que l'on confondait : toutes les distances des galaxies doivent être à peu près doublées, et l'univers s'agrandit d'un coup. La poussière qui absorbe la lumière, la composition chimique des étoiles ou l'encombrement des images restent aujourd'hui des sources d'erreur surveillées de près.",
    "L'échelle a gagné en précision. En 2019, une équipe internationale mesure la distance du Grand Nuage de Magellan à 1 % près, grâce à des étoiles doubles qui s'éclipsent mutuellement. Au-dessus des céphéides, les supernovae de type Ia, explosions d'étoiles presque identiques, prolongent l'échelle jusqu'à des milliards d'années-lumière. C'est cette chaîne qui permet de mesurer la vitesse d'expansion de l'univers, et c'est sur elle que porte l'un des grands débats actuels de la cosmologie (grande question « L'univers a-t-il un âge ? »)."
   ],
   textes:[
    {p:1,t:"Bessel publie en 1838 une parallaxe de 0,314 ± 0,020 seconde d'arc pour 61 du Cygne ; la valeur mesurée par Gaia est de 0,286 seconde d'arc.",ref:"« The First Stellar Parallaxes Revisited », arXiv 2009.11913",url:'https://arxiv.org/abs/2009.11913'},
    {p:1,t:"Bessel, Henderson et Struve obtiennent les premières parallaxes presque en même temps, dans les années 1830.",ref:"M. Perryman, « The History of Astrometry », arXiv 1209.3563",url:'https://arxiv.org/abs/1209.3563'},
    {p:2,t:"Du 27 juillet 2014 au 15 janvier 2025, Gaia réalise plus de trois mille milliards d'observations d'environ deux milliards d'objets ; la publication DR4 est attendue en décembre 2026.",ref:"Agence spatiale européenne, mission Gaia",url:'https://www.esa.int/Science_Exploration/Space_Science/Gaia'},
    {p:4,t:"Leavitt repère 1 777 étoiles variables dans les Nuages de Magellan et publie ses résultats en 1908.",ref:"MacTutor, université de St Andrews, « Henrietta Leavitt »",url:'https://mathshistory.st-andrews.ac.uk/SH/leavitt_sh.pdf'},
    {p:4,t:"« Periods of 25 Variable Stars in the Small Magellanic Cloud », signé par Pickering, « prepared by Miss Leavitt ».",ref:"H. S. Leavitt et E. C. Pickering, Harvard College Observatory Circular 173 (1912)",url:'https://ui.adsabs.harvard.edu/abs/1912HarCi.173....1L/abstract'},
    {p:5,t:"Hertzsprung (1913) fait la première tentative de mesurer une distance avec la loi de Leavitt, et montre que le Petit Nuage est extérieur à la Voie lactée.",ref:"« On Cepheid distances in the H₀ measurement », arXiv 2403.02801",url:'https://arxiv.org/abs/2403.02801'},
    {p:5,t:"Le résultat de Hertzsprung perd un facteur dix lors de la conversion en années-lumière, ce qui enterre sa découverte.",ref:"G. A. Tammann et al., arXiv astro-ph/0208176",url:'https://arxiv.org/abs/astro-ph/0208176'},
    {p:6,t:"Baade découvre deux types de céphéides ; les distances des nébuleuses spirales calculées par Hubble étaient trop petites de moitié.",ref:"American Institute of Physics, « Cosmic distance scale »",url:'https://history.aip.org/exhibits/cosmology/ideas/hubble-distance-double.htm'},
    {p:7,t:"Distance du Grand Nuage de Magellan : 49,59 kiloparsecs, à 1 % près, mesurée grâce à des binaires à éclipses.",ref:"G. Pietrzyński et al., Nature 567, 200 (2019)",url:'https://doi.org/10.1038/s41586-019-0999-4'}
   ],
   figs:['as1-parallax','as1-leavitt','as1-ladder','as1-candle'],
   sim:'cepheide',
   formules:[{f:'d = 1 / p',d:"Distance en parsecs, p étant l'angle de parallaxe en secondes d'arc. Proxima du Centaure : p ≈ 0,77″, d ≈ 1,3 parsec, soit 4,2 années-lumière."},{f:'éclat = L / (4π d²)',d:"Loi en inverse du carré : la lumière d'une source de luminosité L se répartit sur une sphère de rayon d. Connaître L et mesurer l'éclat donne d."},{f:'m − M = 5 log₁₀(d / 10 pc)',d:"Le module de distance, en magnitudes : l'écart entre la magnitude apparente m et la magnitude absolue M donne la distance."},{f:'M = −2,43 (log₁₀ P − 1) − 4,05',d:"Une version moderne de la loi de Leavitt en lumière visible, avec P en jours (Benedict et al., 2007). Une céphéide de 10 jours a une magnitude absolue d'environ −4."}],
   experiences:[
    {y:'1838',t:'Bessel',d:"Première parallaxe stellaire publiée : 61 du Cygne.",ref:'Astronomische Nachrichten (1838)',url:'https://arxiv.org/abs/2009.11913'},
    {y:'1908-1912',t:'Leavitt, Harvard',d:"1 777 variables, puis la relation période-luminosité de 25 céphéides.",ref:'Harvard College Observatory Circular 173',url:'https://ui.adsabs.harvard.edu/abs/1912HarCi.173....1L/abstract'},
    {y:'1913',t:'Hertzsprung',d:"Premier étalonnage de la relation ; le Petit Nuage est hors de la Galaxie.",ref:'Astronomische Nachrichten 196 (1913)'},
    {y:'1952',t:'Baade',d:"Deux populations de céphéides : les distances extragalactiques doublent.",ref:'American Institute of Physics',url:'https://history.aip.org/exhibits/cosmology/ideas/hubble-distance-double.htm'},
    {y:'2013-2025',t:'Gaia (ESA)',d:"Parallaxes de près de deux milliards d'étoiles.",ref:'ESA',url:'https://www.esa.int/Science_Exploration/Space_Science/Gaia'},
    {y:'2019',t:'Pietrzyński et coll.',d:"Distance du Grand Nuage de Magellan à 1 % près.",ref:'Nature 567, 200',url:'https://doi.org/10.1038/s41586-019-0999-4'}
   ],
   debats:[
    {t:'Les distances proches sont-elles fiables ?',statut:'etabli',d:"Oui. Parallaxes de Gaia, céphéides et binaires à éclipses se recoupent à quelques pour cent près dans notre voisinage galactique. C'est la base sur laquelle repose tout le reste."},
    {t:'Les céphéides cachent-elles un biais systématique ?',statut:'debattu',d:"La poussière, la composition chimique et l'encombrement des images de galaxies lointaines peuvent fausser les mesures de quelques pour cent. Ce point est au cœur de la tension sur la vitesse d'expansion de l'univers (grande question « L'univers a-t-il un âge ? ») ; le télescope James Webb aide à le trancher."},
    {t:'Les anciens savaient-ils que les étoiles sont très lointaines ?',statut:'etabli',d:"Ils le soupçonnaient : Aristarque l'avait déduit de l'absence de parallaxe visible. Mais aucune distance d'étoile n'a été mesurée avant 1838."}
   ],
   notions:[
    {t:'Parallaxe',d:"Déplacement apparent d'un objet proche devant un fond lointain quand l'observateur change de position ; son angle donne la distance."},
    {t:'Parsec',d:"Distance d'une étoile dont la parallaxe vaut une seconde d'arc : environ 3,26 années-lumière."},
    {t:'Année-lumière',d:"Distance parcourue par la lumière en un an : environ 9 460 milliards de kilomètres."},
    {t:'Chandelle standard',d:"Objet de luminosité connue, dont l'éclat apparent permet de calculer la distance."},
    {t:'Céphéide',d:"Étoile géante qui pulse régulièrement ; sa période de pulsation révèle sa luminosité."},
    {t:'Loi de Leavitt',d:"Relation entre la période et la luminosité des céphéides, découverte par Henrietta Leavitt (1908-1912)."},
    {t:'Magnitude',d:"Mesure logarithmique de l'éclat : plus elle est petite, plus l'astre est brillant. La magnitude absolue est l'éclat qu'aurait l'astre à 10 parsecs."},
    {t:'Échelle des distances',d:"Chaîne de méthodes où chacune étalonne la suivante, de la parallaxe aux supernovae."}
   ],
   auteurs:[
    {a:'Friedrich Wilhelm Bessel (1784-1846)',d:"Mesure la première parallaxe stellaire fiable (1838)."},
    {a:'Henrietta Swan Leavitt (1868-1921)',d:"Découvre la relation période-luminosité des céphéides (1908-1912)."},
    {a:'Edward Charles Pickering (1846-1919)',d:"Dirige l'observatoire de Harvard et ses équipes de calculatrices."},
    {a:'Ejnar Hertzsprung (1873-1967)',d:"Étalonne le premier la loi de Leavitt (1913)."},
    {a:'Harlow Shapley (1885-1972)',d:"Recalibre les céphéides (1918) et mesure la taille de la Voie lactée."},
    {a:'Walter Baade (1893-1960)',d:"Découvre les deux populations d'étoiles et double l'échelle des distances (1952)."}
   ],
   etrange:"En 1925, le mathématicien suédois Gösta Mittag-Leffler écrit à Henrietta Leavitt pour lui proposer de la nommer au prix Nobel. Elle était morte depuis plus de trois ans ; le Nobel ne se décerne pas à titre posthume.",
   retenir:["La parallaxe mesure les distances proches par la géométrie ; Bessel en publie la première en 1838.","Au-delà, on utilise des chandelles standard : des objets de luminosité connue dont l'éclat donne la distance.","Leavitt découvre que la période d'une céphéide révèle sa luminosité (1912) : la clé de l'univers lointain.","Chaque méthode étalonne la suivante ; une erreur se propage, comme l'a montré Baade en doublant toutes les distances en 1952."],
   quiz:[
    {q:"Pourquoi l'absence de parallaxe visible servait-elle d'argument contre Copernic ?",c:["Parce qu'une Terre en mouvement devrait faire bouger les étoiles proches","Parce que les étoiles sont fixées à une sphère","Parce que la parallaxe n'existe pas","Parce que le Soleil tourne autour de la Terre"],r:0,e:"Si la Terre tourne, les étoiles proches doivent osciller. L'effet existe, mais il était trop petit pour être mesuré avant 1838."},
    {q:"Une étoile a une parallaxe de 0,5 seconde d'arc. À quelle distance est-elle ?",c:["0,5 parsec","2 parsecs","5 parsecs","50 parsecs"],r:1,e:"d = 1 / p = 1 / 0,5 = 2 parsecs, soit environ 6,5 années-lumière."},
    {q:"Quel raisonnement permet à Leavitt de relier période et luminosité réelle ?",c:["Les céphéides ont toutes la même couleur","Les céphéides du Petit Nuage sont toutes à peu près à la même distance de nous","Les céphéides sont toutes proches du Soleil","Leurs spectres sont identiques"],r:1,e:"À distance égale, une différence d'éclat est une différence de luminosité réelle."},
    {q:"Une lampe est déplacée trois fois plus loin. Son éclat apparent est…",c:["divisé par 3","divisé par 6","divisé par 9","inchangé"],r:2,e:"L'éclat varie comme l'inverse du carré de la distance : 3² = 9."},
    {q:"Qu'a montré Walter Baade en 1952 ?",c:["Que la Voie lactée est plate","Qu'il existe deux types de céphéides, et que les distances des galaxies devaient être doublées","Que les céphéides n'existent pas","Que la parallaxe est fausse"],r:1,e:"On confondait deux familles d'étoiles de luminosités différentes : tout l'univers extragalactique s'est agrandi d'un facteur deux."}
   ],
   plus:[
    {k:'Article',t:'The Cepheid Extragalactic Distance Scale: Past, Present and Future',s:'W. Freedman et B. Madore, arXiv 2308.02474',url:'https://arxiv.org/abs/2308.02474'},
    {k:'Article',t:'The Legacy of Henrietta Leavitt: a re-analysis of the first Cepheid period-luminosity relation',s:'arXiv 2502.17438 (2025)',url:'https://arxiv.org/abs/2502.17438'},
    {k:'Institution',t:'La mission Gaia',s:'Agence spatiale européenne',url:'https://www.esa.int/Science_Exploration/Space_Science/Gaia'},
    {k:'Histoire',t:'Cosmic Journeys : the distance scale',s:'American Institute of Physics',url:'https://history.aip.org/exhibits/cosmology/ideas/hubble-distance-double.htm'},
    {k:'Lien',t:'Le Grand Débat : notre galaxie est-elle tout l’univers ?',s:'Voir le chapitre 4.2'},
    {k:'Question ouverte',t:'Les céphéides des galaxies lointaines sont-elles vraiment identiques à celles d’ici ?',s:'Voir la grande question « L’univers a-t-il un âge ? »'}
   ]},
  {id:'as2',p:1,num:'1.2',titre:"La lumière",titreAcc:"décomposée",accroche:"Un prisme, des raies noires, puis une thèse de 1925 : Cecilia Payne montre que les étoiles sont faites surtout d'hydrogène, contre l'avis de toute la profession.",soon:true},
  {id:'as3',p:1,num:'1.3',titre:"Le diagramme",titreAcc:"de Hertzsprung-Russell",accroche:"En plaçant les étoiles selon leur couleur et leur éclat, deux astronomes découvrent qu'elles ne sont pas rangées au hasard. Ce graphique devient la carte de leur vie.",soon:true},
  {id:'as4',p:2,num:'2.1',titre:"Pourquoi",titreAcc:"le Soleil brille",accroche:"Ni charbon ni contraction : il faut attendre la physique nucléaire pour comprendre ce qui alimente le Soleil depuis 4,6 milliards d'années, et les neutrinos pour le vérifier.",soon:true},
  {id:'as5',p:2,num:'2.2',titre:"La naissance",titreAcc:"des étoiles",accroche:"Dans des nuages froids de gaz et de poussière, la gravité l'emporte et des étoiles s'allument. Les télescopes infrarouges voient enfin à travers ces pouponnières.",soon:true},
  {id:'as6',p:3,num:'3.1',titre:"Les naines blanches",titreAcc:"et la limite de Chandrasekhar",accroche:"Un jeune physicien calcule en 1930 qu'une étoile morte ne peut dépasser une certaine masse. Eddington le ridiculise ; le calcul était juste.",soon:true},
  {id:'as7',p:3,num:'3.2',titre:"Supernovae :",titreAcc:"des poussières d’étoiles",accroche:"Le carbone de nos cellules et le fer de notre sang ont été fabriqués dans des étoiles. Un article de 1957 explique comment.",soon:true},
  {id:'as8',p:3,num:'3.3',titre:"Pulsars et",titreAcc:"étoiles à neutrons",accroche:"En 1967, Jocelyn Bell repère un signal qui bat toutes les 1,3 seconde. Ce n'est pas un message extraterrestre, c'est une étoile de 20 km qui tourne sur elle-même.",soon:true},
  {id:'as9',p:3,num:'3.4',titre:"Les trous",titreAcc:"noirs",accroche:"Prédits par le calcul, longtemps jugés impossibles, ils ont désormais été photographiés et entendus par leurs ondes gravitationnelles.",soon:true},
  {id:'as10',p:4,num:'4.1',titre:"Les mondes",titreAcc:"des autres étoiles",accroche:"Depuis 1995, on a découvert plus de 6 000 exoplanètes. Leur diversité bouleverse ce qu'on croyait savoir des systèmes planétaires.",soon:true},
  {id:'as11',p:4,num:'4.2',titre:"Le Grand Débat",titreAcc:"et les univers-îles",accroche:"En 1920, deux astronomes s'affrontent : la Voie lactée est-elle tout l'univers ? Une céphéide dans Andromède tranche la question trois ans plus tard.",soon:true},
  {id:'as12',p:4,num:'4.3',titre:"Synthèse :",titreAcc:"la vie d’une étoile",accroche:"La carte des notions du module, les grandes dates, et un quiz bilan qui mêle tous les chapitres.",soon:true}
  ]
});
