package com.portal.service;

import com.portal.dto.JobResponse;
import com.portal.dto.StatsResponse;
import com.portal.dto.UserSummary;
import com.portal.entity.*;
import com.portal.exception.BadRequestException;
import com.portal.exception.ResourceNotFoundException;
import com.portal.repository.ApplicationRepository;
import com.portal.repository.JobRepository;
import com.portal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    @Transactional(readOnly = true)
    public StatsResponse stats() {
        Map<String, Long> byStatus = new LinkedHashMap<>();
        for (ApplicationStatus s : ApplicationStatus.values()) {
            byStatus.put(s.name(), applicationRepository.countByStatus(s));
        }
        return new StatsResponse(
                userRepository.count(),
                userRepository.countByRole(Role.STUDENT),
                userRepository.countByRole(Role.RECRUITER),
                jobRepository.countByType(JobType.JOB),
                jobRepository.countByType(JobType.INTERNSHIP),
                jobRepository.countByStatus(JobStatus.OPEN),
                applicationRepository.count(),
                byStatus);
    }

    @Transactional(readOnly = true)
    public List<UserSummary> users() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream()
                .map(UserSummary::from).toList();
    }

    @Transactional
    public UserSummary toggleUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (user.getRole() == Role.ADMIN) {
            throw new BadRequestException("Admin accounts cannot be disabled");
        }
        user.setEnabled(!user.isEnabled());
        return UserSummary.from(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public List<JobResponse> allJobs() {
        return jobRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt")).stream()
                .map(j -> JobResponse.from(j, applicationRepository.countByJobId(j.getId())))
                .toList();
    }
}
