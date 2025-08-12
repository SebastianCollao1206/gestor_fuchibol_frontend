import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaqComponent } from '../../components/faq-component/faq-component';

@Component({
  selector: 'app-faq',
  imports: [CommonModule, FaqComponent],
  templateUrl: './faq.html',
  styleUrl: './faq.css'
})
export class Faq {

}
