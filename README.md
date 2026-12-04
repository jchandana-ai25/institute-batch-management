# Training Institute Course and Batch Management System

Full-stack application for managing courses, trainers, students, batches and enrolments of a classroom training institute.

- **Frontend:** Angular, Bootstrap, Angular Router, reactive forms, HttpClient services
- **Backend:** Spring Boot REST API (controller / service / repository layers), Spring Data JPA
- **Database:** MySQL (InnoDB)

## Student details

| Field | Value |
|---|---|
| Name | J Chandana |
| Register number | 1BM25AI067 |
| Batch / group | Devathi Purvika - 1BM25AI046|
|                | Hemamalini K - 1BM25AI064|
|               | Geetha B U - 1BM25AI053 |

## Features

- Dashboard with active courses, running batches, enrolment counts and delayed batches
- Full CRUD for courses, trainers, students, batches and enrolments
- Search on every list page
- Batch capacity validation and duplicate-enrolment prevention
- Status-based deactivation or cancellation instead of deleting records that have dependents
- Reusable Angular components: navbar, status badge, confirmation dialog

## Business rules

- A batch cannot take more enrolled students than its capacity (`409 Batch is full`).
- A student cannot hold two active enrolments in the same batch.
- Deleting a course or trainer that has batches deactivates it.
- Deleting a batch that has enrolments sets it to Cancelled.
- Deleting a student that has enrolments sets them to Inactive.
- Deleting an enrolment withdraws it (status Withdrawn), which frees a seat.
- Withdrawn and Completed enrolments cannot be changed.

## Prerequisites

- JDK 21 or newer
- Maven (or the included `mvnw` wrapper)
- Node.js (LTS) and Angular CLI
- MySQL Server 8 or newer

## Setup

### 1. Database

Run the scripts in MySQL Workbench, in this order:

1. `db/schema.sql` (creates `institute_db` and the five tables)
2. `db/sample-data.sql` (sample rows)

An ER diagram is in `db/ERdiagram.png`.

### 2. Backend

Create the file `backend/src/main/resources/application-local.properties` with your own database password. This file is git-ignored and must never be committed:

```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

`application.properties` already holds the URL, the username and `spring.profiles.active=local`. Change the username there if yours is not `root`.

Run:

```bash
cd backend
./mvnw spring-boot:run
```

The API starts on http://localhost:8080.

### 3. Frontend

```bash
cd frontend
npm install
ng serve
```

Open http://localhost:4200.

## REST API

| Resource | Endpoints |
|---|---|
| Courses | `GET/POST /api/courses`, `GET/PUT/DELETE /api/courses/{id}` (`?q=` searches by title) |
| Trainers | `GET/POST /api/trainers`, `GET/PUT/DELETE /api/trainers/{id}` (`?q=` searches by name) |
| Students | `GET/POST /api/students`, `GET/PUT/DELETE /api/students/{id}` (`?q=` searches by name) |
| Batches | `GET/POST /api/batches`, `GET/PUT/DELETE /api/batches/{id}` (`?q=` searches by code) |
| Batch roster | `GET /api/batches/{id}/roster` |
| Batch summary | `GET /api/batches/{id}/summary` |
| Enrolments | `GET/POST /api/enrolments`, `GET/PUT/DELETE /api/enrolments/{id}` |
| Dashboard | `GET /api/dashboard/summary` |

Status codes: `200` OK, `201` created, `204` deleted or deactivated, `400` validation error, `404` not found, `409` business-rule conflict. Errors return JSON, for example `{"error": "Batch is full (2/2)"}`.

## Project structure

```
backend/   Spring Boot application (controller, service, repository, entity, exception)
frontend/  Angular application (pages, components, services, models)
db/        MySQL schema, sample data, ER diagram
```

## Testing

The application was tested through the Angular UI and Postman. Scenarios covered: create and list records, update and refresh, delete or status change, invalid input, duplicate codes, enrolling into a full batch (rejected), and withdrawing an enrolment (seat released).
