import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true, // 👈 ¡esto es clave!
  imports: [RouterLink], // 👈 necesario para que funcione routerLink en el HTML
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private router: Router) {}

  goToServices() {
    this.router.navigate(['/servicios']);
  }

  goToContact() {
    this.router.navigate(['/contacto']);
  }
}
