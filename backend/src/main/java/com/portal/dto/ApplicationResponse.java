package com.portal.dto;

import com.portal.entity.*;

import java.time.LocalDateTime;

public record ApplicationResponse(
        Long id, Long jobId, String jobTitle, String companyName, JobType jobType,
        Long studentId, String studentName, String studentEmail, String studentPhone,
        String studentSkills, String studentEducation, String resumeUrl,
        String coverLetter, ApplicationStatus status, LocalDateTime appliedAt) {

    public static ApplicationResponse of(Application a, StudentProfile p) {
        Job j = a.getJob();
        User s = a.getStudent();
        return new ApplicationResponse(
                a.getId(), j.getId(), j.getTitle(), j.getCompany().getName(), j.getType(),
                s.getId(), s.getName(), s.getEmail(),
                p == null ? null : p.getPhone(),
                p == null ? null : p.getSkills(),
                p == null ? null : p.getEducation(),
                p == null ? null : p.getResumeUrl(),
                a.getCoverLetter(), a.getStatus(), a.getAppliedAt());
    }
}
