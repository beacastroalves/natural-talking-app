import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from "@angular/core";

export type InputType = 'text' | 'password' | 'number' | 'datetime-local';
export type InputValue = string | number;
export type InputAttributes = { [key: string]: string | number };

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss']
})
export class InputComponent implements AfterViewInit {
  @ViewChild('inputRef') inputRef!: ElementRef<HTMLInputElement>;
  @Input() type: InputType = 'text';
  @Input() placeholder? = '';
  @Input() value?: InputValue = '';
  @Input() attributes?: InputAttributes = {};
  @Output() changed = new EventEmitter<InputValue>();

  ngAfterViewInit() {
    if (!this.attributes) {
      return;
    }

    Object.keys(this.attributes).forEach(key =>
      this.inputRef.nativeElement.setAttribute(key, `${this.attributes![key]}`)
    );
  }

  onInput() {
    this.changed.emit(this.inputRef.nativeElement.value);
  }
}