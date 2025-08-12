import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
//import { BuscarTorneo } from '../../../../shared/components/buscar-torneo/buscar-torneo';
import { BuscarTorneoComponent } from "../../../../shared/components/buscar-torneo-component/buscar-torneo-component";

@Component({
  selector: 'app-torneo',
  imports: [RouterModule, CommonModule, BuscarTorneoComponent],
  templateUrl: './torneo.html',
  styleUrl: './torneo.css'
})
export class Torneo {

}
