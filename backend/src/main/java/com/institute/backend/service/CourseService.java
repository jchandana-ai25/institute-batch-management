package com.institute.backend.service;
import com.institute.backend.repository.BatchRepository;

import com.institute.backend.entity.Course;
import com.institute.backend.exception.BusinessRuleException;
import com.institute.backend.exception.ResourceNotFoundException;
import com.institute.backend.repository.CourseRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CourseService {

    private final CourseRepository repo;
    private final BatchRepository batchRepo;

    public CourseService(CourseRepository repo, BatchRepository batchRepo) {
        this.repo = repo;
        this.batchRepo = batchRepo;
    }

    public List<Course> getAll(String q) {
        if (q == null || q.isBlank()) return repo.findAll();
        return repo.findByTitleContainingIgnoreCase(q);
    }

    public Course getById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id " + id));
    }

    public Course create(Course c) {
        if (repo.existsByCourseCode(c.getCourseCode()))
            throw new BusinessRuleException("Course code already exists: " + c.getCourseCode());
        c.setCourseId(null);              // make sure it is treated as a new row
        return repo.save(c);
    }

    public Course update(Integer id, Course c) {
        Course existing = getById(id);
        if (!existing.getCourseCode().equals(c.getCourseCode())
                && repo.existsByCourseCode(c.getCourseCode()))
            throw new BusinessRuleException("Course code already exists: " + c.getCourseCode());

        existing.setCourseCode(c.getCourseCode());
        existing.setTitle(c.getTitle());
        existing.setCategory(c.getCategory());
        existing.setDurationHours(c.getDurationHours());
        existing.setFee(c.getFee());
        existing.setDescription(c.getDescription());
        existing.setActive(c.isActive());
        return repo.save(existing);
    }

    public void delete(Integer id) {
        Course c = getById(id);
        if (batchRepo.existsByCourseCourseId(id)) {
            c.setActive(false);          // has batches: deactivate instead of deleting
            repo.save(c);
        } else {
            repo.delete(c);
        }
    }
}