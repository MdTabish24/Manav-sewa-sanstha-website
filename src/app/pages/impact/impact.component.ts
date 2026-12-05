import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type ImpactCard = {
  icon: string;
  target: number;
  suffix: string;
  title: string;
  tags: string[];
};

type StoryCard = {
  video: string;
  icon: string;
  name: string;
  role: string;
  brief: string;
};

type MobileStory = {
  icon: string;
  title: string;
  description: string;
};

@Component({
  selector: 'app-impact',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.css'
})
export class ImpactComponent {
  readonly impactCards: ImpactCard[] = [
    {
      icon: 'fas fa-graduation-cap',
      target: 85,
      suffix: '%',
      title: 'Job Ready Rate',
      tags: ['Industry Ready', 'Certified Skills']
    },
    {
      icon: 'fas fa-female',
      target: 60,
      suffix: '%',
      title: 'Women Beneficiaries',
      tags: ['Economic Independence', 'Empowerment']
    },
    {
      icon: 'fas fa-map-marked-alt',
      target: 12,
      suffix: '+',
      title: 'Training Centers',
      tags: ['Pan India', 'Rural & Urban']
    }
  ];

  readonly storyCards: StoryCard[] = [
    {
      video: 'gulnaaz.mp4',
      icon: 'fas fa-laptop-code',
      name: 'Gulnaaz Ansari',
      role: 'Documentation Assistance',
      brief: '"From village to tech career - completed Documnetation training, now Documentation Assistant in Warehouse "'
    },
    {
      video: 'ziya.mp4',
      icon: 'fas fa-laptop-code',
      name: 'Ziya Parvez Alam Ansari',
      role: 'Warehouse Associate',
      brief: 'Turning roots into routes, completed Warehouse associate training, now working as a Warehouse operator'
    },
    {
      video: 'amrita.mp4',
      icon: 'fas fa-bolt',
      name: 'Amrita Devkarni',
      role: 'Micro Finance Loan Officer',
      brief: 'Small loans and financial guidance from micro finance helped childs create their own income stream - life is more secure now.'
    },
    {
      video: 'kajalmishra_testimonial.mp4',
      icon: 'fas fa-cut',
      name: 'Tasneem Momin',
      role: 'Hair Dresser & Beautician',
      brief: '"Beautician & mehndi training - now runs successful beauty parlor in community"'
    }
  ];

  readonly mobileStories: MobileStory[] = [
    {
      icon: 'fas fa-laptop-code',
      title: 'Alisha Ansari - IT Developer',
      description: 'From village to tech career - completed coding training, now Junior Software Developer'
    },
    {
      icon: 'fas fa-bolt',
      title: 'Kaif Momin - Electrician',
      description: 'Electrical training provided hands-on experience - now junior electrician with steady income'
    },
    {
      icon: 'fas fa-cut',
      title: 'Tasneem Momin - Hair Dresser & Beautician',
      description: 'Beautician & mehndi training - now runs successful beauty parlor in community'
    }
  ];
}
