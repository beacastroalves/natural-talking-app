import { Component } from "@angular/core";
import { ModalButton, ModalController } from "./modal.controller";

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  options$ = this.modalCtrl.options$;

  constructor(private modalCtrl: ModalController) { }

  dismiss(button?: ModalButton) {
    if (button?.handler) {
      button.handler();
    }

    this.modalCtrl.dismiss();
  }

  getObjectOrNull(button: string | ModalButton): ModalButton | null {
    return typeof button === 'object' ? button : null;
  }
}