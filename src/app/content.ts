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
  highlight: 'L\'esperienza decide cosa merita la produzione.',
  rejectedNote: { label: 'Scartato', text: 'Nessuna verifica prima del rilascio: per la specifica il lavoro non è finito.' },
  approvedNote: { label: 'Approvato', text: 'Rispetta la specifica scritta prima del codice.' },
  text: 'Sviluppo app Android in Kotlin e backend in Kotlin e Java da oltre dieci anni, per aziende, startup e software house: app native, modernizzazione di app Java, MVP con backend e integrazione dell\'AI su stack JVM.',
};

// Il messaggio centrale del sito: perché non sono "schiavo" dell'AI.
// `rule` è una riga letterale del CLAUDE.md di questo sito (un test lo verifica): il Metodo la evidenzia nell'estratto.
// `clientRule`, se c'è, viene da una specifica reale di un progetto cliente, anonimizzata e tradotta, e prende il
// posto di `rule` nella nota accanto al principio; senza, la nota mostra `rule` con la fonte predefinita.
export type Principle = { title: string; text: string; rule: string; clientRule?: { text: string; source: string } };
export const ruleSourceDefault = 'Dal CLAUDE.md di questo sito';

export const principles = {
  title: 'Tre principi per usare l\'AI senza dipenderne',
  text: 'Un agente AI produce codice plausibile, non necessariamente corretto. La differenza la fa chi sa riconoscerla.',
  items: [
    {
      title: 'Le specifiche come contratto',
      text: 'Architettura, vincoli e definizione di "fatto" sono scritti in file .md prima di generare codice. L\'output dell\'AI si misura contro questo contratto, non contro l\'impressione che funzioni.',
      rule: '`npm test` e `npm run build` verdi, senza warning di budget',
      clientRule: {
        text: 'Ogni chiamata di I/O sta in una classe `services/` dietro un\'interfaccia astratta, con un\'implementazione `Mock*` e una `Http*`.',
        source: 'Da una specifica di un\'app mobile, anonimizzata',
      },
    },
    {
      title: 'L\'esperienza come filtro',
      text: 'Dieci anni di sistemi in produzione permettono di riconoscere soluzioni fragili, astrazioni inutili e problemi di sicurezza anche quando il codice compila e i test passano.',
      rule: 'Nessuna nuova dipendenza npm senza motivazione esplicita.',
      clientRule: {
        text: 'Kotlin resta ≥ 1.9.0 finché la CI usa Maven 3.10+: con un `kotlin-maven-plugin` più vecchio la build è verde, ma ogni `@Entity` compila `final` e l\'app si ferma all\'avvio.',
        source: 'Da una specifica di un backend Kotlin, anonimizzata',
      },
    },
    {
      title: 'La responsabilità resta umana',
      text: 'L\'AI propone, io valuto: adotto, correggo o scarto. Ogni riga che arriva in produzione è stata validata da me e ne rispondo personalmente.',
      rule: 'Pagina verificata nel browser su desktop e mobile',
      clientRule: {
        text: 'Il rilascio in produzione richiede un tag `v<versione>` creato a mano: nessun workflow lo crea.',
        source: 'Da una specifica di un backend Kotlin, anonimizzata',
      },
    },
  ] as Principle[],
};

// verdict: il passo mostra i due esiti possibili della revisione (Approvato / Scartato), come nell'hero.
export const method = {
  title: 'Il metodo, dal requisito alla produzione',
  // owner: chi decide o produce in quella fase
  steps: [
    { title: 'Analisi', owner: 'Antonio', text: 'Requisiti, obiettivi di business e trade-off. Le decisioni che non si delegano.' },
    { title: 'Specifica', owner: 'Antonio', text: 'Architettura e regole documentate in .md: il criterio con cui verrà giudicato il codice.' },
    { title: 'Implementazione', owner: 'Agente AI', text: 'Gli agenti AI producono codice, test e parti ripetitive all\'interno delle specifiche.' },
    { title: 'Validazione', owner: 'Antonio', text: 'Review, test e verifiche di sicurezza. Ciò che non rispetta le specifiche viene corretto o scartato.', verdict: true },
  ] as { title: string; owner: string; text: string; verdict?: boolean }[],
  // Estratto reale del CLAUDE.md di questo sito: tenerlo allineato al file.
  specCaption: 'Estratto dal CLAUDE.md di questo sito',
  specIntro: 'Le regole che il codice di questo sito deve rispettare, scritte prima del codice e lette dagli agenti AI a ogni modifica. In un progetto Kotlin o Android lo stesso file descrive architettura, convenzioni e criteri di accettazione. Qui sotto, le tre regole di questo sito che applicano i principi.',
  specFullLabel: 'Estratto completo',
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
    text: 'Screening del rischio digitale per decisioni ad alta fiducia: individua segnali di esposizione digitale che i controlli tradizionali non raggiungono, con revisione degli analisti prima del report.',
    role: 'Backend lead, architettura e sviluppo dei servizi Kotlin',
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
