package com.portal.config;

import com.portal.entity.*;
import com.portal.repository.CompanyRepository;
import com.portal.repository.JobRepository;
import com.portal.repository.StudentProfileRepository;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * Creates demo data on the first run so you can log in straight away.
 *   admin     : admin@portal.com     / admin123
 *   recruiter : recruiter@demo.com   / recruiter123
 *   student   : student@demo.com     / student123
 * Delete this class (or change the passwords) before deploying.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final StudentProfileRepository profileRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@portal.com")) {
            createUser("Portal Admin", "admin@portal.com", "admin123", Role.ADMIN);
        }

        if (!userRepository.existsByEmail("student@demo.com")) {
            User student = createUser("Asha Rao", "student@demo.com", "student123", Role.STUDENT);
            StudentProfile profile = new StudentProfile();
            profile.setUser(student);
            profile.setEducation("B.E. Computer Science, 2026");
            profile.setSkills("Java, Spring Boot, React, MySQL");
            profileRepository.save(profile);
        }

        if (!userRepository.existsByEmail("recruiter@demo.com")) {
            User recruiter = createUser("Rohan Mehta", "recruiter@demo.com", "recruiter123", Role.RECRUITER);
            Company company = new Company();
            company.setUser(recruiter);
            company.setName("Northwind Labs");
            company.setWebsite("https://example.com");
            company.setDescription("A product studio building tools for small businesses.");
            companyRepository.save(company);

            addJob(company, "Java Backend Intern", JobType.INTERNSHIP, "Bengaluru",
                    "₹25,000 / month",
                    "Work with our platform team on Spring Boot services and MySQL. You will ship small features, write tests and join code reviews from week one.", 30);
            addJob(company, "React Frontend Intern", JobType.INTERNSHIP, "Remote",
                    "₹20,000 / month",
                    "Build screens in React for our customer dashboard. Good eye for detail and basic JavaScript knowledge required.", 21);
            addJob(company, "Full Stack Developer", JobType.JOB, "Bengaluru",
                    "₹8 - 12 LPA",
                    "Own features end to end across React, Spring Boot and MySQL. 1-3 years of experience or strong project work.", 45);
            addJob(company, "QA Automation Engineer", JobType.JOB, "Hyderabad",
                    "₹6 - 9 LPA",
                    "Design and maintain automated test suites for our web and API products using Java and Selenium.", 28);
            addJob(company, "Data Analyst Intern", JobType.INTERNSHIP, "Pune",
                    "₹15,000 / month",
                    "Clean data, build dashboards and help the product team answer questions with SQL and spreadsheets.", 14);
            addJob(company, "Software Engineer (Java)", JobType.JOB, "Chennai",
                    "₹10 - 16 LPA",
                    "Design REST APIs and microservices in Java 17 and Spring Boot. Experience with JPA and cloud deployment is a plus.", 60);
        }
    }

    private User createUser(String name, String email, String rawPassword, Role role) {
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        return userRepository.save(user);
    }

    private void addJob(Company company, String title, JobType type, String location,
                        String salary, String description, int daysUntilDeadline) {
        Job job = new Job();
        job.setCompany(company);
        job.setTitle(title);
        job.setType(type);
        job.setLocation(location);
        job.setSalary(salary);
        job.setDescription(description);
        job.setDeadline(LocalDate.now().plusDays(daysUntilDeadline));
        jobRepository.save(job);
    }
}
