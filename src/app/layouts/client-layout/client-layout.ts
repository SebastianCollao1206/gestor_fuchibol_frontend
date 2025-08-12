import { Component } from '@angular/core';
//import { Header } from '../../shared/components/header/header';
//import { Footer } from '../../shared/components/footer/footer';
import { RouterOutlet } from '@angular/router';
import { HeaderClient } from '../../shared/components/header-client/header-client';
import { FooterClient } from '../../shared/components/footer-client/footer-client';

@Component({
  selector: 'app-client-layout',
  imports: [RouterOutlet, HeaderClient, FooterClient],
  templateUrl: './client-layout.html',
  styleUrl: './client-layout.css'
})
export class ClientLayout {

}
