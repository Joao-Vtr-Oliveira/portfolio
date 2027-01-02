import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Projects } from './projects';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('Projects', () => {
	let component: Projects;
	let fixture: ComponentFixture<Projects>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [Projects, HttpClientTestingModule, RouterTestingModule],
		}).compileComponents();

		fixture = TestBed.createComponent(Projects);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
	it('should render section title', () => {
		const title: HTMLHeadingElement = fixture.nativeElement.querySelector(
			'[data-testid="heading2-projectsComponent"]'
		);
		expect(title.textContent).toContain('Meus Projetos');
	});
	it('should render the same number of projects array length', () => {
		const cards: HTMLElement[] =
			fixture.nativeElement.querySelectorAll('.project-card');
		expect(cards.length).toBe(component.projects().length);
	});
	it('should render correctaly every project', () => {
		const cards: HTMLElement[] =
			fixture.nativeElement.querySelectorAll('.project-card');

		cards.forEach((card) => {
			const name = card.querySelector('[data-testid="project-title"]');
			const item = component
				.projects()
				.find((item) => item.name === name!.textContent);
			expect(name!.textContent).toContain(item!.name);
		});
	});

	it('should present Atronos Forge as one platform rather than two helper cards', () => {
		const featuredCards = fixture.nativeElement.querySelectorAll(
			'.project-card-featured'
		);

		expect(featuredCards.length).toBe(0);
		expect(fixture.nativeElement.querySelectorAll('.forge-feature').length).toBe(1);
		expect(fixture.nativeElement.textContent).toContain('Atronos Forge');
		expect(fixture.nativeElement.querySelector('.forge-feature a')?.getAttribute('href'))
			.toBe('https://atronos-forge.com');
	});

	it('opens a deep dive with distinct products, localized alts, and reduced-motion-safe videos', async () => {
		fixture.nativeElement.querySelector('.forge-button').click();
		await fixture.whenStable();
		fixture.detectChanges();
		const dialog = document.querySelector('mat-dialog-container');
		expect(dialog?.textContent).toContain('Dungeon Master');
		expect(dialog?.textContent).toContain('IndexedDB');
		expect(dialog?.querySelector('img[src="/images/atronos-forge/player-bolo-mobile.webp"]')?.getAttribute('alt'))
			.toContain('Bolo Mármore');
		expect(dialog?.querySelector('img[src="/images/atronos-forge/dm-battle-desktop.webp"]'))
			.toBeTruthy();
		expect(dialog?.querySelector('img[src="/images/atronos-forge/hub.webp"]')?.getAttribute('alt'))
			.toContain('Atronos Forge Hub');
		const videos = Array.from(dialog?.querySelectorAll('video') ?? []);
		expect(videos.length).toBe(3);
		for (const video of videos) {
			expect(video.hasAttribute('autoplay')).toBe(false);
			expect(video.getAttribute('preload')).toBe('none');
		}
		const control = dialog?.querySelector<HTMLButtonElement>('.sv-control');
		expect(control).toBeTruthy();
		expect(control?.textContent?.trim()).toBe('Reproduzir');
		expect(dialog?.querySelector('a[href="https://player.atronos-forge.com/"]'))
			.toBeTruthy();
		dialog?.querySelector<HTMLButtonElement>('.detail-close')?.click();
	});

	it('localizes Atronos Forge modal alt texts and video labels in English', async () => {
		component.i18n.setFromUrl('/en');
		fixture.detectChanges();
		fixture.nativeElement.querySelector('.forge-button').click();
		await fixture.whenStable();
		fixture.detectChanges();
		const dialog = document.querySelector('mat-dialog-container');
		expect(dialog?.querySelector('img[src="/images/atronos-forge/hub.webp"]')?.getAttribute('alt'))
			.toContain('in English');
		expect(dialog?.querySelector('img[src="/images/atronos-forge/player-bolo-mobile.webp"]')?.getAttribute('alt'))
			.toContain('organized Markdown notes');
		expect(dialog?.querySelector('img[src="/images/atronos-forge/dm-battle-desktop.webp"]')?.getAttribute('alt'))
			.toContain('Bridge of the Cinder Watch');
		expect(dialog?.querySelector('.sv-control')?.textContent?.trim()).toBe('Play');
		dialog?.querySelector<HTMLButtonElement>('.detail-close')?.click();
	});

	it('presents Check & Tick as a dedicated featured showcase linking to the live app', () => {
		const ctFeature = fixture.nativeElement.querySelector('.checktick-feature');
		expect(ctFeature).toBeTruthy();
		expect(ctFeature?.textContent).toContain('Check & Tick');
		expect(ctFeature?.querySelector('a')?.getAttribute('href')).toBe('https://check-tick.vercel.app');
		expect(ctFeature?.querySelector('img[src="/images/check-tick/dashboard-desktop.webp"]')).toBeTruthy();
		expect(ctFeature?.querySelector('img[src="/images/check-tick/execution-mobile.webp"]')).toBeTruthy();
	});

	it('opens the Check & Tick deep dive with real HiDPI screenshots and localized Portuguese copy', async () => {
		fixture.nativeElement.querySelector('.checktick-button').click();
		await fixture.whenStable();
		fixture.detectChanges();
		const dialog = document.querySelector('mat-dialog-container');
		expect(dialog?.textContent).toContain('Check & Tick');
		expect(dialog?.textContent).toContain('Cloudflare R2');
		expect(dialog?.textContent).toContain('IndexedDB');
		expect(dialog?.querySelector('img[src="/images/check-tick/templates-preview-desktop.webp"]')?.getAttribute('alt'))
			.toContain('Vistoria residencial — Casa');
		expect(dialog?.querySelector('img[src="/images/check-tick/execution-desktop.webp"]')?.getAttribute('alt'))
			.toContain('Residência Rua das Acácias');
		expect(dialog?.querySelector('img[src="/images/check-tick/execution-mobile.webp"]')?.getAttribute('alt'))
			.toContain('390px');
		expect(dialog?.querySelector('img[src="/images/check-tick/dashboard-mobile.webp"]')?.getAttribute('alt'))
			.toContain('Continue de onde parou');
		expect(dialog?.querySelector('img[src="/images/check-tick/report-detail-desktop.webp"]')?.getAttribute('alt'))
			.toContain('Toyota Corolla XEi 2.0');
		expect(dialog?.querySelector('a[href="https://check-tick.vercel.app"]')).toBeTruthy();
		expect(dialog?.querySelector('a[href="https://check-tick.vercel.app/guide"]')).toBeTruthy();
		dialog?.querySelector<HTMLButtonElement>('.detail-close')?.click();
	});

	it('localizes Check & Tick modal headings and alt texts in English', async () => {
		component.i18n.setFromUrl('/en');
		fixture.detectChanges();
		fixture.nativeElement.querySelector('.checktick-button').click();
		await fixture.whenStable();
		fixture.detectChanges();
		const dialog = document.querySelector('mat-dialog-container');
		expect(dialog?.textContent).toContain('Versioned template library');
		expect(dialog?.querySelector('img[src="/images/check-tick/templates-preview-desktop.webp"]')?.getAttribute('alt'))
			.toContain('Two-level collapsible template preview modal');
		expect(dialog?.querySelector('img[src="/images/check-tick/report-detail-desktop.webp"]')?.getAttribute('alt'))
			.toContain('immutable v1 PDF');
		dialog?.querySelector<HTMLButtonElement>('.detail-close')?.click();
	});
});
