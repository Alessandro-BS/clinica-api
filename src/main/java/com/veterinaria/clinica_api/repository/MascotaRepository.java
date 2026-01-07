package com.veterinaria.clinica_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.veterinaria.clinica_api.model.Mascota;

@Repository // Indica que esta clase es un repositorio
public interface MascotaRepository extends JpaRepository<Mascota, Long> {
    // Al extender JpaRepository, se implementan métodos CRUD.
    // save(), findAll(), findById(), deleteById(), etc.
}
