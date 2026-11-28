package com.portal.dto;

import com.portal.entity.JobStatus;
import jakarta.validation.constraints.NotNull;

public record JobStatusRequest(@NotNull(message = "Status is required") JobStatus status) {
}
