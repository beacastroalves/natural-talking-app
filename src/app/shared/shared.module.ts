import { NgModule } from "@angular/core";
import { ButtonComponent } from "./components/button/button.component";
import { InputComponent } from "./components/input/input.component";
import { SelectComponent } from "./components/select/select.component";
import { BrowserModule } from "@angular/platform-browser";

@NgModule({
  declarations: [
    ButtonComponent,
    InputComponent,
    SelectComponent
  ],
  imports: [
    BrowserModule
  ],
  exports: [
    ButtonComponent,
    InputComponent,
    SelectComponent
  ],
})
export class SharedModule { }