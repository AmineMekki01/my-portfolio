const logos = {
  seqone: '/images/seqone.png',
  genfit: '/images/genfit.png',
  sanofi: '/images/sanofi.png',
  vaisala: '/images/vaisala.png',
  euromov: '/images/euromov.png',
};

const links = {
  github: 'https://github.com/AmineMekki01',
  linkedin: 'https://www.linkedin.com/in/mekki-amine/',
  email: 'amine.mekki.contact@gmail.com',
};

const projectMeta = {
  sovren: { url: 'https://github.com/AmineMekki01/SOVREN', image: '/images/sovren.jpg', stack: ['Python', 'FastAPI', 'LangGraph', 'Qdrant', 'PostgreSQL', 'Celery', 'React'] },
  crewroom: { url: 'https://github.com/AmineMekki01/CrewRoom', image: '/images/crewroom-activity.png', stack: ['TypeScript', 'Electron', 'React', 'Claude Code'] },
  healthcare: { url: 'https://github.com/AmineMekki01/healthcare-platform', image: '/images/healthcare.png', stack: ['Go', 'React Native', 'Expo', 'PostgreSQL', 'Qdrant'] },
  feuillet: { url: 'https://github.com/AmineMekki01/Feuillet', image: '/images/feuillet.png', stack: ['Svelte', 'TypeScript', 'Tauri', 'Rust', 'OCR'] },
  jarvis: { url: 'https://github.com/AmineMekki01/AI-Assistant', image: '/images/jarvis.png', stack: ['Python', 'OpenAI Realtime API', 'React', 'Qdrant'] },
};

const jobStacks = {
  seqone: ['Python', 'LLM agents', 'Claude Code', 'Temporal', 'Jenkins', 'Kubernetes', 'Helm', 'ArgoCD', 'GitLab CI/CD', 'AWS'],
  genfit: ['Python', 'FastAPI', 'OpenAI Agents SDK', 'Qdrant', 'PostgreSQL', 'Redis', 'Kafka', 'AWS Bedrock', 'Kubernetes'],
  sanofi: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'Pinecone', 'Redis', 'AWS Bedrock', 'AWS S3', 'Kubernetes'],
  vaisala: ['Python', 'scikit-learn', 'AWS S3', 'Bitbucket'],
  euromov: ['Python', 'PyTorch', 'scikit-learn', 'Signal processing'],
};

