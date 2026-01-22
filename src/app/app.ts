import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { RouterOutlet } from '@angular/router'; 
import { NavComponent } from './components/nav-component/nav-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ RouterOutlet, NavComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'workcango';
}