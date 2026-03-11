import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // importo para hacer las peticiones

// import { AppRoutingModule } from './app-routing.module'; // viene por defencto en angular 13 pero lo comento por que no voy a usar rutas en este proyecto
import { AppComponent } from './app.component';
import { StockCardComponent } from './stock-card/stock-card.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';


@NgModule({
  declarations: [
    AppComponent,
    StockCardComponent,
    NavbarComponent,
    FooterComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
