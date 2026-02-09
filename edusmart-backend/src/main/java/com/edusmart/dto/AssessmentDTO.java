package com.edusmart.dto;

import com.edusmart.model.AssessmentStatus;
import com.edusmart.model.AssessmentType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AssessmentDTO {
    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    private String description;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    private String courseTitle;

    @NotNull(message = "Assessment type is required")
    private AssessmentType type;

    @NotNull(message = "Max score is required")
    @Positive(message = "Max score must be positive")
    private Integer maxScore;

    private LocalDateTime dueDate;
    private AssessmentStatus status;
    private LocalDateTime createdAt;
}
