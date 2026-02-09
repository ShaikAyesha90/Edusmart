package com.edusmart.service;

import com.edusmart.dto.AttendanceDTO;
import com.edusmart.exception.BadRequestException;
import com.edusmart.exception.ResourceNotFoundException;
import com.edusmart.model.*;
import com.edusmart.repository.AttendanceRepository;
import com.edusmart.repository.CourseRepository;
import com.edusmart.repository.EnrollmentRepository;
import com.edusmart.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;

    @Transactional
    public AttendanceDTO markAttendance(AttendanceDTO attendanceDTO, Long markedById) {
        User student = userRepository.findById(attendanceDTO.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", attendanceDTO.getStudentId()));

        Course course = courseRepository.findById(attendanceDTO.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", attendanceDTO.getCourseId()));

        User markedBy = userRepository.findById(markedById)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", markedById));

        // Verify student is enrolled
        if (!enrollmentRepository.existsByStudentIdAndCourseId(student.getId(), course.getId())) {
            throw new BadRequestException("Student is not enrolled in this course");
        }

        // Check if attendance already exists for this session
        Attendance attendance = attendanceRepository
                .findByStudentIdAndCourseIdAndSessionDate(student.getId(), course.getId(),
                        attendanceDTO.getSessionDate())
                .orElse(null);

        if (attendance == null) {
            attendance = Attendance.builder()
                    .student(student)
                    .course(course)
                    .sessionDate(attendanceDTO.getSessionDate())
                    .status(attendanceDTO.getStatus())
                    .markedBy(markedBy)
                    .markedAt(LocalDateTime.now())
                    .build();
        } else {
            attendance.setStatus(attendanceDTO.getStatus());
            attendance.setMarkedBy(markedBy);
            attendance.setMarkedAt(LocalDateTime.now());
        }

        attendanceRepository.save(attendance);
        return mapToDTO(attendance);
    }

    public List<AttendanceDTO> getStudentAttendance(Long studentId) {
        return attendanceRepository.findByStudentId(studentId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getCourseAttendance(Long courseId) {
        return attendanceRepository.findByCourseId(courseId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getSessionAttendance(Long courseId, LocalDate sessionDate) {
        return attendanceRepository.findByCourseIdAndSessionDate(courseId, sessionDate).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public Long getStudentPresentCount(Long studentId, Long courseId) {
        return attendanceRepository.countByStudentIdAndCourseIdAndStatus(studentId, courseId, AttendanceStatus.PRESENT);
    }

    public Double getStudentAttendancePercentage(Long studentId, Long courseId) {
        List<Attendance> allAttendance = attendanceRepository.findByCourseId(courseId).stream()
                .filter(a -> a.getStudent().getId().equals(studentId))
                .collect(Collectors.toList());

        if (allAttendance.isEmpty()) {
            return 0.0;
        }

        long presentCount = allAttendance.stream()
                .filter(a -> a.getStatus() == AttendanceStatus.PRESENT || a.getStatus() == AttendanceStatus.LATE)
                .count();

        return (presentCount * 100.0) / allAttendance.size();
    }

    private AttendanceDTO mapToDTO(Attendance attendance) {
        return AttendanceDTO.builder()
                .id(attendance.getId())
                .studentId(attendance.getStudent().getId())
                .studentName(attendance.getStudent().getName())
                .courseId(attendance.getCourse().getId())
                .courseTitle(attendance.getCourse().getTitle())
                .sessionDate(attendance.getSessionDate())
                .status(attendance.getStatus())
                .markedAt(attendance.getMarkedAt())
                .markedById(attendance.getMarkedBy() != null ? attendance.getMarkedBy().getId() : null)
                .markedByName(attendance.getMarkedBy() != null ? attendance.getMarkedBy().getName() : null)
                .build();
    }
}
