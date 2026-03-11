import { Component } from '@angular/core';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
    // Estado y funcion para cambiar la visibilidad del boton contacto
    showContact: boolean = false;
    toggleContact(): void {
        this.showContact = !this.showContact;
    }
}
