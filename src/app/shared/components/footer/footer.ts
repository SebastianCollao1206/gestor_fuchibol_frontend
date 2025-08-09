import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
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
      { texto: 'Mi Equipo', url: '#' },
      { texto: 'Estadísticas', url: '#' }
    ],
    soporte: [
      { texto: 'Centro de Ayuda', url: '#' },
      { texto: 'Contacto', url: '#' },
      { texto: 'Preguntas Frecuentes', url: '#faq' },
      { texto: 'Reportar Problema', url: '#' }
    ],
    legal: [
      { texto: 'Términos de Servicio', url: '#' },
      { texto: 'Política de Privacidad', url: '#' },
      { texto: 'Cookies', url: '#' },
      { texto: 'Aviso Legal', url: '#' }
    ]
  };
}
