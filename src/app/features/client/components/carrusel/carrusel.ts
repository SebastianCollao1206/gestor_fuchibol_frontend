import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { register } from 'swiper/element/bundle';

@Component({
  selector: 'app-carrusel',
  imports: [CommonModule],
  templateUrl: './carrusel.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './carrusel.css'
})
export class Carrusel{
   
  constructor() {
    register();
  }
}
