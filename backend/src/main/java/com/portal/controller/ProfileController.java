package com.portal.controller;

import com.portal.dto.CompanyDto;
import com.portal.dto.ProfileRequest;
import com.portal.dto.ProfileResponse;
import com.portal.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/api/students/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public ProfileResponse getProfile(Authentication auth) {
        return profileService.getStudentProfile(auth.getName());
    }

    @PutMapping("/api/students/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public ProfileResponse updateProfile(@Valid @RequestBody ProfileRequest request, Authentication auth) {
        return profileService.updateStudentProfile(request, auth.getName());
    }

    @GetMapping("/api/recruiter/company")
    @PreAuthorize("hasRole('RECRUITER')")
    public CompanyDto getCompany(Authentication auth) {
        return profileService.getCompany(auth.getName());
    }

    @PutMapping("/api/recruiter/company")
    @PreAuthorize("hasRole('RECRUITER')")
    public CompanyDto updateCompany(@Valid @RequestBody CompanyDto request, Authentication auth) {
        return profileService.updateCompany(request, auth.getName());
    }
}
