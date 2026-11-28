package com.portal.dto;

import jakarta.validation.constraints.Size;

public record ApplyRequest(@Size(max = 2000, message = "Cover letter must be under 2000 characters") String coverLetter) {
}
