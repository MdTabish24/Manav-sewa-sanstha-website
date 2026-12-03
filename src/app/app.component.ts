import { isPlatformBrowser } from '@angular/common';
import { Component, HostListener, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  currentYear = new Date().getFullYear();
  isMenuOpen = false;
  isNavbarScrolled = false;
  scrollProgress = 0;
  showBackToTop = false;

  private counterElements = new WeakSet<HTMLElement>();
  private observer?: IntersectionObserver;
  private readonly isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    private readonly router: Router
  ) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      this.router.events
        .pipe(
          filter((event): event is NavigationEnd => event instanceof NavigationEnd),
          takeUntilDestroyed()
        )
        .subscribe(() => {
          this.closeMenu();
          window.setTimeout(() => this.initializeScrollAnimations(), 0);
        });
    }
  }

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    this.handleScrollState();
    window.setTimeout(() => this.initializeScrollAnimations(), 0);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.isBrowser) {
      return;
    }

    this.handleScrollState();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : 'auto';
  }

  closeMenu(): void {
    this.isMenuOpen = false;

    if (this.isBrowser) {
      document.body.style.overflow = 'auto';
    }
  }

  scrollToTop(): void {
    if (!this.isBrowser) {
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  private handleScrollState(): void {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    this.updateParallax();
    this.isNavbarScrolled = scrollTop > 50;
    this.showBackToTop = scrollTop > 500;
    this.scrollProgress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  }

  private initializeScrollAnimations(): void {
    if (!this.isBrowser) {
      return;
    }

    this.observer?.disconnect();
    this.prepareReveal();

    const selector = [
      '.rv',
      '.animate-on-scroll',
      '.animate-slide-left',
      '.animate-slide-right',
      '.animate-scale',
      '.stagger-animation',
      '[data-target]'
    ].join(', ');

    const elements = document.querySelectorAll<HTMLElement>(selector);
    if (elements.length === 0) {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const element = entry.target as HTMLElement;
          element.classList.add('animated');

          if (element.dataset['target'] && !this.counterElements.has(element)) {
            this.counterElements.add(element);
            this.animateCounter(element);
          }

          this.observer?.unobserve(element);
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    elements.forEach((element) => this.observer?.observe(element));
  }

  private readonly revealMap: Array<[string, string]> = [
    ['.story-img', 'rv-left'], ['.story-copy', 'rv-right'], ['.ab-story-text', 'rv-left'], ['.ab-timeline li', 'rv-right'],
    ['.pr-panel', 'rv-right'], ['.pr-tabs', 'rv-left'],
    ['.block-head', 'rv'], ['.sec-title', 'rv'], ['.sec-sub', 'rv'], ['.tile', 'rv-zoom'], ['.numbers-row > div', 'rv'],
    ['.video-row figure', 'rv'], ['.partner-row img', 'rv'], ['.help-grid > div', 'rv'], ['.row', 'rv'], ['.pillar', 'rv'],
    ['.im-story', 'rv'], ['.loc', 'rv'], ['.ct-card', 'rv'], ['.dn-card', 'rv'], ['.ab-facts-row > div', 'rv'],
    ['.ab-trust > *', 'rv'], ['.pr-steps li', 'rv'], ['.cta-band .wrap > *', 'rv'], ['.dn-form', 'rv'], ['.ct-form', 'rv']
  ];

  private prepareReveal(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    for (const [selector, cls] of this.revealMap) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        if (el.classList.contains('rv')) {
          return;
        }
        el.classList.add('rv', cls);
        el.style.transitionDelay = `${(i % 4) * 90}ms`;
      });
    }

    document.querySelectorAll<HTMLElement>('.story-img img, .band-photo, .tile img').forEach((el) => {
      el.dataset['parallax'] = '1';
    });
    this.updateParallax();
  }

  private updateParallax(): void {
    if (!this.isBrowser || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const box = (el.parentElement ?? el).getBoundingClientRect();
      if (box.bottom < -100 || box.top > vh + 100) {
        return;
      }
      const offset = (box.top + box.height / 2 - vh / 2) * -0.07;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)`;
    });
  }

  private animateCounter(element: HTMLElement): void {
    const target = Number(element.dataset['target'] ?? '0');
    const suffix = element.dataset['suffix'] ?? '';
    const duration = 1400;
    const start = performance.now();

    const update = (timestamp: number) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      const value = Math.round(target * progress);
      element.textContent = `${value.toLocaleString('en-IN')}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  }
}
