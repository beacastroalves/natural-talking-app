import { Injectable } from "@angular/core"
import { BehaviorSubject } from "rxjs"
import { ModalController } from "../modal/modal.controller";

@Injectable({ providedIn: 'root' })
export class LoadingController {

  private subject = new BehaviorSubject<boolean>(false);
  visibility$ = this.subject.asObservable();

  constructor(
    private modalCtrl: ModalController
  ) {}

  show() {
    this.subject.next(true);
  }

  hide() {
    this.subject.next(false);
  }

  error(error: Error) {
    this.hide();
    this.modalCtrl.present({
      header: 'Error',
      message: error.message,
      buttons: ['Ok']
    })
  }
}
