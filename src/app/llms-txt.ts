// Genera /llms.txt (https://llmstxt.org): i contenuti del sito in Markdown, per gli assistenti AI.
// Riceve il modulo dei contenuti come parametro, così gira sia nei test sia in scripts/postbuild.ts con Node.
type Content = typeof import('./content');

export function llmsTxt(c: Content): string {
  const { profile } = c;
  const list = (items: { title: string; text: string }[]) => items.map((i) => `- **${i.title}**: ${i.text}`);

  return [
    `# ${profile.name} (${profile.fullName})`,
    '',
    `> ${profile.role}. ${c.hero.title} ${c.hero.highlight}`,
    '',
    c.hero.text,
    '',
    `Sede: ${profile.location}.`,
    '',
    `## ${c.method.title}`,
    '',
    c.method.text,
    '',
    ...c.method.steps.map((s, i) => `${i + 1}. **${s.title}** (${c.method.owners[s.owner]}): ${s.text}`),
    '',
    `### ${c.method.principlesTitle}`,
    '',
    ...list(c.method.principles),
    '',
    '## Competenze',
    '',
    ...list(c.competences),
    '',
    '## Servizi',
    '',
    ...c.services.map((s) => `- **${s.title}** (${s.for}): ${s.text}`),
    '',
    '## Progetti',
    '',
    ...c.projects.map((p) => {
      const facts = [p.role && `Ruolo: ${p.role}.`, p.stack.length && `Stack: ${p.stack.join(', ')}.`, p.topics.length && `Temi: ${p.topics.join(', ')}.`];
      return [`- **${p.title}** (${p.area}, ${p.years}): ${p.text}`, ...facts.filter(Boolean)].join(' ');
    }),
    '',
    ...(c.career.items.length
      ? ['## Percorso', '', ...c.career.items.map((e) => `- **${e.company}** (${e.years}${e.place ? `, ${e.place}` : ''}): ${e.role}.${e.text ? ` ${e.text}` : ''}`), '']
      : []),
    '## Stack',
    '',
    ...c.stack.map((s) => `- ${s.area}: ${s.items.join(', ')}`),
    '',
    '## Clienti',
    '',
    c.clients.map((cl) => cl.name).join(', '),
    '',
    '## Contatti',
    '',
    `- [WhatsApp](${c.whatsappUrl})`,
    `- [LinkedIn](${profile.linkedin})`,
    `- [Email](mailto:${profile.email})`,
    ...(profile.vatNumber ? [`- P.IVA ${profile.vatNumber}`] : []),
    '',
  ].join('\n');
}
