package com.portal.dto;

import com.portal.entity.StudentProfile;
import com.portal.entity.User;

public record ProfileResponse(
        String name, String email, String phone, String skills,
        String education, String resumeUrl, String about) {

    public static ProfileResponse of(User u, StudentProfile p) {
        return new ProfileResponse(u.getName(), u.getEmail(), p.getPhone(), p.getSkills(),
                p.getEducation(), p.getResumeUrl(), p.getAbout());
    }
}
