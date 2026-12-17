import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { profile, whatsappUrl } from './content';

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
