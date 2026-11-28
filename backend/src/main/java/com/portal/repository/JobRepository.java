package com.portal.repository;

import com.portal.entity.Job;
import com.portal.entity.JobStatus;
import com.portal.entity.JobType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long>, JpaSpecificationExecutor<Job> {
    List<Job> findByCompanyUserIdOrderByCreatedAtDesc(Long userId);

    long countByType(JobType type);

    long countByStatus(JobStatus status);
}
