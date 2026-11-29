package com.institute.backend.controller;

import com.institute.backend.entity.Batch;
import com.institute.backend.entity.Enrolment;
import com.institute.backend.service.BatchService;
import com.institute.backend.service.EnrolmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/batches")
@CrossOrigin(origins = "http://localhost:4200")
public class BatchController {

    private final BatchService service;
    private final EnrolmentService enrolmentService;

    public BatchController(BatchService service, EnrolmentService enrolmentService) {
        this.service = service;
        this.enrolmentService = enrolmentService;
    }

    @GetMapping
    public List<Batch> getAll(@RequestParam(required = false) String q) {
        return service.getAll(q);
    }

    @GetMapping("/{id}")
    public Batch getById(@PathVariable Integer id) {
        return service.getById(id);
    }

    @GetMapping("/{id}/roster")
    public List<Enrolment> roster(@PathVariable Integer id) {
        return enrolmentService.getRoster(id);
    }

    @GetMapping("/{id}/summary")
    public Map<String, Object> summary(@PathVariable Integer id) {
        return enrolmentService.getBatchSummary(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Batch create(@Valid @RequestBody Batch batch) {
        return service.create(batch);
    }

    @PutMapping("/{id}")
    public Batch update(@PathVariable Integer id, @Valid @RequestBody Batch batch) {
        return service.update(id, batch);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer id) {
        service.delete(id);
    }
}