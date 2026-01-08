package com.veterinaria.clinica_api.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.veterinaria.clinica_api.model.Mascota;
import com.veterinaria.clinica_api.repository.MascotaRepository;

@Service // Indica que esta clase es un servicio
public class MascotaService {

    @Autowired // Inyección de dependencias: Spring trae el repositorio MascotaRepository
    private MascotaRepository mascotaRepository;

    // Método para listar todas las mascotas
    public List<Mascota> listarTodas() {
        return mascotaRepository.findAll(); // findAll() = SELECT * FROM mascota
    }

    // Método para guardar una mascota
    public Mascota guardar(Mascota mascota) {
        return mascotaRepository.save(mascota); // save() = INSERT INTO mascota y/o UPDATE mascota
    }

    // Metodo para eliminar una mascota
    public void eliminar(Long id) {
        mascotaRepository.deleteById(id); // deleteById() = DELETE FROM mascota WHERE id = ?
    }
}