const en = {
  nav: { career: 'Career', projects: 'Projects', stack: 'Stack', cv: 'Download CV', switchTo: 'FR', switchLabel: 'Voir en français' },
  cv: '/resume_amine_mekki_en.pdf',
  hero: {
    role: 'AI Engineer',
    title: 'I build agentic applications with LLMs',
    lead: "For three years I've taken them from prototype to production: the agents, their tools, the backend around them, and the tests that keep their answers right.",
    specs: "Now that agents write more of the code, the spec is where the real work is. A clear spec up front saves hours of review and debugging later, so that's where I spend my time first.",
  },
  glance: {
    rows: [
      ['Looking for', 'AI/ML engineer roles'],
      ['Location', 'Montpellier · Paris or remote'],
      ['Experience', '3 years in production'],
      ['Languages', 'French, English'],
      ['Award', '1st of 1,000+, CrunchDAO × Broad Institute ML challenge'],
    ],
    email: 'Email me',
  },
  career: {
    title: 'Career',
    jobs: [
      { id: 'seqone', company: 'SeqOne', role: 'AI Engineer', dates: 'July 2026 to today', place: 'Montpellier', points: [
        'Building agentic systems for genomic variant interpretation in the API and Agentic team.',
        'Built a feature where a scientist selects a variant and an agent gathers everything about it from the platform and the scientific literature, then writes a synthesis, pathogenicity included.',
        'Built CaseWatch, which follows every update of ClinVar (the public database that says whether a genetic variant is harmful) and flags the variants and genes in our cases whose classification changed, so they can be reviewed again. Orchestrated with Temporal and Jenkins.',
        'Built my own agent setup on top of Claude Code to ship faster: planning, coding, review and QA agents that know the codebase and company docs, with custom context management for long tasks.',
      ] },
      { id: 'genfit', company: 'GENFIT', role: 'AI Engineer', dates: 'December 2024 to July 2026', place: 'Lille', points: [
        'Built the backend and agents of generative AI apps that automate internal processes, with the OpenAI Agents SDK, custom tools and retrieval on Qdrant.',
        'Built an app and agent over the company database of past clinical trials, so the clinical team can ask questions in plain language and find which sites to contact.',
        'Improved a digital pathology pipeline for tissue detection and cell counting: 30% faster, and the code made modular.',
        'Designed a multi-object detection and tracking system to automate the monitoring of laboratory animals during studies.',
      ] },
      { id: 'sanofi', company: 'Sanofi', role: 'AI Engineer', dates: 'September 2023 to August 2024', place: 'Lyon', points: [
        'Worked on a web app that generates more than 4,000 quality and MSAT reports a year, with developers, data scientists and AI engineers.',
        'Designed a LangGraph multi-agent system with custom tools (safe code execution, charts, tables), served through FastAPI.',
        'Built the evaluation pipeline for the retrieval app and compared vector databases (Pinecone, Redis) on latency, recall and scale.',
        'Built data pipelines to extract and clean data from Excel files for analysis.',
      ] },
      { id: 'vaisala', company: 'Vaisala', role: 'Data Scientist, internship', dates: 'April to August 2023', place: 'Saclay', points: [
        'Developed machine learning methods for sensor calibration and aerosol classification.',
        'Analysed data from two products to find joint applications and improve their measurements.',
      ] },
      { id: 'euromov', company: 'EuroMov Digital Health in Motion', role: 'ML Engineer, internship', dates: 'January to April 2023', place: 'Montpellier', points: [
        'Analysed fNIRS brain signals from patients receiving electrical brain stimulation (tDCS).',
        'Extracted biomarkers linking stimulation dosage to patient response, a step towards personalised treatment for patients with brain damage.',
      ] },
    ],
  },
  projects: {
    title: 'Projects',
    github: 'View on GitHub',
    items: {
      sovren: { name: 'Sovren', alt: 'Sovren chat with a sourced answer', text: "An AI agent platform for companies. Admins set up agents that know the company's documents (Notion, Drive, S3) and act in its tools (Jira, Snowflake, MCP), build workflows, check answers and track cost. Each company picks which models its agents may use, with EU-only profiles." },
      crewroom: { name: 'CrewRoom', alt: 'CrewRoom activity view with tickets handled by named agents', text: 'A macOS app that runs a team of AI coding agents on your tickets. A lead plans, developers build in parallel, a reviewer reads every line and QA tests in a real browser. Nothing is merged without your approval.' },
      healthcare: { name: 'Healthcare platform', alt: 'Healthcare platform appointment calendar', text: 'An app for patients, doctors and front-desk staff: booking, medical records with patient consent, messaging, and an AI assistant that answers from the patient file. iOS, Android and web, in three languages.' },
      feuillet: { name: 'Feuillet', alt: 'Feuillet home screen with the list of PDF tools', text: 'A free, offline PDF and image toolkit for macOS, Windows and Linux: merge, split, compress, OCR, fill and sign, redact. Nothing is uploaded; the app never connects to the internet.' },
      jarvis: { name: 'J.A.R.V.I.S.', alt: 'J.A.R.V.I.S. desktop app with the voice orb and system status panel', text: "A voice assistant for macOS on OpenAI's Realtime API. It reads email, checks the calendar, searches the web and my notes, and asks before any destructive action." },
    },
  },
  stack: {
    title: 'Stack',
    intro: 'Daily means I use it at work every week. Each line links to where you can see it.',
    seeIt: 'See it in',
    levels: { daily: 'Daily', used: 'Used', learning: 'Learning' },
    rows: [
      { label: 'Agents', daily: 'LangGraph, OpenAI Agents SDK, MCP, Claude Code', see: [['SeqOne, GENFIT, Sanofi', '#career'], ['Sovren', '#sovren'], ['CrewRoom', '#crewroom']] },
      { label: 'Retrieval', daily: 'RAG, Qdrant, evaluation pipelines', used: 'Pinecone, Redis', see: [['Sanofi', '#career'], ['Sovren', '#sovren'], ['Healthcare platform', '#healthcare']] },
      { label: 'Machine learning', used: 'PyTorch, scikit-learn, MLflow', see: [['GENFIT', '#career'], ['CrunchDAO 1st place', '#top']] },
      { label: 'Backend', daily: 'Python, FastAPI', used: 'Go, TypeScript', learning: 'Rust', see: [['Healthcare platform (Go)', '#healthcare'], ['CrewRoom (TypeScript)', '#crewroom']] },
      { label: 'Data', daily: 'PostgreSQL, SQL', used: 'Redis, Kafka', see: [['Sovren', '#sovren']] },
      { label: 'Infrastructure', daily: 'Docker, Kubernetes, Helm, ArgoCD, Temporal, GitLab CI/CD', used: 'AWS, Azure', see: [['SeqOne', '#career']] },
    ],
  },
  contact: { title: 'Have a role in mind?', text: 'Email is the fastest way to reach me.' },
};

