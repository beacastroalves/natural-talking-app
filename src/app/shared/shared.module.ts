import { NgModule } from "@angular/core";
import { ButtonComponent } from "./components/button/button.component";
import { InputComponent } from "./components/input/input.component";
import { JsonPipe } from "@angular/common";

@NgModule({
  declarations: [
    ButtonComponent,
    InputComponent
  ],
  imports: [
  ],
  exports: [
    ButtonComponent,
    InputComponent
  ],
})
export class SharedModule { }