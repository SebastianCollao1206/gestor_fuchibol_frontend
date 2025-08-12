import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';

@Component({
  selector: 'app-carrusel-component',
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './carrusel-component.html',
  styleUrl: './carrusel-component.css'
})
export class CarruselComponent {
  constructor() {
    register();
  }
}
