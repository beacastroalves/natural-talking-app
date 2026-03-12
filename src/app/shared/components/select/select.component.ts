import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild
} from "@angular/core";

export interface SelectItem {
  id: string;
  text: string;
}

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss']
})
export class SelectComponent implements AfterViewInit {
  @ViewChild('selectRef') selectRef!: ElementRef<HTMLSelectElement>;
  @Input() items: SelectItem[] = [];
  @Input() selected: string = '';
  @Output() changed = new EventEmitter<string>();

  ngAfterViewInit(): void {
    this.selectRef.nativeElement.value = this.selected;
  }

  onSelectInput() {
    this.changed.emit(this.selectRef.nativeElement.value);
  }
}