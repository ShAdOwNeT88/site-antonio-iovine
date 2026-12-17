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
