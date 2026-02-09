package com.edusmart.controller;

import com.edusmart.dto.ApiResponse;
import com.edusmart.dto.AttendanceDTO;
import com.edusmart.model.User;
import com.edusmart.service.AttendanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<AttendanceDTO>> markAttendance(
            @Valid @RequestBody AttendanceDTO attendanceDTO,
            @AuthenticationPrincipal User user) {
        AttendanceDTO marked = attendanceService.markAttendance(attendanceDTO, user.getId());
        return ResponseEntity.ok(ApiResponse.success("Attendance marked successfully", marked));
    }

    @GetMapping("/my-attendance")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getMyAttendance(@AuthenticationPrincipal User user) {
        List<AttendanceDTO> attendance = attendanceService.getStudentAttendance(user.getId());
        return ResponseEntity.ok(ApiResponse.success(attendance));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getStudentAttendance(@PathVariable Long studentId) {
        List<AttendanceDTO> attendance = attendanceService.getStudentAttendance(studentId);
        return ResponseEntity.ok(ApiResponse.success(attendance));
    }

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getCourseAttendance(@PathVariable Long courseId) {
        List<AttendanceDTO> attendance = attendanceService.getCourseAttendance(courseId);
        return ResponseEntity.ok(ApiResponse.success(attendance));
    }

    @GetMapping("/course/{courseId}/session")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    public ResponseEntity<ApiResponse<List<AttendanceDTO>>> getSessionAttendance(
            @PathVariable Long courseId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<AttendanceDTO> attendance = attendanceService.getSessionAttendance(courseId, date);
        return ResponseEntity.ok(ApiResponse.success(attendance));
    }

    @GetMapping("/student/{studentId}/course/{courseId}/percentage")
    public ResponseEntity<ApiResponse<Double>> getStudentAttendancePercentage(
            @PathVariable Long studentId,
            @PathVariable Long courseId) {
        Double percentage = attendanceService.getStudentAttendancePercentage(studentId, courseId);
        return ResponseEntity.ok(ApiResponse.success(percentage));
    }
}
