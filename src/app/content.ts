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

// L'hero mostra il metodo come una revisione di token: l'AI propone, la specifica decide.
// `title` + `highlight` formano l'h1; `rejected` è la proposta scartata (dimostrativa, non un fatto).
export const hero = {
  title: 'L\'AI genera codice.',
  rejected: 'E lo manda subito in produzione.',
  highlight: 'L\'esperienza decide quale merita la produzione.',
  rejectedNote: { label: 'Scartato', text: 'Viola la definizione di "fatto": nessuna validazione prima del rilascio.' },
  approvedNote: { label: 'Approvato', text: 'Rispetta la specifica scritta prima del codice.' },
  text: 'Sviluppo backend e mobile in Kotlin da oltre dieci anni. Oggi lavoro con agenti AI guidati da specifiche architetturali scritte prima del codice: ogni output viene valutato rispetto a criteri precisi, e solo ciò che li rispetta arriva in produzione.',
};

// Il messaggio centrale del sito: perché non sono "schiavo" dell'AI.
// `rule` è una regola reale del CLAUDE.md di questo sito, mostrata accanto al principio come prova.
export const principles = {
  title: 'Usare l\'AI senza dipenderne',
  text: 'Un agente AI produce codice plausibile, non necessariamente corretto. La differenza la fa chi sa riconoscerla.',
  items: [
    {
      title: 'Le specifiche come contratto',
      text: 'Architettura, vincoli e definizione di "fatto" sono scritti in file .md prima di generare codice. L\'output dell\'AI si misura contro questo contratto, non contro l\'impressione che funzioni.',
      rule: '`npm test` e `npm run build` verdi, senza warning di budget',
    },
    {
      title: 'L\'esperienza come filtro',
      text: 'Dieci anni di sistemi in produzione permettono di riconoscere soluzioni fragili, astrazioni inutili e problemi di sicurezza anche quando il codice compila e i test passano.',
      rule: 'Nessuna nuova dipendenza npm senza motivazione esplicita.',
    },
    {
      title: 'La responsabilità resta umana',
      text: 'L\'AI propone, io valuto: adotto, correggo o scarto. Ogni riga che arriva in produzione è stata validata da me e ne rispondo personalmente.',
      rule: 'Pagina verificata nel browser su desktop e mobile (menu a scomparsa sotto i 960px)',
    },
  ],
};

