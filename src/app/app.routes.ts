import { Routes } from '@angular/router';
import { KnowusComponent } from './components/knowus/knowus';
import { MarketplaceComponent } from './components/marketplace/marketplace';

export const routes: Routes = [
    { path: '', redirectTo: 'marketplace', pathMatch: 'full' },
    { path: 'knowus', component: KnowusComponent },
    { path: 'marketplace', component: MarketplaceComponent },
    //{path: 'Componente3', component: Componente3} ..demas componentes
];
