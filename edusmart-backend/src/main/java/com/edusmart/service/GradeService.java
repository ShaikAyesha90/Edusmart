package com.edusmart.service;

import com.edusmart.dto.GradeDTO;
import com.edusmart.exception.BadRequestException;
import com.edusmart.exception.ResourceNotFoundException;
import com.edusmart.model.*;
import com.edusmart.repository.AssessmentRepository;
import com.edusmart.repository.EnrollmentRepository;
import com.edusmart.repository.GradeRepository;
import com.edusmart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GradeService {

    private final GradeRepository gradeRepository;
    private final UserRepository userRepository;
    private final AssessmentRepository assessmentRepository;
    private final EnrollmentRepository enrollmentRepository;

    @Transactional
    public GradeDTO submitGrade(GradeDTO gradeDTO, Long graderId) {
        User student = userRepository.findById(gradeDTO.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", gradeDTO.getStudentId()));

        Assessment assessment = assessmentRepository.findById(gradeDTO.getAssessmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", gradeDTO.getAssessmentId()));

        User grader = userRepository.findById(graderId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", graderId));

        // Verify student is enrolled in the course
        if (!enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), assessment.getCourse().getId())) {
            throw new BadRequestException("Student is not enrolled in this course");
        }

        // Validate score
        if (gradeDTO.getScore() > assessment.getMaxScore()) {
            throw new BadRequestException("Score cannot exceed max score of " + assessment.getMaxScore());
        }

        // Check if grade already exists
        Grade grade = gradeRepository.findByStudentIdAndAssessmentId(student.getId(), assessment.getId())
                .orElse(null);

        if (grade == null) {
            grade = Grade.builder()
                    .student(student)
                    .assessment(assessment)
                    .score(gradeDTO.getScore())
                    .feedback(gradeDTO.getFeedback())
                    .gradedBy(grader)
                    .gradedAt(LocalDateTime.now())
                    .build();
        } else {
            grade.setScore(gradeDTO.getScore());
            grade.setFeedback(gradeDTO.getFeedback());
            grade.setGradedBy(grader);
            grade.setGradedAt(LocalDateTime.now());
        }

        gradeRepository.save(grade);
        return mapToDTO(grade);
    }

    public List<GradeDTO> getStudentGrades(Long studentId) {
        return gradeRepository.findByStudentId(studentId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<GradeDTO> getAssessmentGrades(Long assessmentId) {
        return gradeRepository.findByAssessmentId(assessmentId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public GradeDTO getGradeById(Long id) {
        Grade grade = gradeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Grade", "id", id));
        return mapToDTO(grade);
    }

    public GradeDTO getStudentAssessmentGrade(Long studentId, Long assessmentId) {
        Grade grade = gradeRepository.findByStudentIdAndAssessmentId(studentId, assessmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Grade not found for student and assessment"));
        return mapToDTO(grade);
    }

    public Double getStudentAverageScore(Long studentId) {
        Double avg = gradeRepository.findAverageScoreByStudentId(studentId);
        return avg != null ? avg : 0.0;
    }

    public Double getAssessmentAverageScore(Long assessmentId) {
        Double avg = gradeRepository.findAverageScoreByAssessmentId(assessmentId);
        return avg != null ? avg : 0.0;
    }

    @Transactional
    public GradeDTO updateGrade(Long id, GradeDTO gradeDTO, Long graderId) {
        Grade grade = gradeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Grade", "id", id));

        User grader = userRepository.findById(graderId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", graderId));

        if (gradeDTO.getScore() > grade.getAssessment().getMaxScore()) {
            throw new BadRequestException("Score cannot exceed max score");
        }

        grade.setScore(gradeDTO.getScore());
        grade.setFeedback(gradeDTO.getFeedback());
        grade.setGradedBy(grader);
        grade.setGradedAt(LocalDateTime.now());

        gradeRepository.save(grade);
        return mapToDTO(grade);
    }

    private GradeDTO mapToDTO(Grade grade) {
        return GradeDTO.builder()
                .id(grade.getId())
                .studentId(grade.getStudent().getId())
                .studentName(grade.getStudent().getName())
                .assessmentId(grade.getAssessment().getId())
                .assessmentTitle(grade.getAssessment().getTitle())
                .score(grade.getScore())
                .maxScore(grade.getAssessment().getMaxScore())
                .feedback(grade.getFeedback())
                .gradedAt(grade.getGradedAt())
                .gradedById(grade.getGradedBy() != null ? grade.getGradedBy().getId() : null)
                .gradedByName(grade.getGradedBy() != null ? grade.getGradedBy().getName() : null)
                .build();
    }
}
