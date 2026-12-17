import { DOCUMENT, inject } from '@angular/core';
import { personSchema } from './content';

const SCRIPT_ID = 'ld-person';

/**
 * Inserisce il JSON-LD nell'<head>. Gira durante il prerendering, quindi finisce nell'HTML statico;
 * nel browser lo script esiste già e non viene duplicato.
 */
export function addStructuredData(): void {
  const doc = inject(DOCUMENT);
  if (doc.getElementById(SCRIPT_ID)) return;
  const script = doc.createElement('script');
  script.id = SCRIPT_ID;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(personSchema);
  doc.head.appendChild(script);
}
