package com.institute.backend.repository;

import com.institute.backend.entity.Enrolment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Collection;
import java.util.List;

public interface EnrolmentRepository extends JpaRepository<Enrolment, Integer> {
    boolean existsByStudentStudentIdAndBatchBatchIdAndStatusIn(
            Integer studentId, Integer batchId, Collection<String> statuses);
    long countByBatchBatchIdAndStatus(Integer batchId, String status);
    List<Enrolment> findByBatchBatchId(Integer batchId);
    boolean existsByBatchBatchId(Integer batchId);
    boolean existsByStudentStudentId(Integer studentId);
    long countByStatus(String status);
}