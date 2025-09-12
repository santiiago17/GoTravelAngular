import { Component } from '@angular/core';
import { Header } from '../shared/components/header/header';
import { RouterModule } from '@angular/router';
import { Footer } from '../shared/components/footer/footer';
import { ReserveButton } from '../shared/components/reserve-button/reserve-button';

@Component({
  selector: 'app-hotels',
  imports: [Header, Footer, ReserveButton, RouterModule],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css'
})
export class Hotels {
  hotel1 = {
    name: 'Hotel Playa Azul',
    location: 'Cartagena, Colombia',
    price: '$120 USD',
    image: 'assets/blue_beach_hotel.jpg'
  }

  hotel2 = {
    name: 'Eco Lodge Montaña',
    location: 'Medellín, Colombia',
    price: '$90 USD',
    image: 'assets/hotel_eco_lodge.jpg'
  }

  hotel3 = {
    name: 'City Hotel Premium',
    location: 'Bogotá, Colombia',
    price: '$150 USD',
    image: 'assets/city_hotel_premium.jpg'
  }

  hotel4 = {
    name: 'Hotel Transilvania',
    location: 'Transilvania, Colombia',
    price: '$200 USD',
    image: 'assets/hotel_transilvania.jpg'
  }
}
