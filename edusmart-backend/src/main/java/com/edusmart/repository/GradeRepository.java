package com.edusmart.repository;

import com.edusmart.model.Grade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {

    List<Grade> findByStudentId(Long studentId);

    List<Grade> findByAssessmentId(Long assessmentId);

    Optional<Grade> findByStudentIdAndAssessmentId(Long studentId, Long assessmentId);

    @Query("SELECT AVG(g.score) FROM Grade g WHERE g.assessment.id = :assessmentId")
    Double findAverageScoreByAssessmentId(Long assessmentId);

    @Query("SELECT AVG(g.score) FROM Grade g WHERE g.student.id = :studentId")
    Double findAverageScoreByStudentId(Long studentId);
}
