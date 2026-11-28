package com.portal.dto;

import java.util.Map;

public record StatsResponse(
        long totalUsers, long students, long recruiters,
        long jobs, long internships, long openListings,
        long applications, Map<String, Long> applicationsByStatus) {
}
