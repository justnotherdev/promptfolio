import { Component, HostListener, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-website',
  templateUrl: './website.component.html',
  styleUrls: ['./website.component.scss']
})
export class WebsiteComponent implements OnInit, AfterViewInit, OnDestroy {
  scrolled = false;
  expandedRole: string | null = 'sde1';
  activeProject = 0;
  CHAR_DURATION = 1 / 20;
  TIMEOUT_DURATION = 0.75;
  EFFECT_COLOR = "#FFFFFF";

  public slides: { title: string; desc: string; image: string; repo?: string; site?: string; category: string }[] = [
    {
      title: "Promptfolio",
      category: "PERSONAL PROJECT",
      desc: "My personal corner of the internet, inspired by retro computing aesthetics.",
      image: "assets/images/promptfolio-preview.png",
      repo: "https://github.com/justnotherdev/promptfolio",
    },
    {
      title: "Jenkins Mobile Client",
      category: "MOBILE DEVELOPMENT",
      desc: "Responsive PWA for interacting with Jenkins CI/CD pipelines from any device.",
      image: "https://www.svgrepo.com/show/508699/landscape-placeholder.svg",
    },
    {
      title: "Arqueros del Mar",
      category: "FULL-STACK & AUTOMATION",
      desc: "Landing page for an archery sports club in Lima - bookings, classes, and community.",
      site: "https://arquerosdelmar.com.pe/",
      image: "assets/images/arqueros-del-mar.jpg",
    },
    {
      title: "PetPal",
      category: "MOBILE DEVELOPMENT",
      desc: "App that helps users find a pet or give one up for adoption. Features a Tinder-like interaction to streamline the adoption flow.",
      image: "https://www.svgrepo.com/show/508699/landscape-placeholder.svg",
    },
    {
      title: "Arqueros del Mar AI Assistant",
      category: "AI INTEGRATION",
      desc: "WhatsApp chatbot for Arqueros del Mar built with n8n and OpenAI - handles member queries, class info, and bookings via natural language.",
      image: "https://www.svgrepo.com/show/508699/landscape-placeholder.svg",
    },
  ];


  private navMenu: HTMLElement | null = null;
  private navLink: NodeListOf<HTMLElement> | null = null;
  private qualTabs: NodeListOf<HTMLElement> | null = null;

  ngOnInit(): void {
    this.navMenu = document.getElementById('nav-menu');
    this.navLink = document.querySelectorAll('.nav__link');
    this.qualTabs = document.querySelectorAll('.qualification__button');
  }

