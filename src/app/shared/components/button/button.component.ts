import { Component, Input } from "@angular/core";

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})

export class ButtonComponent {
  @Input() fill: 'solid' | 'outline' | 'clear' = 'solid';
  @Input() color: 'primary' | 'danger' = 'primary';
  @Input() disabled = false;
  @Input() expand: 'block' | 'none' = 'none';
}