import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

type HeroSlide = {
  image: string;
  alt: string;
  title: string;
  subtitle: string;
};

type ImpactStat = {
  icon: string;
  value: string;
  label: string;
  description: string;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  openStatIndex: number | null = null;

  readonly slides: HeroSlide[] = [
    {
      image: 'h3.jpeg',
      alt: 'Skill Development Training',
      title: 'EMPOWER LIVES THROUGH SKILL DEVELOPMENT',
      subtitle: 'Transforming communities through vocational training and education'
    },
    {
      image: 'h5.jpeg',
      alt: 'Women Empowerment',
      title: 'WOMEN EMPOWERMENT PROGRAMS',
      subtitle: 'Creating opportunities for sustainable livelihoods'
    },
    {
      image: 'h11.jpeg',
      alt: 'IT Training',
      title: 'DIGITAL SKILLS TRAINING',
      subtitle: 'Bridging the digital divide through IT education'
    },
    {
      image: 'h7.jpeg',
      alt: 'Technical Training',
      title: 'TECHNICAL SKILLS DEVELOPMENT',
      subtitle: 'Industry-ready training for better employment'
    },
    {
      image: 'h6.jpeg',
      alt: 'Community Support',
      title: 'COMMUNITY DEVELOPMENT',
      subtitle: 'Building stronger communities together'
    },
    {
      image: 'h2.jpg',
      alt: 'Healthcare Initiative',
      title: 'HEALTHCARE INITIATIVES',
      subtitle: 'Ensuring health and wellness for all'
    },
    {
      image: 'h1.jpeg',
      alt: 'Youth Programs',
      title: 'YOUTH ENTREPRENEURSHIP',
      subtitle: 'Fostering innovation and self-employment'
    }
  ];

  readonly impactStats: ImpactStat[] = [
    {
      icon: 'fas fa-laptop-code',
      value: '4,000+',
      label: 'IT & Digital Skills',
      description: 'Students trained in IT-ITES, Web Development & Digital Marketing'
    },
    {
      icon: 'fas fa-tools',
      value: '3,500+',
      label: 'Technical Trades',
      description: 'Individuals skilled in Technical trades & Automotive sectors'
    },
    {
      icon: 'fas fa-female',
      value: '2,500+',
      label: 'Women Empowerment',
      description: 'Women empowered through Beauty & Wellness training'
    },
    {
      icon: 'fas fa-briefcase',
      value: '3,000+',
      label: 'Job Placements',
      description: 'Successful job placements across various sectors'
    },
    {
      icon: 'fas fa-paint-brush',
      value: '1,500+',
      label: 'Creative Skills',
      description: 'Creative professionals trained in Fashion & Graphic Design'
    },
    {
      icon: 'fas fa-handshake',
      value: '500+',
      label: 'Entrepreneurs',
      description: 'Entrepreneurs supported through business facilitation programs'
    }
  ];

  private autoSlideInterval?: number;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    if (this.autoSlideInterval) {
      window.clearInterval(this.autoSlideInterval);
    }
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  changeSlide(direction: number): void {
    if (direction === 1) {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    } else {
      this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
    }

    this.resetAutoSlide();
  }

  toggleStatsAccordion(index: number): void {
    this.openStatIndex = this.openStatIndex === index ? null : index;
  }

  private startAutoSlide(): void {
    this.autoSlideInterval = window.setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    }, 3000);
  }

  private resetAutoSlide(): void {
    if (this.autoSlideInterval) {
      window.clearInterval(this.autoSlideInterval);
    }

    this.startAutoSlide();
  }
}
