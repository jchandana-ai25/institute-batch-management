package com.institute.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "enrolment")
public class Enrolment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer enrolmentId;

    @NotNull(message = "Student is required")
    @ManyToOne(optional = false)
    @JoinColumn(name = "student_id")
    private Student student;

    @NotNull(message = "Batch is required")
    @ManyToOne(optional = false)
    @JoinColumn(name = "batch_id")
    private Batch batch;

    @NotNull(message = "Enrolment date is required")
    private LocalDate enrolmentDate = LocalDate.now();

    @NotBlank(message = "Status is required")
    @Pattern(regexp = "Enrolled|Waitlisted|Completed|Withdrawn",
            message = "Status must be Enrolled, Waitlisted, Completed or Withdrawn")
    private String status = "Enrolled";

    @DecimalMin(value = "0.0", message = "Attendance cannot be negative")
    @DecimalMax(value = "100.0", message = "Attendance cannot exceed 100")
    private BigDecimal attendancePercentage = BigDecimal.ZERO;

    @Size(max = 255)
    private String remarks;

    public Integer getEnrolmentId() { return enrolmentId; }
    public void setEnrolmentId(Integer enrolmentId) { this.enrolmentId = enrolmentId; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Batch getBatch() { return batch; }
    public void setBatch(Batch batch) { this.batch = batch; }

    public LocalDate getEnrolmentDate() { return enrolmentDate; }
    public void setEnrolmentDate(LocalDate enrolmentDate) { this.enrolmentDate = enrolmentDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public BigDecimal getAttendancePercentage() { return attendancePercentage; }
    public void setAttendancePercentage(BigDecimal attendancePercentage) { this.attendancePercentage = attendancePercentage; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
}