// Tutti i testi del sito stanno qui: per aggiornare il sito si modifica solo questo file.

export const profile = {
  name: 'Antonio Iovine',
  fullName: 'Antonio Francesco Iovine', // nome completo, come su LinkedIn
  role: 'Software Engineer · Backend & Mobile',
  linkedin: 'https://www.linkedin.com/in/antonio-francesco-iovine-823aa839',
  whatsappNumber: '393293640567', // formato internazionale, senza + né spazi
  whatsappMessage: 'Buongiorno Antonio, ho visitato il suo sito e vorrei parlarle di un progetto.',
  email: 'iovine.antonio.1988@gmail.com',
  vatNumber: '01767280629', // se vuota non viene mostrata
  location: 'Arpaia (Benevento) e da remoto', // mostrata nel footer
  address: { locality: 'Arpaia', region: 'BN', country: 'IT' }, // per i dati strutturati
};

export const whatsappUrl = `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export const hero = {
  eyebrow: 'Software Engineer · Backend & Mobile · AI-assisted development',
  title: 'L\'AI genera codice.',
  highlight: 'L\'esperienza decide quale merita la produzione.',
  text: 'Sviluppo backend e mobile in Kotlin da oltre dieci anni. Oggi lavoro con agenti AI guidati da specifiche architetturali scritte prima del codice: ogni output viene valutato rispetto a criteri precisi, e solo ciò che li rispetta arriva in produzione.',
};

export const stats = [
  { value: '10+', label: 'anni di sviluppo software' },
  { value: 'Backend', label: 'Java · Kotlin · Spring Boot' },
  { value: 'Mobile', label: 'Android · KMP · Flutter' },
  { value: 'Spec-driven', label: 'AI governata da specifiche' },
];

// Il messaggio centrale del sito: perché non sono "schiavo" dell'AI.
export const principles = {
  title: 'Usare l\'AI senza dipenderne',
  text: 'Un agente AI produce codice plausibile, non necessariamente corretto. La differenza la fa chi sa riconoscerla.',
  items: [
    {
      title: 'Le specifiche come contratto',
      text: 'Architettura, vincoli e definizione di "fatto" sono scritti in file .md prima di generare codice. L\'output dell\'AI si misura contro questo contratto, non contro l\'impressione che funzioni.',
    },
    {
      title: 'L\'esperienza come filtro',
      text: 'Dieci anni di sistemi in produzione permettono di riconoscere soluzioni fragili, astrazioni inutili e problemi di sicurezza anche quando il codice compila e i test passano.',
    },
    {
      title: 'La responsabilità resta umana',
      text: 'L\'AI propone, io valuto: adotto, correggo o scarto. Ogni riga che arriva in produzione è stata validata da me e ne rispondo personalmente.',
    },
  ],
};

export const competences = [
  {
    title: 'Spec-Driven Development',
    text: 'Specifiche architetturali e tecniche definite prima dell\'implementazione, così che il codice generato abbia un riferimento oggettivo.',
  },
  {
    title: 'Context Engineering',
    text: 'Repository strutturati con CLAUDE.md, regole e documentazione modulare: gli agenti lavorano dentro i confini del progetto.',
  },
  {
    title: 'AI Governance',
    text: 'Code review, test e controlli di sicurezza su tutto il codice generato, per evitare debito tecnico e regressioni non visibili.',
  },
  {
    title: 'AI nel backend JVM',
    text: 'Integrazione di LLM, RAG e agenti in stack Kotlin/Java con Spring AI, LangChain4j e Koog, senza riscrivere l\'infrastruttura.',
  },
  {
    title: 'Mobile & Multiplatform',
    text: 'App Android native in Kotlin con MVVM, modernizzazione di codebase Java legacy e cross-platform con Kotlin Multiplatform e Flutter.',
  },
  {
    title: 'On-Device AI',
    text: 'Modelli eseguiti sul dispositivo (MediaPipe, Gemini Nano, CoreML) per contesti con dati sensibili: sanità, legale, industria.',
  },
];

export const method = {
  steps: [
    { title: 'Analisi', text: 'Requisiti, obiettivi di business e trade-off. Le decisioni che non si delegano.' },
    { title: 'Specifica', text: 'Architettura e regole documentate in .md: il criterio con cui verrà giudicato il codice.' },
    { title: 'Implementazione', text: 'Gli agenti AI producono codice, test e parti ripetitive all\'interno delle specifiche.' },
    { title: 'Validazione', text: 'Review, test e verifiche di sicurezza. Ciò che non rispetta le specifiche viene corretto o scartato.' },
  ],
  snippet: `# CLAUDE.md — payments-service

