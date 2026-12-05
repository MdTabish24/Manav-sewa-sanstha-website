import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type ProgramItem = {
  title: string;
  description: string;
};

type ReasonItem = {
  icon: string;
  title: string;
  description: string;
};

@Component({
  selector: 'app-programs',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './programs.component.html',
  styleUrl: './programs.component.css'
})
export class ProgramsComponent {
  selected = 0;

  readonly courses = [
    { icon: 'fas fa-laptop-code', title: 'IT & Digital Skills', items: ['Web Development', 'Digital Marketing', 'Mobile App Development', 'Social Media Marketing', 'Graphic Design'] },
    { icon: 'fas fa-tools', title: 'Technical Trades', items: ['Electrician', 'Fitter', 'Fabricator', 'Plumbing', 'Automobile & EV Mechanics', 'Field Technician'] },
    { icon: 'fas fa-spa', title: 'Beauty, Fashion & Craft', items: ['Beauty & Wellness', 'Beautician', 'Hair Dresser', 'Fashion Design', 'Sewing Machine Operator', 'Traditional Hand Embroidery', 'Pickle & Papad Making', 'Special Courses for Widows & Divorced Women'] },
    { icon: 'fas fa-briefcase', title: 'Business Skills', items: ['Documentation Assistant', 'Account Executive', 'Business Correspondence', 'Business Facilitator'] },
    { icon: 'fas fa-heart-pulse', title: 'Healthcare Support', items: ['General Duty Assistant', 'GDA Nursing', 'DMLT', 'Healthcare Worker roles', 'Fitness Training'] },
    { icon: 'fas fa-hotel', title: 'Hospitality', items: ['Hotel Management'] }
  ];

  select(i: number): void { this.selected = i; }

  readonly partnerImages = [
    '11.png', '12.png', '13.png', '14.png', '15.png', '16.png', '17.png', '18.png',
    '19.png', '20.png', '21.png', '22.png', '23.png', '24.png', '25.png', '26.png'
  ];

  readonly partnerRows = [
    ['11.png', '12.png', '13.png'],
    ['14.png', '15.png', '16.png'],
    ['17.png', '18.png', '19.png'],
    ['20.png', '21.png', '22.png'],
    ['23.png', '24.png', '25.png'],
    ['26.png']
  ];

  readonly programs: ProgramItem[] = [
    {
      title: 'PMKVY',
      description: 'NSDC-certified training in IT, healthcare, beauty, automotive & technical trades with placement support.'
    },
    {
      title: 'PM-DAKSH',
      description: 'Free skill development for SC/ST/OBC communities in mobile app development, digital marketing & healthcare support.'
    },
    {
      title: 'PMKUA',
      description: 'Skills in fashion design, social media marketing & embroidery for youth and women with NSDC certification.'
    },
    {
      title: 'Special PMKVY',
      description: 'Accelerated training in EV mechanics, beauty & wellness, digital skills & fitness training.'
    },
    {
      title: 'NULM',
      description: 'Urban skill development in beauty & wellness, IT services & technical support for disadvantaged populations.'
    },
    {
      title: 'DPC & State Initiatives',
      description: 'Regional training in plumbing, electrical work, fabricating & field technician roles.'
    },
    {
      title: 'CSR Initiatives',
      description: 'Corporate partnerships for digital marketing, mobile app development, hand embroidery & beauty training with detailed impact reporting.'
    }
  ];

  readonly reasons: ReasonItem[] = [
    {
      icon: 'fas fa-search',
      title: 'Community-Based Needs Assessment',
      description: 'Thorough community assessments to design programs that meet specific area needs, ensuring high relevance and immediate impact.'
    },
    {
      icon: 'fas fa-expand-arrows-alt',
      title: 'Scalable Program Design',
      description: 'Each initiative is crafted to be scalable and sustainable, allowing for regional expansion based on local demand and resources.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Collaborative Partnership with SSCs',
      description: 'Partnerships with SSCs ensure training aligns with industry standards and provides certifications that enhance job readiness.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Impact Measurement & Reporting',
      description: 'Detailed impact metrics and progress reports provided to CSR partners, ensuring transparency, accountability, and long-term impact.'
    }
  ];

}
