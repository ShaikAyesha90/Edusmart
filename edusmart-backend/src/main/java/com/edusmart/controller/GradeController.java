package com.edusmart.controller;

import com.edusmart.dto.ApiResponse;
import com.edusmart.dto.GradeDTO;
import com.edusmart.model.User;
import com.edusmart.service.GradeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grades")
@RequiredArgsConstructor
public class GradeController {

    private final GradeService gradeService;

    @PostMapping
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<GradeDTO>> submitGrade(
            @Valid @RequestBody GradeDTO gradeDTO,
            @AuthenticationPrincipal User user) {
        GradeDTO created = gradeService.submitGrade(gradeDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Grade submitted successfully", created));
    }

    @GetMapping("/my-grades")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<GradeDTO>>> getMyGrades(@AuthenticationPrincipal User user) {
        List<GradeDTO> grades = gradeService.getStudentGrades(user.getId());
        return ResponseEntity.ok(ApiResponse.success(grades));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<GradeDTO>>> getStudentGrades(@PathVariable Long studentId) {
        List<GradeDTO> grades = gradeService.getStudentGrades(studentId);
        return ResponseEntity.ok(ApiResponse.success(grades));
    }

    @GetMapping("/assessment/{assessmentId}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<GradeDTO>>> getAssessmentGrades(@PathVariable Long assessmentId) {
        List<GradeDTO> grades = gradeService.getAssessmentGrades(assessmentId);
        return ResponseEntity.ok(ApiResponse.success(grades));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<GradeDTO>> getGradeById(@PathVariable Long id) {
        GradeDTO grade = gradeService.getGradeById(id);
        return ResponseEntity.ok(ApiResponse.success(grade));
    }

    @GetMapping("/student/{studentId}/average")
    public ResponseEntity<ApiResponse<Double>> getStudentAverageScore(@PathVariable Long studentId) {
        Double avg = gradeService.getStudentAverageScore(studentId);
        return ResponseEntity.ok(ApiResponse.success(avg));
    }

    @GetMapping("/assessment/{assessmentId}/average")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<Double>> getAssessmentAverageScore(@PathVariable Long assessmentId) {
        Double avg = gradeService.getAssessmentAverageScore(assessmentId);
        return ResponseEntity.ok(ApiResponse.success(avg));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<GradeDTO>> updateGrade(
            @PathVariable Long id,
            @Valid @RequestBody GradeDTO gradeDTO,
            @AuthenticationPrincipal User user) {
        GradeDTO updated = gradeService.updateGrade(id, gradeDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Grade updated successfully", updated));
    }
}
