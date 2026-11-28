package com.portal.dto;

import com.portal.entity.ApplicationStatus;
import jakarta.validation.constraints.NotNull;

public record ApplicationStatusRequest(@NotNull(message = "Status is required") ApplicationStatus status) {
}
