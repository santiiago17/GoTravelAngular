import { Component } from '@angular/core';
import { Header } from '../shared/components/header/header';
import { RouterModule } from '@angular/router';
import { Footer } from '../shared/components/footer/footer';

@Component({
  selector: 'app-destinations',
  imports: [Header, Footer],
  templateUrl: './destinations.html',
  styleUrl: './destinations.css'
})
export class Destinations {

}
