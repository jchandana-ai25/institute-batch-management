USE institute_db;

INSERT INTO course (course_code, title, category, duration_hours, fee, description) VALUES
('JAVA101', 'Core Java', 'Programming', 60, 8000.00, 'Java fundamentals and OOP'),
('PY101',   'Python Basics', 'Programming', 40, 6000.00, 'Python from scratch');

INSERT INTO trainer (trainer_code, full_name, email, phone, expertise) VALUES
('TR001', 'Anita Rao',  'anita@institute.com', '9876543210', 'Java'),
('TR002', 'Ravi Kumar', 'ravi@institute.com',  '9876501234', 'Python');

INSERT INTO student (student_code, full_name, email, phone, qualification, registration_date) VALUES
('ST001', 'Arjun S',  'arjun@mail.com', '9000000001', 'B.E.',  '2026-11-01'),
('ST002', 'Meera P',  'meera@mail.com', '9000000002', 'B.Sc.', '2026-11-02');

INSERT INTO batch (batch_code, course_id, trainer_id, start_date, end_date, mode, capacity, status) VALUES
('JAVA-B1', 1, 1, '2026-12-05', '2027-01-30', 'Classroom', 2, 'Scheduled');

INSERT INTO enrolment (student_id, batch_id, enrolment_date, status) VALUES
(1, 1, '2026-11-20', 'Enrolled');