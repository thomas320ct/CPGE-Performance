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
    agro: "https://www.concours-agro-veto.net/",
    g2e: "https://www.concoursg2e.org/",
    ens: "https://www.ens.psl.eu/",
    ensSaclay: "https://ens-paris-saclay.fr/admission/concours",
    skema: "https://www.skema.edu/fr/programmes/programme-grande-ecole",
    edhec: "https://www.edhec.edu/fr/programmes/grande-ecole/admissions-et-financement/voies-admission/admission-cycle-master",
    edhecPreMaster: "https://www.edhec.edu/fr/programmes/grande-ecole/filieres",
    emlyon: "https://em-lyon.com/fr/etudiant/programme-grande-ecole-pge/ast",
    iae: "https://www.iae-france.fr/les-formations/sinscrire-en-iae/",
    monmaster: "https://information.monmaster.gouv.fr/qui-peut-candidater-sur-mon-master/"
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
    economic: {
      title: "Écoles de management après une CPGE économique",
      intro: "Les voies ECT et ECG disposent de concours dédiés. Les épreuves et coefficients doivent être lus dans la voie exacte et, pour ECG, dans la combinaison réellement suivie.",
      items: [
        {title:"Banque commune d’épreuves (BCE)",detail:"Concours principal vers les programmes Grande École de nombreuses écoles de management. Les écoles, épreuves et coefficients diffèrent entre ECT et ECG.",url:links.bce},
        {title:"ECRICOME Prépas ECG / ECT",detail:"Concours commun donnant accès à EM Strasbourg, KEDGE, MBS, NEOMA et Rennes School of Business. Réservé aux étudiants de 2e année ECG ou ECT.",url:links.ecricomeEC}
      ]
    },
    literary: {
      title: "Écoles après une CPGE littéraire",
      intro: "Les candidatures aux écoles de management s'appuient sur les banques littéraires : BEL pour A/L et BL-SES pour B/L. Les modalités ne sont pas interchangeables.",
      items: [
        {title:"Banque BEL — voie A/L",detail:"Inscription à la banque BEL via le portail dédié, avec inscription obligatoire à l’un des concours ENS. Les écoles partenaires BCE utilisent les résultats ENS et leurs épreuves spécifiques.",url:links.bel},
        {title:"BCE — voie B/L",detail:"La filière B/L s’inscrit directement à la BCE et suit les épreuves ainsi que les coefficients spécifiques de cette voie.",url:links.bceBL},
        {title:"ECRICOME Prépas Littéraires",detail:"Pour les étudiants de 2e année A/L, B/L-SES ou ENS Lyon. Accès à EM Strasbourg, KEDGE, MBS, NEOMA et Rennes School of Business, selon les modalités BEL ou BL-SES.",url:links.ecricomeLit}
      ]
    },
    scientific: {
      title: "Écoles d'ingénieurs et de management après une CPGE scientifique",
      intro: "La liste exacte dépend de la classe de deuxième année (MP, MPI, PC, PSI, PT, TSI, BCPST…) et parfois de l'option. Une première année MPSI, MP2I, PCSI ou PTSI ne détermine pas à elle seule toutes les banques accessibles.",
      items: [
        {title:"Concours commun INP (CCINP)",detail:"Banque d'accès à un ensemble d'écoles d'ingénieurs. Filières et écoles recrutées à vérifier dans la notice annuelle.",url:links.ccinp},
        {title:"Concours Mines-Télécom",detail:"Recrutement via plusieurs banques selon la filière : Mines-Ponts, Banque PT, Centrale-Supélec ou G2E. Vérifier la filière de deuxième année.",url:links.mines},
        {title:"Banque Agro-Véto",detail:"Concours pour les écoles vétérinaires et agronomiques accessibles aux étudiants de BCPST, selon les conditions de la session.",url:links.agro},
        {title:"Concours G2E",detail:"Banque d’accès aux écoles de géologie et d’environnement ouverte aux étudiants de BCPST, selon le règlement annuel.",url:links.g2e},
        {title:"ECRICOME Prépas Scientifiques",detail:"Voie spécifique pour rejoindre les cinq écoles de management ECRICOME après une CPGE scientifique, sous réserve des filières éligibles précisées au règlement.",url:links.ecricomeSci}
      ]
    },
    d: {
      title: "Écoles après une CPGE D1 / D2",
      intro: "Les prépas D1 et D2 ont leurs propres voies d'accès : elles ne doivent pas être assimilées aux concours ECT/ECG ou aux admissions parallèles classiques.",
      items: [
        {title:"ECRICOME D1/D2",detail:"Concours dédié aux étudiants de deuxième année ENS Rennes D1 et ENS Paris-Saclay D2. Accès aux cinq écoles ECRICOME.",url:links.ecricomeD},
        {title:"Concours des ENS et écoles partenaires",detail:"Les voies et options diffèrent entre D1 et D2. Consulter les règlements des ENS et les banques associées.",url:links.ensSaclay},
        {title:"EDHEC — concours Pré-Master",detail:"L'EDHEC indique une voie Pré-Master ouverte notamment aux étudiants de deuxième année de CPGE ENS D1/D2, selon les conditions de la session.",url:links.edhecPreMaster}
      ]
    },
    licence: {
      title: "Écoles de management après une licence",
      intro: "Le niveau validé compte autant que la mention de licence. En pratique, les voies les plus fréquentes sont les admissions sur titre : Bac+2 après L2 (AST1 selon les écoles) et Bac+3 après L3 (AST2). L'admissibilité dépend du diplôme exact et du règlement de chaque école.",
      items: [
        {title:"ECRICOME Tremplin Bac+2 — après L2",detail:"Licence 2 en cours ou validée parmi les diplômes éligibles. Accès au Pré-Master des écoles participantes : EM Strasbourg, KEDGE et NEOMA.",url:links.ecricomeAST},
        {title:"ECRICOME Tremplin Bac+3 — après L3",detail:"Licence 3 en cours ou validée, quelle que soit la filière, sous réserve du règlement. Accès au Master 1 des écoles participantes.",url:links.ecricomeAST},
        {title:"SKEMA — admissions sur titre",detail:"AST1 après Bac+2 et AST2 après Bac+3 ou plus. Les conditions et épreuves sont précisées par l'école.",url:links.skema},
        {title:"EDHEC — AST2",detail:"Admission en Cycle Master ouverte notamment aux titulaires ou candidats en cours d'obtention d'une Licence 3 française minimum.",url:links.edhec},
        {title:"emlyon — AST",detail:"Admission au Programme Grande École pour les titulaires d'un niveau Bac+3/4/5, selon les conditions de candidature.",url:links.emlyon},
        {title:"IAE — entrée en L3 après Bac+2",detail:"Les IAE universitaires proposent des licences en gestion, finance, marketing, RH ou comptabilité. L’accès après L2 dépend des prérequis, du dossier et parfois du Score IAE Message.",url:links.iae},
        {title:"IAE — entrée en Master après Bac+3",detail:"Après une licence, les IAE proposent des masters en gestion, finance, marketing, RH ou comptabilité. Sélection sur dossier, entretien et parfois Score IAE Message.",url:links.iae},
        {title:"Masters universitaires — après Bac+3 (Mon Master)",detail:"Après une licence validée ou en cours de validation, candidature en première année de master via la plateforme nationale, sous réserve des prérequis de chaque formation.",url:links.monmaster}
      ]
    }
  };
  function currentProfile(){
    try { return JSON.parse(localStorage.getItem("ectPerformanceBeta") || "{}"); } catch (_) { return {}; }
  }
  function cardMarkup(){
    return '<section class="card" id="admissionsPathwaysCard" style="margin-top:14px"><h2>🎓 Concours et poursuites d’études</h2><p class="tiny muted">Cet espace affiche les voies correspondant à ton parcours. Les conditions définitives restent celles des règlements officiels de chaque session.</p><div id="admissionsPathwaysContent"></div></section>';
  }
  function linkItem(item){
    return '<div style="padding:12px 0;border-bottom:1px solid var(--line)"><strong>'+esc(item.title)+'</strong><p class="tiny muted" style="margin:5px 0 7px">'+esc(item.detail)+'</p><a href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:750;color:var(--blue)">Consulter les conditions officielles ↗</a></div>';
  }
  function resolvePath(category, track){
    if(category==="LICENCE") return pathways.licence;
    if(category!=="CPGE") return null;
    if(/^ECT|^ECG/.test(track)) return pathways.economic;
    if(/^A-L|^BL/.test(track)) return pathways.literary;
    if(/^D[12]-/.test(track)) return pathways.d;
    if(["MPSI","MP2I","PCSI","PTSI","BCPST1","BCPST2"].includes(track)){
      const isBcpst=track.startsWith("BCPST");
      return {...pathways.scientific,items:pathways.scientific.items.filter(item=>isBcpst?/Agro-Véto|G2E|ECRICOME/.test(item.title):!/Agro-Véto|G2E/.test(item.title))};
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
    const path=resolvePath(selectedCategory,selectedTrack);
    if(!path){
      target.innerHTML='<p class="tiny muted">Sélectionne une CPGE ou une licence dans « Mon parcours scolaire » pour afficher les concours et les écoles associés. Les BTS, BUT, DCG/DSCG et autres formations ne sont pas modifiés par cette évolution.</p>';
      return;
    }
    const label=$("#profileTrack")?.selectedOptions?.[0]?.textContent || selectedTrack;
    const level=selectedTrack.match(/([123])$/)?.[1];
    const licenceItems=level==="2"?path.items.filter(item=>/Bac\+2|AST1/.test(item.title+" "+item.detail)):level==="3"?path.items.filter(item=>/Bac\+3|AST2/.test(item.title+" "+item.detail)):[];
    const displayedItems=selectedCategory==="LICENCE"?licenceItems:path.items;
    target.innerHTML=`<p style="font-weight:750;margin:4px 0">${esc(label)}</p><h3 style="margin-top:8px">${esc(path.title)}</h3><p class="tiny muted">${esc(path.intro)}</p>${displayedItems.map(linkItem).join("")}${selectedCategory==="LICENCE"&&level==="1"?'<p class="tiny muted" style="margin-top:12px">En L1, concentre-toi sur la validation de l’année et la construction du dossier : les concours Bac+2 et Bac+3 ne sont pas encore accessibles.</p>':""}<p class="tiny muted" style="margin-top:12px">Important : cette première version est un répertoire d’orientation sourcé. Elle ne prétend pas encore calculer les chances d’admission ni reproduire tous les coefficients, options et calendriers école par école.</p>`;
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