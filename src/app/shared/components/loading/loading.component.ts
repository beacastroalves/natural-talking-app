import { Component } from "@angular/core";
import { LoadingController } from "./loading.controller";

@Component({
  selector: 'app-loading',
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss']
})
export class LoadingComponent {
  visibility$ = this.loadingCtrl.visibility$;

  constructor(private loadingCtrl: LoadingController) { }
}