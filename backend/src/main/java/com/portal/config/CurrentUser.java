package com.portal.config;

import com.portal.entity.User;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** Small helper that turns the logged-in email (from the JWT) into a User entity. */
@Component
@RequiredArgsConstructor
public class CurrentUser {

    private final UserRepository userRepository;

    public User byEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}
