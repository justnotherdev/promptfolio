import { Component, Input } from '@angular/core';
import { ProjectSlide } from '../proj-card/proj-card.component';

@Component({
  standalone: false,
  selector: 'app-proj-card-mobile',
  templateUrl: './proj-card-mobile.component.html',
  styleUrls: ['./proj-card-mobile.component.scss'],
})
export class ProjCardMobileComponent {
  @Input() slide!: ProjectSlide;

  openUrl(url: string) {
    window.open(url, '_blank');
  }
}