export const method = {
  title: 'Dal requisito alla produzione, con un criterio chiaro',
  // owner: chi decide o produce in quella fase
  steps: [
    { title: 'Analisi', owner: 'Persona', text: 'Requisiti, obiettivi di business e trade-off. Le decisioni che non si delegano.' },
    { title: 'Specifica', owner: 'Persona', text: 'Architettura e regole documentate in .md: il criterio con cui verrà giudicato il codice.' },
    { title: 'Implementazione', owner: 'Agente AI', text: 'Gli agenti AI producono codice, test e parti ripetitive all\'interno delle specifiche.' },
    { title: 'Validazione', owner: 'Persona', text: 'Review, test e verifiche di sicurezza. Ciò che non rispetta le specifiche viene corretto o scartato.' },
  ],
  // Estratto reale del CLAUDE.md di questo sito: tenerlo allineato al file.
  specCaption: 'Estratto dal CLAUDE.md di questo sito',
  spec: `## Regole
- Ogni componente: \`ChangeDetectionStrategy.OnPush\`, campi esposti al template \`protected readonly\`.
- Accessibilità obbligatoria: HTML semantico, un solo \`h1\`, \`aria-labelledby\` sulle sezioni, alt sulle immagini, focus visibile, rispetto di \`prefers-reduced-motion\`.
- Nessuna nuova dipendenza npm senza motivazione esplicita.
- Tono dei testi: italiano, professionale, nessuna emoji, nessun dato inventato (metriche, clienti, risultati).

## Definizione di "fatto"
- \`npm test\` e \`npm run build\` verdi, senza warning di budget
- Pagina verificata nel browser su desktop e mobile (menu a scomparsa sotto i 960px)`,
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

// Progetti presi dal profilo LinkedIn, in ordine di rilevanza.
// role, results: da compilare con dati reali (vedi dati-da-compilare.json); se vuoti non vengono mostrati.
export type Project = {
  title: string;
  years: string;
  area: string;
  text: string;
  role?: string;
  stack: string[];
  topics: string[];
  results?: string[];
};

// Ordinati per anno di fine, dal più recente (in corso per primi).
export const projects: Project[] = [
  {
    title: 'Safehire.ai',
    years: '2025 – oggi',
    area: 'Risk screening',
    text: 'Digital Risk Screening per decisioni ad alta fiducia: individua segnali di esposizione digitale che i controlli tradizionali non raggiungono, con revisione degli analisti prima del report.',
    stack: [],
    topics: ['Piattaforma', 'Dati sensibili', 'Human-in-the-loop'],
  },
  {
    title: 'Agreengento',
    years: '2026',
    area: 'Comune di Agrigento',
    text: 'App iOS e Android per valorizzare l\'offerta ecologica e turistica della città, con architettura MVVM feature-first e backend WordPress headless.',
    stack: ['Flutter', 'Dart', 'MVVM', 'REST API'],
    topics: [],
  },
  {
    title: 'Uniwhere',
    years: '2022 – 2023',
    area: 'Università e istruzione',
    text: 'App per tenere traccia del percorso universitario, con recensioni degli esami sostenuti.',
    stack: ['Android', 'RxJava'],
    topics: ['Università'],
  },
  {
    title: 'Stadeo',
    years: '2021',
    area: 'Social · Calcio',
    text: 'Community calcistica in tempo reale con chat audio e testuale, show interattivi, risultati e statistiche live.',
    stack: ['Android'],
    topics: ['Real-time', 'Audio'],
  },
  {
    title: 'Sensitive File Detector',
    years: '2020 – 2021',
    area: 'Sicurezza · NLP',
    text: 'Analisi del contenuto delle email per individuare informazioni sensibili tramite natural language processing e indicizzazione documentale.',
    stack: [],
    topics: ['NLP', 'Sicurezza', 'Data protection'],
  },
  {
    title: 'Urbnx',
    years: '2020 – 2021',
    area: 'Marketplace',
    text: 'Marketplace per prenotare spazi di lavoro alternativi vicino a casa, a ore, giorni o settimane, con integrazione calendario.',
    stack: ['Android', 'RxJava'],
    topics: ['Booking'],
  },
  {
    title: 'Migreat',
    years: '2019 – 2021',
    area: 'Piattaforma',
    text: 'Piattaforma che rende accessibili informazioni su visti e servizi locali a chi si trasferisce in una nuova città, prima e dopo il trasferimento.',
    stack: ['Android'],
    topics: ['Community'],
  },
];

// Competenze e stack in un'unica sezione: ogni area ha il suo testo e i suoi strumenti.
export const competences = [
  {
    title: 'AI nel backend JVM',
    text: 'Integrazione di LLM, RAG e agenti in stack Kotlin/Java con Spring AI, LangChain4j e Koog, senza riscrivere l\'infrastruttura.',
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
    title: 'Governance del codice generato',
    text: 'Specifiche scritte prima dell\'implementazione, repository strutturati con CLAUDE.md e regole, e poi review, test e controlli di sicurezza su tutto il codice generato.',
    tools: ['JUnit', 'Mockito', 'Espresso', 'TDD', 'Docker', 'CI/CD', 'Claude Code', 'Orca'],
  },
];

// Vista per area usata dai dati strutturati e da llms.txt.
export const stack = competences.map((c) => ({ area: c.title, items: c.tools }));

export const services = [
  {
    title: 'App Android native in Kotlin',
    for: 'Aziende e startup',
    text: 'Progettazione e sviluppo di app Android native in Kotlin con architettura MVVM, Jetpack Compose e test automatici, pronte per crescere nel tempo.',
  },
  {
    title: 'Modernizzazione di app Android legacy',
    for: 'Codebase Java esistenti',
    text: 'Manutenzione ed evoluzione di app native Java con l\'aiuto dell\'AI: introduzione del TDD, migrazione progressiva a Kotlin e applicazione del pattern MVVM, senza fermare i rilasci.',
  },
  {
    title: 'MVP Mobile + Backend con AI',
    for: 'Startup e PMI',
    text: 'Dall\'idea a un\'app in produzione in tempi certi: app KMP/Flutter, backend Kotlin scalabile e funzionalità AI integrate.',
  },
  {
    title: 'Integrazione AI su stack JVM',
    for: 'Aziende Java / Kotlin',
    text: 'Prototipi AI portati in produzione all\'interno dell\'infrastruttura esistente: RAG, agenti e LLM con sicurezza e osservabilità enterprise.',
  },
  {
    title: 'Team AI-ready',
    for: 'Software house e team mobile',
    text: 'Repository, regole e workflow per adottare l\'AI senza perdere qualità, con affiancamento del team fino alla piena autonomia.',
  },
];

export const contact = {
  title: 'Parliamo del progetto',
  text: 'Una prima call conoscitiva, senza impegno, per capire obiettivi e vincoli.',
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
