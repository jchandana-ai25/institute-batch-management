package com.institute.backend.service;

import com.institute.backend.entity.Batch;
import com.institute.backend.entity.Enrolment;
import com.institute.backend.entity.Student;
import com.institute.backend.exception.BusinessRuleException;
import com.institute.backend.exception.ResourceNotFoundException;
import com.institute.backend.repository.EnrolmentRepository;
import org.springframework.stereotype.Service;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class EnrolmentService {

    private final EnrolmentRepository repo;
    private final StudentService studentService;
    private final BatchService batchService;

    public EnrolmentService(EnrolmentRepository repo, StudentService studentService,
                            BatchService batchService) {
        this.repo = repo;
        this.studentService = studentService;
        this.batchService = batchService;
    }

    public List<Enrolment> getAll() {
        return repo.findAll();
    }

    public Enrolment getById(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enrolment not found with id " + id));
    }

    public Enrolment create(Enrolment e) {
        if (e.getStudent().getStudentId() == null)
            throw new BusinessRuleException("Student id is required");
        if (e.getBatch().getBatchId() == null)
            throw new BusinessRuleException("Batch id is required");

        Student s = studentService.getById(e.getStudent().getStudentId());
        Batch b = batchService.getById(e.getBatch().getBatchId());

        if (!"Active".equals(s.getStatus()))
            throw new BusinessRuleException("Student is not active");
        if ("Cancelled".equals(b.getStatus()) || "Completed".equals(b.getStatus()))
            throw new BusinessRuleException("Batch is " + b.getStatus() + " and cannot take enrolments");

        String st = e.getStatus();
        if (!st.equals("Enrolled") && !st.equals("Waitlisted"))
            throw new BusinessRuleException("A new enrolment must be Enrolled or Waitlisted");

        if (repo.existsByStudentStudentIdAndBatchBatchIdAndStatusIn(
                s.getStudentId(), b.getBatchId(), List.of("Enrolled", "Waitlisted")))
            throw new BusinessRuleException("Student already has an active enrolment in this batch");

        if (st.equals("Enrolled")) checkCapacity(b);

        e.setEnrolmentId(null);
        e.setStudent(s);
        e.setBatch(b);
        return repo.save(e);
    }

    public Enrolment update(Integer id, Enrolment e) {
        Enrolment existing = getById(id);
        String old = existing.getStatus();
        String now = e.getStatus();

        if (old.equals("Withdrawn") || old.equals("Completed"))
            throw new BusinessRuleException("A " + old + " enrolment cannot be changed");

        if (now.equals("Enrolled") && !old.equals("Enrolled"))
            checkCapacity(existing.getBatch());      // moving from Waitlisted to Enrolled

        // student and batch are not changed here; only these fields
        existing.setEnrolmentDate(e.getEnrolmentDate());
        existing.setStatus(now);
        existing.setAttendancePercentage(e.getAttendancePercentage());
        existing.setRemarks(e.getRemarks());
        return repo.save(existing);
    }

    // "Delete" = withdraw. The row stays for history.
    public void withdraw(Integer id) {
        Enrolment e = getById(id);
        if (e.getStatus().equals("Completed"))
            throw new BusinessRuleException("A Completed enrolment cannot be withdrawn");
        e.setStatus("Withdrawn");
        repo.save(e);
    }

    public List<Enrolment> getRoster(Integer batchId) {
        batchService.getById(batchId);               // 404 if the batch does not exist
        return repo.findByBatchBatchId(batchId);
    }

    public Map<String, Object> getBatchSummary(Integer batchId) {
        Batch b = batchService.getById(batchId);
        long enrolled = repo.countByBatchBatchIdAndStatus(batchId, "Enrolled");
        long waitlisted = repo.countByBatchBatchIdAndStatus(batchId, "Waitlisted");
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("batchId", b.getBatchId());
        m.put("batchCode", b.getBatchCode());
        m.put("capacity", b.getCapacity());
        m.put("enrolled", enrolled);
        m.put("waitlisted", waitlisted);
        m.put("seatsAvailable", Math.max(0, b.getCapacity() - enrolled));
        return m;
    }

    private void checkCapacity(Batch b) {
        long active = repo.countByBatchBatchIdAndStatus(b.getBatchId(), "Enrolled");
        if (active >= b.getCapacity())
            throw new BusinessRuleException(
                    "Batch is full (" + active + "/" + b.getCapacity() + ")");
    }
}