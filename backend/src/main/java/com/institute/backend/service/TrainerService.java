package com.institute.backend.service;

import com.institute.backend.entity.Trainer;
import com.institute.backend.exception.BusinessRuleException;
import com.institute.backend.exception.ResourceNotFoundException;
import com.institute.backend.repository.BatchRepository;
import com.institute.backend.repository.TrainerRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TrainerService {

    private final TrainerRepository repo;
    private final BatchRepository batchRepo;

    public TrainerService(TrainerRepository repo, BatchRepository batchRepo) {
        this.repo = repo;
        this.batchRepo = batchRepo;
    }

    public List<Trainer> getAll(String q) {
        if (q == null || q.isBlank()) return repo.findAll();
        return repo.findByFullNameContainingIgnoreCase(q);
    }

    public Trainer getById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Trainer not found with id " + id));
    }

    public Trainer create(Trainer t) {
        if (repo.existsByTrainerCode(t.getTrainerCode()))
            throw new BusinessRuleException("Trainer code already exists: " + t.getTrainerCode());
        if (repo.existsByEmail(t.getEmail()))
            throw new BusinessRuleException("Email already exists: " + t.getEmail());
        t.setTrainerId(null);
        return repo.save(t);
    }

    public Trainer update(Integer id, Trainer t) {
        Trainer existing = getById(id);
        if (!existing.getTrainerCode().equals(t.getTrainerCode())
                && repo.existsByTrainerCode(t.getTrainerCode()))
            throw new BusinessRuleException("Trainer code already exists: " + t.getTrainerCode());
        if (!existing.getEmail().equals(t.getEmail()) && repo.existsByEmail(t.getEmail()))
            throw new BusinessRuleException("Email already exists: " + t.getEmail());

        existing.setTrainerCode(t.getTrainerCode());
        existing.setFullName(t.getFullName());
        existing.setEmail(t.getEmail());
        existing.setPhone(t.getPhone());
        existing.setExpertise(t.getExpertise());
        existing.setActive(t.isActive());
        return repo.save(existing);
    }

    public void delete(Integer id) {
        Trainer t = getById(id);
        if (batchRepo.existsByTrainerTrainerId(id)) {
            t.setActive(false);
            repo.save(t);
        } else {
            repo.delete(t);
        }
    }
}