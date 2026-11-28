package com.portal.dto;

import com.portal.entity.Job;
import com.portal.entity.JobStatus;
import com.portal.entity.JobType;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record JobResponse(
        Long id, String title, String description, String location, String salary,
        JobType type, LocalDate deadline, JobStatus status,
        Long companyId, String companyName, LocalDateTime createdAt, Long applicantCount) {

    public static JobResponse from(Job j) {
        return from(j, null);
    }

    public static JobResponse from(Job j, Long applicantCount) {
        return new JobResponse(j.getId(), j.getTitle(), j.getDescription(), j.getLocation(), j.getSalary(),
                j.getType(), j.getDeadline(), j.getStatus(),
                j.getCompany().getId(), j.getCompany().getName(), j.getCreatedAt(), applicantCount);
    }
}
