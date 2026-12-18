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
  text: 'Dal 2015 sviluppo app Android e negli ultimi anni anche backend in Kotlin e Java. Per aziende, startup e software house realizzo nuove app, aggiorno quelle esistenti e integro l\'AI nei sistemi che usano già.',
  // Foto piccola accanto al nome, non in primo piano (public/antonio.webp, 320×320).
  photo: 'antonio.webp',
};

// Il metodo raccontato come la revisione di una modifica (una pull request): io scrivo la specifica, l'AI propone il codice,
// io lo rivedo riga per riga e decido cosa passa. Il codice è un esempio illustrativo, non il codice di un cliente:
// poche righe, perché il senso sta nei commenti, scritti per chi non legge il codice.
// who: chi agisce ('io' = Antonio, 'ai' = agente AI). Nelle righe: add = aggiunta, del = tolta, ctx = invariata;
// il rientro è una tabulazione, così su telefono si stringe (tab-size in styles.scss).
export type ReviewWho = 'io' | 'ai';
export type DiffLine = {
  kind: 'ctx' | 'add' | 'del';
  old?: number;
  new?: number;
  code: string;
  comment?: { verdict: 'ok' | 'no'; text: string };
};
export const method = {
  title: 'Il metodo: l\'AI propone, io decido',
  text: 'Scrivo la specifica, l\'AI scrive il codice e io lo rivedo riga per riga, come nella revisione di una modifica: passa solo ciò che rispetta la specifica. Si chiama',
  term: 'Spec-Driven Development',
  names: { io: 'Antonio', ai: 'Agente AI' } as Record<ReviewWho, string>,
  verdicts: { ok: 'Approvato', no: 'Scartato' },
  review: {
    label: 'Esempio di revisione di una modifica',
    spec: {
      action: 'ha scritto la specifica',
      text: 'La conferma della prenotazione parte solo verso indirizzi verificati. Nessun dato personale nei log.',
    },
    proposal: 'ha proposto le modifiche',
    file: 'ConfermaPrenotazione.kt',
    lines: [
      { kind: 'ctx', old: 12, new: 12, code: 'fun inviaConferma(p: Prenotazione) {' },
      { kind: 'del', old: 13, code: '\tval email = p.email' },
      {
        kind: 'add', new: 13, code: '\tval email = p.emailVerificata ?: return',
        comment: { verdict: 'ok', text: 'Se l\'indirizzo non è verificato non parte nulla, come chiede la specifica.' },
      },
      { kind: 'ctx', old: 14, new: 14, code: '\tmailer.invia(email, "conferma")' },
      {
        kind: 'add', new: 15, code: '\tlog.info("Conferma inviata a $email")',
        comment: { verdict: 'no', text: 'L\'indirizzo finirebbe nei log: un dato personale non si registra. Da togliere.' },
      },
      { kind: 'ctx', old: 15, new: 16, code: '}' },
    ] as DiffLine[],
    fix: 'ha tolto la riga scartata',
    approval: 'ha approvato la modifica',
    status: 'Pronta per il rilascio',
  },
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
const safehireDescription = 'Piattaforma per valutare il rischio digitale nella selezione del personale. L\'AI segnala i possibili rischi e ne spiega i motivi. Gli analisti verificano ogni rapporto prima della consegna.';

export const career = {
  title: 'Percorso',
  text: 'Dal 2015 sviluppo app Android; negli anni si sono aggiunti il backend, la guida dei team e la formazione.',
  items: [
    {
      company: 'Amony',
      years: '2025 – oggi',
      role: 'Backend Engineer, Kotlin e Spring',
      text: 'Su un progetto ancora in sviluppo sto sperimentando Node.js 24 e TypeScript 6 con NestJS 12 e Fastify 5. Uso l’AI come supporto allo sviluppo.',
    },
    {
      company: 'Safehire.ai',
      years: '2025 – oggi',
      place: 'Da remoto',
      role: 'Backend Engineer, freelance',
      text: safehireDescription,
    },
    {
      company: 'Aton',
      years: '2024 – oggi',
      place: 'Treviso, in parte da remoto',
      role: 'Senior Android Engineer, freelance',
      text: 'Mi occupo sia della manutenzione del codice Java legacy delle app Android sia della sua migrazione. Durante la migrazione seguo il TDD, scrivendo i test prima del codice. Sviluppo le nuove funzionalità in Kotlin con architettura MVVM.',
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
    { name: 'Kotlin', from: 2019, where: 'Migreat, Urbnx, Stadeo, PwC, Uniwhere, Safehire.ai, Amony' },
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
  { name: 'Amony', logo: 'clients/amony.png' },
  { name: 'Aton', logo: 'clients/aton.svg' },
  { name: 'Develhope', logo: 'clients/develhope.svg' },
  { name: 'Safehire.ai', logo: 'clients/safehire.png' },
  { name: 'Stadeo', logo: 'clients/stadeo.png', showName: true },
  { name: 'Uniwhere', logo: 'clients/uniwhere.svg', showName: true },
  { name: 'Urbnx', logo: 'clients/urbnx.svg' },
];

// Icone delle tecnologie in public/tech/, tutte a un colore: il sito le disegna nel colore del testo (maschera CSS), quindi
// sono nere sulla carta e bianche sulle fasce scure. Marchi da Simple Icons (CC0); Java e MySQL da Devicon (MIT: Simple Icons
// non ha Java, e il suo MySQL include la scritta, illeggibile a 14px); pratiche e librerie senza un marchio libero hanno un simbolo di Lucide (ISC) che richiama il loro logo o l'idea:
// Dagger un pugnale, Espresso una tazzina, Mockito un cocktail, Dropwizard una bacchetta, CI/CD il ciclo infinito.
// Ogni tecnologia nominata nel sito deve avere qui la sua icona (lo verifica un test).
const techIcons: Record<string, string> = {
  Android: 'tech/android.svg',
  'CI/CD': 'tech/cicd.svg',
  'Claude Code': 'tech/claude.svg',
  iOS: 'tech/apple.svg',
  Compose: 'tech/jetpackcompose.svg',
  Coroutines: 'tech/coroutines.svg',
  Dagger: 'tech/dagger.svg',
  Dart: 'tech/dart.svg',
  Docker: 'tech/docker.svg',
  Dropwizard: 'tech/dropwizard.svg',
  Espresso: 'tech/espresso.svg',
  Flutter: 'tech/flutter.svg',
  Hibernate: 'tech/hibernate.svg',
  Java: 'tech/java.svg',
  'Jetpack Compose': 'tech/jetpackcompose.svg',
  JUnit: 'tech/junit.svg',
  Kotlin: 'tech/kotlin.svg',
  Mockito: 'tech/mockito.svg',
  MVVM: 'tech/mvvm.svg',
  MySQL: 'tech/mysql.svg',
  PostgreSQL: 'tech/postgresql.svg',
  'REST API': 'tech/rest-api.svg',
  RxJava: 'tech/reactivex.svg',
  Spring: 'tech/spring.svg',
  'Spring Boot': 'tech/springboot.svg',
  TDD: 'tech/tdd.svg',
};
export const techIcon = (name: string): string | undefined => techIcons[name];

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
  icon?: string; // icona dell'app o del prodotto in public/projects/ (quadrata, 256px), presa dallo store o dal sito ufficiale
  color?: string; // colore della copertina della scheda, preso dal fondo dell'icona
};

// Ordinati per anno di fine, dal più recente (in corso per primi).
// I primi `featuredProjects` sono mostrati per intero, gli altri in una riga compatta.
export const featuredProjects = 4;
export const projects: Project[] = [
  {
    title: 'Safehire.ai',
    years: 'dal 2025 · in corso',
    area: 'Analisi del rischio digitale',
    text: safehireDescription,
    icon: 'projects/safehire.webp',
    color: '#002a32',
    role: 'Backend Engineer, architettura e sviluppo di API REST e microservizi in Kotlin e Spring Boot',
    stack: ['Kotlin', 'Spring', 'Spring Boot', 'MySQL'],
    topics: ['Piattaforma', 'Dati sensibili', 'Revisione umana'],
  },
  {
    title: 'Uniwhere',
    years: 'dal 2022 · in corso',
    area: 'Università e istruzione',
    text: 'App e backend per tenere traccia del percorso universitario, con recensioni degli esami sostenuti.',
    icon: 'projects/uniwhere.svg',
    color: '#334ac0',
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
    icon: 'projects/agreengento.webp',
    color: '#c8653f',
    topics: ['iOS e Android', 'Backend headless'],
  },
  {
    title: 'Stadeo',
    years: '2021',
    area: 'Social · Calcio',
    text: 'Community calcistica in tempo reale con chat audio e testuale, show interattivi, risultati e statistiche live.',
    icon: 'projects/stadeo.webp',
    color: '#0b9e47',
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
    title: 'Backend in Kotlin e Java',
    text: 'Per Amony sviluppo backend in Kotlin con Spring. Per Safehire.ai realizzo i servizi in Kotlin che supportano il lavoro degli analisti. Per Uniwhere lavoro anche sul backend in Java. Su un primo progetto, ancora in sviluppo, uso TypeScript con NestJS, Drizzle ORM e PostgreSQL.',
    tools: ['Kotlin', 'Java', 'Spring', 'Spring Boot', 'MySQL', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'App Android e iOS',
    text: 'Per Uniwhere sviluppo l\'app Android in Kotlin. Per il Comune di Agrigento ho realizzato Agreengento in Flutter, condividendo il codice tra Android e iOS.',
    tools: ['Android', 'Kotlin', 'Jetpack Compose', 'Coroutines', 'Flutter', 'Dart'],
  },
  {
    title: 'Qualità e guida tecnica',
    text: 'In Develhope ho guidato il team Android, dalla definizione dei requisiti alla revisione del codice e ai rilasci. In PwC ho scritto test automatici per le app Android.',
    tools: ['JUnit', 'Mockito', 'Espresso', 'TDD', 'CI/CD', 'Claude Code'],
  },
  {
    title: 'Prototipi su richiesta',
    text: 'Su richiesta confronto Spring AI, LangChain4j e Koog per integrare l\'AI nei servizi aziendali. Se i dati devono restare sul telefono, valuto MediaPipe, Gemini Nano o Core ML. Per condividere codice tra Android e iOS propongo una prova con Kotlin Multiplatform.',
    tools: [],
  },
];

// I prototipi proposti restano fuori dallo stack di esperienza in JSON-LD e llms.txt.
export const stack = competences.filter((c) => c.tools.length).map((c) => ({ area: c.title, items: c.tools }));

// Servizi in un bento: ogni scheda ha un'illustrazione animata (sections/services.ts) che mostra il servizio, senza parole
// da leggere per forza. art.kind sceglie l'illustrazione; le altre voci sono le sue scritte, tutte di esempio.
// stack: l'app al centro e le tecnologie che le scorrono dietro; migrate: le parti dell'app passano da Java a Kotlin una
// alla volta; launch: il clic che pubblica la prima versione sui due store; docs: una domanda ai documenti aziendali,
// con la fonte e chi può vederla; team: il team al centro, da cosa affidare all'AI fino al rilascio.
export type ServiceArt = {
  kind: 'stack' | 'migrate' | 'launch' | 'docs' | 'team';
  items: string[];
  main?: string;
  status?: string;
  from?: string;
  to?: string;
  action?: string;
  question?: string;
  answer?: string;
  source?: string;
  access?: string;
};
export type Service = { title: string; for: string; text: string; art: ServiceArt };
export const services: Service[] = [
  {
    title: 'Sviluppo di app Android',
    for: 'Aziende e startup',
    text: 'Progetto le schermate e sviluppo l\'app in Kotlin. Prima di ogni rilascio, i test automatici controllano che le ultime modifiche non abbiano introdotto errori.',
    art: { kind: 'stack', main: 'Android', items: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'JUnit', 'Espresso'] },
  },
  {
    title: 'Aggiornamento di app Android',
    for: 'Aziende con app Android in Java',
    text: 'Trasferisco il codice da Java a Kotlin una parte alla volta. Verifico a ogni passaggio che l\'app mantenga le sue funzioni, così il team può continuare a pubblicare aggiornamenti.',
    art: { kind: 'migrate', status: 'L\'app resta pubblicabile', from: 'java', to: 'kt', items: ['Accesso', 'Profilo', 'Pagamenti', 'Notifiche'] },
  },
  {
    title: 'Prima versione di un\'app per Android e iOS',
    for: 'Startup e PMI',
    text: 'Concordiamo quali funzioni far provare ai primi utenti e quando pubblicarle. Sviluppo l\'app e i servizi che gestiscono i dati, integrando l\'AI dove serve.',
    art: { kind: 'launch', action: 'Pubblica la prima versione', items: ['Android', 'iOS'] },
  },
  {
    title: 'AI nei sistemi aziendali',
    for: 'Aziende che usano Java o Kotlin',
    text: 'Integro l\'AI nei programmi già in uso, per esempio per trovare risposte nei documenti aziendali. Parto da un prototipo e verifico chi può accedere ai dati e come controllare le risposte.',
    art: {
      kind: 'docs',
      items: ['Manuali', 'Contratti', 'Procedure', 'Listini'],
      question: 'Come si gestisce un reso?',
      answer: 'Lo spiega la procedura resi, al punto 4.',
      source: 'Procedura resi',
      access: 'Solo ufficio clienti',
    },
  },
  {
    title: 'Affiancamento per sviluppare con l\'AI',
    for: 'Software house e team di sviluppo',
    text: 'Lavoro con il team sul codice del progetto. Definiamo quali attività affidare all\'AI, quali istruzioni darle e come verificare le modifiche prima di pubblicarle.',
    art: { kind: 'team', main: 'Team', items: ['Attività', 'Istruzioni', 'Verifica', 'Rilascio'] },
  },
];

export const servicesCta = 'Parliamo di uno di questi servizi';

// Fascia a tutta larghezza in fondo ai Servizi, con l'unico invito al contatto della sezione.
export const servicesBand = {
  title: 'Da quale servizio partire si decide insieme.',
  text: 'Bastano due righe sul progetto: cosa serve, entro quando e cosa esiste già.',
};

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
