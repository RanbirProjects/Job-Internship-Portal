package com.portal.service;

import com.portal.config.CurrentUser;
import com.portal.dto.JobRequest;
import com.portal.dto.JobResponse;
import com.portal.entity.*;
import com.portal.exception.BadRequestException;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.ApplicationRepository;
import com.portal.repository.CompanyRepository;
import com.portal.repository.JobRepository;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final ApplicationRepository applicationRepository;
    private final CurrentUser currentUser;

    /** Public search: open listings whose deadline has not passed, newest first. */
    @Transactional(readOnly = true)
    public Page<JobResponse> search(JobType type, String keyword, String location, int page, int size) {
        Specification<Job> spec = (root, query, cb) -> {
            List<Predicate> p = new ArrayList<>();
            p.add(cb.equal(root.get("status"), JobStatus.OPEN));
            p.add(cb.or(cb.isNull(root.get("deadline")),
                    cb.greaterThanOrEqualTo(root.<LocalDate>get("deadline"), LocalDate.now())));
            if (type != null) {
                p.add(cb.equal(root.get("type"), type));
            }
            if (hasText(location)) {
                p.add(cb.like(cb.lower(root.<String>get("location")), like(location)));
            }
            if (hasText(keyword)) {
                String k = like(keyword);
                p.add(cb.or(
                        cb.like(cb.lower(root.<String>get("title")), k),
                        cb.like(cb.lower(root.<String>get("description")), k),
                        cb.like(cb.lower(root.get("company").<String>get("name")), k)));
            }
            return cb.and(p.toArray(new Predicate[0]));
        };
        PageRequest pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50),
                Sort.by(Sort.Direction.DESC, "createdAt"));
        return jobRepository.findAll(spec, pageable).map(JobResponse::from);
    }

    @Transactional(readOnly = true)
    public JobResponse get(Long id) {
        return JobResponse.from(find(id));
    }

    @Transactional(readOnly = true)
    public List<JobResponse> mine(String email) {
        User user = currentUser.byEmail(email);
        return jobRepository.findByCompanyUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(j -> JobResponse.from(j, applicationRepository.countByJobId(j.getId())))
                .toList();
    }

    @Transactional
    public JobResponse create(JobRequest req, String email) {
        User user = currentUser.byEmail(email);
        Company company = companyRepository.findByUserId(user.getId())
                .orElseThrow(() -> new BadRequestException("Set up your company profile before posting"));
        Job job = new Job();
        job.setCompany(company);
        apply(job, req);
        return JobResponse.from(jobRepository.save(job), 0L);
    }

    @Transactional
    public JobResponse update(Long id, JobRequest req, String email) {
        Job job = find(id);
        assertCanModify(job, currentUser.byEmail(email));
        apply(job, req);
        return JobResponse.from(jobRepository.save(job), applicationRepository.countByJobId(id));
    }

    @Transactional
    public JobResponse setStatus(Long id, JobStatus status, String email) {
        Job job = find(id);
        assertCanModify(job, currentUser.byEmail(email));
        job.setStatus(status);
        return JobResponse.from(jobRepository.save(job), applicationRepository.countByJobId(id));
    }

    @Transactional
    public void delete(Long id, String email) {
        Job job = find(id);
        assertCanModify(job, currentUser.byEmail(email));
        jobRepository.delete(job);
    }

    // ---- helpers ----
    private Job find(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Listing not found"));
    }

    private void apply(Job job, JobRequest req) {
        job.setTitle(req.title().trim());
        job.setDescription(req.description().trim());
        job.setLocation(req.location().trim());
        job.setSalary(hasText(req.salary()) ? req.salary().trim() : null);
        job.setType(req.type());
        job.setDeadline(req.deadline());
        if (req.status() != null) {
            job.setStatus(req.status());
        }
    }

    private void assertCanModify(Job job, User user) {
        if (user.getRole() == Role.ADMIN) return;
        if (!job.getCompany().getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Not your listing");
        }
    }

    private static boolean hasText(String s) {
        return s != null && !s.isBlank();
    }

    private static String like(String s) {
        return "%" + s.trim().toLowerCase() + "%";
    }
}
