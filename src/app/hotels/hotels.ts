import { Component, signal } from '@angular/core';
import { CurrencyPipe, CommonModule} from '@angular/common';
import { Header } from '../shared/components/header/header';
import { RouterModule } from '@angular/router';
import { Footer } from '../shared/components/footer/footer';
import { ReserveButton } from '../shared/components/reserve-button/reserve-button';

interface Hotel {
  name: string;
  location: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-hotels',
  imports: [Header, Footer, ReserveButton, RouterModule, CurrencyPipe, CommonModule],
  templateUrl: './hotels.html',
  styleUrl: './hotels.css'
})


export class Hotels {

  protected readonly hotels = signal<Hotel[]>([]);

  constructor() {
    this.loadHotels();
  }

  private loadHotels(): void {
    const hotelData: Hotel[] = [
      {
        name: 'Hotel Playa Azul',
        location: 'Cartagena, Colombia',
        price: 120000,
        image: 'assets/blue_beach_hotel.jpg'
      },
      {
        name: 'Eco Lodge Montaña',
        location: 'Medellín, Colombia',
        price: 90000,
        image: 'assets/hotel_eco_lodge.jpg'
      },
      {
        name: 'City Hotel Premium',
        location: 'Bogotá, Colombia',
        price: 150000,
        image: 'assets/city_hotel_premium.jpg'
      },
      {
        name: 'Hotel Transilvania',
        location: 'Transilvania, Colombia',
        price: 200000,
        image: 'assets/hotel_transilvania.jpg'
      }
    ];
    this.hotels.set(hotelData);
  }
}
