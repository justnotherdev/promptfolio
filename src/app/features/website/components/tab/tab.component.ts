import { Component, Input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['./tab.component.scss']
})
export class TabComponent {
  @Input() title: string | undefined;
  @Input() icon: string | undefined;
  @Input() active = false;
}
