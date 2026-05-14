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

    this.isNavbarScrolled = scrollTop > 50;
    this.showBackToTop = scrollTop > 500;
    this.scrollProgress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  }

  private initializeScrollAnimations(): void {
    if (!this.isBrowser) {
      return;
    }

    this.observer?.disconnect();

    const selector = [
      '.animate-on-scroll',
      '.animate-slide-left',
      '.animate-slide-right',
      '.animate-scale',
      '.stagger-animation',
      '.stat-number[data-target]'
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
