package com.portal.repository;

import com.portal.entity.Application;
import com.portal.entity.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    boolean existsByStudentIdAndJobId(Long studentId, Long jobId);

    List<Application> findByStudentIdOrderByAppliedAtDesc(Long studentId);

    List<Application> findByJobIdOrderByAppliedAtDesc(Long jobId);

    List<Application> findByJobCompanyUserIdOrderByAppliedAtDesc(Long userId);

    long countByStatus(ApplicationStatus status);

    long countByJobId(Long jobId);
}
