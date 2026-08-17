/**
 * AI College Super Agent - Real Student Attendance Profile & Data Vault
 */

export const INITIAL_STUDENT_PROFILE = {
    name: "Shaik",
    major: "B.Tech Computer Science & AI",
    semester: 3,
    college: "Tech University",
    targetAttendance: 75,

    // Real User Subject-wise Attendance Data (12 Subjects)
    attendance: [
        {
            code: "APPTITUDE",
            subject: "Quantitative Aptitude",
            attended: 4,
            total: 4,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23PHY102",
            subject: "Engineering Physics",
            attended: 10,
            total: 12,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23ENG901",
            subject: "Professional English",
            attended: 3,
            total: 7,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI107",
            subject: "AI Fundamentals",
            attended: 12,
            total: 14,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI108",
            subject: "Data Structures & Lab",
            attended: 12,
            total: 14,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI109",
            subject: "Python Programming",
            attended: 13,
            total: 14,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI205",
            subject: "Object Oriented Programming",
            attended: 12,
            total: 15,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI206",
            subject: "Computer Organization",
            attended: 12,
            total: 15,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI4M02",
            subject: "Discrete Mathematics",
            attended: 9,
            total: 11,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI603",
            subject: "AI Ethics & Society",
            attended: 12,
            total: 12,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "23CAI4M07",
            subject: "Database Systems",
            attended: 7,
            total: 11,
            target: 75,
            professor: "Faculty"
        },
        {
            code: "Verbal III",
            subject: "Verbal Ability III",
            attended: 4,
            total: 5,
            target: 75,
            professor: "Faculty"
        }
    ],

    // Weekly Timetable
    timetable: [
        { day: "Monday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Python Programming", code: "23CAI109", room: "Lab 1" },
            { time: "10:15 AM - 11:15 AM", subject: "Engineering Physics", code: "23PHY102", room: "Hall B" },
            { time: "11:30 AM - 12:30 PM", subject: "AI Fundamentals", code: "23CAI107", room: "Hall A" },
            { time: "02:00 PM - 04:00 PM", subject: "Data Structures Lab", code: "23CAI108", room: "Comp Center" }
        ]},
        { day: "Tuesday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Database Systems", code: "23CAI4M07", room: "Hall C" },
            { time: "10:15 AM - 11:15 AM", subject: "Professional English", code: "23ENG901", room: "Hall A" },
            { time: "11:30 AM - 12:30 PM", subject: "Quantitative Aptitude", code: "APPTITUDE", room: "Hall B" },
            { time: "02:00 PM - 04:00 PM", subject: "Object Oriented Prog Lab", code: "23CAI205", room: "Lab 2" }
        ]}
    ],

    // Exam Schedule
    exams: [
        {
            code: "23CAI4M07",
            subject: "Database Systems",
            type: "Mid-Term Examination",
            date: "2026-08-21",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: ER Models & SQL Joins", "Unit 2: Normalization (3NF & BCNF)", "Unit 3: Transaction ACID Properties"],
            priority: "URGENT",
            status: "Low Attendance (63.6%) - High Revision Needed"
        },
        {
            code: "23ENG901",
            subject: "Professional English",
            type: "Mid-Term Examination",
            date: "2026-08-24",
            time: "02:00 PM - 04:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Technical Writing", "Unit 2: Presentation Skills"],
            priority: "CRITICAL",
            status: "Critical Attendance Alert (42.8%)"
        },
        {
            code: "23PHY102",
            subject: "Engineering Physics",
            type: "Mid-Term Examination",
            date: "2026-08-27",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Quantum Mechanics", "Unit 2: Fiber Optics & Lasers"],
            priority: "MEDIUM",
            status: "Good Standing (83.3%)"
        }
    ],

    // Subject Notes & Syllabus Documents
    documents: [
        {
            id: "doc-1",
            title: "Database Systems (23CAI4M07) Quick Revision Notes",
            type: "Notes",
            subject: "Database Systems",
            code: "23CAI4M07",
            content: `Database Systems (23CAI4M07) Core Concepts:
- Normalization Rules: 1NF (Atomic values), 2NF (No partial dependencies), 3NF (No transitive dependencies), BCNF (Strict determinant is candidate key).
- Relational Algebra: Selection (sigma), Projection (pi), Cartesian Product (X), Joins (Inner, Left Outer, Right Outer).
- Transaction Management: ACID properties (Atomicity, Consistency, Isolation, Durability). 2-Phase Locking protocol (2PL) prevents conflict serializability errors.`
        },
        {
            id: "doc-2",
            title: "Python & AI Fundamentals (23CAI109 / 23CAI107) Notes",
            type: "Notes",
            subject: "Python Programming",
            code: "23CAI109",
            content: `Python & AI Fundamentals Short Summary:
- Data Structures in Python: Lists (mutable), Tuples (immutable), Sets (unique elements), Dictionaries (Key-Value pairs O(1) lookup).
- Machine Learning Basics: Supervised Learning (Regression, Classification) vs Unsupervised (K-Means Clustering, PCA).
- Key Libraries: NumPy (Array computations), Pandas (DataFrames), Scikit-Learn.`
        }
    ]
};
