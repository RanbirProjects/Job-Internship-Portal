package com.portal.service;

import com.portal.config.CurrentUser;
import com.portal.dto.ApplicationResponse;
import com.portal.dto.ApplyRequest;
import com.portal.entity.*;
import com.portal.exception.BadRequestException;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.ApplicationRepository;
import com.portal.repository.JobRepository;
import com.portal.repository.StudentProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final StudentProfileRepository profileRepository;
    private final CurrentUser currentUser;

    @Transactional
    public ApplicationResponse apply(Long jobId, ApplyRequest req, String email) {
        User student = currentUser.byEmail(email);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Listing not found"));

        if (job.getStatus() != JobStatus.OPEN) {
            throw new BadRequestException("This listing is closed to new applications");
        }
        if (job.getDeadline() != null && job.getDeadline().isBefore(LocalDate.now())) {
            throw new BadRequestException("The application deadline has passed");
        }
        if (applicationRepository.existsByStudentIdAndJobId(student.getId(), jobId)) {
            throw new BadRequestException("You have already applied to this listing");
        }

        Application application = new Application();
        application.setStudent(student);
        application.setJob(job);
        if (req != null && req.coverLetter() != null && !req.coverLetter().isBlank()) {
            application.setCoverLetter(req.coverLetter().trim());
        }
        return toResponse(applicationRepository.save(application));
    }

    @Transactional(readOnly = true)
    public List<ApplicationResponse> mine(String email) {
        User student = currentUser.byEmail(email);
        return applicationRepository.findByStudentIdOrderByAppliedAtDesc(student.getId()).stream()
                .map(this::toResponse).toList();
    }

    /** Every application received across the recruiter's listings. */
    @Transactional(readOnly = true)
    public List<ApplicationResponse> received(String email) {
        User recruiter = currentUser.byEmail(email);
        return applicationRepository.findByJobCompanyUserIdOrderByAppliedAtDesc(recruiter.getId()).stream()
                .map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<ApplicationResponse> forJob(Long jobId, String email) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Listing not found"));
        assertCanManage(job, currentUser.byEmail(email));
        return applicationRepository.findByJobIdOrderByAppliedAtDesc(jobId).stream()
                .map(this::toResponse).toList();
    }

    @Transactional
    public ApplicationResponse updateStatus(Long id, ApplicationStatus status, String email) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
        assertCanManage(application.getJob(), currentUser.byEmail(email));
        application.setStatus(status);
        return toResponse(applicationRepository.save(application));
    }

    private void assertCanManage(Job job, User user) {
        if (user.getRole() == Role.ADMIN) return;
        if (!job.getCompany().getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Not your listing");
        }
    }

    private ApplicationResponse toResponse(Application a) {
        StudentProfile profile = profileRepository.findByUserId(a.getStudent().getId()).orElse(null);
        return ApplicationResponse.of(a, profile);
    }
}
