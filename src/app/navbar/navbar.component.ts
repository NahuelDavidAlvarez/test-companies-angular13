import { Component } from '@angular/core';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
    // modo oscuro empieza en false/ es decir la app levanta en modo light
    isDarkMode: boolean = false;

    // metodo para alternar modo claro y oscuro
    toggleDarkMode(): void {
        this.isDarkMode = !this.isDarkMode;
        // accedo al DOM para poner la clase en el body
        if (this.isDarkMode) {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    }
}
