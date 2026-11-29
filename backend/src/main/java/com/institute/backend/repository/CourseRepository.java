package com.institute.backend.repository;

import com.institute.backend.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Integer> {
    boolean existsByCourseCode(String courseCode);
    List<Course> findByTitleContainingIgnoreCase(String title);
    long countByActiveTrue();
}