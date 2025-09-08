import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Destinations } from './destinations/destinations';
import { Hotels } from './hotels/hotels';
import { Activities } from './activities/activities';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path: '',component: Home},
    {path: 'destinos',component: Destinations},
    {path: 'hoteles',component: Hotels},
    {path: 'actividades',component: Activities},
    {path: 'contacto',component: Contact}
];
