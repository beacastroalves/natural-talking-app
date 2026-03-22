import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { InputAttributes, InputType, InputValue } from "../input/input.component";

type ModalResults = string[];

export interface ModalInput {
  type: InputType;
  placeholder?: string;
  value?: InputValue;
  isHalf?: boolean;
  label?: string;
  attributes?: InputAttributes;
}

export interface ModalButton {
  text: string;
  role?: 'cancel' | 'destructive';
  handler?: (results: ModalResults) => void;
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
  private subjectOptions = new BehaviorSubject<ModalOptions | null>(null);
  private subjectResults = new BehaviorSubject<ModalResults>([]);

  options$ = this.subjectOptions.asObservable();

  results: ModalResults = [];

  present(options: ModalOptions) {
    const results: ModalResults = [];

    if (options.inputs) {
      options.inputs.forEach((input, index) => {
        results[index] = `${input.value ?? ''}`;
      });
    }

    this.results = results;

    this.subjectOptions.next(options);
  }

  dismiss() {
    this.subjectOptions.next(null);
    this.results = [];
  }
}