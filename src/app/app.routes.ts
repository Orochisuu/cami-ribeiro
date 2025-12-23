import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { Nosotros} from './pages/nosotros/nosotros';
import { Contact } from './pages/Contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'servicios', component: Services },
  { path: 'nosotros', component: Nosotros },
  { path: 'contacto', component: Contact},
  { path: '**', redirectTo: '' }
];
