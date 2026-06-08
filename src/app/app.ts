import { Component, OnInit, AfterViewInit, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit, AfterViewInit {
  menuOpen = false;
  activeSection = 'hero';
  scrolled = false;
  typedText = '';
  currentYear = new Date().getFullYear();
  private isBrowser: boolean;

  readonly roles = [
    'Java Developer',
    'Spring Boot Engineer',
    'Backend Developer',
    'Problem Solver',
    'Quick Learner'
  ];
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;

  readonly skills = [
    { name: 'Java', level: 85, color: '#f89820', icon: '☕' },
    { name: 'Spring Boot', level: 80, color: '#6db33f', icon: '🍃' },
    { name: 'REST APIs', level: 78, color: '#6c63ff', icon: '🔗' },
    { name: 'MySQL', level: 75, color: '#00758f', icon: '🗄️' },
    { name: 'JPA / Hibernate', level: 70, color: '#59666c', icon: '📦' },
    { name: 'HTML & CSS', level: 72, color: '#e34f26', icon: '🎨' },
    { name: 'JavaScript', level: 65, color: '#f7df1e', icon: '⚡' },
    { name: 'Bootstrap', level: 68, color: '#7952b3', icon: '🅱️' },
  ];

  readonly experiences = [
    {
      role: 'Data Science Intern',
      company: 'UPTEC Computer Consultancy Ltd.',
      duration: 'Sep 2025 – Nov 2025',
      desc: 'Completed hands-on internship training focused on Data Science using Python.',
      icon: '🧪',
      color: '#43e97b'
    },
    {
      role: 'Front End Development',
      company: 'DigitalNavik Pvt. Ltd.',
      duration: 'Nov 2024',
      desc: 'Completed dynamic web development training program covering modern front-end technologies.',
      icon: '💻',
      color: '#6c63ff'
    },
    {
      role: "Student's Induction Program",
      company: 'BIET Lucknow',
      duration: '2023 – 24',
      desc: 'Participated in foundational technical and professional induction workflow.',
      icon: '🎓',
      color: '#ff6584'
    }
  ];

  readonly project = {
    title: 'Hospital Management System',
    desc: 'An efficient desktop-based application to streamline healthcare operations, manage patient records, and optimize workflows.',
    longDesc: 'The system automates appointment scheduling, staff records, and billing cycles to minimize manual errors and eliminate data redundancy.',
    features: [
      'Patient registration & history tracking',
      'Doctor scheduling & calendar management',
      'Secure administrative controls',
      'Integrated audit system',
      'Billing & invoice automation'
    ],
    technologies: ['Java', 'Spring Boot', 'AWT (GUI)', 'MySQL', 'REST APIs'],
    icon: '🏥',
    color: '#43e97b'
  };

  readonly achievements = [
    { title: '5-Star Java', platform: 'HackerRank', desc: 'Achieved 5-Star rating in Java programming challenges', icon: '⭐', color: '#f7df1e' },
    { title: '1st Place', platform: 'BIET College', desc: 'Won 1st place in Carrom Tournament at BIET College, Lucknow', icon: '🏆', color: '#ffd700' }
  ];

  readonly education = [
    { degree: 'B.Tech (Information Technology)', institution: 'BIET Lucknow', year: 'Pursuing – 4th Year', grade: 'Ongoing', icon: '🎓' },
    { degree: 'Intermediate (12th)', institution: 'Up Board', year: '2022', grade: '50%', icon: '📚' },
    { degree: 'High School (10th)', institution: 'Up Board', year: '2020', grade: '65%', icon: '🏫' }
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.startTyping();
    }
  }

  ngAfterViewInit() {
    if (this.isBrowser) {
      this.observeSections();
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    if (this.isBrowser) {
      this.scrolled = window.scrollY > 60;
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  scrollTo(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.closeMenu();
  }

  private startTyping() {
    const type = () => {
      const current = this.roles[this.roleIndex];
      if (this.isDeleting) {
        this.typedText = current.substring(0, this.charIndex - 1);
        this.charIndex--;
      } else {
        this.typedText = current.substring(0, this.charIndex + 1);
        this.charIndex++;
      }

      let delay = this.isDeleting ? 60 : 110;

      if (!this.isDeleting && this.charIndex === current.length) {
        delay = 1800;
        this.isDeleting = true;
      } else if (this.isDeleting && this.charIndex === 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length;
        delay = 400;
      }
      setTimeout(type, delay);
    };
    setTimeout(type, 800);
  }

  private observeSections() {
    const sections = ['hero', 'about', 'skills', 'experience', 'project', 'achievements', 'contact'];
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) this.activeSection = e.target.id; });
      },
      { threshold: 0.4 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
}
