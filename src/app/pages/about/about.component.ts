import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type TabItem = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

type Milestone = {
  year: string;
  title: string;
  description: string;
};

type ExpertiseItem = {
  icon: string;
  title: string;
  description: string;
};

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  activeTab = 'mission';
  openExpertiseIndex: number | null = null;

  readonly foundationTabs: TabItem[] = [
    {
      id: 'mission',
      icon: 'fas fa-bullseye',
      title: 'Our Mission',
      description: 'To empower marginalized communities through education and skill development initiatives, fostering entrepreneurship, and promoting women & youth empowerment and gender equality.'
    },
    {
      id: 'vision',
      icon: 'fas fa-eye',
      title: 'Our Vision',
      description: 'A world where every individual, regardless of their background, has equal access to opportunities, resources, and rights, and where communities thrive in harmony.'
    },
    {
      id: 'values',
      icon: 'fas fa-heart',
      title: 'Our Values',
      description: 'Integrity & Transparency, Inclusivity & Equality, Innovation & Excellence, Sustainability & Impact, Community Partnership'
    }
  ];

  readonly milestones: Milestone[] = [
    {
      year: '2014',
      title: 'Foundation',
      description: 'Established and registered under Maharashtra Public Trust Act 1950'
    },
    {
      year: '2016',
      title: 'NSDC Partnership',
      description: 'Official partner with NSDC, Skill India, and multiple Sector Skill Councils'
    },
    {
      year: '2018',
      title: 'ISO Certification',
      description: 'Achieved ISO 9001:2015 certification for quality management'
    },
    {
      year: '2024',
      title: '15,000+ Impact',
      description: 'Transformed over 15,000 lives with 3,000+ job placements'
    }
  ];

  readonly expertiseItems: ExpertiseItem[] = [
    {
      icon: 'fas fa-laptop-code',
      title: 'IT & Digital Skills',
      description: 'Web Development, Digital Marketing, Mobile App Development, Social Media Marketing, Graphic Design'
    },
    {
      icon: 'fas fa-tools',
      title: 'Technical Trades',
      description: 'Electrician, Fitter, Fabricator, Plumbing, Automobile & EV Mechanics, Field Technician'
    },
    {
      icon: 'fas fa-female',
      title: 'Women & youth Empowerment',
      description: 'Beauty & Wellness, Beautician, Hair Dresser, Fashion Design, Sewing Machine Operator, Traditional Hand Embroidery, Pickle & Papad Making, Special Courses for Widows & Divorced Women'
    },
    {
      icon: 'fas fa-briefcase',
      title: 'Business Skills',
      description: 'Documentation Assistant, Account Executive, Business Correspondence, Business Facilitator'
    },
    {
      icon: 'fas fa-heart',
      title: 'Healthcare Support',
      description: 'General Duty Assistant, GDA Nursing, DMLT, Healthcare Worker roles, Fitness Training, Hotel Management'
    },
    {
      icon: 'fas fa-graduation-cap',
      title: 'Education & Training',
      description: 'Teaching Training, Educational Awareness, Community Development Programs'
    }
  ];

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
  }

  toggleExpertiseAccordion(index: number): void {
    this.openExpertiseIndex = this.openExpertiseIndex === index ? null : index;
  }
}
