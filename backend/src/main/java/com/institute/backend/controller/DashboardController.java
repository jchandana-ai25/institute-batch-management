package com.institute.backend.controller;

import com.institute.backend.repository.BatchRepository;
import com.institute.backend.repository.CourseRepository;
import com.institute.backend.repository.EnrolmentRepository;
import com.institute.backend.repository.StudentRepository;
import com.institute.backend.repository.TrainerRepository;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {

    private final CourseRepository courseRepo;
    private final TrainerRepository trainerRepo;
    private final StudentRepository studentRepo;
    private final BatchRepository batchRepo;
    private final EnrolmentRepository enrolmentRepo;

    public DashboardController(CourseRepository courseRepo, TrainerRepository trainerRepo,
                               StudentRepository studentRepo, BatchRepository batchRepo,
                               EnrolmentRepository enrolmentRepo) {
        this.courseRepo = courseRepo;
        this.trainerRepo = trainerRepo;
        this.studentRepo = studentRepo;
        this.batchRepo = batchRepo;
        this.enrolmentRepo = enrolmentRepo;
    }

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        LocalDate today = LocalDate.now();
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("activeCourses", courseRepo.countByActiveTrue());
        m.put("activeTrainers", trainerRepo.countByActiveTrue());
        m.put("activeStudents", studentRepo.countByStatus("Active"));
        m.put("scheduledBatches", batchRepo.countByStatus("Scheduled"));
        m.put("runningBatches", batchRepo.countByStatus("Running"));
        m.put("enrolledStudents", enrolmentRepo.countByStatus("Enrolled"));
        m.put("waitlisted", enrolmentRepo.countByStatus("Waitlisted"));
        m.put("delayedBatches", batchRepo.countByStatusAndStartDateBefore("Scheduled", today));
        m.put("upcomingBatches",
                batchRepo.findTop5ByStatusAndStartDateGreaterThanEqualOrderByStartDateAsc("Scheduled", today));
        return m;
    }
}