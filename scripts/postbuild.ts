// Eseguito da `npm run build` dopo `ng build` (Node esegue direttamente il TypeScript).
import { rmSync, writeFileSync } from 'node:fs';
import * as content from '../src/app/content.ts';
import { llmsTxt } from '../src/app/llms-txt.ts';

const out = 'dist/sito/browser';

// Con tutte le pagine prerenderizzate la shell client-side non serve, e pubblicata duplicherebbe la home.
rmSync(`${out}/index.csr.html`, { force: true });

writeFileSync(`${out}/llms.txt`, llmsTxt(content));
