package com.institute.backend.controller;

import com.institute.backend.entity.Enrolment;
import com.institute.backend.service.EnrolmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/enrolments")
@CrossOrigin(origins = "http://localhost:4200")
public class EnrolmentController {

    private final EnrolmentService service;

    public EnrolmentController(EnrolmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Enrolment> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Enrolment getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Enrolment create(@Valid @RequestBody Enrolment enrolment) {
        return service.create(enrolment);
    }

    @PutMapping("/{id}")
    public Enrolment update(@PathVariable Integer id, @Valid @RequestBody Enrolment enrolment) {
        return service.update(id, enrolment);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void withdraw(@PathVariable Integer id) {
        service.withdraw(id);
    }
}