import { Component } from '@angular/core';
import { Header } from '../shared/components/header/header';
import { RouterModule } from '@angular/router';
import { Footer } from '../shared/components/footer/footer';

@Component({
  selector: 'app-activities',
  imports: [Header,Footer,RouterModule],
  templateUrl: './activities.html',
  styleUrl: './activities.css'
})
export class Activities {

}
