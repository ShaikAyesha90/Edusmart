package com.edusmart.controller;

import com.edusmart.dto.ApiResponse;
import com.edusmart.dto.CourseDTO;
import com.edusmart.model.User;
import com.edusmart.service.CourseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @PostMapping
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<CourseDTO>> createCourse(
            @Valid @RequestBody CourseDTO courseDTO,
            @AuthenticationPrincipal User user) {
        CourseDTO created = courseService.createCourse(courseDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Course created successfully", created));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseDTO>>> getAllCourses() {
        List<CourseDTO> courses = courseService.getAllCourses();
        return ResponseEntity.ok(ApiResponse.success(courses));
    }

    @GetMapping("/published")
    public ResponseEntity<ApiResponse<List<CourseDTO>>> getPublishedCourses() {
        List<CourseDTO> courses = courseService.getPublishedCourses();
        return ResponseEntity.ok(ApiResponse.success(courses));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseDTO>> getCourseById(@PathVariable Long id) {
        CourseDTO course = courseService.getCourseById(id);
        return ResponseEntity.ok(ApiResponse.success(course));
    }

    @GetMapping("/instructor/{instructorId}")
    public ResponseEntity<ApiResponse<List<CourseDTO>>> getCoursesByInstructor(@PathVariable Long instructorId) {
        List<CourseDTO> courses = courseService.getCoursesByInstructor(instructorId);
        return ResponseEntity.ok(ApiResponse.success(courses));
    }

    @GetMapping("/my-courses")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<CourseDTO>>> getMyCourses(@AuthenticationPrincipal User user) {
        List<CourseDTO> courses = courseService.getCoursesByInstructor(user.getId());
        return ResponseEntity.ok(ApiResponse.success(courses));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<CourseDTO>>> searchCourses(@RequestParam String title) {
        List<CourseDTO> courses = courseService.searchCourses(title);
        return ResponseEntity.ok(ApiResponse.success(courses));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<CourseDTO>> updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody CourseDTO courseDTO,
            @AuthenticationPrincipal User user) {
        CourseDTO updated = courseService.updateCourse(id, courseDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Course updated successfully", updated));
    }

    @PutMapping("/{id}/publish")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<CourseDTO>> publishCourse(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        CourseDTO published = courseService.publishCourse(id, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Course published successfully", published));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        courseService.deleteCourse(id, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Course deleted successfully", null));
    }
}
