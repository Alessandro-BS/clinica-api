import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MascotaList } from './components/mascota-list/mascota-list';
import { MascotaForm } from './components/mascota-form/mascota-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MascotaList, MascotaForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'veterinaria-frontend';
}
