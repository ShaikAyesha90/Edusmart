package com.edusmart.repository;

import com.edusmart.model.Assessment;
import com.edusmart.model.AssessmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {

    List<Assessment> findByCourseId(Long courseId);

    List<Assessment> findByCourseIdAndStatus(Long courseId, AssessmentStatus status);
}
