package com.veterinaria.clinica_api.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.veterinaria.clinica_api.model.Mascota;
import com.veterinaria.clinica_api.service.MascotaService;

@RestController // Indica que esto es una API REST
@RequestMapping("/api/mascotas") // URL base para este controlador
@CrossOrigin(origins = "http://localhost:4200") // Permite que Angular (puerto 4200) se conecte a esta API
public class MascotaController {

    @Autowired // Inyección de dependencias: Spring trae el servicio MascotaService
    private MascotaService mascotaService;

    @GetMapping // Responde a peticiones GET
    public List<Mascota> listar() {
        return mascotaService.listarTodas();
    }

    @PostMapping // Responde a peticiones POST
    public Mascota guardar(@RequestBody Mascota mascota) {
        return mascotaService.guardar(mascota);
    }

    @DeleteMapping("/{id}") // Responde a peticiones DELETE
    public void eliminar(@PathVariable Long id) { // @PathVariable = Toma el ID de la URL
        mascotaService.eliminar(id); // Elimina la mascota con el ID proporcionado
    }
}
