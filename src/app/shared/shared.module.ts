import { NgModule } from "@angular/core";
import { ButtonComponent } from "./components/button/button.component";
import { InputComponent } from "./components/input/input.component";
import { SelectComponent } from "./components/select/select.component";
import { BrowserModule } from "@angular/platform-browser";
import { LoadingComponent } from "./components/loading/loading.component";
import { ModalComponent } from "./components/modal/modal.component";

@NgModule({
  declarations: [
    ButtonComponent,
    InputComponent,
    SelectComponent,
    LoadingComponent,
    ModalComponent
  ],
  imports: [
    BrowserModule
  ],
  exports: [
    ButtonComponent,
    InputComponent,
    SelectComponent,
    LoadingComponent,
    ModalComponent
  ],
})
export class SharedModule { }