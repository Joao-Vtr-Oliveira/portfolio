import {
	Component,
	DestroyRef,
	ElementRef,
	afterNextRender,
	inject,
	input,
	signal,
	viewChild,
} from '@angular/core';

@Component({
	selector: 'app-showcase-video',
	standalone: true,
	template: `
		<figure class="sv-figure" [class.sv-mobile]="variant() === 'mobile'">
			<div class="sv-media">
				<video
					#videoEl
					muted
					loop
					playsinline
					preload="none"
					[poster]="posterSrc()"
					[width]="width()"
					[height]="height()"
					[attr.aria-label]="ariaLabel()"
				>
					<source [src]="webmSrc()" type="video/webm" />
					<source [src]="mp4Src()" type="video/mp4" />
				</video>
			</div>
			<figcaption class="sv-caption">
				<div class="sv-copy">
					<span>{{ caption() }}</span>
					@if (reducedMotion()) {
						<small class="sv-note">{{ reducedMotionLabel() }}</small>
					}
				</div>
				<button
					type="button"
					class="sv-control"
					[attr.aria-pressed]="isPlaying()"
					[attr.aria-label]="(isPlaying() ? pauseLabel() : playLabel()) + ': ' + ariaLabel()"
					(click)="toggle()"
				>
					{{ isPlaying() ? pauseLabel() : playLabel() }}
				</button>
			</figcaption>
		</figure>
	`,
	styles: `
		:host { display: block; min-width: 0; }
		.sv-figure { margin: 0; min-width: 0; }
		.sv-mobile { max-width: 300px; }
		.sv-media { overflow: hidden; border: 1px solid var(--line-2); border-radius: var(--r-sm); background: var(--ink); }
		video { display: block; width: 100%; height: auto; }
		.sv-caption { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: .6rem .9rem; margin-top: .6rem; color: var(--muted); font-family: var(--font-mono); font-size: .72rem; letter-spacing: .04em; }
		.sv-copy { display: grid; gap: .25rem; min-width: 0; flex: 1 1 12rem; }
		.sv-note { color: var(--bone-2); font-size: .66rem; letter-spacing: .02em; }
		.sv-control { flex: none; min-height: 34px; padding: .35rem .8rem; border: 1px solid var(--line-2); border-radius: 999px; background: var(--glass); color: var(--bone); font-family: var(--font-mono); font-size: .68rem; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; cursor: pointer; transition: background-color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease); }
		.sv-control:hover { background: var(--ember); border-color: var(--ember); color: var(--ink); }
		.sv-control:focus-visible { outline: 2px solid var(--ember); outline-offset: 2px; }
	`,
})
export class ShowcaseVideo {
	private readonly destroyRef = inject(DestroyRef);

	readonly webmSrc = input.required<string>();
	readonly mp4Src = input.required<string>();
	readonly posterSrc = input.required<string>();
	readonly width = input.required<number>();
	readonly height = input.required<number>();
	readonly variant = input<'wide' | 'mobile'>('wide');
	readonly caption = input.required<string>();
	readonly ariaLabel = input.required<string>();
	readonly playLabel = input.required<string>();
	readonly pauseLabel = input.required<string>();
	readonly reducedMotionLabel = input.required<string>();

	private readonly videoRef = viewChild<ElementRef<HTMLVideoElement>>('videoEl');

	readonly reducedMotion = signal(false);
	readonly isPlaying = signal(false);
	private userPaused = false;
	private visible = false;

	constructor() {
		afterNextRender(() => {
			this.setupMotionWatcher();
			this.setupVisibilityWatcher();
		});
	}

	toggle(): void {
		const video = this.videoRef()?.nativeElement;
		if (!video) return;

		if (!video.paused) {
			this.userPaused = true;
			video.pause();
			this.isPlaying.set(false);
			return;
		}

		this.userPaused = false;
		void this.tryPlay(video);
	}

	private setupMotionWatcher(): void {
		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		this.reducedMotion.set(mq.matches);
		const onChange = (event: MediaQueryListEvent): void => {
			this.reducedMotion.set(event.matches);
			this.syncPlayback();
		};
		mq.addEventListener?.('change', onChange);
		this.destroyRef.onDestroy(() => mq.removeEventListener?.('change', onChange));
	}

	private setupVisibilityWatcher(): void {
		const video = this.videoRef()?.nativeElement;
		if (!video || typeof IntersectionObserver === 'undefined') return;
		const observer = new IntersectionObserver(
			(entries) => {
				this.visible = entries.some((entry) => entry.isIntersecting);
				this.syncPlayback();
			},
			{ threshold: 0.25 },
		);
		observer.observe(video);
		this.destroyRef.onDestroy(() => observer.disconnect());
	}

	private syncPlayback(): void {
		const video = this.videoRef()?.nativeElement;
		if (!video) return;

		if (this.visible && !this.reducedMotion() && !this.userPaused) {
			void this.tryPlay(video);
		} else {
			video.pause();
			this.isPlaying.set(false);
		}
	}

	private async tryPlay(video: HTMLVideoElement): Promise<void> {
		try {
			await video.play();
			this.isPlaying.set(true);
		} catch {
			this.isPlaying.set(false);
		}
	}
}
