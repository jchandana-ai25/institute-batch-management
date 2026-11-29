package com.institute.backend.service;

import com.institute.backend.entity.Student;
import com.institute.backend.exception.BusinessRuleException;
import com.institute.backend.exception.ResourceNotFoundException;
import com.institute.backend.repository.EnrolmentRepository;
import com.institute.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository repo;
    private final EnrolmentRepository enrolmentRepo;

    public StudentService(StudentRepository repo, EnrolmentRepository enrolmentRepo) {
        this.repo = repo;
        this.enrolmentRepo = enrolmentRepo;
    }

    public List<Student> getAll(String q) {
        if (q == null || q.isBlank()) return repo.findAll();
        return repo.findByFullNameContainingIgnoreCase(q);
    }

    public Student getById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id " + id));
    }

    public Student create(Student s) {
        if (repo.existsByStudentCode(s.getStudentCode()))
            throw new BusinessRuleException("Student code already exists: " + s.getStudentCode());
        if (repo.existsByEmail(s.getEmail()))
            throw new BusinessRuleException("Email already exists: " + s.getEmail());
        s.setStudentId(null);
        return repo.save(s);
    }

    public Student update(Integer id, Student s) {
        Student existing = getById(id);
        if (!existing.getStudentCode().equals(s.getStudentCode())
                && repo.existsByStudentCode(s.getStudentCode()))
            throw new BusinessRuleException("Student code already exists: " + s.getStudentCode());
        if (!existing.getEmail().equals(s.getEmail()) && repo.existsByEmail(s.getEmail()))
            throw new BusinessRuleException("Email already exists: " + s.getEmail());

        existing.setStudentCode(s.getStudentCode());
        existing.setFullName(s.getFullName());
        existing.setEmail(s.getEmail());
        existing.setPhone(s.getPhone());
        existing.setQualification(s.getQualification());
        existing.setRegistrationDate(s.getRegistrationDate());
        existing.setStatus(s.getStatus());
        return repo.save(existing);
    }

    public void delete(Integer id) {
        Student s = getById(id);
        if (enrolmentRepo.existsByStudentStudentId(id)) {
            s.setStatus("Inactive");
            repo.save(s);
        } else {
            repo.delete(s);
        }
    }
}