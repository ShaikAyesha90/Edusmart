# EduSmart – Development Flowchart

## Finalized Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Angular 17+ |
| **UI Framework** | Tailwind CSS |
| **Primary Color** | Sky Blue (`sky-500`, `sky-600`) |
| **Backend** | Java (Spring Boot 3.x) |
| **Database** | MySQL 8.0+ |
| **Authentication** | JWT + OAuth 2.0 |
| **API** | RESTful APIs |
| **UI Design** | State-of-the-Art Modern Design |

---

## End-to-End Development Flowchart

```mermaid
flowchart TB
    subgraph PHASE1["📦 PHASE 1: PROJECT SETUP (Week 1-2)"]
        A1[Install Development Tools] --> A2[Setup Git Repository]
        A2 --> A3[Initialize Spring Boot Backend]
        A3 --> A4[Initialize Angular Frontend]
        A4 --> A5[Configure Tailwind CSS with Sky Blue Theme]
        A5 --> A6[Design MySQL Database Schema]
        A6 --> A7[Create Database Tables & Migrations]
    end

    subgraph PHASE2["🔐 PHASE 2: AUTHENTICATION (Week 3-4)"]
        B1[Configure Spring Security] --> B2[Implement JWT Token Service]
        B2 --> B3[Create OAuth 2.0 Integration]
        B3 --> B4[Build Auth REST APIs]
        B4 --> B5[Create Angular Login Page]
        B5 --> B6[Create Angular Registration Page]
        B6 --> B7[Implement Auth Guards & Interceptors]
    end

    subgraph PHASE3["📚 PHASE 3: COURSE MANAGEMENT (Week 5-7)"]
        C1[Create Course Entity & Repository] --> C2[Build Course Service Layer]
        C2 --> C3[Develop Course REST APIs]
        C3 --> C4[Create Content Upload Service]
        C4 --> C5[Build Instructor Dashboard UI]
        C5 --> C6[Create Course Catalog UI]
        C6 --> C7[Implement Video Player & Document Viewer]
    end

    subgraph PHASE4["📝 PHASE 4: ENROLLMENT & ATTENDANCE (Week 8-9)"]
        D1[Create Enrollment Entity] --> D2[Build Enrollment APIs]
        D2 --> D3[Create Attendance Entity]
        D3 --> D4[Build Attendance APIs]
        D4 --> D5[Create Student My Courses Page]
        D5 --> D6[Build Attendance Tracking UI]
    end

    subgraph PHASE5["✅ PHASE 5: ASSESSMENT & GRADING (Week 10-12)"]
        E1[Create Assessment Entity] --> E2[Create Question Entity]
        E2 --> E3[Build Assessment APIs]
        E3 --> E4[Implement Auto-Grading Engine]
        E4 --> E5[Create Quiz/Exam Builder UI]
        E5 --> E6[Build Exam Taking Interface]
        E6 --> E7[Create Grading Dashboard]
    end

    subgraph PHASE6["📊 PHASE 6: ANALYTICS (Week 13-14)"]
        F1[Create Analytics Service] --> F2[Build Reporting APIs]
        F2 --> F3[Create Student Dashboard]
        F3 --> F4[Create Instructor Analytics]
        F4 --> F5[Build Admin Dashboard]
        F5 --> F6[Implement Export Features]
    end

    subgraph PHASE7["🧪 PHASE 7: TESTING (Week 15-16)"]
        G1[Write JUnit Unit Tests] --> G2[Create API Integration Tests]
        G2 --> G3[Write Angular Component Tests]
        G3 --> G4[Create E2E Tests with Cypress]
        G4 --> G5[Perform Load Testing]
        G5 --> G6[Security Audit]
    end

    subgraph PHASE8["🚀 PHASE 8: DEPLOYMENT (Week 17-18)"]
        H1[Containerize with Docker] --> H2[Setup CI/CD Pipeline]
        H2 --> H3[Configure Cloud Infrastructure]
        H3 --> H4[Deploy to Production]
        H4 --> H5[Setup Monitoring & Logging]
        H5 --> H6[Go Live!]
    end

    PHASE1 --> PHASE2
    PHASE2 --> PHASE3
    PHASE3 --> PHASE4
    PHASE4 --> PHASE5
    PHASE5 --> PHASE6
    PHASE6 --> PHASE7
    PHASE7 --> PHASE8

    style PHASE1 fill:#0ea5e9,color:#fff
    style PHASE2 fill:#38bdf8,color:#000
    style PHASE3 fill:#7dd3fc,color:#000
    style PHASE4 fill:#0284c7,color:#fff
    style PHASE5 fill:#0369a1,color:#fff
    style PHASE6 fill:#075985,color:#fff
    style PHASE7 fill:#0c4a6e,color:#fff
    style PHASE8 fill:#082f49,color:#fff
```

---

## Detailed Module Development Flow

```mermaid
flowchart LR
    subgraph Backend["🔧 SPRING BOOT BACKEND"]
        direction TB
        BE1[Entity/Model] --> BE2[Repository]
        BE2 --> BE3[Service]
        BE3 --> BE4[Controller/API]
        BE4 --> BE5[Security/JWT]
    end

    subgraph Database["🗄️ MYSQL DATABASE"]
        direction TB
        DB1[(Users Table)]
        DB2[(Courses Table)]
        DB3[(Enrollments Table)]
        DB4[(Assessments Table)]
        DB5[(Grades Table)]
    end

    subgraph Frontend["🎨 ANGULAR FRONTEND"]
        direction TB
        FE1[Components] --> FE2[Services]
        FE2 --> FE3[Guards]
        FE3 --> FE4[Pages/Views]
        FE4 --> FE5[Tailwind Styling]
    end

    Backend <-->|REST API| Frontend
    Backend <-->|JPA/Hibernate| Database

    style Backend fill:#22c55e,color:#fff
    style Database fill:#eab308,color:#000
    style Frontend fill:#0ea5e9,color:#fff
```

