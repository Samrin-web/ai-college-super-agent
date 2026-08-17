/**
 * AI College Super Agent - Sample Student Profile & Document Vault Data
 */

export const INITIAL_STUDENT_PROFILE = {
    name: "Alex Morgan",
    major: "B.Tech Computer Science & Engineering",
    semester: 5,
    college: "Tech University",
    targetAttendance: 75,

    // Subject-wise Attendance Data
    attendance: [
        {
            code: "CS501",
            subject: "Data Structures & Algorithms",
            attended: 28,
            total: 40,
            target: 75,
            professor: "Dr. A. Sharma"
        },
        {
            code: "CS502",
            subject: "Operating Systems",
            attended: 33,
            total: 40,
            target: 75,
            professor: "Prof. R. Vance"
        },
        {
            code: "CS503",
            subject: "Database Management Systems",
            attended: 29,
            total: 39,
            target: 75,
            professor: "Dr. K. Patel"
        },
        {
            code: "CS504",
            subject: "Computer Networks",
            attended: 22,
            total: 38,
            target: 75,
            professor: "Prof. S. Gupta"
        },
        {
            code: "CS505",
            subject: "Software Engineering",
            attended: 36,
            total: 42,
            target: 75,
            professor: "Dr. M. Jenkins"
        }
    ],

    // Weekly Class Timetable
    timetable: [
        { day: "Monday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Data Structures & Algorithms", code: "CS501", room: "Hall A" },
            { time: "10:15 AM - 11:15 AM", subject: "Operating Systems", code: "CS502", room: "Lab 3" },
            { time: "11:30 AM - 12:30 PM", subject: "Computer Networks", code: "CS504", room: "Hall B" },
            { time: "02:00 PM - 04:00 PM", subject: "DBMS Lab", code: "CS503-L", room: "Computer Center" }
        ]},
        { day: "Tuesday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Software Engineering", code: "CS505", room: "Hall C" },
            { time: "10:15 AM - 11:15 AM", subject: "Database Management Systems", code: "CS503", room: "Hall A" },
            { time: "11:30 AM - 12:30 PM", subject: "Data Structures & Algorithms", code: "CS501", room: "Hall A" },
            { time: "02:00 PM - 04:00 PM", subject: "OS Lab", code: "CS502-L", room: "Lab 2" }
        ]},
        { day: "Wednesday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Computer Networks", code: "CS504", room: "Hall B" },
            { time: "10:15 AM - 11:15 AM", subject: "Data Structures & Algorithms", code: "CS501", room: "Hall A" },
            { time: "11:30 AM - 12:30 PM", subject: "Software Engineering", code: "CS505", room: "Hall C" },
            { time: "02:00 PM - 03:30 PM", subject: "Seminar & Project Guidance", code: "CS506", room: "Auditorium" }
        ]},
        { day: "Thursday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Operating Systems", code: "CS502", room: "Lab 3" },
            { time: "10:15 AM - 11:15 AM", subject: "Database Management Systems", code: "CS503", room: "Hall A" },
            { time: "11:30 AM - 12:30 PM", subject: "Computer Networks", code: "CS504", room: "Hall B" },
            { time: "02:00 PM - 04:00 PM", subject: "Networks Lab", code: "CS504-L", room: "Lab 5" }
        ]},
        { day: "Friday", slots: [
            { time: "09:00 AM - 10:00 AM", subject: "Software Engineering", code: "CS505", room: "Hall C" },
            { time: "10:15 AM - 11:15 AM", subject: "Operating Systems", code: "CS502", room: "Lab 3" },
            { time: "11:30 AM - 12:30 PM", subject: "Database Management Systems", code: "CS503", room: "Hall A" },
            { time: "02:00 PM - 03:30 PM", subject: "Tutoring & Doubt Solving", code: "CS507", room: "Room 204" }
        ]}
    ],

    // Exam Schedule
    exams: [
        {
            code: "CS504",
            subject: "Computer Networks",
            type: "Mid-Term Examination",
            date: "2026-08-21", // 4 days away
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: OSI Layer & TCP/IP Stack", "Unit 2: Physical Layer & Signal Modulation", "Unit 3: Data Link Layer & Framing algorithms"],
            priority: "URGENT",
            status: "High Revision Required"
        },
        {
            code: "CS501",
            subject: "Data Structures & Algorithms",
            type: "Mid-Term Examination",
            date: "2026-08-24", // 7 days away
            time: "02:00 PM - 04:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Dynamic Programming & Greedy Approaches", "Unit 2: Graph Algorithms (Dijkstra, Bellman-Ford)", "Unit 3: AVL Trees & B-Trees"],
            priority: "HIGH",
            status: "Medium Mastery"
        },
        {
            code: "CS503",
            subject: "Database Management Systems",
            type: "Mid-Term Examination",
            date: "2026-08-27",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Relational Algebra & SQL Joins", "Unit 2: Normalization (1NF to BCNF)", "Unit 3: ACID Properties & Concurrency Control"],
            priority: "MEDIUM",
            status: "Good Progress"
        },
        {
            code: "CS502",
            subject: "Operating Systems",
            type: "Mid-Term Examination",
            date: "2026-08-29",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Process Scheduling & Threads", "Unit 2: Synchronization (Semaphores, Mutex, Deadlocks)", "Unit 3: Virtual Memory & Page Replacement"],
            priority: "MEDIUM",
            status: "Strong Fundamentals"
        }
    ],

    // Subject Notes & Syllabus Documents
    documents: [
        {
            id: "doc-1",
            title: "Computer Networks - Quick Revision Notes (Unit 1 & 2)",
            type: "Notes",
            subject: "Computer Networks",
            code: "CS504",
            content: `Computer Networks Revision Summary:
- OSI Model 7 Layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.
- TCP/IP Stack: Link, Internet, Transport, Application.
- Key Protocols: IP (Connectionless network layer), TCP (Connection-oriented reliable transport), UDP (Connectionless fast transport).
- Framing Algorithms: Bit stuffing, byte stuffing, character counting.
- Error Control: Hamming distance, Cyclic Redundancy Check (CRC), Sliding Window protocols (Go-Back-N, Selective Repeat).
- Important Exam Topic: Sliding Window protocol calculation for throughput efficiency E = W / (1 + 2a).
- Weakness note: Practice CRC polynomial division problems before the exam!`
        },
        {
            id: "doc-2",
            title: "Data Structures - DP & Graph Algorithms Cheat Sheet",
            type: "Notes",
            subject: "Data Structures & Algorithms",
            code: "CS501",
            content: `Algorithms Short Notes:
- Dynamic Programming Key Concepts: Optimal Substructure + Overlapping Subproblems. Memoization (Top-down) vs Tabulation (Bottom-up).
- Classic Problems: 0/1 Knapsack O(N*W), Longest Common Subsequence (LCS) O(M*N), Matrix Chain Multiplication.
- Graph Shortest Paths: Dijkstra's algorithm O((V + E) log V) using priority queue for non-negative weights. Bellman-Ford O(V*E) handles negative edge weights and detects negative cycles.
- Spanning Trees: Kruskal's algorithm (Disjoint Set Union) and Prim's algorithm.
- AVL Tree Rotation rules: LL, RR, LR, RL rotations to maintain balance factor between -1 and +1.`
        },
        {
            id: "doc-3",
            title: "DBMS Syllabus & High-Weightage Chapters",
            type: "Syllabus",
            subject: "Database Management Systems",
            code: "CS503",
            content: `DBMS Course Curriculum & Exam Syllabus:
- Unit 1: ER Diagrams, Relational Model, Relational Algebra (Select, Project, Cartesian Product, Joins).
- Unit 2: SQL Advanced Queries (GROUP BY, HAVING, Subqueries, Window Functions). Normalization: Functional Dependencies, 1NF, 2NF, 3NF, BCNF decomposition rules.
- Unit 3: Transaction Management: ACID properties (Atomicity, Consistency, Isolation, Durability). Serializability (Conflict vs View serializable). 2-Phase Locking (2PL) and Deadlock Handling.
- High Weightage: Normalization 3NF/BCNF numerical problems carry 15 marks.`
        },
        {
            id: "doc-4",
            title: "Operating Systems Notes - Memory Management & Deadlocks",
            type: "Notes",
            subject: "Operating Systems",
            code: "CS502",
            content: `OS Core Concepts:
- Process Synchronization: Critical Section Problem, Peterson's Solution, Semaphores (Wait/Signal), Mutex locks.
- Deadlocks: 4 Necessary conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Banker's Algorithm for Deadlock Avoidance.
- Virtual Memory: Demand Paging, Page Fault Handling, Page Replacement Algorithms (FIFO, LRU, Optimal). Belady's Anomaly in FIFO replacement.
- CPU Scheduling Algorithms: FCFS, SJF, Round Robin (Quantum size impact), Priority Scheduling.`
        }
    ]
};
