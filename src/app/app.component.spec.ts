import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the organisation name and navigation links', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand b')?.textContent).toContain('Manav Seva Sanstha');
    expect(compiled.querySelectorAll('.main-nav a').length).toBe(6);
    expect(compiled.querySelector('.menu-toggle')).toBeTruthy();
  });

  it('should open and close the mobile navigation when the menu button is toggled', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const menuButton = fixture.nativeElement.querySelector('.menu-toggle') as HTMLButtonElement;
    const menu = fixture.nativeElement.querySelector('.main-nav') as HTMLElement;

    menuButton.click();
    fixture.detectChanges();
    expect(menu.classList.contains('open')).toBeTrue();
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');

    menuButton.click();
    fixture.detectChanges();
    expect(menu.classList.contains('open')).toBeFalse();
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
  });
});
