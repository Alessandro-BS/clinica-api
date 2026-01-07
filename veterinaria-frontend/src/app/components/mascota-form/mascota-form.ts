import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-mascota-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mascota-form.html',
  styleUrl: './mascota-form.css',
})
export class MascotaForm {
  // Definimos el grupo de controles y sus validaciones
  mascotaForm = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(2)]),
    especie: new FormControl('', Validators.required),
    raza: new FormControl('', Validators.required),
    edad: new FormControl('', [Validators.required, Validators.min(0)])
  });

  constructor(private mascotaService: MascotaService){} // Inyectamos el servicio
  // Método para enviar los datos
  enviarDatos(){
    if(this.mascotaForm.valid) {
      const nuevaMascota = this.mascotaForm.value as any; // Obtener los valores del formulario
      this.mascotaService.crearMascota(nuevaMascota).subscribe({
        next: (res) => {
          console.log("Mascota Guardada Exitosamente", res);
          this.mascotaForm.reset(); // Limpia el formulario
          window.location.reload(); // Recargar la página para verlo en la lista
        },
        error: (e) => console.error(e)
      });
    }
  }
}
