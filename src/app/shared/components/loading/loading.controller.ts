import { Injectable } from "@angular/core"
import { BehaviorSubject } from "rxjs"

@Injectable({ providedIn: 'root' })
export class LoadingControler {

  private subject = new BehaviorSubject<boolean>(false);
  visibility$ = this.subject.asObservable();

  show() {
    this.subject.next(true);
  }

  hide() {
    this.subject.next(false);
  }
}
