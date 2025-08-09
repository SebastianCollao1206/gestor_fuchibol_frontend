import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BuscarTorneo } from '../../../../shared/components/buscar-torneo/buscar-torneo';

@Component({
  selector: 'app-torneo',
  imports: [BuscarTorneo ,RouterModule, CommonModule],
  templateUrl: './torneo.html',
  styleUrl: './torneo.css'
})
export class Torneo {

}
