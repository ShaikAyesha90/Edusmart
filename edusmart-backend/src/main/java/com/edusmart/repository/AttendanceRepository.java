package com.edusmart.repository;

import com.edusmart.model.Attendance;
import com.edusmart.model.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByStudentId(Long studentId);

    List<Attendance> findByCourseId(Long courseId);

    List<Attendance> findByCourseIdAndSessionDate(Long courseId, LocalDate sessionDate);

    Optional<Attendance> findByStudentIdAndCourseIdAndSessionDate(Long studentId, Long courseId, LocalDate sessionDate);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.student.id = :studentId AND a.course.id = :courseId AND a.status = :status")
    Long countByStudentIdAndCourseIdAndStatus(Long studentId, Long courseId, AttendanceStatus status);
}
