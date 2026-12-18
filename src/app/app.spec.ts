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
  it('keeps one h1 with the whole message, and a small photo that adds nothing to read', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('h1').length).toBe(1);
    const h1 = el.querySelector('h1')!.textContent!.replace(/\s+/g, ' ').trim();
    expect(h1).toBe(`${content.hero.title} ${content.hero.highlight}`);
    const photo = el.querySelector<HTMLImageElement>('.hero-photo')!;
    expect(photo.getAttribute('alt')).toBe('');
    expect(photo.getAttribute('src')).toBe(content.hero.photo);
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

describe('Method', () => {
  it('shows who works in each step, with the AI step marked, and the principles', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const section = (fixture.nativeElement as HTMLElement).querySelector('#metodo')!;

    const steps = section.querySelectorAll('.step');
    expect(steps.length).toBe(content.method.steps.length);
    expect(section.querySelectorAll('.step-ai').length).toBe(content.method.steps.filter((s) => s.owner === 'ai').length);
    expect(section.querySelectorAll('.principles li').length).toBe(content.method.principles.length);
  });
});

describe('Career and stack timeline', () => {
  it('shows the career with its menu item, and one timeline row per technology inside the chart span', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('#percorso .ledger-row').length).toBe(content.career.items.length);
    expect(el.querySelector('a[href="#percorso"]')).toBeTruthy();
    const rows = el.querySelectorAll<HTMLElement>('#competenze .tl-row');
    expect(rows.length).toBe(content.stackTimeline.items.length);
    for (const r of content.stackTimeline.items) expect(r.from).toBeGreaterThanOrEqual(content.stackTimeline.from);
    expect(el.querySelectorAll('#competenze .tl-current').length).toBe(content.stackTimeline.items.filter((i) => i.to === undefined).length);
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
