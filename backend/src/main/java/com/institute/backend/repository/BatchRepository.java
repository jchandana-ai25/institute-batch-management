package com.institute.backend.repository;

import com.institute.backend.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BatchRepository extends JpaRepository<Batch, Integer> {
    boolean existsByBatchCode(String batchCode);
    boolean existsByCourseCourseId(Integer courseId);
    boolean existsByTrainerTrainerId(Integer trainerId);
    List<Batch> findByBatchCodeContainingIgnoreCase(String code);
}