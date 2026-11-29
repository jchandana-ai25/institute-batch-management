package com.institute.backend.service;

import com.institute.backend.entity.Batch;
import com.institute.backend.entity.Course;
import com.institute.backend.entity.Trainer;
import com.institute.backend.exception.BusinessRuleException;
import com.institute.backend.exception.ResourceNotFoundException;
import com.institute.backend.repository.BatchRepository;
import org.springframework.stereotype.Service;
import com.institute.backend.repository.EnrolmentRepository;
import java.util.List;

@Service
public class BatchService {

    private final BatchRepository repo;
    private final CourseService courseService;
    private final TrainerService trainerService;
    private final EnrolmentRepository enrolmentRepo;

    public BatchService(BatchRepository repo, CourseService courseService,
                        TrainerService trainerService, EnrolmentRepository enrolmentRepo) {
        this.repo = repo;
        this.courseService = courseService;
        this.trainerService = trainerService;
        this.enrolmentRepo = enrolmentRepo;
    }

    public List<Batch> getAll(String q) {
        if (q == null || q.isBlank()) return repo.findAll();
        return repo.findByBatchCodeContainingIgnoreCase(q);
    }

    public Batch getById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Batch not found with id " + id));
    }

    public Batch create(Batch b) {
        if (repo.existsByBatchCode(b.getBatchCode()))
            throw new BusinessRuleException("Batch code already exists: " + b.getBatchCode());
        attachAndValidate(b);
        b.setBatchId(null);
        return repo.save(b);
    }

    public Batch update(Integer id, Batch b) {
        Batch existing = getById(id);
        if (!existing.getBatchCode().equals(b.getBatchCode())
                && repo.existsByBatchCode(b.getBatchCode()))
            throw new BusinessRuleException("Batch code already exists: " + b.getBatchCode());
        attachAndValidate(b);

        existing.setBatchCode(b.getBatchCode());
        existing.setCourse(b.getCourse());
        existing.setTrainer(b.getTrainer());
        existing.setStartDate(b.getStartDate());
        existing.setEndDate(b.getEndDate());
        existing.setMode(b.getMode());
        existing.setCapacity(b.getCapacity());
        existing.setStatus(b.getStatus());
        return repo.save(existing);
    }

    public void delete(Integer id) {
        Batch b = getById(id);
        if (enrolmentRepo.existsByBatchBatchId(id)) {
            b.setStatus("Cancelled");        // has enrolments: cancel instead of deleting
            repo.save(b);
        } else {
            repo.delete(b);
        }
    }

    // Loads the real Course and Trainer from the database and checks the rules.
    private void attachAndValidate(Batch b) {
        if (b.getCourse() == null || b.getCourse().getCourseId() == null)
            throw new BusinessRuleException("Course id is required");
        if (b.getTrainer() == null || b.getTrainer().getTrainerId() == null)
            throw new BusinessRuleException("Trainer id is required");

        Course course = courseService.getById(b.getCourse().getCourseId());
        Trainer trainer = trainerService.getById(b.getTrainer().getTrainerId());

        if (!course.isActive())
            throw new BusinessRuleException("Course is inactive and cannot be scheduled");
        if (!trainer.isActive())
            throw new BusinessRuleException("Trainer is inactive and cannot be allocated");
        if (b.getEndDate().isBefore(b.getStartDate()))
            throw new BusinessRuleException("End date cannot be before start date");

        b.setCourse(course);
        b.setTrainer(trainer);
    }
}