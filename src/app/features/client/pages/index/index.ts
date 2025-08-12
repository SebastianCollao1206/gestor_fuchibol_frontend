import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FaqComponent } from '../../components/faq-component/faq-component';
import { CarruselComponent } from '../../components/carrusel-component/carrusel-component';

@Component({
  selector: 'app-index',
  imports: [RouterModule, CommonModule ,CarruselComponent ,FaqComponent],
  templateUrl: './index.html',
  styleUrl: './index.css'
})
export class Index {
  
}
