package com.edusmart.dto;

import com.edusmart.model.CourseStatus;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CourseDTO {
    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    private String description;
    private Long instructorId;
    private String instructorName;
    private CourseStatus status;
    private LocalDateTime createdAt;
}
