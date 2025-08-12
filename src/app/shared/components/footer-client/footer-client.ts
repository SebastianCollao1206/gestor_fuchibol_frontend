import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-footer-client',
  imports: [CommonModule, RouterModule],
  templateUrl: './footer-client.html',
  styleUrl: './footer-client.css'
})
export class FooterClient {
  constructor(private router: Router) { }

  currentYear = new Date().getFullYear();
  
  redes = [
    { icon: 'fab fa-facebook-f', url: '#', color: 'hover:text-blue-500' },
    { icon: 'fab fa-instagram', url: '#', color: 'hover:text-pink-500' },
    { icon: 'fab fa-twitter', url: '#', color: 'hover:text-blue-400' },
    { icon: 'fab fa-youtube', url: '#', color: 'hover:text-red-500' }
  ];

  enlaces = {
    secciones: [
      { texto: 'Buscar Torneos', url: '/buscar-torneo' },
      { texto: 'Crear Torneo', url: '/login' },
      { texto: 'FaQ', url: '/faq' },
      { texto: 'Inicio', url: '/index' }
    ],
    contacto: [
      { texto: 'fut_control@gmail.com', url: '#' },
      { texto: '970-427-451', url: '#' },
    ]
  };

  getFooterClass(): string {
    const route = this.router.url;
    if (route === '/' || route === '/index') {
      return '';
    }
    return 'border-t-2 border-zinc-600';
  }
}
