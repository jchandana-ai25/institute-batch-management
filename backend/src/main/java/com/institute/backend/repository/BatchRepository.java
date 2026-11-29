package com.institute.backend.repository;

import com.institute.backend.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;


public interface BatchRepository extends JpaRepository<Batch, Integer> {
    boolean existsByBatchCode(String batchCode);
    boolean existsByCourseCourseId(Integer courseId);
    boolean existsByTrainerTrainerId(Integer trainerId);
    List<Batch> findByBatchCodeContainingIgnoreCase(String code);
    long countByStatus(String status);
    long countByStatusAndStartDateBefore(String status, LocalDate date);
    List<Batch> findTop5ByStatusAndStartDateGreaterThanEqualOrderByStartDateAsc(String status, LocalDate date);
}