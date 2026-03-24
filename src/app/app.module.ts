import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import { ExamplesPage } from './pages/examples/examples.page';
import { NgIconsModule, provideNgIconsConfig } from '@ng-icons/core';
import { ionExitOutline, ionPersonCircleOutline } from '@ng-icons/ionicons';

@NgModule({
  declarations: [
    AppComponent,
    ExamplesPage
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    NgIconsModule.withIcons({
      ionPersonCircleOutline,
      ionExitOutline
    })
  ],
  providers: [
    provideNgIconsConfig({
      size: '24px',
      color: 'var(--app-color-dark)'
    })
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
