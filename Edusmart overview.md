# Project: EduSmart – Digital Learning & Assessment Management System

## 1. Introduction

EduSmart is designed for schools, colleges, and training institutes to manage online courses, student enrollment, and assessments in a centralized web application. The platform integrates course creation, virtual classrooms, and automated grading workflows. It supports multiple learning modes (self-paced, instructor-led), provides dashboards for student progress, and enables secure exam management. EduSmart improves learning outcomes, reduces administrative overhead, and ensures compliance with academic standards.

Supports backend development using **Java (Spring Boot)** and **.NET (ASP.NET Core)**.

## 2. Module Overview

- 2.1 Student & Instructor Registration Module
- 2.2 Course Creation & Content Management Module
- 2.3 Enrollment & Attendance Tracking Module
- 2.4 Assessment & Grading Module
- 2.5 Analytics & Reporting Module

## 3. Architecture Overview

- **Frontend:** Angular/React for student and instructor dashboards
- **Backend:** REST APIs for course and assessment workflows
- **Database:** MySQL/SQL Server for structured student and course data

## 4. Module-Wise Design

### 4.1 Student & Instructor Registration Module

**Features:**
- Register students and instructors
- Store personal and academic details
- Enable secure login and role-based access

**Entities:**

User
- UserID
- Name
- Role (STUDENT, INSTRUCTOR, ADMIN)
- ContactInfo
- Status

---

### 4.2 Course Creation & Content Management Module

**Features:**
- Create courses with modules and lessons
- Upload documents, videos, and quizzes
- Manage course lifecycle

**Entities:**

Course
- CourseID
- Title
- Description
- InstructorID
- Status

---

### 4.3 Enrollment & Attendance Tracking Module

**Features:**
- Enroll students in courses
- Track attendance for live sessions
- Generate attendance reports

**Entities:**

Enrollment
- EnrollmentID
- CourseID
- StudentID
- EnrollmentDate
- Status

---

### 4.4 Assessment & Grading Module

**Features:**
- Create quizzes and exams
- Automate grading for objective questions
- Publish results securely

**Entities:**

Assessment
- AssessmentID
- CourseID
- Type (QUIZ, EXAM)
- MaxScore
- Status

Grade
- GradeID
- AssessmentID
- StudentID
- Score

---

### 4.5 Analytics & Reporting Module

**Features:**
- Track student performance and course completion
- Generate academic reports
- Provide dashboards for administrators

**Entities:**

PerformanceReport
- ReportID
- Metrics (CompletionRate, AverageScore)
- GeneratedDate

## 5. Deployment Strategy

- **Local:** Developer machines with sample student and course data
- **Production:** Cloud deployment with secure APIs and dashboards

## 6. Database Design

**Tables:** User → Course → Enrollment → Assessment → Grade → PerformanceReport

## 7. User Interface Design

**Wireframes:**
- **Student Portal:** View courses, take assessments, track progress
- **Instructor Dashboard:** Create courses, manage content, grade students
- **Admin Dashboard:** Monitor enrollments, generate reports

## 8. Non-Functional Requirements

- **Performance:** Handle 100,000 concurrent users during exams
- **Security:** Encrypted data, compliance with academic integrity standards
- **Scalability:** Support multiple institutions and global learners

## 9. Assumptions & Constraints

- Students have access to internet-enabled devices
- Initial rollout for higher education institutions only
