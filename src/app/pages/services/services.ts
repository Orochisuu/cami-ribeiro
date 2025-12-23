import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrls: ['./services.css']
})
export class Services implements AfterViewInit {
  @ViewChild('carousel') carouselRef!: ElementRef<HTMLDivElement>;
  @ViewChild('prevBtn') prevBtnRef!: ElementRef<HTMLButtonElement>;
  @ViewChild('nextBtn') nextBtnRef!: ElementRef<HTMLButtonElement>;

  private cardWidth = 0;

  ngAfterViewInit() {
    const carousel = this.carouselRef.nativeElement;
    const firstCard = carousel.querySelector('.service-card') as HTMLElement;

    if (firstCard) {
      this.cardWidth = firstCard.offsetWidth + 24; // ancho tarjeta + gap
    }

    this.prevBtnRef.nativeElement.addEventListener('click', () => {
      carousel.scrollBy({
        left: -this.cardWidth,
        behavior: 'smooth'
      });
    });

    this.nextBtnRef.nativeElement.addEventListener('click', () => {
      carousel.scrollBy({
        left: this.cardWidth,
        behavior: 'smooth'
      });
    });
  }
}
