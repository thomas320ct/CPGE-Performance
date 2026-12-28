(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const links = {
    bce: "https://www.concours-bce.com/",
    bceEcg: "https://www.concours-bce.com/la-voie-generale-2027",
    bceBL: "https://www.concours-bce.com/la-voie-bl-2027",
    bel: "https://www.concours-bel.fr/",
    ecricomeEC: "https://www.ecricome.org/concours-ecricome-ecole-de-commerce-apres-prepa/",
    ecricomeLit: "https://www.ecricome.org/concours-khagne-prepa-litteraires-esc/",
    ecricomeSci: "https://www.ecricome.org/concours-ecricome-scientifiques/",
    ecricomeD: "https://www.ecricome.org/concours-ecricome-d1-d2/",
    ecricomeAST: "https://www.ecricome.org/concours-ecricome-tremplin-2027/",
    ccinp: "https://www.concours-commun-inp.fr/",
    mines: "https://www.concours-mines-telecom.fr/",
    minesPonts: "https://www.concoursminesponts.fr/",
    agro: "https://www.concours-agro-veto.net/",
    g2e: "https://www.concoursg2e.org/",
    ens: "https://www.ens.psl.eu/",
    ensLyon: "https://www.ens-lyon.fr/formation/admission/procedures-dadmission/concours-sciences-exactes-et-experimentales",
    ensSaclay: "https://ens-paris-saclay.fr/admission/concours",
    skema: "https://www.skema.edu/fr/programmes/programme-grande-ecole",
    edhec: "https://www.edhec.edu/fr/programmes/grande-ecole/admissions-et-financement/voies-admission/admission-cycle-master",
    edhecPreMaster: "https://www.edhec.edu/fr/programmes/grande-ecole/filieres",
    emlyon: "https://em-lyon.com/fr/etudiant/programme-grande-ecole-pge/ast",
    iae: "https://www.iae-france.fr/les-formations/sinscrire-en-iae/",
    monmaster: "https://information.monmaster.gouv.fr/qui-peut-candidater-sur-mon-master/",
    centrale: "https://www.concours-centrale-supelec.fr/",
    pt: "https://www.banquept.fr/",
    ensRennes: "https://www.ens-rennes.fr/",
    e3a: "https://www.e3a-polytech.fr/",
    ats: "https://www.concours-ats.com/"
  };
  const licenceOptions = [
    ["LIC-EG1","Licence Économie-Gestion — L1"],["LIC-EG2","Licence Économie-Gestion — L2"],["LIC-EG3","Licence Économie-Gestion — L3"],
    ["LIC-AES1","Licence AES — L1"],["LIC-AES2","Licence AES — L2"],["LIC-AES3","Licence AES — L3"],
    ["LIC-DROIT1","Licence Droit — L1"],["LIC-DROIT2","Licence Droit — L2"],["LIC-DROIT3","Licence Droit — L3"],
    ["LIC-MATH1","Licence Mathématiques — L1"],["LIC-MATH2","Licence Mathématiques — L2"],["LIC-MATH3","Licence Mathématiques — L3"],
    ["LIC-INFO1","Licence Informatique — L1"],["LIC-INFO2","Licence Informatique — L2"],["LIC-INFO3","Licence Informatique — L3"],
    ["LIC-SHS1","Licence Lettres / Sciences humaines — L1"],["LIC-SHS2","Licence Lettres / Sciences humaines — L2"],["LIC-SHS3","Licence Lettres / Sciences humaines — L3"],
    ["LIC-AUTRE1","Autre licence — L1"],["LIC-AUTRE2","Autre licence — L2"],["LIC-AUTRE3","Autre licence — L3"]
  ];
  const licenceCurricula = {
    EG:{subjects:["Économie","Gestion","Comptabilité","Droit","Mathématiques appliquées","Anglais","Méthodologie"],focus:"Repères généraux de licence Économie-Gestion. Les intitulés et options varient selon l’université.",axes:["Analyser les mécanismes économiques et les organisations.","Comprendre les outils de gestion, de comptabilité et de droit.","Développer les méthodes quantitatives et l’expression professionnelle."],modules:{"Économie":["Microéconomie et comportement des agents","Macroéconomie, croissance et politiques économiques","Marchés, concurrence et mondialisation"],"Gestion":["Organisation et stratégie","Marketing et management","Gestion des ressources et pilotage"],"Comptabilité":["Enregistrement des opérations","Bilan et compte de résultat","Analyse des coûts et des performances"],"Droit":["Droit des obligations","Droit des affaires et des sociétés","Méthodologie du raisonnement juridique"],"Mathématiques appliquées":["Fonctions et calculs","Statistiques descriptives","Probabilités et outils quantitatifs"],"Anglais":["Compréhension et expression","Vocabulaire économique et professionnel"],"Méthodologie":["Recherche documentaire","Dissertation et étude de cas"]}},
    AES:{subjects:["Droit","Économie","Sociologie","Science politique","Gestion","Anglais","Méthodologie"],focus:"Repères généraux de licence Administration économique et sociale (AES), à adapter au programme de l’université.",axes:["Croiser les approches juridiques, économiques et sociales.","Comprendre les institutions et les organisations.","Développer l'analyse de documents et l'argumentation."],modules:{"Droit":["Droit constitutionnel et institutions","Droit civil et droit des obligations","Droit administratif"],"Économie":["Microéconomie et macroéconomie","Politiques économiques","Économie du travail"],"Sociologie":["Groupes sociaux et stratification","Sociologie des organisations","Transformations sociales"],"Science politique":["Institutions politiques","Action publique","Comportements électoraux"],"Gestion":["Organisation et management","Comptabilité et gestion","Ressources humaines"],"Anglais":["Compréhension et expression","Vocabulaire des sciences sociales"],"Méthodologie":["Analyse de documents","Dissertation et synthèse"]}},
    DROIT:{subjects:["Droit civil","Droit constitutionnel","Histoire du droit","Institutions juridictionnelles","Droit administratif","Méthodologie juridique","Anglais"],focus:"Repères généraux de licence Droit. Les matières et leur répartition changent selon les universités et les années.",axes:["Maîtriser les notions et les sources du droit.","Construire un raisonnement juridique rigoureux.","S'entraîner au commentaire d'arrêt, à la dissertation et au cas pratique."],modules:{"Droit civil":["Personnes et famille","Biens et patrimoine","Obligations et responsabilité"],"Droit constitutionnel":["État et Constitution","Séparation des pouvoirs","Institutions de la Ve République"],"Histoire du droit":["Fondements historiques du droit","Évolution des institutions"],"Institutions juridictionnelles":["Ordres de juridiction","Organisation de la justice"],"Droit administratif":["Administration et service public","Actes administratifs","Responsabilité administrative"],"Méthodologie juridique":["Qualification juridique","Cas pratique et commentaire d'arrêt","Dissertation juridique"],"Anglais":["Vocabulaire juridique de base","Compréhension de textes"]}},
    MATH:{subjects:["Mathématiques","Algèbre","Analyse","Probabilités","Statistiques","Informatique","Anglais"],focus:"Repères généraux de licence Mathématiques. Les parcours peuvent intégrer davantage d'informatique, de physique ou d'applications.",axes:["Développer le raisonnement et la démonstration.","Maîtriser les outils fondamentaux d'algèbre et d'analyse.","Utiliser les probabilités, les statistiques et les outils numériques."],modules:{"Mathématiques":["Raisonnement et démonstrations","Suites et fonctions","Algèbre linéaire"],"Algèbre":["Espaces vectoriels","Applications linéaires","Matrices et systèmes"],"Analyse":["Limites et continuité","Dérivation et intégration","Séries et fonctions"],"Probabilités":["Variables aléatoires","Lois usuelles","Convergences"],"Statistiques":["Statistique descriptive","Estimation","Tests statistiques"],"Informatique":["Algorithmique","Programmation scientifique"],"Anglais":["Compréhension de textes scientifiques","Vocabulaire mathématique"]}},
    INFO:{subjects:["Informatique","Algorithmique","Programmation","Mathématiques","Bases de données","Systèmes et réseaux","Anglais"],focus:"Repères généraux de licence Informatique. Le contenu exact dépend du parcours et de l'université.",axes:["Concevoir et analyser des algorithmes.","Programmer et structurer des applications.","Comprendre les données, les systèmes et les réseaux."],modules:{"Informatique":["Architecture des ordinateurs","Génie logiciel et qualité","Fondements de l'informatique"],"Algorithmique":["Structures de données","Complexité algorithmique","Graphes"],"Programmation":["Programmation procédurale et objet","Tests et débogage"],"Mathématiques":["Logique et mathématiques discrètes","Algèbre et probabilités"],"Bases de données":["Modélisation relationnelle","SQL et requêtes"],"Systèmes et réseaux":["Systèmes d'exploitation","Réseaux et protocoles"],"Anglais":["Documentation technique","Expression scientifique"]}},
    SHS:{subjects:["Lettres","Histoire","Philosophie","Sociologie","Géographie","Langue vivante","Méthodologie"],focus:"Repères généraux pour une licence de lettres ou de sciences humaines. Le parcours précis doit être confirmé auprès de l'université.",axes:["Approfondir une discipline littéraire ou de sciences humaines.","Analyser des textes, des faits sociaux et des contextes historiques.","Développer la recherche documentaire et l'argumentation."],modules:{"Lettres":["Analyse littéraire","Histoire des genres et des idées","Commentaire et dissertation"],"Histoire":["Périodes historiques et chronologie","Historiographie","Analyse de sources"],"Philosophie":["Grands courants philosophiques","Notions et argumentation"],"Sociologie":["Auteurs et concepts fondamentaux","Enquêtes et méthodes"],"Géographie":["Territoires et dynamiques spatiales","Cartographie et analyse"],"Langue vivante":["Compréhension écrite et orale","Expression et vocabulaire"],"Méthodologie":["Recherche bibliographique","Synthèse et rédaction universitaire"]}},
    AUTRE:{subjects:["Méthodologie","Culture générale","Expression écrite et orale","Langue vivante"],focus:"Parcours générique à personnaliser selon la mention de licence suivie.",axes:["Construire une méthode de travail universitaire.","Approfondir les enseignements propres à la mention.","Préparer progressivement une poursuite d'études cohérente."],modules:{"Méthodologie":["Recherche documentaire","Prise de notes et synthèse"],"Culture générale":["Lecture critique de documents","Argumentation"],"Expression écrite et orale":["Structurer un écrit","Présenter et argumenter"],"Langue vivante":["Compréhension et expression"]}}
  };
  if(window.CPGE_CURRICULA?.programs){
    licenceOptions.forEach(([track,label])=>{
      const match=track.match(/^LIC-([A-Z]+)([123])$/);
      if(!match)return;
      const cfg=licenceCurricula[match[1]]||licenceCurricula.AUTRE;
      window.CPGE_CURRICULA.programs[track]={label,category:"LICENCE",subjects:cfg.subjects.slice(),focus:cfg.focus+" Année "+match[2]+". Ces repères ne remplacent pas la maquette officielle de l'établissement.",axes:cfg.axes.slice(),modules:cfg.modules};
    });
  }
  const pathways = {
    economicECT: {
      title: "Concours après une CPGE ECT",
      intro: "La voie ECT prépare principalement aux concours d’entrée des programmes Grande École de management. Les candidats doivent vérifier les écoles recrutant effectivement en ECT et les épreuves propres à cette voie.",
      items: [
        {title:"BCE — voie ECT",detail:"Concours principal d’accès aux programmes Grande École des écoles de management recrutant en voie technologique. Les places, épreuves et coefficients sont propres à la voie ECT.",url:links.bce},
        {title:"ECRICOME Prépas — voie ECT",detail:"Concours commun réservé aux étudiants de deuxième année ECT et ECG, avec des modalités et épreuves propres à chaque voie.",url:links.ecricomeEC}
      ]
    },
    economicECG: {
      title: "Concours après une CPGE ECG",
      intro: "La voie ECG ouvre les concours des écoles de management. Les épreuves de mathématiques et de spécialité dépendent du parcours suivi (mathématiques appliquées ou approfondies, ESH ou HGG).",
      items: [
        {title:"BCE — voie ECG",detail:"Concours principal d’accès aux programmes Grande École des écoles de management. Vérifier les épreuves et coefficients correspondant à la combinaison d’options suivie.",url:links.bceEcg},
        {title:"ECRICOME Prépas — voie ECG",detail:"Concours commun de deuxième année ECG, avec épreuves spécifiques à la voie générale.",url:links.ecricomeEC}
      ]
    },
    literaryAL: {
      title: "Concours et poursuites d’études après une CPGE A/L",
      intro: "La voie A/L passe notamment par la Banque d’épreuves littéraires (BEL). Les débouchés comprennent les ENS, des écoles partenaires et, selon les résultats, des écoles de management.",
      items: [
        {title:"Banque d’épreuves littéraires (BEL)",detail:"Banque commune utilisée notamment pour les concours des ENS et les admissions de certaines écoles partenaires. Les conditions varient selon l’établissement.",url:links.bel},
        {title:"ECRICOME Prépas Littéraires",detail:"Concours destiné aux étudiants de deuxième année des filières littéraires éligibles, selon les modalités BEL et le règlement de la session.",url:links.ecricomeLit}
      ]
    },
    literaryBL: {
      title: "Concours et poursuites d’études après une CPGE B/L",
      intro: "La B/L combine mathématiques, sciences sociales et disciplines littéraires. Ses voies d’accès aux écoles et aux ENS ne sont pas celles de la seule filière A/L.",
      items: [
        {title:"BCE — voie B/L",detail:"Voie spécifique B/L pour les écoles de management qui recrutent par cette banque. Les épreuves et coefficients sont propres à la filière.",url:links.bceBL},
        {title:"ECRICOME Prépas Littéraires",detail:"Concours accessible aux étudiants B/L-SES éligibles, selon le règlement et les modalités de la session.",url:links.ecricomeLit},
        {title:"Concours des ENS — voie B/L",detail:"Poursuite possible vers les ENS et les formations sélectives en sciences sociales, selon les concours et spécialités.",url:links.ens}
      ]
    },
    scientific: {
      title: "Concours après une CPGE scientifique",
      intro: "Les concours se passent après la deuxième année et dépendent de la filière suivie. Les listes ci-dessous sont filtrées par voie ; les conditions précises figurent dans les notices annuelles.",
      items: [
        {title:"Concours commun INP (CCINP)",detail:"Banque d’accès à de nombreuses écoles d’ingénieurs. Les filières admissibles et les écoles recrutées sont précisées dans la notice annuelle.",url:links.ccinp},
        {title:"Concours commun Mines-Ponts",detail:"Voie ouverte aux filières MP, MPI, PC et PSI en deuxième année. Elle ne concerne pas directement la voie PT.",url:links.minesPonts},
        {title:"Concours Mines-Télécom",detail:"Concours de deuxième année accessible aux filières MP, MPI, PC, PSI, PT, TSI et BCPST. Les épreuves écrites reprennent la banque correspondant à la filière ; les modalités d’inscription et les écoles ouvertes sont précisées dans la notice annuelle.",url:links.mines},
        {title:"Concours Centrale-Supélec",detail:"Concours et banques associés selon la filière de deuxième année. Vérifier les écoles ouvertes et les épreuves dans la notice annuelle.",url:links.centrale},
        {title:"Concours e3a-Polytech",detail:"Banque d’accès à plusieurs écoles d’ingénieurs. Les filières admissibles et les écoles participantes sont précisées dans la notice annuelle.",url:links.e3a},
        {title:"ECRICOME Prépas scientifiques",detail:"Concours de deuxième année ouvert à plusieurs filières scientifiques, notamment MP2I, MPSI, PCSI, PTSI, TB, TPC, TSI et ATS scientifique selon le règlement 2027.",url:links.ecricomeSci},
        {title:"Banque PT",detail:"Banque spécifique aux étudiants de deuxième année PT, après une première année PTSI ou un parcours équivalent autorisé.",url:links.pt},
        {title:"Banque Agro-Véto — BCPST",detail:"Concours d’accès aux écoles vétérinaires et agronomiques pour les étudiants de BCPST, selon les conditions de la session.",url:links.agro},
        {title:"Banque Agro-Véto — TB",detail:"Concours commun de la voie TB pour l’accès aux écoles agronomiques et vétérinaires, selon les conditions de la session.",url:links.agro},
        {title:"Concours G2E — BCPST",detail:"Concours d’accès à des écoles de géologie et d’environnement ouvert aux étudiants de BCPST, selon le règlement annuel. Il sert également de banque écrite au concours Mines-Télécom pour les candidats BCPST.",url:links.g2e},
        {title:"ENS de Lyon — concours BCPST",detail:"Concours d'admission en première année ouvert aux étudiants de BCPST, avec des épreuves spécifiques.",url:links.ensLyon},
        {title:"ENS Paris-Saclay — concours BCPST",detail:"Concours d'admission en première année ouvert aux étudiants de BCPST, selon le règlement de la session.",url:links.ensSaclay},
        {title:"Concours ATS scientifique",detail:"Concours dédié aux étudiants d’ATS scientifique pour l’accès à des écoles d’ingénieurs, selon le diplôme d’origine et la spécialité.",url:links.ats}
      ]
    },
    d1: {
      title: "Poursuites d’études après une CPGE D1",
      intro: "La D1 associe droit et économie et prépare notamment aux concours de l’ENS Rennes ainsi qu’à des poursuites d’études en droit, économie et management. Les admissions dépendent du parcours universitaire associé.",
      items: [
        {title:"ENS Rennes — département Droit-Économie",detail:"Concours et voies universitaires propres à la D1. Vérifier les conditions et le statut du parcours auprès de l’ENS Rennes.",url:links.ensRennes},
        {title:"ECRICOME D1/D2",detail:"Concours commun destiné aux étudiants de deuxième année des CPGE D1 et D2 éligibles.",url:links.ecricomeD},
        {title:"EDHEC — concours Pré-Master",detail:"Concours accessible en deuxième année de CPGE ENS D1 ou D2. L'école publie un nombre de places dédié et ses conditions propres.",url:"https://www.edhec.edu/fr/programmes/grande-ecole/admissions-et-financement/voies-admission/admission-pre-master"}
      ]
    },
    d2: {
      title: "Poursuites d’études après une CPGE D2",
      intro: "La D2 associe économie, gestion et mathématiques et prépare notamment aux concours de l’ENS Paris-Saclay, ainsi qu’à des poursuites d’études en économie et management.",
      items: [
        {title:"ENS Paris-Saclay — département Économie et gestion",detail:"Concours et voies d’admission propres à la D2. Vérifier les conditions, options et épreuves de la session.",url:links.ensSaclay},
        {title:"ECRICOME D1/D2",detail:"Concours commun destiné aux étudiants de deuxième année des CPGE D1 et D2 éligibles.",url:links.ecricomeD},
        {title:"EDHEC — concours Pré-Master",detail:"Concours accessible en deuxième année de CPGE ENS D1 ou D2. L'école publie un nombre de places dédié et ses conditions propres.",url:"https://www.edhec.edu/fr/programmes/grande-ecole/admissions-et-financement/voies-admission/admission-pre-master"}
      ]
    }
  };
  const licencePathways = {
    "EG": {
      title:"Licence Économie-Gestion",
      intro:"Les poursuites d’études les plus naturelles concernent l’économie, la gestion, la finance, la comptabilité et le management. Les admissions en école de management sont des possibilités complémentaires, sélectives et soumises aux critères de chaque école.",
      l2:[
        {title:"Poursuite en L3 Économie-Gestion ou parcours spécialisé",detail:"Candidature en troisième année selon les résultats, les enseignements suivis et les capacités d’accueil de l’université."},
        {title:"IAE — accès en L3 Gestion",detail:"Certains IAE recrutent en L3 après un Bac+2 compatible, sur dossier et parfois avec le Score IAE Message.",url:links.iae},
        {title:"Admissions sur titre Bac+2 — écoles de management",detail:"Quelques écoles proposent une entrée après Bac+2. Vérifier l’éligibilité de la licence, les épreuves et le niveau demandé.",url:links.ecricomeAST}
      ],
      l3:[
        {title:"Masters Économie, Gestion, Finance, Comptabilité et Contrôle",detail:"Candidature en M1 selon la mention, les prérequis, les résultats et le projet. Les masters nationaux passent par Mon Master.",url:links.monmaster},
        {title:"IAE — masters de gestion",detail:"Masters en finance, contrôle de gestion, comptabilité, marketing ou ressources humaines selon les IAE et le dossier.",url:links.iae},
        {title:"Admissions sur titre Bac+3 — écoles de management",detail:"Voie complémentaire possible pour certains programmes Grande École. Sélection sur dossier et épreuves propres à chaque école.",url:links.ecricomeAST}
      ]
    },
    "AES": {
      title:"Licence Administration économique et sociale (AES)",
      intro:"Les poursuites cohérentes se situent notamment en administration, gestion, ressources humaines, économie sociale, droit social et management public. L’accès dépend fortement des matières suivies et de la spécialisation.",
      l2:[
        {title:"Poursuite en L3 AES ou parcours spécialisé",detail:"Candidature en L3 selon le dossier et les enseignements validés ; des parcours en RH, administration ou gestion peuvent être proposés.",url:links.monmaster},
        {title:"IAE — accès en L3",detail:"Possible dans certains IAE lorsque les acquis en économie, gestion et méthodes quantitatives correspondent aux prérequis.",url:links.iae}
      ],
      l3:[
        {title:"Masters Administration publique, RH, Management public et ESS",detail:"Candidatures en M1 selon la mention, les stages, les enseignements et les prérequis de chaque formation.",url:links.monmaster},
        {title:"IAE — masters en management et ressources humaines",detail:"Possibles selon les acquis en gestion et la sélection de l’IAE concerné.",url:links.iae}
      ]
    },
    "DROIT": {
      title:"Licence Droit",
      intro:"La poursuite la plus naturelle est le master en droit, dans une spécialité cohérente avec le parcours. Les écoles de commerce ne constituent pas le débouché standard de cette licence.",
      l2:[
        {title:"Poursuite en L3 Droit",detail:"Candidature en troisième année, éventuellement dans un parcours spécialisé (droit privé, public, affaires…), selon les résultats et les capacités d’accueil."}
      ],
      l3:[
        {title:"Masters de droit",detail:"Masters en droit privé, public, des affaires, social, fiscal, pénal ou autres spécialités selon les acquis et les prérequis.",url:links.monmaster},
        {title:"IEJ et préparation aux concours juridiques",detail:"Selon le projet : préparation aux concours et examens juridiques, avec des conditions propres à chaque profession."}
      ]
    },
    "MATH": {
      title:"Licence Mathématiques",
      intro:"Les poursuites naturelles sont les masters de mathématiques, mathématiques appliquées, statistiques et modélisation. Les parcours en actuariat, data ou finance quantitative exigent un socle quantitatif solide.",
      l2:[
        {title:"Poursuite en L3 Mathématiques ou Mathématiques appliquées",detail:"Choix du parcours selon les résultats en analyse, algèbre, probabilités et informatique."},
        {title:"Parcours renforcé en statistiques ou informatique",detail:"Candidature possible selon les enseignements validés et les prérequis de l’établissement.",url:links.monmaster}
      ],
      l3:[
        {title:"Masters Mathématiques et Mathématiques appliquées",detail:"Poursuite en analyse, modélisation, probabilités, statistiques ou calcul scientifique.",url:links.monmaster},
        {title:"Masters Statistiques, Data science et Actuariat",detail:"Possibles lorsque le niveau en probabilités, statistiques, programmation et mathématiques correspond aux prérequis.",url:links.monmaster},
        {title:"Masters Finance quantitative",detail:"Parcours sélectifs nécessitant généralement un excellent niveau en mathématiques et statistiques.",url:links.monmaster}
      ]
    },
    "INFO": {
      title:"Licence Informatique",
      intro:"Les poursuites les plus cohérentes sont les masters informatiques et les spécialisations techniques. Le choix dépend des projets réalisés, des compétences de programmation et des enseignements validés.",
      l2:[
        {title:"Poursuite en L3 Informatique",detail:"Parcours possibles en développement, systèmes, réseaux, données ou informatique fondamentale selon l’université."},
        {title:"Parcours professionnalisant en informatique",detail:"Licence professionnelle ou formation spécialisée possible selon le projet et les conditions d’admission.",url:links.monmaster}
      ],
      l3:[
        {title:"Masters Informatique",detail:"Masters en génie logiciel, systèmes, réseaux, bases de données, cybersécurité ou informatique fondamentale.",url:links.monmaster},
        {title:"Masters Intelligence artificielle et Data",detail:"Accès conditionné par les acquis en algorithmique, programmation, mathématiques et statistiques.",url:links.monmaster}
      ]
    },
    "SHS": {
      title:"Licence Lettres / Sciences humaines",
      intro:"Les débouchés dépendent fortement de la discipline exacte : lettres, histoire, géographie, philosophie, sociologie ou autre. Il faut éviter de mélanger des masters qui n’ont pas les mêmes prérequis.",
      l2:[
        {title:"Poursuite en L3 dans la discipline",detail:"Poursuite dans la mention ou candidature vers un parcours proche, selon les enseignements et les capacités d’accueil."}
      ],
      l3:[
        {title:"Masters disciplinaires",detail:"Masters de lettres, histoire, géographie, philosophie ou sciences sociales selon la mention et le dossier.",url:links.monmaster},
        {title:"Masters MEEF, communication ou métiers de la culture",detail:"Pistes possibles selon la discipline, l’expérience et les prérequis propres à chaque formation.",url:links.monmaster}
      ]
    },
    "AUTRE": {
      title:"Autre licence",
      intro:"La mention exacte est indispensable pour proposer des poursuites d’études sérieuses. Les débouchés ne peuvent pas être déduits du seul intitulé « autre licence ».",
      l2:[],
      l3:[]
    }
  };

  const postBacPathways = {
    BUT: {
      GEA: {title:"Après un BUT GEA",intro:"Le BUT GEA confère le grade de licence. Les poursuites en bac+5 dépendent du parcours, du dossier et des prérequis.",items:[
        {title:"Masters Gestion, Finance, Comptabilité, Contrôle ou RH",detail:"Candidature en M1 après le BUT3 selon les acquis et les attendus.",url:links.monmaster},
        {title:"IAE et écoles universitaires de management",detail:"Admissions sélectives sur dossier, entretien et parfois test.",url:links.iae},
        {title:"Écoles de management — admissions sur titre",detail:"Certaines écoles recrutent après BUT2 ou BUT3 ; places et épreuves variables.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Possible après un BUT2 ou BUT3 tertiaire pour préparer les admissions parallèles, avec une L3 universitaire en parallèle.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]},
      TC: {title:"Après un BUT Techniques de commercialisation",intro:"Le BUT TC confère le grade de licence. Les poursuites cohérentes concernent marketing, vente, commerce, communication et management.",items:[
        {title:"Masters Marketing, Vente, Commerce et Management",detail:"Candidature en M1 après le BUT3 selon le parcours et les prérequis.",url:links.monmaster},
        {title:"Écoles de management — admissions sur titre",detail:"Admissions possibles après BUT2 ou BUT3 dans certaines écoles, selon leurs critères.",url:links.ecricomeAST},
        {title:"IAE — masters Marketing et Management",detail:"Sélection sur dossier et parfois test ou entretien.",url:links.iae},
        {title:"Prépa ATS économie-gestion",detail:"Préparation possible après BUT2 ou BUT3 tertiaire, avec une L3 universitaire en parallèle.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]},
      INFO: {title:"Après un BUT Informatique",intro:"Le BUT Informatique confère le grade de licence. Une poursuite en master ou école d'ingénieurs est possible si le dossier et les compétences correspondent aux prérequis.",items:[
        {title:"Masters Informatique, Systèmes, Réseaux, Cybersécurité ou Data",detail:"Candidature en M1 après le BUT3 ; les spécialités exigent des acquis techniques précis.",url:links.monmaster},
        {title:"Écoles d'ingénieurs — admissions parallèles",detail:"Certaines écoles recrutent des diplômés de BUT sur dossier, épreuves et/ou entretien. Les spécialités et places varient.",url:"https://www.onisep.fr/formation/apres-le-bac/les-but-bachelors-universitaires-de-technologie"},
        {title:"Écoles spécialisées en informatique",detail:"Admission selon le niveau technique, les projets et les conditions propres à l'établissement."}
      ]},
      GMP: {title:"Après un BUT Génie mécanique et productique",intro:"Le BUT GMP confère le grade de licence. Les poursuites cohérentes concernent mécanique, production, industrialisation, matériaux et ingénierie.",items:[
        {title:"Masters Mécanique, Génie industriel et Matériaux",detail:"Candidature en M1 après le BUT3 selon les acquis scientifiques.",url:links.monmaster},
        {title:"Écoles d'ingénieurs — admissions parallèles",detail:"Certaines écoles recrutent des diplômés de BUT GMP sur dossier, épreuves et/ou entretien.",url:"https://www.onisep.fr/formation/apres-le-bac/les-but-bachelors-universitaires-de-technologie"},
        {title:"Prépa ATS scientifique",detail:"Une ATS orientée ingénierie industrielle peut constituer une préparation complémentaire, sous réserve des conditions d'admission."}
      ]},
      GACO: {title:"Après un BUT GACO",intro:"Le BUT GACO confère le grade de licence. Sa polyvalence ouvre des poursuites en gestion, management, marketing, entrepreneuriat et gestion de projet.",items:[
        {title:"Masters Gestion, Management, Marketing ou Entrepreneuriat",detail:"Candidature en M1 après le BUT3 selon les enseignements et le projet.",url:links.monmaster},
        {title:"IAE — masters de gestion",detail:"Sélection sur dossier et parfois test ou entretien.",url:links.iae},
        {title:"Écoles de management — admissions sur titre",detail:"Certaines écoles recrutent après BUT2 ou BUT3, selon les places et critères.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Préparation possible après BUT2 ou BUT3 tertiaire pour viser des admissions parallèles.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]}
    },
    BTS: {
      CG: {title:"Après un BTS Comptabilité et gestion",intro:"Le BTS CG vise d'abord l'insertion professionnelle. Une poursuite est possible avec un bon dossier, en privilégiant la comptabilité et la gestion.",items:[
        {title:"DCG — Diplôme de comptabilité et de gestion",detail:"Poursuite naturelle vers la filière expertise comptable. Des dispenses de certaines UE peuvent exister : vérifier les textes applicables.",url:"https://www.education.gouv.fr/bo/14/Hebdo46/MENS1424911A.htm"},
        {title:"Licence professionnelle Comptabilité, Gestion ou Finance",detail:"Admission sur dossier dans une spécialité compatible."},
        {title:"Licence Gestion, Économie-Gestion ou AES",detail:"Admission en L2 ou L3 éventuellement étudiée par l'université selon les équivalences et le dossier."},
        {title:"Écoles de management — admissions parallèles",detail:"Certaines écoles acceptent des titulaires de BTS ; places et modalités variables.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Une année de préparation est proposée à certains titulaires de BTS tertiaires pour préparer les admissions parallèles en école de management, avec validation d'une L3 universitaire. Les places et lycées proposant cette voie sont limités.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]},
      MCO: {title:"Après un BTS Management commercial opérationnel",intro:"Les poursuites cohérentes concernent commerce, distribution, marketing et management.",items:[
        {title:"Licence professionnelle Commerce, Distribution ou Marketing",detail:"Poursuite fréquente après un bon dossier dans une spécialité liée au commerce.",url:"https://www.onisep.fr/ressources/univers-formation/formations/post-bac/bts-management-commercial-operationnel"},
        {title:"Licence Gestion ou Économie-Gestion",detail:"Admission en L2 ou L3 éventuellement étudiée par l'université."},
        {title:"Écoles de commerce et de management",detail:"Certaines écoles proposent des admissions parallèles aux titulaires de BTS.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Préparation possible après un BTS tertiaire, avec une L3 universitaire en parallèle.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]},
      NDRC: {title:"Après un BTS NDRC",intro:"Les poursuites cohérentes concernent vente, négociation, commerce, marketing digital et relation client.",items:[
        {title:"Licences professionnelles Commerce, Vente et Marketing digital",detail:"Candidature sur dossier dans une spécialité correspondant aux compétences du BTS."},
        {title:"Licence Gestion ou Économie-Gestion",detail:"Admission en L2 ou L3 éventuellement étudiée selon les équivalences."},
        {title:"Écoles de commerce — admissions parallèles",detail:"Certaines écoles recrutent des titulaires de BTS, selon le dossier et les places.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Voie de préparation possible après un BTS tertiaire.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]},
      SIO: {title:"Après un BTS Services informatiques aux organisations",intro:"Les poursuites dépendent fortement de l'option suivie : SISR (infrastructures, systèmes et réseaux) ou SLAM (développement).",items:[
        {title:"Licence professionnelle Informatique",detail:"Poursuite possible en développement, systèmes, réseaux, cybersécurité ou administration, selon l'option."},
        {title:"Licence Informatique — L2 ou L3",detail:"L'université examine les acquis et les équivalences ; l'admission directe en L3 n'est pas garantie."},
        {title:"Écoles d'ingénieurs ou écoles spécialisées",detail:"Certaines écoles recrutent à bac+2 sur dossier, tests et entretien ; vérifier la compatibilité SISR/SLAM.",url:"https://avenirs.onisep.fr/formation/apres-le-bac-les-etudes-superieures/les-principales-filieres-d-etudes-superieures/le-bts-et-le-btsa/que-faire-apres-un-bts-et-un-btsa"},
        {title:"Écoles d'ingénieurs et formations spécialisées",detail:"Certaines écoles recrutent des titulaires du BTS SIO sur dossier, tests et entretien, selon l'option SISR ou SLAM et les compétences techniques. Vérifier les prérequis de chaque établissement."}
      ]},
      GPME: {title:"Après un BTS Gestion de la PME",intro:"Les poursuites cohérentes se situent en gestion, administration, comptabilité, ressources humaines et management des organisations.",items:[
        {title:"Licences professionnelles Gestion, RH ou Comptabilité",detail:"Candidature sur dossier dans une spécialité liée aux compétences acquises.",url:"https://www.onisep.fr/ressources/univers-formation/formations/post-bac/bts-gestion-de-la-pme2"},
        {title:"Licence AES ou Gestion",detail:"Admission en L2 ou L3 éventuellement étudiée selon les équivalences."},
        {title:"Écoles de management — admissions parallèles",detail:"Certaines écoles acceptent des titulaires de BTS, avec sélection.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Préparation possible après un BTS tertiaire aux admissions parallèles.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]},
      SAM: {title:"Après un BTS Support à l'action managériale",intro:"Les poursuites cohérentes concernent l'assistanat de direction, la gestion administrative, les ressources humaines, la communication et la gestion de projet.",items:[
        {title:"Licences professionnelles Administration, RH ou Gestion de projet",detail:"Candidature sur dossier dans une spécialité liée aux missions exercées."},
        {title:"Licence AES ou Gestion",detail:"Admission en L2 ou L3 éventuellement étudiée selon le dossier et les équivalences."},
        {title:"Écoles de management — admissions parallèles",detail:"Possibilité dans certains établissements selon les diplômes admis et les places.",url:links.ecricomeAST},
        {title:"Prépa ATS économie-gestion",detail:"Préparation possible après un BTS tertiaire pour viser des admissions parallèles.",url:"https://www.onisep.fr/formation/apres-le-bac/les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-cpge-classes-preparatoires-aux-grandes-ecoles/les-prepas-economiques-et-commerciales/la-prepa-ats-economie-gestion"}
      ]}
    }
  };
  const diplomaPathways = {
    DCG: {title:"Après le DCG",intro:"Le DCG confère le grade de licence (bac+3). Il permet de poursuivre dans la filière expertise comptable ou de candidater à des formations de niveau master.",items:[
      {title:"DSCG — Diplôme supérieur de comptabilité et de gestion",detail:"Poursuite de référence après le DCG. Le DSCG confère le grade de master ; vérifier les conditions et éventuelles dispenses.",url:"https://www.education.gouv.fr/bo/19/Hebdo30/ESRS1921080N.htm"},
      {title:"Master Comptabilité, contrôle, audit (CCA)",detail:"Candidature en M1 sur dossier ; prérequis et dispenses dépendent de l'université.",url:links.monmaster},
      {title:"Masters Finance, Contrôle de gestion ou Gestion",detail:"Candidatures possibles dans les parcours compatibles avec les acquis du DCG.",url:links.monmaster},
      {title:"Écoles de management — admissions sur titre",detail:"Candidature possible à certaines admissions parallèles, sous réserve des critères et épreuves.",url:links.ecricomeAST}
    ]},
    DSCG: {title:"Après le DSCG",intro:"Le DSCG confère le grade de master (bac+5). Il constitue l'étape académique majeure avant le stage professionnel et le diplôme d'expertise comptable.",items:[
      {title:"Stage d'expertise comptable",detail:"Accès au stage professionnel de trois ans sous réserve de satisfaire aux conditions réglementaires et formalités auprès de l'Ordre.",url:"https://www.experts-comptables.fr/"},
      {title:"DEC — Diplôme d'expertise comptable",detail:"Après le stage réglementaire et la validation des épreuves du DEC, possibilité d'obtenir le diplôme donnant accès à la profession réglementée.",url:"https://www.experts-comptables.fr/"},
      {title:"Spécialisations et insertion professionnelle",detail:"Débouchés en audit, expertise comptable, consolidation, contrôle de gestion, finance et direction administrative et financière."}
    ]}
  };

  function currentProfile(){
    try { return JSON.parse(localStorage.getItem("ectPerformanceBeta") || "{}"); } catch (_) { return {}; }
  }
  function cardMarkup(){
    return '<section class="card" id="admissionsPathwaysCard" style="margin-top:14px"><details id="admissionsPathwaysToggle" open><summary style="cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:16px;font-weight:780;letter-spacing:-.025em;color:#fff;padding:0 0 10px"><span>🎓 Concours et poursuites d’études</span><span aria-hidden="true" style="font-size:20px">⌄</span></summary><p class="tiny muted">Cet espace affiche les voies correspondant à ton parcours. Les conditions définitives restent celles des règlements officiels de chaque session.</p><div id="admissionsPathwaysContent"></div></details></section>';
  }
  function linkItem(item){
    return '<div style="padding:12px 0;border-bottom:1px solid var(--line)"><strong>'+esc(item.title)+'</strong><p class="tiny muted" style="margin:5px 0 7px">'+esc(item.detail)+'</p>'+(item.url?'<a href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:750;color:var(--blue)">Consulter les conditions officielles ↗</a>':"")+"</div>";
  }
  function resolvePath(category, track){
    if(category==="LICENCE"){
      const match=String(track||"").match(/^LIC-([A-Z]+)([123])$/);
      if(!match)return null;
      const path=licencePathways[match[1]];
      return path?{...path,level:match[2]}:null;
    }
    if(category==="BUT"){const m=String(track||"").match(/^BUT[123]-(GEA|TC|INFO|GMP|GACO)$/);return m?postBacPathways.BUT[m[1]]:null;}
    if(category==="BTS"){const m=String(track||"").match(/^BTS-(CG|MCO|NDRC|SIO|GPME|SAM)[12]$/);return m?postBacPathways.BTS[m[1]]:null;}
    if(category==="DCG"){if(/^DSCG/.test(track))return diplomaPathways.DSCG;if(/^DCG/.test(track))return diplomaPathways.DCG;return null;}
    if(category==="AUTRE")return {title:"À personnaliser selon ta formation",intro:"L'intitulé « Autre formation » ne suffit pas pour déterminer des concours ou passerelles fiables. Il faut connaître le diplôme préparé, la spécialité et le niveau.",items:[{title:"Construire un parcours adapté",detail:"Les concours, équivalences et poursuites d'études seront ajoutés lorsque la formation exacte sera renseignée. Aucune admission générique n'est supposée."}]};
    if(category!=="CPGE") return null;
    if(/^ECT/.test(track)) return pathways.economicECT;
    if(/^ECG/.test(track)) return pathways.economicECG;
    if(/^A-L/.test(track)) return pathways.literaryAL;
    if(/^BL/.test(track)) return pathways.literaryBL;
    if(/^D1-/.test(track)) return pathways.d1;
    if(/^D2-/.test(track)) return pathways.d2;
    const scientificTracks=["MPSI","MP2I","PCSI","PTSI","MP","MPI","PC","PSI","PT","TSI1","TSI2","TB1","TB2","TPC1","TPC2","BCPST1","BCPST2","ATS-SCI"];
    if(scientificTracks.includes(track)){
      const isBcpst=track.startsWith("BCPST"),isTb=track.startsWith("TB"),isPt=track==="PT",isTsi=track.startsWith("TSI"),isTpc=track.startsWith("TPC"),isAts=track==="ATS-SCI";
      const items=pathways.scientific.items.filter(item=>{
        if(isBcpst)return /BCPST/.test(item.title)||item.title==="ECRICOME Prépas scientifiques"||item.title==="Concours Mines-Télécom"||item.title.startsWith("ENS");
        if(isTb)return item.title==="Banque Agro-Véto — TB"||item.title==="ECRICOME Prépas scientifiques";
        if(isPt)return item.title==="Banque PT"||item.title==="Concours commun INP (CCINP)"||item.title==="Concours Mines-Télécom"||item.title==="ECRICOME Prépas scientifiques";
        if(isTsi)return item.title==="Concours commun INP (CCINP)"||item.title==="Concours Centrale-Supélec"||item.title==="Concours Mines-Télécom"||item.title==="ECRICOME Prépas scientifiques";
        if(isTpc)return item.title==="Concours commun INP (CCINP)"||item.title==="ECRICOME Prépas scientifiques";
        if(isAts)return item.title==="Concours ATS scientifique"||item.title==="ECRICOME Prépas scientifiques";
        if(track==="PTSI")return !/BCPST|Agro-Véto|G2E|ATS scientifique/.test(item.title);
        return !/BCPST|Agro-Véto|G2E|Banque PT|ATS scientifique/.test(item.title);
      });
      return {...pathways.scientific,items};
    }
    return null;
  }
  function render(){
    const target=$("#admissionsPathwaysContent");
    if(!target) return;
    const profile=currentProfile();
    const category=$("#profileCategory")?.value || profile.academicCategory || "";
    const track=$("#profileTrack")?.value || profile.academicClass || "";
    const selectedCategory=category || profile.academicCategory || "";
    const selectedTrack=track || profile.academicClass || "";
    const card=$("#admissionsPathwaysCard");if(card)card.style.display=(["CPGE","LICENCE","BUT","BTS","DCG","AUTRE"].includes(selectedCategory))?"":"none";
    const path=resolvePath(selectedCategory,selectedTrack);
    if(!path){
      target.innerHTML='<p class="tiny muted">Sélectionne ta formation et ta classe pour afficher les voies adaptées à ton parcours. Si tu as choisi « Autre formation », précise son intitulé pour obtenir des informations fiables.</p>';
      return;
    }
    const label=$("#profileTrack")?.selectedOptions?.[0]?.textContent || selectedTrack;
    let displayedItems=[];
    let note="";
    if(selectedCategory==="LICENCE"){
      if(path.level==="1"){
        displayedItems=[
          ...path.l2.map(item=>({...item,title:"Après validation de la L2 — "+item.title})),
          ...path.l3.map(item=>({...item,title:"Après validation de la L3 — "+item.title}))
        ];
        note="Tu es en L1 : voici les perspectives après une L2 puis après une L3. Elles servent à anticiper ton parcours ; les admissions en école, IAE ou master restent soumises aux prérequis et à la sélection.";
      }else{
        displayedItems=path.level==="2"?path.l2:path.l3;
        if(path.level==="2")note="Après une L2 validée, la voie habituelle est la poursuite en L3. Une admission en école ou en IAE reste soumise aux conditions propres à chaque établissement.";
        if(path.level==="3")note="Après une L3 validée, les candidatures en M1 se font selon les prérequis de chaque formation. L’admission n’est jamais automatique.";
      }
      if(selectedTrack.startsWith("LIC-AUTRE"))note="Précise la mention exacte de ta licence pour obtenir des poursuites d’études fiables : l’intitulé « autre licence » ne permet pas de déterminer les masters adaptés.";
    }else{
      displayedItems=path.items;
      if(selectedCategory==="BUT"){
        const year=Number((selectedTrack.match(/^BUT([123])-/)||[])[1]||0);
        if(year===1){note="Tu es en BUT1 : les possibilités affichées distinguent les admissions envisageables après un BUT2 et les poursuites qui nécessitent le BUT3 (180 ECTS). La voie habituelle reste de poursuivre en BUT2 puis en BUT3.";}
        if(year===2){
          displayedItems=path.items.filter(item=>/Prépa ATS économie-gestion|Prépa ATS scientifique|Écoles de management — admissions sur titre|Écoles d'ingénieurs — admissions parallèles/.test(item.title));
          note="Après validation du BUT2, la poursuite en BUT3 reste la voie habituelle. Selon la spécialité et les conditions d'admission, certaines prépas ATS ou admissions à bac+2 peuvent être envisagées. Les masters sont à candidater après obtention du BUT3.";
        }
        if(year===3)note="Ces voies s'envisagent après obtention du BUT3 (180 ECTS). L'accès en master, IAE ou école reste sélectif et dépend des prérequis et du dossier.";
      }
      if(selectedCategory==="BTS"){
        const year=Number((selectedTrack.match(/([12])$/)||[])[1]||0);
        if(year===1){note="Tu es en première année de BTS : les possibilités affichées concernent l'après-BTS, une fois le diplôme obtenu à la fin de la deuxième année. La poursuite normale est d'abord de valider le BTS ; les admissions restent soumises au dossier et aux conditions propres à chaque formation.";}
        if(year===2)note="Ces possibilités concernent l'après-BTS, une fois le diplôme obtenu. La licence professionnelle est une poursuite fréquente ; les admissions en licence générale, école ou prépa ATS restent sélectives. Pour l'ATS économie-gestion, l'Onisep indique notamment les BTS tertiaires.";
      }
      if(selectedCategory==="DCG" && /^DCG[12]/.test(selectedTrack)){note="Tu es en DCG1/DCG2 : les possibilités affichées sont des perspectives après validation du DCG3 (bac+3, grade de licence). Le parcours normal reste de valider les UE et de poursuivre jusqu'à l'obtention du DCG.";}
      if(selectedCategory==="DCG" && /^DCG3/.test(selectedTrack))note="Après validation du DCG (grade de licence), tu peux candidater au DSCG ou à des masters compatibles, notamment CCA, selon leurs prérequis et les dispenses réglementaires.";
      if(selectedCategory==="DCG" && /^DSCG1/.test(selectedTrack)){note="Tu es en DSCG1 : les étapes affichées sont les perspectives après validation du DSCG2 et obtention du diplôme. Le stage d'expertise comptable et le DEC restent soumis aux conditions réglementaires.";}
      if(selectedCategory==="DCG" && /^DSCG2/.test(selectedTrack))note="Après obtention du DSCG (grade de master), tu peux demander l'accès au stage d'expertise comptable sous réserve des conditions réglementaires. Le DEC se prépare après le stage professionnel et la validation de ses épreuves.";
      const cpgeYearOne=/^(ECT1|ECG1|A-L1|BL1|D1-1|D2-1|MPSI|MP2I|PCSI|PTSI|TSI1|TB1|TPC1|BCPST1)$/.test(selectedTrack);
      if(["MPSI","MP2I","PCSI","PTSI"].includes(selectedTrack))note="Tu es en première année : la filière de concours dépendra de ton passage en deuxième année (MPSI vers MP ou PSI ; MP2I vers MP ou MPI ; PCSI vers PC ou PSI ; PTSI vers PT ou PSI). Les banques et concours affichés sont des perspectives, pas une éligibilité acquise.";
      if(selectedTrack.startsWith("BCPST"))note=selectedTrack==="BCPST1"?"En BCPST1, ces concours sont des perspectives à préparer pour la deuxième année : la candidature intervient normalement en BCPST2. Les voies propres à la filière comprennent Agro-Véto, G2E, ECRICOME scientifiques et les concours ENS indiqués.":"En BCPST2, les voies propres à la filière comprennent Agro-Véto, G2E, ECRICOME scientifiques et les concours ENS indiqués. Le concours Mines-Télécom utilise les écrits G2E pour BCPST ; vérifie les modalités d'inscription et les écoles ouvertes dans les notices annuelles.";
      if(["TSI1","TB1","TPC1"].includes(selectedTrack))note="Tu es en première année : les concours propres à cette filière se présentent normalement après la deuxième année. Vérifie la banque et les écoles ouvertes dans la notice de la session.";
      if(cpgeYearOne && !note)note="Tu es en première année : ces concours se présentent normalement après la deuxième année de CPGE, sous réserve de remplir les conditions de la session."
      if(/^D[12]-1$/.test(selectedTrack))note="Tu es en première année de D1/D2. Les concours ECRICOME D1/D2 et EDHEC Pré-Master visent les étudiants de deuxième année, après validation du niveau requis.";
      if(/^(ECT1|ECG1|A-L1|BL1)$/.test(selectedTrack))note="Tu es en première année : les concours BCE et ECRICOME Prépas se présentent en deuxième année. Cette rubrique indique les voies à préparer, pas une possibilité de candidature immédiate.";
    }
    target.innerHTML=`<p style="font-weight:750;margin:4px 0">${esc(label)}</p><h3 style="margin-top:8px">${esc(path.title)}</h3><p class="tiny muted">${esc(path.intro)}</p>${displayedItems.map(linkItem).join("")}${note?'<p class="tiny muted" style="margin-top:12px">'+esc(note)+'</p>':""}<p class="tiny muted" style="margin-top:12px">Les règlements officiels de la session et les prérequis des établissements font foi. Cette sélection donne les voies principales ; elle ne garantit aucune admission.</p>`;
  }
  function init(){
    if(currentProfile().academicCategory==="LICENCE") window.applyAcademicTrack?.();
    const settings=$("#settingsPanel-school");
    if(!settings) return;
    if(!$("#admissionsPathwaysCard")){
      const anchor=$("#schoolPlannerCard");
      if(anchor) anchor.insertAdjacentHTML("afterend",cardMarkup());
      else settings.insertAdjacentHTML("beforeend",cardMarkup());
    }
    const category=$("#profileCategory"), track=$("#profileTrack"), save=$("#saveAcademicTrack");
    category?.addEventListener("change",()=>setTimeout(render,0));
    track?.addEventListener("change",render);
    save?.addEventListener("click",()=>setTimeout(render,50));
    render();
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
  window.addEventListener("storage",event=>{if(event.key==="ectPerformanceBeta")render()});
})();