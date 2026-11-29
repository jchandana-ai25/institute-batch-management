package com.institute.backend.controller;

import com.institute.backend.entity.Trainer;
import com.institute.backend.service.TrainerService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/trainers")
@CrossOrigin(origins = "http://localhost:4200")
public class TrainerController {

    private final TrainerService service;

    public TrainerController(TrainerService service) {
        this.service = service;
    }

    @GetMapping
    public List<Trainer> getAll(@RequestParam(required = false) String q) {
        return service.getAll(q);
    }

    @GetMapping("/{id}")
    public Trainer getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Trainer create(@Valid @RequestBody Trainer trainer) {
        return service.create(trainer);
    }

    @PutMapping("/{id}")
    public Trainer update(@PathVariable Integer id, @Valid @RequestBody Trainer trainer) {
        return service.update(id, trainer);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}