## Architettura
- Kotlin 2 · Spring Boot · hexagonal
- Dominio puro, nessuna dipendenza da framework

## Regole
- Ogni use case ha un test prima del codice
- Mai loggare dati personali o token
- Errori di dominio come sealed class

## Definizione di "fatto"
- Build verde, coverage ≥ 80%
- Review umana obbligatoria`,
};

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
    text: 'Porto in produzione prototipi AI all\'interno della vostra infrastruttura: RAG, agenti e LLM con sicurezza e osservabilità enterprise.',
  },
  {
    title: 'Team AI-ready',
    for: 'Software house e team mobile',
    text: 'Definisco repository, regole e workflow per adottare l\'AI senza perdere qualità, e affianco il team fino alla piena autonomia.',
  },
];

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

// Progetti presi dal profilo LinkedIn
export const projects = [
  {
    title: 'Safehire.ai',
    context: 'Risk screening · 2025 – oggi',
    text: 'Digital Risk Screening per decisioni ad alta fiducia: individua segnali di esposizione digitale che i controlli tradizionali non raggiungono, con revisione degli analisti prima del report.',
    tags: ['Piattaforma', 'Dati sensibili', 'Human-in-the-loop'],
  },
  {
    title: 'Agreengento',
    context: 'Comune di Agrigento · 2026',
    text: 'App iOS e Android per valorizzare l\'offerta ecologica e turistica della città, con architettura MVVM feature-first e backend WordPress headless.',
    tags: ['Flutter', 'Dart', 'MVVM', 'REST API'],
  },
  {
    title: 'Stadeo',
    context: 'Social · Calcio · 2021',
    text: 'Community calcistica in tempo reale con chat audio e testuale, show interattivi, risultati e statistiche live.',
    tags: ['Android', 'Real-time', 'Audio'],
  },
  {
    title: 'Migreat',
    context: 'Piattaforma · 2019 – 2021',
    text: 'Piattaforma che rende accessibili informazioni su visti e servizi locali a chi si trasferisce in una nuova città, prima e dopo il trasferimento.',
    tags: ['Android', 'Community'],
  },
  {
    title: 'Sensitive File Detector',
    context: 'Sicurezza · NLP · 2020 – 2021',
    text: 'Analisi del contenuto delle email per individuare informazioni sensibili tramite natural language processing e indicizzazione documentale.',
    tags: ['NLP', 'Sicurezza', 'Data protection'],
  },
  {
    title: 'Urbnx',
    context: 'Marketplace · 2020 – 2021',
    text: 'Marketplace per prenotare spazi di lavoro alternativi vicino a casa, a ore, giorni o settimane, con integrazione calendario.',
    tags: ['Android', 'RxJava', 'Booking'],
  },
  {
    title: 'Uniwhere',
    context: 'Università ed istruzione · 2022 – 2023',
    text: 'Tieni traccia del tuo percorso universitario, facendo review degli esami sostenuti.',
    tags: ['Android', 'RxJava', 'University'],
  },
];

export const stack = [
  { area: 'Backend', items: ['Java', 'Kotlin', 'Spring', 'Spring Boot', 'PostgreSQL'] },
  { area: 'Mobile', items: ['Android', 'Kotlin', 'Java', 'MVVM', 'Kotlin Multiplatform', 'Flutter'] },
  { area: 'Testing', items: ['JUnit', 'Mockito', 'Espresso', 'TDD'] },
  { area: 'AI', items: ['Spring AI', 'LangChain4j', 'Koog', 'Claude Code', 'Orca'] },
  { area: 'DevOps', items: ['Docker', 'CI/CD'] },
];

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
