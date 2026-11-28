package com.portal.dto;

import jakarta.validation.constraints.Size;

public record ProfileRequest(
        String name,
        @Size(max = 20, message = "Phone number is too long") String phone,
        @Size(max = 1000, message = "Skills must be under 1000 characters") String skills,
        @Size(max = 500, message = "Education must be under 500 characters") String education,
        @Size(max = 500, message = "Resume link is too long") String resumeUrl,
        @Size(max = 2000, message = "About must be under 2000 characters") String about) {
}
