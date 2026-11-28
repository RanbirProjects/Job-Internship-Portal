package com.portal.controller;

import com.portal.dto.ApplicationResponse;
import com.portal.dto.ApplicationStatusRequest;
import com.portal.dto.ApplyRequest;
import com.portal.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping("/{jobId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApplicationResponse> apply(@PathVariable Long jobId,
                                                     @Valid @RequestBody(required = false) ApplyRequest request,
                                                     Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(applicationService.apply(jobId, request, auth.getName()));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public List<ApplicationResponse> mine(Authentication auth) {
        return applicationService.mine(auth.getName());
    }

    @GetMapping("/received")
    @PreAuthorize("hasRole('RECRUITER')")
    public List<ApplicationResponse> received(Authentication auth) {
        return applicationService.received(auth.getName());
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasAnyRole('RECRUITER','ADMIN')")
    public List<ApplicationResponse> forJob(@PathVariable Long jobId, Authentication auth) {
        return applicationService.forJob(jobId, auth.getName());
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('RECRUITER','ADMIN')")
    public ApplicationResponse updateStatus(@PathVariable Long id,
                                            @Valid @RequestBody ApplicationStatusRequest request,
                                            Authentication auth) {
        return applicationService.updateStatus(id, request.status(), auth.getName());
    }
}
