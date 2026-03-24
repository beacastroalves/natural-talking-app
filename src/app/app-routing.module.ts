import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ButtonComponent } from './shared/components/button/button.component';
import { ExamplesPage } from './pages/examples/examples.page';

const routes: Routes = [
  {
    path: 'foo',
    component: ButtonComponent
  },
  {
    path: 'examples',
    component: ExamplesPage
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
