import { Component, HostListener } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router'
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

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
  scrollToSection(sectionId: string, event: Event) {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      // Ajustar offset para compensar header fijo
      const offsetTop = element.offsetTop - 0; // 100px de margen
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }
}
