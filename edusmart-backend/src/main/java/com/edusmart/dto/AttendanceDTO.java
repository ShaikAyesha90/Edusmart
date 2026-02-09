package com.edusmart.dto;

import com.edusmart.model.AttendanceStatus;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceDTO {
    private Long id;

    @NotNull(message = "Student ID is required")
    private Long studentId;

    private String studentName;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    private String courseTitle;

    @NotNull(message = "Session date is required")
    private LocalDate sessionDate;

    @NotNull(message = "Status is required")
    private AttendanceStatus status;

    private LocalDateTime markedAt;
    private Long markedById;
    private String markedByName;
}
