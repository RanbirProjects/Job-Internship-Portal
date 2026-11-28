package com.portal.dto;

import com.portal.entity.Role;
import com.portal.entity.User;

import java.time.LocalDateTime;

public record UserSummary(Long id, String name, String email, Role role, boolean enabled, LocalDateTime createdAt) {
    public static UserSummary from(User u) {
        return new UserSummary(u.getId(), u.getName(), u.getEmail(), u.getRole(), u.isEnabled(), u.getCreatedAt());
    }
}
