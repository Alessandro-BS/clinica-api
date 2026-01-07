import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MascotaList } from './components/mascota-list/mascota-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MascotaList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'veterinaria-frontend';
}
