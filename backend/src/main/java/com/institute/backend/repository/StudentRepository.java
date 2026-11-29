package com.institute.backend.repository;

import com.institute.backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    boolean existsByStudentCode(String studentCode);
    boolean existsByEmail(String email);
    List<Student> findByFullNameContainingIgnoreCase(String name);
    long countByStatus(String status);
}