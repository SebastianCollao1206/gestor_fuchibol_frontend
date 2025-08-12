import { Component, HostListener } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router'
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header-client',
  imports: [CommonModule, RouterModule],
  templateUrl: './header-client.html',
  styleUrl: './header-client.css'
})
export class HeaderClient {
  constructor(private router: Router) {}

  //PARA ADMIN
  // menuAbierto = false;
  
  // abrirMenu(){
  //   this.menuAbierto = !this.menuAbierto;
  // }
  // @HostListener('document:click', ['$event'])
  // cerrarMenuFuera(event: any) {
  //   if (!event.target.closest('.item')) {
  //     this.menuAbierto = false;
  //   }
  // }

  // Método para scroll a cualquier sección
  // scrollToSection(sectionId: string, event: Event) {
  //   event.preventDefault();
  //   const element = document.getElementById(sectionId);
  //   if (element) {
  //     const offsetTop = element.offsetTop - 0;
  //     window.scrollTo({
  //       top: offsetTop,
  //       behavior: 'smooth'
  //     });
  //   }
  // }

  getHeaderClass(): string {
    const route = this.router.url;
    if (route === '/' || route === '/index') {
      return '';
    }
    return 'dark:bg-zinc-900 border-b-2 border-zinc-600 relative';
  }
}
