package com.edusmart.controller;

import com.edusmart.dto.ApiResponse;
import com.edusmart.dto.AssessmentDTO;
import com.edusmart.model.User;
import com.edusmart.service.AssessmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessments")
@RequiredArgsConstructor
public class AssessmentController {

    private final AssessmentService assessmentService;

    @PostMapping
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<AssessmentDTO>> createAssessment(
            @Valid @RequestBody AssessmentDTO assessmentDTO,
            @AuthenticationPrincipal User user) {
        AssessmentDTO created = assessmentService.createAssessment(assessmentDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Assessment created successfully", created));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<ApiResponse<List<AssessmentDTO>>> getCourseAssessments(@PathVariable Long courseId) {
        List<AssessmentDTO> assessments = assessmentService.getCourseAssessments(courseId);
        return ResponseEntity.ok(ApiResponse.success(assessments));
    }

    @GetMapping("/course/{courseId}/published")
    public ResponseEntity<ApiResponse<List<AssessmentDTO>>> getPublishedCourseAssessments(@PathVariable Long courseId) {
        List<AssessmentDTO> assessments = assessmentService.getPublishedCourseAssessments(courseId);
        return ResponseEntity.ok(ApiResponse.success(assessments));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<AssessmentDTO>> getAssessmentById(@PathVariable Long id) {
        AssessmentDTO assessment = assessmentService.getAssessmentById(id);
        return ResponseEntity.ok(ApiResponse.success(assessment));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<AssessmentDTO>> updateAssessment(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentDTO assessmentDTO,
            @AuthenticationPrincipal User user) {
        AssessmentDTO updated = assessmentService.updateAssessment(id, assessmentDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Assessment updated successfully", updated));
    }

    @PutMapping("/{id}/publish")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<AssessmentDTO>> publishAssessment(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        AssessmentDTO published = assessmentService.publishAssessment(id, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Assessment published successfully", published));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteAssessment(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        assessmentService.deleteAssessment(id, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Assessment deleted successfully", null));
    }
}
