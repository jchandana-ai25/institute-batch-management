CREATE DATABASE IF NOT EXISTS institute_db;
USE institute_db;

CREATE TABLE course (
  course_id      INT AUTO_INCREMENT PRIMARY KEY,
  course_code    VARCHAR(20)  NOT NULL UNIQUE,
  title          VARCHAR(100) NOT NULL,
  category       VARCHAR(50),
  duration_hours INT          NOT NULL,
  fee            DECIMAL(10,2) NOT NULL,
  description    VARCHAR(500),
  active         BOOLEAN      NOT NULL DEFAULT TRUE,
  CHECK (duration_hours > 0),
  CHECK (fee >= 0)
) ENGINE=InnoDB;

CREATE TABLE trainer (
  trainer_id   INT AUTO_INCREMENT PRIMARY KEY,
  trainer_code VARCHAR(20)  NOT NULL UNIQUE,
  full_name    VARCHAR(100) NOT NULL,
  email        VARCHAR(100) NOT NULL UNIQUE,
  phone        VARCHAR(15),
  expertise    VARCHAR(100),
  active       BOOLEAN      NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE student (
  student_id        INT AUTO_INCREMENT PRIMARY KEY,
  student_code      VARCHAR(20)  NOT NULL UNIQUE,
  full_name         VARCHAR(100) NOT NULL,
  email             VARCHAR(100) NOT NULL UNIQUE,
  phone             VARCHAR(15),
  qualification     VARCHAR(100),
  registration_date DATE         NOT NULL,
  status            VARCHAR(20)  NOT NULL DEFAULT 'Active'
) ENGINE=InnoDB;

CREATE TABLE batch (
  batch_id   INT AUTO_INCREMENT PRIMARY KEY,
  batch_code VARCHAR(20) NOT NULL UNIQUE,
  course_id  INT         NOT NULL,
  trainer_id INT         NOT NULL,
  start_date DATE        NOT NULL,
  end_date   DATE        NOT NULL,
  mode       VARCHAR(20) NOT NULL,
  capacity   INT         NOT NULL,
  status     VARCHAR(20) NOT NULL DEFAULT 'Scheduled',
  CONSTRAINT fk_batch_course  FOREIGN KEY (course_id)  REFERENCES course(course_id),
  CONSTRAINT fk_batch_trainer FOREIGN KEY (trainer_id) REFERENCES trainer(trainer_id),
  CHECK (capacity > 0),
  CHECK (end_date >= start_date)
) ENGINE=InnoDB;

CREATE TABLE enrolment (
  enrolment_id          INT AUTO_INCREMENT PRIMARY KEY,
  student_id            INT         NOT NULL,
  batch_id              INT         NOT NULL,
  enrolment_date        DATE        NOT NULL,
  status                VARCHAR(20) NOT NULL,
  attendance_percentage DECIMAL(5,2) DEFAULT 0,
  remarks               VARCHAR(255),
  CONSTRAINT fk_enrol_student FOREIGN KEY (student_id) REFERENCES student(student_id),
  CONSTRAINT fk_enrol_batch   FOREIGN KEY (batch_id)   REFERENCES batch(batch_id),
  CHECK (attendance_percentage BETWEEN 0 AND 100)
) ENGINE=InnoDB;