const fr = {
  nav: { career: 'Parcours', projects: 'Projets', stack: 'Stack', cv: 'Télécharger le CV', switchTo: 'EN', switchLabel: 'View in English' },
  cv: '/resume_amine_mekki_fr.pdf',
  hero: {
    role: 'Ingénieur IA',
    title: 'Je construis des applications agentiques avec des LLM',
    lead: "Depuis trois ans, je les mène du prototype à la production : les agents, leurs outils, le backend autour, et les tests qui garantissent des réponses justes.",
    specs: "Maintenant que les agents écrivent une grande partie du code, le vrai travail se fait dans la spec. Une spec claire au départ fait gagner des heures de relecture et de débogage, c'est donc là que je passe mon temps en premier.",
  },
  glance: {
    rows: [
      ['Je recherche', 'Postes d’ingénieur IA/ML'],
      ['Lieu', 'Montpellier · Paris ou télétravail'],
      ['Expérience', '3 ans en production'],
      ['Langues', 'Français, anglais'],
      ['Prix', '1er sur plus de 1 000, challenge ML CrunchDAO × Broad Institute'],
    ],
    email: "M'écrire",
  },
  career: {
    title: 'Parcours',
    jobs: [
      { id: 'seqone', company: 'SeqOne', role: 'Ingénieur IA', dates: "Juillet 2026 à aujourd'hui", place: 'Montpellier', points: [
        "Développement de systèmes agentiques pour l'interprétation de variants génomiques, au sein de l'équipe API et Agentique.",
        "Conception d'une fonctionnalité où un scientifique sélectionne un variant : un agent rassemble tout ce qui le concerne sur la plateforme et dans la littérature scientifique, puis rédige une synthèse, pathogénicité incluse.",
        "Création de CaseWatch, qui suit chaque mise à jour de ClinVar (la base publique qui indique si un variant génétique est pathogène) et signale les variants et gènes de nos cas dont la classification a changé, pour qu'ils soient réexaminés. Orchestration avec Temporal et Jenkins.",
        "Mise en place de mon propre environnement d'agents sur Claude Code pour livrer plus vite : agents de planification, de code, de relecture et de QA qui connaissent le code et la documentation de l'entreprise, avec une gestion du contexte sur mesure pour les tâches longues.",
      ] },
      { id: 'genfit', company: 'GENFIT', role: 'Ingénieur IA', dates: 'Décembre 2024 à juillet 2026', place: 'Lille', points: [
        "Développement du backend et des agents d'applications d'IA générative qui automatisent des processus internes, avec l'OpenAI Agents SDK, des outils sur mesure et de la recherche sur Qdrant.",
        "Création d'une application et d'un agent sur la base des essais cliniques passés de l'entreprise, pour que l'équipe clinique pose ses questions en langage naturel et trouve les sites à contacter.",
        'Amélioration d’un pipeline de pathologie numérique (détection de tissus, comptage cellulaire) : 30 % plus rapide, et un code rendu modulaire.',
        "Conception d'un système de détection et de suivi multi-objets pour automatiser la surveillance d'animaux de laboratoire pendant les études.",
      ] },
      { id: 'sanofi', company: 'Sanofi', role: 'Ingénieur IA', dates: 'Septembre 2023 à août 2024', place: 'Lyon', points: [
        "Contribution à une application web qui génère plus de 4 000 rapports qualité et MSAT par an, avec des développeurs, data scientists et ingénieurs IA.",
        "Conception d'un système multi-agents LangGraph avec des outils sur mesure (exécution de code sécurisée, graphiques, tableaux), exposé via FastAPI.",
        "Création du pipeline d'évaluation de l'application de recherche documentaire et comparaison de bases vectorielles (Pinecone, Redis) en latence, rappel et passage à l'échelle.",
        "Création de pipelines pour extraire et nettoyer des données de fichiers Excel en vue de leur analyse.",
      ] },
      { id: 'vaisala', company: 'Vaisala', role: 'Data Scientist, stage', dates: 'Avril à août 2023', place: 'Saclay', points: [
        "Développement de méthodes de machine learning pour la calibration de capteurs et la classification d'aérosols.",
        'Analyse des données de deux produits pour trouver des applications communes et améliorer leurs mesures.',
      ] },
      { id: 'euromov', company: 'EuroMov Digital Health in Motion', role: 'Ingénieur ML, stage', dates: 'Janvier à avril 2023', place: 'Montpellier', points: [
        'Analyse de signaux cérébraux fNIRS de patients recevant une stimulation électrique (tDCS).',
        "Extraction de biomarqueurs reliant la dose de stimulation à la réponse du patient, un pas vers des traitements personnalisés pour les patients cérébrolésés.",
      ] },
    ],
  },
  projects: {
    title: 'Projets',
    github: 'Voir sur GitHub',
    items: {
      sovren: { name: 'Sovren', alt: 'Conversation Sovren avec une réponse sourcée', text: "Une plateforme d'agents IA pour les entreprises. Les admins créent des agents qui connaissent les documents de l'entreprise (Notion, Drive, S3) et agissent dans ses outils (Jira, Snowflake, MCP), construisent des workflows, évaluent les réponses et suivent les coûts. Chaque entreprise choisit les modèles autorisés, avec des profils 100 % européens." },
      crewroom: { name: 'CrewRoom', alt: 'Vue activité de CrewRoom avec des tickets traités par des agents', text: "Une application macOS qui fait travailler une équipe d'agents de développement IA sur vos tickets. Un lead planifie, des développeurs codent en parallèle, un relecteur lit chaque ligne et la QA teste dans un vrai navigateur. Rien n'est mergé sans votre accord." },
      healthcare: { name: 'Plateforme de santé', alt: 'Calendrier de rendez-vous de la plateforme de santé', text: "Une application pour patients, médecins et secrétariat : prise de rendez-vous, dossier médical avec consentement du patient, messagerie et un assistant IA qui répond à partir du dossier patient. iOS, Android et web, en trois langues." },
      feuillet: { name: 'Feuillet', alt: "Écran d'accueil de Feuillet avec la liste des outils PDF", text: "Une boîte à outils PDF et images gratuite et hors ligne pour macOS, Windows et Linux : fusionner, découper, compresser, OCR, remplir et signer, caviarder. Rien n'est envoyé en ligne ; l'application ne se connecte jamais à internet." },
      jarvis: { name: 'J.A.R.V.I.S.', alt: "Application J.A.R.V.I.S. avec l'orbe vocal et le panneau d'état", text: "Un assistant vocal pour macOS basé sur l'API Realtime d'OpenAI. Il lit les e-mails, consulte l'agenda, cherche sur le web et dans mes notes, et demande confirmation avant toute action destructive." },
    },
  },
  stack: {
    title: 'Stack',
    intro: "« Quotidien » veut dire que je l'utilise au travail chaque semaine. Chaque ligne renvoie à un exemple.",
    seeIt: 'Exemples :',
    levels: { daily: 'Quotidien', used: 'Utilisé', learning: 'En cours' },
    rows: [
      { label: 'Agents', daily: 'LangGraph, OpenAI Agents SDK, MCP, Claude Code', see: [['SeqOne, GENFIT, Sanofi', '#career'], ['Sovren', '#sovren'], ['CrewRoom', '#crewroom']] },
      { label: 'Recherche documentaire', daily: 'RAG, Qdrant, pipelines d’évaluation', used: 'Pinecone, Redis', see: [['Sanofi', '#career'], ['Sovren', '#sovren'], ['Plateforme de santé', '#healthcare']] },
      { label: 'Machine learning', used: 'PyTorch, scikit-learn, MLflow', see: [['GENFIT', '#career'], ['1re place CrunchDAO', '#top']] },
      { label: 'Backend', daily: 'Python, FastAPI', used: 'Go, TypeScript', learning: 'Rust', see: [['Plateforme de santé (Go)', '#healthcare'], ['CrewRoom (TypeScript)', '#crewroom']] },
      { label: 'Données', daily: 'PostgreSQL, SQL', used: 'Redis, Kafka', see: [['Sovren', '#sovren']] },
      { label: 'Infrastructure', daily: 'Docker, Kubernetes, Helm, ArgoCD, Temporal, GitLab CI/CD', used: 'AWS, Azure', see: [['SeqOne', '#career']] },
    ],
  },
  contact: { title: 'Un poste en tête ?', text: "L'e-mail est le moyen le plus rapide de me joindre." },
};

export const content = { en, fr };
export { logos, links, projectMeta, jobStacks };
