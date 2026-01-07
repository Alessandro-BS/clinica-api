package com.veterinaria.clinica_api.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity // Indica que esta clase es una entidad JPA
@Data // Genera automáticamente los getters y setters
public class Mascota {
    @Id // Indica que es la clave primaria
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Genera valores automáticamente
    private Long id;

    private String nombre;
    private String especie; // Tipo de animal
    private String raza;
    private Integer edad;

}
