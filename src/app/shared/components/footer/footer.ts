import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  constructor(private router: Router) { }

  currentYear = new Date().getFullYear();
  
  redes = [
    { icon: 'fab fa-facebook-f', url: '#', color: 'hover:text-blue-500' },
    { icon: 'fab fa-instagram', url: '#', color: 'hover:text-pink-500' },
    { icon: 'fab fa-twitter', url: '#', color: 'hover:text-blue-400' },
    { icon: 'fab fa-youtube', url: '#', color: 'hover:text-red-500' }
  ];

  enlaces = {
    plataforma: [
      { texto: 'Buscar Torneos', url: '#' },
      { texto: 'Crear Torneo', url: '#' },
      { texto: 'FaQ', url: '#' },
      { texto: 'Inicio', url: '#' }
    ],
    soporte: [
      { texto: 'fut_control@gmail.com', url: '#' },
      { texto: '970-427-451', url: '#' },
     
    ],
    legal: [
      { texto: 'Términos de Servicio', url: '#' },
      { texto: 'Política de Privacidad', url: '#' },
      { texto: 'Cookies', url: '#' },
      { texto: 'Aviso Legal', url: '#' }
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
