package com.institute.backend.repository;

import com.institute.backend.entity.Trainer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TrainerRepository extends JpaRepository<Trainer, Integer> {
    boolean existsByTrainerCode(String trainerCode);
    boolean existsByEmail(String email);
    List<Trainer> findByFullNameContainingIgnoreCase(String name);
    long countByActiveTrue();
}