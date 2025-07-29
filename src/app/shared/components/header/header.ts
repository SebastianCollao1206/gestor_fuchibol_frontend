import { Component, HostListener } from '@angular/core';
import { Router, RouterModule } from '@angular/router'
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
}
