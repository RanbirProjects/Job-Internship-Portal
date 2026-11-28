<<<<<<< HEAD
# Foothold: Job & Internship Portal

A full-stack portal where students find jobs and internships, recruiters post listings and review applicants, and admins manage the platform.

**React (Vite) → Spring Boot REST API (JWT) → MySQL**

## Features

| Area | What it does |
|---|---|
| Auth | Register as student or recruiter, log in, JWT-secured API, role-based access |
| Student | Edit profile (skills, education, resume link), browse listings, apply with a cover letter, track status (Applied → Shortlisted → Selected / Not selected) |
| Listings | Jobs and internships in one table (`type = JOB / INTERNSHIP`), search by keyword, city and type, pagination |
| Recruiter | Company profile, post / edit / close / delete listings, review applicants, update application status |
| Admin | Platform stats, enable or disable users, remove any listing |

## Project structure

```
job-internship-portal/
├── backend/                     Spring Boot 3 (Java 17, Maven)
│   └── src/main/java/com/portal/
│       ├── config/              Security, JWT filter, CORS, demo data seeder
│       ├── controller/          REST controllers
│       ├── service/             Business rules
│       ├── repository/          Spring Data JPA
│       ├── entity/              JPA entities and enums
│       ├── dto/                 Request / response records
│       └── exception/           Global error handling
├── frontend/                    React 18 + Vite + React Router + Axios
│   └── src/ (pages, components, context, api)
└── database/schema.sql          Creates the empty database
```

## Prerequisites

- Java 17+, Maven 3.9+
- Node.js 18+
- MySQL 8 running locally

## Run it

**1. Database.** Start MySQL. The app creates the `job_portal` database and all tables automatically (`ddl-auto=update`). If your MySQL password is not `root`, set it:

```bash
# Windows PowerShell:  $env:DB_PASSWORD="yourpassword"
export DB_USERNAME=root
export DB_PASSWORD=yourpassword
```

You can also edit `backend/src/main/resources/application.properties` directly.

**2. Backend** (port 8080)

```bash
cd backend
mvn spring-boot:run
```

**3. Frontend** (port 3000)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

## Demo accounts (created on first run)

| Role | Email | Password |
|---|---|---|
| Student | student@demo.com | student123 |
| Recruiter | recruiter@demo.com | recruiter123 |
| Admin | admin@portal.com | admin123 |

The seeder in `config/DataSeeder.java` also adds six sample listings. **Delete it or change the passwords before deploying.**

## API reference

All protected endpoints need `Authorization: Bearer <token>` (returned by login / register).

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` , `/api/auth/login` | Public |
| GET | `/api/jobs?type=&keyword=&location=&page=&size=` | Public |
| GET | `/api/jobs/{id}` | Public |
| GET | `/api/jobs/mine` | Recruiter |
| POST | `/api/jobs` | Recruiter |
| PUT / DELETE | `/api/jobs/{id}` | Owner recruiter or Admin |
| PUT | `/api/jobs/{id}/status` (`OPEN` / `CLOSED`) | Owner recruiter or Admin |
| GET / PUT | `/api/students/profile` | Student |
| GET / PUT | `/api/recruiter/company` | Recruiter |
| POST | `/api/applications/{jobId}` | Student |
| GET | `/api/applications/my` | Student |
| GET | `/api/applications/received` | Recruiter |
| GET | `/api/applications/job/{jobId}` | Owner recruiter or Admin |
| PUT | `/api/applications/{id}/status` | Owner recruiter or Admin |
| GET | `/api/admin/stats` , `/api/admin/users` , `/api/admin/jobs` | Admin |
| PUT | `/api/admin/users/{id}/toggle` | Admin |

Quick test with curl:

```bash
curl -X POST localhost:8080/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"student@demo.com","password":"student123"}'

curl "localhost:8080/api/jobs?type=INTERNSHIP&location=bengaluru"
```

## Configuration

| Setting | Where | Default |
|---|---|---|
| DB host, port, name, user, password | env `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD` | localhost:3306 / job_portal / root / root |
| JWT secret (32+ chars) | env `JWT_SECRET` | a placeholder: **change in production** |
| Allowed frontend origins | env `CORS_ORIGINS` | http://localhost:3000 |
| API URL for the frontend | `frontend/.env` → `VITE_API_URL` | http://localhost:8080/api |

## Design notes

- Jobs and internships share one `jobs` table and one set of APIs, so there is no duplicated code.
- Recruiters can only edit, close, delete or review applicants on their own listings; this is enforced in the service layer, not just the UI.
- A student can apply to a listing once (unique constraint), and not after the deadline or once the listing is closed.
- Public search hides closed listings and listings past their deadline.
- To rename the brand, change "Foothold" in `frontend/src/components/Navbar.jsx`, `App.jsx` and `index.html`.

## Ideas to extend

Resume file upload, email notifications on status changes, saved jobs, password reset, Docker Compose, and deployment (Render or AWS for the API, Vercel for the frontend).
=======
# Job-Internship-Portal
A full-stack Job &amp; Internship Portal built using React.js, Java, Spring Boot, and MySQL. The platform allows students to explore job and internship opportunities, apply for positions, and track application status.
>>>>>>> 386a132c93295959f246d81fc64ffcaccdceecf5
