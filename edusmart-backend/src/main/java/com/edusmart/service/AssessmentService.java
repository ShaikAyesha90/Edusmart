package com.edusmart.service;

import com.edusmart.dto.AssessmentDTO;
import com.edusmart.exception.BadRequestException;
import com.edusmart.exception.ResourceNotFoundException;
import com.edusmart.model.*;
import com.edusmart.repository.AssessmentRepository;
import com.edusmart.repository.CourseRepository;
import com.edusmart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    @Transactional
    public AssessmentDTO createAssessment(AssessmentDTO assessmentDTO, Long instructorId) {
        Course course = courseRepository.findById(assessmentDTO.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", assessmentDTO.getCourseId()));

        // Verify instructor owns the course
        if (!course.getInstructor().getId().equals(instructorId)) {
            throw new BadRequestException("You can only create assessments for your own courses");
        }

        Assessment assessment = Assessment.builder()
                .title(assessmentDTO.getTitle())
                .description(assessmentDTO.getDescription())
                .course(course)
                .type(assessmentDTO.getType())
                .maxScore(assessmentDTO.getMaxScore())
                .dueDate(assessmentDTO.getDueDate())
                .status(AssessmentStatus.DRAFT)
                .build();

        assessmentRepository.save(assessment);
        return mapToDTO(assessment);
    }

    public List<AssessmentDTO> getCourseAssessments(Long courseId) {
        return assessmentRepository.findByCourseId(courseId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<AssessmentDTO> getPublishedCourseAssessments(Long courseId) {
        return assessmentRepository.findByCourseIdAndStatus(courseId, AssessmentStatus.PUBLISHED).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public AssessmentDTO getAssessmentById(Long id) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", id));
        return mapToDTO(assessment);
    }

    @Transactional
    public AssessmentDTO updateAssessment(Long id, AssessmentDTO assessmentDTO, Long instructorId) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", id));

        if (!assessment.getCourse().getInstructor().getId().equals(instructorId)) {
            throw new BadRequestException("You can only update your own assessments");
        }

        assessment.setTitle(assessmentDTO.getTitle());
        assessment.setDescription(assessmentDTO.getDescription());
        assessment.setType(assessmentDTO.getType());
        assessment.setMaxScore(assessmentDTO.getMaxScore());
        assessment.setDueDate(assessmentDTO.getDueDate());

        assessmentRepository.save(assessment);
        return mapToDTO(assessment);
    }

    @Transactional
    public AssessmentDTO publishAssessment(Long id, Long instructorId) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", id));

        if (!assessment.getCourse().getInstructor().getId().equals(instructorId)) {
            throw new BadRequestException("You can only publish your own assessments");
        }

        assessment.setStatus(AssessmentStatus.PUBLISHED);
        assessmentRepository.save(assessment);
        return mapToDTO(assessment);
    }

    @Transactional
    public void deleteAssessment(Long id, Long instructorId) {
        Assessment assessment = assessmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Assessment", "id", id));

        if (!assessment.getCourse().getInstructor().getId().equals(instructorId)) {
            throw new BadRequestException("You can only delete your own assessments");
        }

        assessmentRepository.delete(assessment);
    }

    private AssessmentDTO mapToDTO(Assessment assessment) {
        return AssessmentDTO.builder()
                .id(assessment.getId())
                .title(assessment.getTitle())
                .description(assessment.getDescription())
                .courseId(assessment.getCourse().getId())
                .courseTitle(assessment.getCourse().getTitle())
                .type(assessment.getType())
                .maxScore(assessment.getMaxScore())
                .dueDate(assessment.getDueDate())
                .status(assessment.getStatus())
                .createdAt(assessment.getCreatedAt())
                .build();
    }
}
