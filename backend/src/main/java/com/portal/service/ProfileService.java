package com.portal.service;

import com.portal.config.CurrentUser;
import com.portal.dto.CompanyDto;
import com.portal.dto.ProfileRequest;
import com.portal.dto.ProfileResponse;
import com.portal.entity.Company;
import com.portal.entity.StudentProfile;
import com.portal.entity.User;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.CompanyRepository;
import com.portal.repository.StudentProfileRepository;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final StudentProfileRepository profileRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;
    private final CurrentUser currentUser;

    @Transactional(readOnly = true)
    public ProfileResponse getStudentProfile(String email) {
        User user = currentUser.byEmail(email);
        return ProfileResponse.of(user, profileOf(user));
    }

    @Transactional
    public ProfileResponse updateStudentProfile(ProfileRequest req, String email) {
        User user = currentUser.byEmail(email);
        StudentProfile profile = profileOf(user);

        if (req.name() != null && !req.name().isBlank()) {
            user.setName(req.name().trim());
            userRepository.save(user);
        }
        profile.setPhone(clean(req.phone()));
        profile.setSkills(clean(req.skills()));
        profile.setEducation(clean(req.education()));
        profile.setResumeUrl(clean(req.resumeUrl()));
        profile.setAbout(clean(req.about()));
        return ProfileResponse.of(user, profileRepository.save(profile));
    }

    @Transactional(readOnly = true)
    public CompanyDto getCompany(String email) {
        return CompanyDto.from(companyOf(currentUser.byEmail(email)));
    }

    @Transactional
    public CompanyDto updateCompany(CompanyDto req, String email) {
        Company company = companyOf(currentUser.byEmail(email));
        company.setName(req.name().trim());
        company.setWebsite(clean(req.website()));
        company.setDescription(clean(req.description()));
        return CompanyDto.from(companyRepository.save(company));
    }

    private StudentProfile profileOf(User user) {
        return profileRepository.findByUserId(user.getId()).orElseGet(() -> {
            StudentProfile p = new StudentProfile();
            p.setUser(user);
            return profileRepository.save(p);
        });
    }

    private Company companyOf(User user) {
        return companyRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Company profile not found"));
    }

    private static String clean(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }
}
