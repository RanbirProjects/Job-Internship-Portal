package com.portal.controller;

import com.portal.dto.JobResponse;
import com.portal.dto.StatsResponse;
import com.portal.dto.UserSummary;
import com.portal.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/stats")
    public StatsResponse stats() {
        return adminService.stats();
    }

    @GetMapping("/users")
    public List<UserSummary> users() {
        return adminService.users();
    }

    @PutMapping("/users/{id}/toggle")
    public UserSummary toggleUser(@PathVariable Long id) {
        return adminService.toggleUser(id);
    }

    @GetMapping("/jobs")
    public List<JobResponse> jobs() {
        return adminService.allJobs();
    }
}
