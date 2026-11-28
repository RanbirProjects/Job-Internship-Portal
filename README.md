
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:667eea,50:764ba2,100:6B8DD6&height=220&section=header&text=JOB%20%26%20INTERNSHIP%20PORTAL&fontSize=36&fontColor=ffffff&fontAlignY=38&desc=Discover%20Opportunities.%20Build%20Your%20Future.&descAlignY=58&descSize=16" width="100%" />

<img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=22&duration=3000&pause=1000&color=667EEA&center=true&vCenter=true&width=650&lines=Find+Your+Dream+Job+%F0%9F%9A%80;Explore+Internship+Opportunities;Connect+Students+With+Recruiters;Your+Career+Starts+Here!" />

<br/>

[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/RanbirProjects/Job-Internship-Portal)
![Java](https://img.shields.io/badge/Java-17-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3-6DB33F?style=for-the-badge&logo=springboot)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql)

</div>

---

## 💫 About The Project

**Job & Internship Portal** is a full-stack web application designed to simplify the job search and recruitment process.

The platform provides a common space where students can discover career opportunities, apply for jobs and internships, and monitor their applications. Recruiters can publish opportunities and manage candidates through a dedicated dashboard.

The application is built using **React.js, Java, Spring Boot, and MySQL**.

---

## ⚡ Core Features

<table>
<tr>
<td width="50%">

### 🎓 Student Dashboard

- Student registration and login
- Profile management
- Browse jobs and internships
- Search and filter opportunities
- Apply for positions
- Track application status

</td>
<td width="50%">

### 🏢 Recruiter Dashboard

- Recruiter authentication
- Company profile management
- Create job listings
- Manage internships
- View applicants
- Update application status

</td>
</tr>
<tr>
<td width="50%">

### 🛡️ Admin Dashboard

- Manage platform users
- Monitor statistics
- Manage job listings
- Enable or disable accounts

</td>
<td width="50%">

### 🔐 Security

- JWT authentication
- Role-based access
- Spring Security
- Protected REST APIs

</td>
</tr>
</table>

---

## 🧰 Technology Stack

<div align="center">

### Frontend

<img src="https://skillicons.dev/icons?i=react,js,css,vite" />

### Backend

<img src="https://skillicons.dev/icons?i=java,spring,maven" />

### Database & Tools

<img src="https://skillicons.dev/icons?i=mysql,git,github,postman,vscode" />

</div>

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS, Vite |
| Backend | Java 17, Spring Boot |
| Security | Spring Security, JWT |
| ORM | Hibernate, Spring Data JPA |
| Database | MySQL |
| API | REST APIs |
| Build Tool | Maven |
| Version Control | Git & GitHub |

---

## 🏛️ Application Architecture

<div align="center">

```mermaid
flowchart TD
    A["👤 User"] --> B["⚛️ React.js Frontend"]
    B --> C["🔗 REST API"]
    C --> D["☕ Spring Boot Backend"]
    D --> E["🔐 Spring Security + JWT"]
    D --> F["Hibernate / JPA"]
    F --> G[("🗄️ MySQL Database")]
```

</div>

---

## 📁 Project Structure

```text
Job-Internship-Portal/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── api/
│   │   └── utils.js
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/main/java/com/portal/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   └── exception/
│   └── pom.xml
│
├── database/
│   └── schema.sql
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Java 17 or above
- Maven 3.9+
- Node.js 18+
- MySQL 8+

### 1. Clone the Repository

```bash
git clone https://github.com/RanbirProjects/Job-Internship-Portal.git

cd Job-Internship-Portal
```

### 2. Configure Database

Create the MySQL database:

```sql
CREATE DATABASE job_portal;
```

Configure database credentials in the backend application properties or environment variables.

### 3. Run Backend

```bash
cd backend

mvn spring-boot:run
```

Backend: `http://localhost:8080`

### 4. Run Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

Frontend: `http://localhost:3000`

---

## 🔮 Future Enhancements

- 📄 Resume upload and management
- 📧 Email notifications
- ⭐ Save favourite jobs
- 🔑 Password recovery
- 🐳 Docker integration
- ☁️ Cloud deployment

---

## 👨‍💻 Developer

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=rect&color=gradient&height=3" width="80%" />

### Ranbir Singh

**Java Full Stack Developer**

Building practical applications with Java, Spring Boot and React.js.

<a href="https://github.com/RanbirProjects">
<img src="https://img.shields.io/badge/GitHub-RanbirProjects-181717?style=for-the-badge&logo=github" />
</a>

<a href="https://github.com/RanbirProjects/Job-Internship-Portal">
<img src="https://img.shields.io/badge/Explore-Project-667EEA?style=for-the-badge&logo=github" />
</a>

<br/><br/>

**⭐ If you like this project, consider giving it a star!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:667eea,50:764ba2,100:6B8DD6&height=120&section=footer" width="100%" />

</div>
