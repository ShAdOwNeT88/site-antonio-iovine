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

    expect(el.querySelector('nav a[href="#contatti"]')).toBeTruthy();
    expect(el.querySelector('#top a[href="#progetti"]')).toBeTruthy();
    expect(el.querySelector('#top a[href="#metodo"]')).toBeTruthy();
    expect(whatsappUrl).toMatch(/^https:\/\/wa\.me\/39\d{9,10}\?text=/);
    expect(el.querySelector(`a[href="mailto:${profile.email}"]`)).toBeTruthy();
    expect(el.querySelector(`a[href="${whatsappUrl}"]`)).toBeTruthy();
    expect(el.querySelector(`a[href="${profile.linkedin}"]`)).toBeTruthy();
  });
});

describe('Page structure', () => {
  const originalUrl = location.href;
  afterEach(() => history.replaceState(null, '', originalUrl));

  it('shows Antonio, his role and method, with the same portrait in the review', async () => {
    history.replaceState(null, '', '?colori&hero=base');
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('h1').length).toBe(1);
    const h1 = el.querySelector('h1')!.textContent!.replace(/\s+/g, ' ').trim();
    expect(h1).toBe(profile.name);
    expect(el.querySelector('.hero-role')?.textContent?.trim()).toBe(profile.role.replace(' · ', ' '));
    expect(el.querySelector('.hero-message')?.textContent).toBe(`${content.hero.title} ${content.hero.highlight}`);
    const photo = el.querySelector<HTMLImageElement>('.hero-photo')!;
    expect(photo.getAttribute('alt')).toBe('');
    expect(photo.getAttribute('src')).toBe(content.hero.photo);
    expect(el.querySelector('#metodo .avatar img')?.getAttribute('src')).toBe(content.hero.photo);
  });

  it.each([
    ['spalle', content.hero.backPhoto, 'Di spalle'],
    ['frontale', content.hero.photo, 'Frontale'],
  ])('previews the %s hero and keeps the front portrait in the review', async (key, photo, label) => {
    history.replaceState(null, '', '?colori&hero=' + key);
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.demo-heroes [aria-pressed="true"]')?.textContent?.trim()).toBe(label);
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    expect(el.querySelector('h1')?.textContent).toBe(profile.name);
    expect(el.querySelector('.hero-cutout img')?.getAttribute('src')).toBe(photo);
    expect(el.querySelector('.hero-role')?.textContent?.trim()).toBe(content.hero.introduction);
    expect(el.querySelectorAll('.hero-areas a')).toHaveLength(content.competences.length);
    for (const area of content.competences) {
      expect(el.querySelector(`.hero-areas a[href="#${area.id}"]`)?.textContent).toBe(area.title);
      expect(el.querySelector(`#competenze #${area.id} h3`)?.textContent).toBe(area.title);
    }
    expect(el.querySelector('#metodo .avatar img')?.getAttribute('src')).toBe(content.hero.photo);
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
  it('shows the review: every diff line, one comment per verdict, the AI marked as such and the approval', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const section = (fixture.nativeElement as HTMLElement).querySelector('#metodo')!;
    const lines = content.method.review.lines;

    expect(section.querySelectorAll('.diff-line').length).toBe(lines.length);
    expect(section.querySelectorAll('.diff-add').length).toBe(lines.filter((l) => l.kind === 'add').length);
    expect(section.querySelectorAll('.diff-del').length).toBe(lines.filter((l) => l.kind === 'del').length);
    expect(section.querySelectorAll('.diff-comment .verdict-ok').length).toBe(1);
    expect(section.querySelectorAll('.diff-comment .verdict-no').length).toBe(1);
    expect(section.querySelectorAll('.diff-rejected').length).toBe(1);
    expect(section.querySelectorAll('.avatar-ai').length).toBeGreaterThan(0);
    expect(section.querySelector('.review-status')?.textContent).toContain(content.method.review.status);
  });
});

describe('Career and stack timeline', () => {
  it('shows the career with its menu item, and one timeline row per technology inside the chart span', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('#percorso .career-item').length).toBe(content.career.items.length);
    expect(el.querySelector('a[href="#percorso"]')).toBeTruthy();
    const rows = el.querySelectorAll<HTMLElement>('#competenze .tl-row');
    expect(rows.length).toBe(content.stackTimeline.items.length);
    for (const r of content.stackTimeline.items) expect(r.from).toBeGreaterThanOrEqual(content.stackTimeline.from);
    expect(el.querySelectorAll('#competenze .tl-current').length).toBe(content.stackTimeline.items.filter((i) => i.to === undefined).length);
  });
});

describe('Projects', () => {
  const projects = content.projects;

  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, section: (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('#progetti')! };
  }

  it('switches project from the tabs, with one tab selected and its panel shown', async () => {
    const { fixture, section } = await render();
    const tabs = [...section.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    expect(tabs.map((t) => t.querySelector('.sw-tab-name')!.textContent!.trim())).toEqual(projects.map((p) => p.title));
    expect(section.querySelectorAll('[role="tabpanel"]').length).toBe(projects.length);
    expect(tabs.map((t) => t.getAttribute('aria-selected'))).toEqual(projects.map((_, i) => String(i === 0)));

    tabs[1].click();
    await fixture.whenStable();
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    const panel = section.querySelector(`#${tabs[2].getAttribute('aria-controls')}`)!;
    expect(panel.classList).toContain('on');
    expect(panel.textContent).toContain(projects[2].text);
  });

  it('puts every technology of the stack in orbit around the app icon', async () => {
    const { section } = await render();
    for (const [i, p] of projects.entries()) {
      const chips = section.querySelectorAll(`.pj-art:nth-child(${i + 1}) .orbit-chip`);
      expect(chips.length, p.title).toBe(p.stack.filter((t) => content.techIcon(t)).length);
    }
  });

  it('shows the topics in the details and no older projects', async () => {
    const { section } = await render();
    for (const p of projects) for (const t of p.topics) expect(section.textContent).toContain(t);
    expect(section.querySelector('.older')).toBeNull();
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

  it('shows one tile per client, with only the logo and the name in its alt text', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const band = (fixture.nativeElement as HTMLElement).querySelector('.clients')!;
    expect(band.querySelector('ul')!.getAttribute('aria-label')).toBe('Hanno lavorato con me');
    const tiles = band.querySelectorAll('li');
    expect(tiles.length).toBe(content.clients.length);
    tiles.forEach((li, i) => {
      expect(li.querySelector('img')!.alt).toBe(content.clients[i].name);
      expect(li.textContent!.trim()).toBe('');
    });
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

describe('Technology icons', () => {
  it('has an icon file for every technology named in projects, competences and the stack timeline', () => {
    const names = [...content.projects.flatMap((p) => p.stack), ...content.competences.flatMap((c) => c.tools), ...content.stackTimeline.items.map((r) => r.name)];
    const missing = [...new Set(names)].filter((n) => !content.techIcon(n));
    expect(missing).toEqual([]);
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
