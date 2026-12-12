import { Component, Input } from '@angular/core';

export interface ProjectSlide {
  title: string;
  category: string;
  desc: string;
  image: string;
  repo?: string;
  site?: string;
}

@Component({
  standalone: false,
  selector: 'app-proj-card',
  templateUrl: './proj-card.component.html',
  styleUrls: ['./proj-card.component.scss'],
})
export class ProjCardComponent {
  @Input() slide!: ProjectSlide;

  openUrl(url: string) {
    window.open(url, '_blank');
  }
}
