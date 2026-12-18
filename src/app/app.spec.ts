import { readFileSync } from 'node:fs';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import * as content from './content';
import { profile, whatsappUrl } from './content';
import { llmsTxt } from './llms-txt';

describe('App', () => {
  it('renders the hero and working contact links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('esperienza');
    expect(whatsappUrl).toMatch(/^https:\/\/wa\.me\/39\d{9,10}\?text=/);
    expect(el.querySelector(`a[href="mailto:${profile.email}"]`)).toBeTruthy();
    expect(el.querySelector(`a[href="${whatsappUrl}"]`)).toBeTruthy();
    expect(el.querySelector(`a[href="${profile.linkedin}"]`)).toBeTruthy();
  });
});

describe('Page structure', () => {
  it('hides the rejected proposal from assistive tech and keeps one h1', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('h1').length).toBe(1);
    const rejected = el.querySelector('h1 del')!;
    expect(rejected.getAttribute('aria-hidden')).toBe('true');
    // La proposta scartata è disegnata dal CSS: resta fuori dal testo dell'h1.
    expect(rejected.querySelector('[data-t]')?.getAttribute('data-t')).toBe(content.hero.rejected.split(' ')[0]);
    expect(el.querySelector('h1')!.textContent).not.toContain(content.hero.rejected);
  });

  it('points every in-page link at an existing section, with contacts inside main', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const anchors = [...el.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => a.getAttribute('href')!);
    expect(anchors.length).toBeGreaterThan(0);
    for (const href of new Set(anchors)) expect(el.querySelector(href), href).toBeTruthy();
    expect(el.querySelector('main #contatti')).toBeTruthy();
    expect(el.querySelectorAll('#servizi a[href="#contatti"]').length).toBe(1);
  });
});

describe('Method excerpt', () => {
  it('quotes this site\'s CLAUDE.md literally, principles rules included', () => {
    const claudeMd = readFileSync('CLAUDE.md', 'utf8').replace(/\r\n/g, '\n');
    const lines = content.method.spec.split('\n').filter((l) => l.trim());
    for (const line of lines) expect(claudeMd, line).toContain(line);
    // Le regole senza `source` sono di questo sito; quelle con `source` vengono da specifiche di clienti.
    for (const p of content.principles.items.filter((i) => !i.source)) expect(claudeMd, p.rule).toContain(p.rule);
  });
});

describe('Clients band', () => {
  it('lists real clients', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const band = (fixture.nativeElement as HTMLElement).querySelector('.clients')!;
    const names = band.textContent + [...band.querySelectorAll('img')].map((i) => i.alt).join(' ');
    for (const c of ['Aton', 'Develhope', 'Safehire.ai']) expect(names).toContain(c);
    expect(names).not.toContain('Migreat');
  });
});

describe('SEO', () => {
  it('adds the Person JSON-LD to the head once, consistent with the visible content', async () => {
    TestBed.createComponent(App);
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const scripts = document.head.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts.length).toBe(1);
    const data = JSON.parse(scripts[0].textContent!);
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe(profile.name);
    expect(data.alternateName).toBe(profile.fullName);
    expect(data.sameAs).toContain(profile.linkedin);
    expect(data.address.addressLocality).toBe(profile.address.locality);

    const footer = (fixture.nativeElement as HTMLElement).querySelector('footer')!;
    expect(footer.textContent).toContain(profile.location);
  });
});

describe('llms.txt', () => {
  it('summarises the site content in Markdown', () => {
    const txt = llmsTxt(content);
    expect(txt.startsWith(`# ${content.profile.name} (${content.profile.fullName})\n`)).toBe(true);
    expect(txt).toContain(content.profile.location);
    for (const p of content.projects) expect(txt).toContain(`**${p.title}**`);
    for (const s of content.services) expect(txt).toContain(`**${s.title}**`);
    expect(txt).toContain(`(${content.profile.linkedin})`);
  });
});
