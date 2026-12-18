// Tutti i testi del sito stanno qui: per aggiornare il sito si modifica solo questo file.
// Registro: forma impersonale verso il visitatore (né "tu" né "Lei"); prima persona per Antonio.

export const profile = {
  name: 'Antonio Iovine',
  fullName: 'Antonio Francesco Iovine', // nome completo, come su LinkedIn
  role: 'Software Engineer freelance · Backend & Mobile',
  linkedin: 'https://www.linkedin.com/in/antonio-francesco-iovine-823aa839',
  whatsappNumber: '393293640567', // formato internazionale, senza + né spazi
  whatsappMessage: 'Buongiorno Antonio, ho visitato il sito e vorrei parlare di un progetto.',
  email: 'iovine.antonio.1988@gmail.com',
  vatNumber: '01767280629', // se vuota non viene mostrata
  location: 'Arpaia (Benevento) e da remoto', // mostrata nel footer
  address: { locality: 'Arpaia', region: 'BN', country: 'IT' }, // per i dati strutturati
};

export const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappMessage)}`;

// Hero: il messaggio centrale in due righe (la prima in secondo piano), poi chi sono e i contatti.
// `title` + `highlight` formano l'h1.
export const hero = {
  title: 'L\'AI genera codice.',
  highlight: 'L\'esperienza decide cosa arriva agli utenti.',
  text: 'Progetto software e soluzioni potenziate dall\'AI, dove le decisioni restano mie. Dal 2015 sviluppo app Android; negli ultimi anni anche backend in Kotlin e Java, per aziende, startup e software house: app native, modernizzazione di app Java, MVP con backend e integrazione dell\'AI su stack JVM.',
  // Foto piccola accanto al nome, non in primo piano (public/antonio.webp, 320×320).
  photo: 'antonio.webp',
};

// Il metodo, raccontato a parole: chi fa cosa in ogni passo, poi i principi che lo reggono.
// owner: chi lavora in quel passo ('io' = Antonio, 'ai' = agenti AI).
// verdict: il passo mostra i due esiti possibili della verifica (Approvato / Scartato).
// output: cosa consegna il passo, mostrato nella catena sotto le card.
export type Step = { title: string; owner: 'io' | 'ai'; text: string; output: string; verdict?: boolean };
export const method = {
  title: 'Il metodo: l\'AI propone, io decido',
  text: 'Prima metto per iscritto cosa deve fare il software e con quali regole; poi l\'AI scrive il codice dentro quei confini; alla fine controllo io ogni parte. Si chiama Spec-Driven Development: la specifica guida il lavoro.',
  owners: { io: 'Decido io', ai: 'Propone l\'AI' },
  verdicts: { ok: 'Approvato', no: 'Scartato' },
  steps: [
    { title: 'Analisi', owner: 'io', text: 'Obiettivi, requisiti e compromessi. Le decisioni che non si delegano.', output: 'Obiettivi chiari' },
    { title: 'Specifica', owner: 'io', text: 'Architettura e regole scritte prima di iniziare: il metro con cui verrà giudicato il codice.', output: 'Specifica scritta' },
    { title: 'Sviluppo', owner: 'ai', text: 'Gli agenti AI pianificano e scrivono codice e test, dentro la specifica.', output: 'Codice e test' },
    { title: 'Verifica', owner: 'io', text: 'Rileggo, provo e controllo la sicurezza. Ciò che rispetta la specifica passa, il resto si corregge o si scarta.', output: 'Rilascio approvato', verdict: true },
  ] as Step[],
  outputsTitle: 'Ogni passo consegna',
  principlesTitle: 'Come lavoro',
  principles: [
    {
      title: 'Visione d\'insieme, dal business al codice',
      text: 'Una buona scelta tecnica tiene insieme obiettivi di business, qualità del software e persone. Seguo il progetto dall\'architettura fino ai dettagli dell\'implementazione, senza perdere di vista nessuno dei tre.',
    },
    {
      title: 'L\'AI come strumento, il giudizio resta mio',
      text: 'Uso l\'AI in tutto il lavoro di engineering: per scrivere codice, rivedere quello esistente, preparare i test e confrontare alternative di architettura. Scegliere quale strada prendere resta un lavoro di giudizio tecnico.',
    },
  ],
};

// Percorso professionale dal profilo LinkedIn: prima i ruoli in corso, poi i precedenti. Solo ruoli reali.
// roles: più ruoli nella stessa azienda. Se l'elenco è vuoto la sezione e la sua voce di menu non vengono mostrate.
// Non inclusi: assistenza PC part-time (Active Store, 2015–2020) e servizio civile (2009–2010).
export type CareerEntry = {
  company: string;
  years: string;
  place?: string;
  role?: string;
  roles?: { title: string; years: string }[];
  text?: string;
};
export const career = {
  title: 'Percorso',
  text: 'Dal 2015 sviluppo app Android; negli anni si sono aggiunti il backend, la guida dei team e la formazione.',
  items: [
    {
      company: 'Safehire.ai',
      years: '2025 – oggi',
      place: 'Da remoto',
      role: 'Backend Engineer, freelance',
      text: 'Backend della piattaforma di screening del rischio digitale nella selezione del personale, con un\'AI spiegabile per decisioni più eque e trasparenti: API REST e microservizi in Kotlin e Spring Boot, poi manutenzione e nuove funzionalità.',
    },
    {
      company: 'Aton',
      years: '2024 – oggi',
      place: 'Treviso, in parte da remoto',
      role: 'Senior Android Engineer, freelance',
    },
    {
      company: 'Develhope',
      years: '2019 – oggi',
      place: 'Benevento e da remoto',
      roles: [
        { title: 'Back End Engineer e Team Lead', years: '2023 – oggi' },
        { title: 'Android Senior Engineer e Team Lead', years: '2021 – 2024' },
        { title: 'Tutor dei corsi di sviluppo Android e backend (Java, Kotlin, Spring)', years: '2019 – 2024' },
        { title: 'Android Engineer, freelance', years: '2019 – 2023' },
      ],
      text: 'Oggi il codice lato server e le API delle applicazioni web; prima la guida tecnica del team mobile, con revisioni del codice, definizione dei requisiti, rilasci e crescita degli sviluppatori.',
    },
    {
      company: 'PwC Italy',
      years: '2022 – 2023',
      place: 'Milano, da remoto',
      role: 'Android Engineer, freelance',
      text: 'Sviluppo e manutenzione di app Android native: nuove funzionalità con team di più discipline, integrazione di API esterne, test unitari e miglioramento delle prestazioni.',
    },
    {
      company: 'Alter Ego Mobile Solutions',
      years: '2015 – 2017',
      place: 'Torino',
      role: 'Junior Android Developer',
      text: 'Progettazione e sviluppo di app Android.',
    },
  ] as CareerEntry[],
};

// Lo stack nel tempo (sezione Competenze): da quale anno a quale anno ho usato ogni tecnologia.
// to assente = in uso oggi. Anni ricavati dal percorso e dai progetti qui sopra; where dice dove.
export type StackSpan = { name: string; from: number; to?: number; where: string };
export const stackTimeline = {
  title: 'Lo stack nel tempo',
  from: 2015,
  items: [
    { name: 'Android', from: 2015, where: 'Alter Ego, Develhope, Migreat, Urbnx, Stadeo, PwC, Uniwhere, Aton' },
    { name: 'Java', from: 2015, where: 'App Android, Develhope (backend e corsi), Uniwhere' },
    { name: 'Kotlin', from: 2019, where: 'Migreat, Urbnx, Stadeo, PwC, Uniwhere, Safehire.ai' },
    { name: 'RxJava', from: 2019, to: 2021, where: 'Migreat, Urbnx' },
    { name: 'Coroutines', from: 2022, where: 'Uniwhere' },
    { name: 'Jetpack Compose', from: 2022, where: 'Uniwhere' },
    { name: 'Spring Boot', from: 2023, where: 'Develhope (backend e corsi), Safehire.ai' },
    { name: 'MySQL', from: 2022, where: 'Develhope, Uniwhere, Safehire.ai' },
    { name: 'Docker', from: 2023, where: 'Develhope, Safehire.ai' },
    { name: 'Flutter', from: 2026, where: 'Agreengento' },
  ] as StackSpan[],
};

// Clienti e realtà con cui ho collaborato (fascia sotto l'hero)
// logo: file in public/clients/ (SVG o PNG trasparente). Senza logo viene mostrato il nome; showName per icone senza scritta.
export const clients: { name: string; logo?: string; showName?: boolean }[] = [
  { name: 'Aton', logo: 'clients/aton.svg' },
  { name: 'Develhope', logo: 'clients/develhope.svg' },
  { name: 'Safehire.ai', logo: 'clients/safehire.png' },
  { name: 'Stadeo', logo: 'clients/stadeo.png', showName: true },
  { name: 'Uniwhere', logo: 'clients/uniwhere.svg', showName: true },
  { name: 'Urbnx', logo: 'clients/urbnx.svg' },
];

// Progetti presi dal profilo LinkedIn.
// role, results, url: da compilare con dati reali (vedi dati-da-compilare.json); se vuoti non vengono mostrati.
export type Project = {
  title: string;
  years: string;
  area: string;
  text: string;
  role?: string;
  stack: string[];
  topics: string[];
  results?: string[];
  url?: string; // pagina pubblica del progetto (store, sito del cliente)
};

// Ordinati per anno di fine, dal più recente (in corso per primi).
// I primi `featuredProjects` sono mostrati per intero, gli altri in una riga compatta.
export const featuredProjects = 4;
export const projects: Project[] = [
  {
    title: 'Safehire.ai',
    years: 'dal 2025 · in corso',
    area: 'Analisi del rischio digitale',
    text: 'Piattaforma di screening del rischio digitale nella selezione del personale: un\'AI spiegabile individua segnali che i controlli tradizionali non raggiungono, e gli analisti rivedono ogni report prima della consegna.',
    role: 'Backend Engineer, architettura e sviluppo dei servizi Kotlin',
    stack: ['Kotlin', 'Spring', 'Spring Boot', 'MySQL'],
    topics: ['Piattaforma', 'Dati sensibili', 'Revisione umana'],
  },
  {
    title: 'Uniwhere',
    years: 'dal 2022 · in corso',
    area: 'Università e istruzione',
    text: 'App e backend per tenere traccia del percorso universitario, con recensioni degli esami sostenuti.',
    role: 'Mobile e Backend Engineer',
    stack: ['Android', 'Kotlin', 'Compose', 'Coroutines', 'Dagger', 'MVVM', 'Java', 'Dropwizard', 'Hibernate', 'MySQL'],
    topics: ['Recensioni', 'Percorso universitario'],
  },
  {
    title: 'Agreengento',
    years: '2026',
    area: 'Turismo e ambiente',
    text: 'App iOS e Android per il Comune di Agrigento, per valorizzare l\'offerta ecologica e turistica della città, con architettura MVVM feature-first e backend WordPress headless.',
    role: 'Mobile Engineer',
    stack: ['Flutter', 'Dart', 'MVVM', 'REST API'],
    topics: ['iOS e Android', 'Backend headless'],
  },
  {
    title: 'Stadeo',
    years: '2021',
    area: 'Social · Calcio',
    text: 'Community calcistica in tempo reale con chat audio e testuale, show interattivi, risultati e statistiche live.',
    role: 'Mobile Engineer',
    stack: ['Android', 'Kotlin', 'MVVM', 'REST API'],
    topics: ['Tempo reale', 'Audio'],
  },
  {
    title: 'Sensitive File Detector',
    years: '2020 – 2021',
    area: 'Sicurezza · NLP',
    text: 'Analisi del contenuto delle email per individuare informazioni sensibili tramite natural language processing e indicizzazione documentale.',
    role: 'Ricerca e sviluppo per la tesi all\'Università del Sannio',
    stack: [],
    topics: ['NLP', 'Sicurezza', 'Protezione dei dati'],
  },
  {
    title: 'Urbnx',
    years: '2020 – 2021',
    area: 'Marketplace',
    text: 'Marketplace per prenotare spazi di lavoro alternativi vicino a casa, a ore, giorni o settimane, con integrazione calendario.',
    role: 'Mobile Engineer',
    stack: ['Android', 'Kotlin', 'RxJava', 'MVVM', 'REST API'],
    topics: ['Prenotazioni'],
  },
  {
    title: 'Migreat',
    years: '2019 – 2021',
    area: 'Piattaforma',
    text: 'Piattaforma che rende accessibili informazioni su visti e servizi locali a chi si trasferisce in una nuova città, prima e dopo il trasferimento.',
    role: 'Mobile Engineer',
    stack: ['Android', 'Kotlin', 'RxJava', 'MVVM', 'REST API'],
    topics: ['Community'],
  },
];

// Competenze e stack in un'unica sezione: ogni area ha il suo testo e i suoi strumenti.
export const competences = [
  {
    title: 'AI nel backend JVM',
    text: 'Integrazione di LLM, RAG e agenti in stack Kotlin/Java con Spring AI, LangChain4j e Koog (il framework di JetBrains per agenti in Kotlin), senza riscrivere l\'infrastruttura.',
    tools: ['Kotlin', 'Java', 'Spring', 'Spring Boot', 'PostgreSQL', 'Spring AI', 'LangChain4j', 'Koog'],
  },
  {
    title: 'Mobile e multipiattaforma',
    text: 'App Android native in Kotlin con MVVM, modernizzazione di codebase Java legacy e cross-platform con Kotlin Multiplatform e Flutter.',
    tools: ['Android', 'Kotlin', 'Java', 'MVVM', 'Kotlin Multiplatform', 'Flutter'],
  },
  {
    title: 'AI on-device',
    text: 'Modelli eseguiti sul dispositivo (MediaPipe, Gemini Nano, CoreML) per contesti con dati sensibili: sanità, legale, industria.',
    tools: ['MediaPipe', 'Gemini Nano', 'CoreML'],
  },
  {
    title: 'Qualità e test',
    text: 'Test automatici e TDD, pipeline CI/CD e container; review e controlli di sicurezza anche sul codice scritto dagli agenti AI.',
    tools: ['JUnit', 'Mockito', 'Espresso', 'TDD', 'Docker', 'CI/CD', 'Claude Code'],
  },
];

// Vista per area usata dai dati strutturati e da llms.txt.
export const stack = competences.map((c) => ({ area: c.title, items: c.tools }));

export const services = [
  {
    title: 'App Android native in Kotlin',
    for: 'Aziende e startup',
    text: 'Un\'app Android solida e facile da far crescere. Progettazione e sviluppo in Kotlin con architettura MVVM, Jetpack Compose e test automatici.',
  },
  {
    title: 'Modernizzazione di app Android legacy',
    for: 'Aziende con app Android in Java',
    text: 'L\'app esistente continua a funzionare mentre diventa più moderna e manutenibile. Migrazione progressiva da Java a Kotlin, test automatici (TDD) e pattern MVVM, con l\'aiuto dell\'AI e senza fermare i rilasci.',
  },
  {
    title: 'MVP Mobile + Backend con AI',
    for: 'Startup e PMI',
    text: 'Dall\'idea a un\'app in produzione, con perimetro e milestone concordati prima di iniziare. App multipiattaforma (Kotlin Multiplatform o Flutter), backend in Kotlin e funzionalità AI integrate.',
  },
  {
    title: 'Integrazione AI su stack JVM',
    for: 'Aziende con backend Java o Kotlin',
    text: 'Funzionalità AI nei sistemi che l\'azienda usa già, senza rifarli da capo. Prototipi portati in produzione nell\'infrastruttura esistente: ricerca sui documenti aziendali (RAG), agenti e modelli linguistici, con controlli di sicurezza e monitoraggio.',
  },
  {
    title: 'Team AI-ready',
    for: 'Software house e team mobile',
    text: 'Un team che usa l\'AI senza perdere qualità. Repository, regole e workflow per adottare gli agenti AI, con affiancamento fino alla piena autonomia.',
  },
];

export const servicesCta = 'Parliamo di uno di questi servizi';

export const contact = {
  title: 'Parliamo del progetto',
  text: 'Una prima call conoscitiva, senza impegno, per capire obiettivi e vincoli. Per fissarla basta un\'email con due righe sul progetto.',
};

// Dati strutturati schema.org (JSON-LD) inseriti nell'<head> della pagina prerenderizzata.
// Quando il dominio è definitivo aggiungere `url` con l'indirizzo del sito.
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  alternateName: profile.fullName,
  jobTitle: 'Software Engineer Backend & Mobile',
  description: hero.text,
  email: `mailto:${profile.email}`,
  ...(profile.vatNumber && { vatID: `IT${profile.vatNumber}` }),
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.address.locality,
    addressRegion: profile.address.region,
    addressCountry: profile.address.country,
  },
  sameAs: [profile.linkedin],
  knowsAbout: [...new Set(stack.flatMap((s) => s.items))],
};
