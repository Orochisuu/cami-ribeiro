import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nosotros',
  templateUrl: './nosotros.html',
  styleUrls: ['./nosotros.css']
})
export class Nosotros implements AfterViewInit {

  @ViewChild('sparkleContainer') sparkleContainer!: ElementRef<HTMLDivElement>;

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    const container = this.sparkleContainer.nativeElement;

    /* ---- Purpurina normal ---- */
    for (let i = 0; i < 50; i++) {
      const dot = document.createElement('span');
      dot.classList.add('dot');

      const size = 2 + Math.random() * 4;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;

      dot.style.left = Math.random() * 100 + '%';
      dot.style.top = Math.random() * 100 + '%';

      dot.style.backgroundColor =
        ['#ffffff', '#f8c0d6', '#d1a7f8'][Math.floor(Math.random() * 3)];

      dot.style.animationDuration = 2 + Math.random() * 3 + 's';
      dot.style.animationDelay = Math.random() * 4 + 's';

      container.appendChild(dot);
    }

    /* ---- Flashes brillantes ---- */
    for (let i = 0; i < 15; i++) {
      const flash = document.createElement('span');
      flash.classList.add('flash');

      const size = 12 + Math.random() * 20;
      flash.style.width = `${size}px`;
      flash.style.height = `${size}px`;

      flash.style.left = Math.random() * 100 + '%';
      flash.style.top = Math.random() * 100 + '%';

      flash.style.animationDuration = 6 + Math.random() * 6 + 's';
      flash.style.animationDelay = Math.random() * 8 + 's';

      container.appendChild(flash);
    }
  }

  goToContact(): void {
    this.router.navigate(['/contacto']);
  }
}
