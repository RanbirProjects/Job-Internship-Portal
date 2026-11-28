package com.portal.dto;

import com.portal.entity.JobStatus;
import com.portal.entity.JobType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record JobRequest(
        @NotBlank(message = "Title is required") String title,
        @NotBlank(message = "Description is required") String description,
        @NotBlank(message = "Location is required") String location,
        String salary,
        @NotNull(message = "Type is required") JobType type,
        LocalDate deadline,
        JobStatus status) {
}
