import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { InputType, InputValue } from "../input/input.component";

export interface ModalInput {
  type: InputType;
  placeholder?: string;
  value?: InputValue;
  isHalf?: boolean;
  label?: string;
}

export interface ModalButton {
  text: string;
  role?: 'cancel' | 'destructive';
  handler?: () => void;
}

interface ModalOptions {
  header: string;
  subHeader?: string;
  inputs?: ModalInput[];
  message?: string;
  buttons: (ModalButton | string)[];
}

@Injectable({ providedIn: 'root' })
export class ModalController {
  private subject = new BehaviorSubject<ModalOptions | null>(null);

  options$ = this.subject.asObservable();

  present(options: ModalOptions) {
    this.subject.next(options);
  }

  dismiss() {
    this.subject.next(null);
  }
}