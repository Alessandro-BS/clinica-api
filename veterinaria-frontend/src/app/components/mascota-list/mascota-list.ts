import { MascotaService } from './../../services/mascota.service';
import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota } from '../../models/mascota';

@Component({
  selector: 'app-mascota-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mascota-list.html',
  styleUrl: './mascota-list.css',
})

export class MascotaList implements OnInit {
  mascotas = signal<Mascota[]>([]); // lista de mascotas 

  constructor(private mascotaService: MascotaService) {} // inyeccion de dependencias
  
  ngOnInit(): void {
    this.obtenerMascotas();
  }

  // Método para obtener las mascotas
  obtenerMascotas() {
    this.mascotaService.getMascotas().subscribe({
      next: (data) => {
        this.mascotas.set(data);
        console.log("Datos asignados: ", this.mascotas());
      },
      error: (e) => console.error("Error al traer datos", e)
    });
  }

  // Método para eliminar una mascota
  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar esta mascota?')) {
      this.mascotaService.eliminarMascota(id).subscribe({
        next: () => {
          this.mascotas.set(this.mascotas().filter(m => m.id !== id));
        },
        error: (e) => console.error(e)
      });
    }
  }
}
