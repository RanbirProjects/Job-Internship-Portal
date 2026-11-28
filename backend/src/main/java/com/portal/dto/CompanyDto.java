package com.portal.dto;

import com.portal.entity.Company;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CompanyDto(
        @NotBlank(message = "Company name is required") String name,
        String website,
        @Size(max = 2000, message = "Description must be under 2000 characters") String description) {

    public static CompanyDto from(Company c) {
        return new CompanyDto(c.getName(), c.getWebsite(), c.getDescription());
    }
}
