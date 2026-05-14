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
  openProgramIndex: number | null = null;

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

  toggleProgramAccordion(index: number): void {
    this.openProgramIndex = this.openProgramIndex === index ? null : index;
  }
}
