import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { MarketplaceComponent } from './components/marketplace/marketplace';
import { KnowusComponent } from './components/knowus/knowus';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'marketplace', component: MarketplaceComponent },
  { path: 'knowus', component: KnowusComponent }
];