  ngAfterViewInit(): void {
    const decodes = document.querySelectorAll('.decode') as NodeListOf<HTMLInputElement>;
    decodes.forEach((d) => this.animate(d));
    if (this.avatarBtn?.nativeElement && (window as any).mountPixelAvatar) {
      this._destroyAvatar = (window as any).mountPixelAvatar(this.avatarBtn.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this._destroyAvatar?.();
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll($event: any) {
    if (window.scrollY >= 560) {
      this.scrolled = true;
    } else {
      this.scrolled = false;
    }
  }

  animating = false;
  direction: 'next' | 'prev' = 'next';
  swipeDx = 0;
  private swipeStartX = 0;
  private swipeStartY = 0;
  private swipeActive = false;
  private swipeAxis: 'x' | 'y' | null = null;
  @ViewChild('projTrack') projTrack!: ElementRef<HTMLDivElement>;
  @ViewChild('avatarBtn') avatarBtn!: ElementRef<HTMLButtonElement>;
  private _destroyAvatar?: () => void;

  onPointerDown(e: PointerEvent) {
    if (e.pointerType !== 'touch') return;
    this.swipeStartX = e.clientX;
    this.swipeStartY = e.clientY;
    this.swipeActive = true;
    this.swipeAxis = null;
    this.swipeDx = 0;
    this.projTrack.nativeElement.setPointerCapture(e.pointerId);
  }

  onPointerMove(e: PointerEvent) {
    if (!this.swipeActive || e.pointerType !== 'touch') return;
    const dx = e.clientX - this.swipeStartX;
    const dy = e.clientY - this.swipeStartY;

    if (!this.swipeAxis) {
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        this.swipeAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
      return;
    }

    if (this.swipeAxis === 'x') this.swipeDx = dx;
  }

  onPointerUp(e: PointerEvent) {
    if (!this.swipeActive || e.pointerType !== 'touch') return;
    const dx = e.clientX - this.swipeStartX;
    this.swipeActive = false;
    this.swipeDx = 0;

    if (this.swipeAxis === 'x' && Math.abs(dx) > 60) {
      dx < 0 ? this.nextProject() : this.prevProject();
    }
    this.swipeAxis = null;
  }

  getActiveCardStyle(): object {
    if (!this.swipeActive || this.swipeAxis !== 'x' || this.swipeDx === 0) return {};
    return { transform: `translateX(${this.swipeDx}px)`, transition: 'none' };
  }

  isMobile(): boolean {
    return window.innerWidth < 768;
  }

  getDeckStyle(i: number): object {
    if (!this.isMobile()) return {};
    const total = this.slides.length;
    const active = this.activeProject;
    const pos = (i - active + total) % total; // 0=top, 1=behind1, 2=behind2, ...

    if (pos === 0) {
      if (this.swipeActive && this.swipeAxis === 'x' && this.swipeDx !== 0) {
        const rotate = this.swipeDx * 0.05;
        return { transform: `translateX(${this.swipeDx}px) rotate(${rotate}deg)`, transition: 'none', zIndex: 5, opacity: 1 };
      }
      return { transform: 'translateX(0) rotate(0deg) scale(1)', zIndex: 5, opacity: 1 };
    }
    if (pos === 1) return { transform: 'translateX(8px) translateY(8px) scale(0.97)', zIndex: 4, opacity: 1 };
    if (pos === 2) return { transform: 'translateX(14px) translateY(14px) scale(0.94)', zIndex: 3, opacity: 1 };
    return { opacity: 0, zIndex: 0, pointerEvents: 'none' };
  }

  nextProject() {
    if (this.animating) return;
    this.animating = true;
    this.direction = 'next';
    this.activeProject = (this.activeProject + 1) % this.slides.length;
    setTimeout(() => this.animating = false, 400);
  }

  prevProject() {
    if (this.animating) return;
    this.animating = true;
    this.direction = 'prev';
    this.activeProject = (this.activeProject - 1 + this.slides.length) % this.slides.length;
    setTimeout(() => this.animating = false, 400);
  }

  getCardClass(i: number): object {
    const total = this.slides.length;
    const active = this.activeProject;
    const prev = (active - 1 + total) % total;
    const next = (active + 1) % total;
    return {
      'proj__card--active': i === active,
      'proj__card--prev':   i === prev,
      'proj__card--next':   i === next,
      'proj__card--hidden': i !== active && i !== prev && i !== next,
    };
  }

  toggleRole(role: string) {
    this.expandedRole = this.expandedRole === role ? null : role;
  }

  showSkill(event: any) {
    let skillTab: HTMLElement = event.currentTarget.parentElement;
    let skillTabClasses = skillTab.classList;

    if (skillTabClasses.contains("skills__open")) {
      skillTabClasses.replace("skills__open", "skills__close");
    } else {
      skillTabClasses.replace("skills__close", "skills__open");
    }
  }

  showMenu() {
    this.navMenu!!.classList.add('show-menu');
  }

  hideMenu() {
    this.navMenu!!.classList.remove('show-menu');
  }

  scrollToElement($element: HTMLElement): void {
    $element.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
    this.hideMenu()
  }

  openExternalUrl(url: string) {
    window.open(url, '_blank')
  }



  animate = (elem: any) => {
    elem.style.animation = "";

    let text = elem.textContent;

    elem.style.pointerEvents = "none";
    elem.style.animation = `colorChangeAnimation ${this.CHAR_DURATION * text.length + this.TIMEOUT_DURATION}s cubic-bezier(0.7, 0, 0.84, 0)`;
    elem.style.animationDelay = "0.1s"

    let newText = [];

    for (let i = 0; i < text.length; i++) {
      newText.push(this.randChar());
    }

    elem.textContent = newText.join("");

    let i = 0;
    let int = setInterval(() => {
      if (i >= text.length) {
        clearInterval(int);
      }


      let t: any = [];
      if (!elem.classList.contains("fromRight")) {
        for (let k = 0; k <= i; k++) {
          t.push(text[k]);
        }
        for (let k = i + 1; k < newText.length; k++) {
          t.push(this.randChar());
        }
      } else {
        let partIndex = text.length - 1 - i;
        for (let k = 0; k < partIndex; k++) {
          t.push(text[k]);
        }

      }
      let p = this.easeIn(i / text.length);
      let tim = setTimeout(() => {
        if (p == 1) {
          clearTimeout(tim);
          elem.style.color = this.EFFECT_COLOR;
          elem.style.pointerEvents = "auto";
        }
        let upText = t.join("");
        elem.textContent = upText;
      }, p * this.TIMEOUT_DURATION * 1000);
      i++;



    }, this.CHAR_DURATION * 1000);



  }

  randChar = () => {
    let str = "abcdefghijklmnopqrstuvwxyz1234567890!@#$^&*()_+-=;[]/~`";
    let c = str[Math.floor(Math.random() * str.length)];
    return Math.random() > 0.5 ? c : c.toUpperCase();
  }

  easeIn = (x: number) => {
    return x === 0 ? 0 : Math.pow(2, 10 * x - 10);
  }

}
