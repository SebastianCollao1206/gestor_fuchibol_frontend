import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Carrusel } from '../../components/carrusel/carrusel';
import { Faq } from '../../components/faq/faq';

@Component({
  selector: 'app-index',
  imports: [RouterModule, CommonModule, Carrusel, Faq],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class Index {
  
}