---

## User Flow Diagram

```mermaid
flowchart TB
    subgraph Users["👥 USER TYPES"]
        Student[🎓 Student]
        Instructor[👨‍🏫 Instructor]
        Admin[👨‍💼 Admin]
    end

    subgraph Auth["🔐 AUTHENTICATION"]
        Login[Login Page]
        Register[Registration]
        JWT[JWT Token]
    end

    subgraph StudentFlow["🎓 STUDENT JOURNEY"]
        S1[Browse Courses] --> S2[Enroll in Course]
        S2 --> S3[View Lessons]
        S3 --> S4[Take Assessment]
        S4 --> S5[View Grades]
        S5 --> S6[Track Progress]
    end

    subgraph InstructorFlow["👨‍🏫 INSTRUCTOR JOURNEY"]
        I1[Create Course] --> I2[Add Modules/Lessons]
        I2 --> I3[Upload Content]
        I3 --> I4[Create Assessments]
        I4 --> I5[Grade Students]
        I5 --> I6[View Analytics]
    end

    subgraph AdminFlow["👨‍💼 ADMIN JOURNEY"]
        AD1[Manage Users] --> AD2[Monitor Platform]
        AD2 --> AD3[Generate Reports]
        AD3 --> AD4[System Settings]
    end

    Student --> Login
    Instructor --> Login
    Admin --> Login
    Login --> JWT
    JWT --> StudentFlow
    JWT --> InstructorFlow
    JWT --> AdminFlow

    style Users fill:#0ea5e9,color:#fff
    style Auth fill:#f59e0b,color:#000
    style StudentFlow fill:#10b981,color:#fff
    style InstructorFlow fill:#8b5cf6,color:#fff
    style AdminFlow fill:#ef4444,color:#fff
```

---

## API Architecture Flow

```mermaid
flowchart LR
    subgraph Client["🌐 ANGULAR CLIENT"]
        UI[UI Components]
        HTTP[HTTP Client]
        Auth[Auth Interceptor]
    end

    subgraph API["🔌 REST API LAYER"]
        AuthAPI["/api/auth/*"]
        UserAPI["/api/users/*"]
        CourseAPI["/api/courses/*"]
        EnrollAPI["/api/enrollments/*"]
        AssessAPI["/api/assessments/*"]
        GradeAPI["/api/grades/*"]
        AnalyticsAPI["/api/analytics/*"]
    end

    subgraph Security["🛡️ SECURITY LAYER"]
        JWTFilter[JWT Filter]
        CORS[CORS Config]
        RoleAuth[Role Authorization]
    end

    subgraph Services["⚙️ SERVICE LAYER"]
        UserService[User Service]
        CourseService[Course Service]
        GradeService[Grade Service]
        AnalyticsService[Analytics Service]
    end

    subgraph Data["💾 DATA LAYER"]
        Repos[JPA Repositories]
        MySQL[(MySQL DB)]
    end

    UI --> HTTP
    HTTP --> Auth
    Auth --> API
    API --> Security
    Security --> Services
    Services --> Repos
    Repos --> MySQL

    style Client fill:#0ea5e9,color:#fff
    style API fill:#22c55e,color:#fff
    style Security fill:#f59e0b,color:#000
    style Services fill:#8b5cf6,color:#fff
    style Data fill:#ef4444,color:#fff
```

---

## CI/CD Pipeline Flow

```mermaid
flowchart LR
    subgraph Dev["💻 DEVELOPMENT"]
        Code[Write Code]
        Commit[Git Commit]
        Push[Git Push]
    end

    subgraph CI["🔄 CONTINUOUS INTEGRATION"]
        Build[Build Project]
        Test[Run Tests]
        Lint[Code Quality Check]
        Security[Security Scan]
    end

    subgraph CD["🚀 CONTINUOUS DEPLOYMENT"]
        Docker[Build Docker Image]
        Registry[Push to Registry]
        Deploy[Deploy to Cloud]
    end

    subgraph Prod["☁️ PRODUCTION"]
        Server[Cloud Server]
        Monitor[Monitoring]
        Logs[Logging]
    end

    Code --> Commit --> Push
    Push --> Build --> Test --> Lint --> Security
    Security --> Docker --> Registry --> Deploy
    Deploy --> Server --> Monitor --> Logs

    style Dev fill:#0ea5e9,color:#fff
    style CI fill:#22c55e,color:#fff
    style CD fill:#f59e0b,color:#000
    style Prod fill:#8b5cf6,color:#fff
```

---

## Tailwind CSS Theme Configuration

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',  // Main Sky Blue
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    }
  },
  plugins: []
}
```

---

## UI Design Principles (State-of-the-Art)

| Aspect | Implementation |
|--------|----------------|
| **Color Scheme** | Sky Blue primary with dark mode support |
| **Typography** | Inter / Outfit font family |
| **Components** | Glassmorphism cards, smooth gradients |
| **Animations** | Micro-interactions, hover effects |
| **Layout** | Responsive grid, mobile-first |
| **Icons** | Heroicons / Lucide Icons |
| **Charts** | Chart.js / ng2-charts with sky-blue theme |

---

## Quick Reference: Development Commands

```bash
# Backend (Spring Boot)
cd edusmart-backend
./mvnw spring-boot:run

# Frontend (Angular)
cd edusmart-frontend
npm install
ng serve

# Database (MySQL)
mysql -u root -p edusmart_db

# Build for Production
./mvnw clean package
ng build --configuration=production
```
