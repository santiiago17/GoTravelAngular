import { Component } from '@angular/core';
import { Header } from '../shared/components/header/header';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-activities',
  imports: [Header, RouterModule],
  templateUrl: './activities.html',
  styleUrl: './activities.css'
})
export class Activities {

}
