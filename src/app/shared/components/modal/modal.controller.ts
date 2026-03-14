import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

interface ModalOptions {
  header: string;
  message: string;
  buttons: string[];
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