import { Component } from "@angular/core";
import { ModalButton, ModalController } from "./modal.controller";
import { InputValue } from "../input/input.component";

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  options$ = this.modalCtrl.options$;

  constructor(private modalCtrl: ModalController) { }

  onInputChanged(value: InputValue, index: number) {
    this.modalCtrl.results[index] = `${value}`;
  }

  dismiss(button?: ModalButton) {
    if (button?.handler) {
      button.handler(this.modalCtrl.results);
    }

    this.modalCtrl.dismiss();
  }

  getObjectOrNull(button: string | ModalButton): ModalButton | null {
    return typeof button === 'object' ? button : null;
  }
}