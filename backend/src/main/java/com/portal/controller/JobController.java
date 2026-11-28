package com.portal.controller;

import com.portal.dto.JobRequest;
import com.portal.dto.JobResponse;
import com.portal.dto.JobStatusRequest;
import com.portal.entity.JobType;
import com.portal.service.JobService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    /** Public: GET /api/jobs?type=INTERNSHIP&location=bengaluru&keyword=java&page=0&size=10 */
    @GetMapping
    public Page<JobResponse> search(@RequestParam(required = false) JobType type,
                                    @RequestParam(required = false) String keyword,
                                    @RequestParam(required = false) String location,
                                    @RequestParam(defaultValue = "0") int page,
                                    @RequestParam(defaultValue = "10") int size) {
        return jobService.search(type, keyword, location, page, size);
    }

    @GetMapping("/mine")
    @PreAuthorize("hasRole('RECRUITER')")
    public List<JobResponse> mine(Authentication auth) {
        return jobService.mine(auth.getName());
    }

    @GetMapping("/{id}")
    public JobResponse get(@PathVariable Long id) {
        return jobService.get(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<JobResponse> create(@Valid @RequestBody JobRequest request, Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED).body(jobService.create(request, auth.getName()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('RECRUITER','ADMIN')")
    public JobResponse update(@PathVariable Long id, @Valid @RequestBody JobRequest request, Authentication auth) {
        return jobService.update(id, request, auth.getName());
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('RECRUITER','ADMIN')")
    public JobResponse setStatus(@PathVariable Long id, @Valid @RequestBody JobStatusRequest request,
                                 Authentication auth) {
        return jobService.setStatus(id, request.status(), auth.getName());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('RECRUITER','ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        jobService.delete(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
}
