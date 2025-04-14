import { Routes } from '@angular/router';
import { MapComponent } from "./map/map.component";

export const routes: Routes = [
  {path: '', redirectTo: 'Map', pathMatch: 'full'},
  {path: 'Map', component: MapComponent},
];
