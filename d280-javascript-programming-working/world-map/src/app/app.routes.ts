// world-map/src/app/app.routes.ts
//added routes for part D
import { Routes } from '@angular/router';
import { MapComponent } from './map/map';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'map',
    pathMatch: 'full'
  },
  {
    path: 'map',
    component: MapComponent
  }
];
