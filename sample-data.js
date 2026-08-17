/**
 * AI College Super Agent - Madanapalle Institute of Technology & Science (MITS) Data
 * III CAI - I SEM | Dept of Computer Science and Engineering (Artificial Intelligence)
 * Academic Year: 2026-2027
 */

export const INITIAL_STUDENT_PROFILE = {
    name: "Shaik Samreen Sufiya",
    college: "Madanapalle Institute of Technology & Science (MITS)",
    department: "Department of Computer Science and Engineering (Artificial Intelligence)",
    major: "B.Tech CSE (AI)",
    semester: 5, // III CAI - I SEM
    academicYear: "2026-2027",
    targetAttendance: 75,

    // Subjects from Timetable & Attendance
    attendance: [
        { code: "Aptitude", subject: "Quantitative Aptitude", faculty: "Dr. Dasthagiri Basha", attended: 4, total: 4, target: 75 },
        { code: "23PHY102", subject: "IQTA (Intro to Quantum Tech)", faculty: "Dr. Rajesh Dagupati", attended: 10, total: 12, target: 75 },
        { code: "23ENG901", subject: "TPW & IPR (Tech Report Writing & IPR)", faculty: "Mr. Viswanath J", attended: 3, total: 7, target: 75 },
        { code: "23CAI107", subject: "BDA (Big Data Analytics)", faculty: "Dr. Purandhar N", attended: 12, total: 14, target: 75 },
        { code: "23CAI108", subject: "CC for AI (Cloud Computing for AI)", faculty: "Mr. K. Muhammad", attended: 12, total: 14, target: 75 },
        { code: "23CAI109", subject: "DL (Deep Learning)", faculty: "Dr. Vamsi Bandi", attended: 13, total: 14, target: 75 },
        { code: "23CAI205", subject: "BDA LAB (Big Data Analytics Lab)", faculty: "Dr. Purandhar N", attended: 12, total: 15, target: 75 },
        { code: "23CAI206", subject: "DL LAB (Deep Learning Lab)", faculty: "Dr. Vamsi Bandi", attended: 12, total: 15, target: 75 },
        { code: "23CAI4M02", subject: "PE-I - MOOC-IOT (Internet of Things)", faculty: "Mr. Sreenath Kocharla", attended: 9, total: 11, target: 75 },
        { code: "23CAI603", subject: "SEC - FSD-II (Full Stack Dev-II)", faculty: "Mr. Sreenath Kocharla", attended: 12, total: 12, target: 75 },
        { code: "23CAI4M07", subject: "PE-I - MOOC-DS (Data Science)", faculty: "Dr. A. Poongodai", attended: 7, total: 11, target: 75 },
        { code: "Verbal", subject: "Verbal Ability", faculty: "Mr. Ram Mohan", attended: 4, total: 5, target: 75 }
    ],

    // MITS OFFICIAL TIMETABLE (EXACT MATCH FROM IMAGE)
    // Periods: 1 (9:10-10:10), 2 (10:10-11:10), 3 (11:10-12:10), LUNCH (12:10-13:00), 4 (13:00-14:00), 5 (14:00-15:00), 6 (15:00-16:00), 7 (16:00-17:00)
    timetable: [
        {
            day: "Monday",
            slots: [
                { time: "09:10 - 10:10", subject: "23CAI107 - BDA", code: "23CAI107", faculty: "Dr. Purandhar N" },
                { time: "10:10 - 11:10", subject: "23CAI4M02 - PE-I - MOOC-IOT", code: "23CAI4M02", faculty: "Mr. Sreenath Kocharla" },
                { time: "11:10 - 12:10", subject: "Verbal", code: "Verbal", faculty: "Mr. Ram Mohan" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "LUNCH", faculty: "" },
                { time: "13:00 - 14:00", subject: "OE-I", code: "OE-I", faculty: "Faculty" },
                { time: "14:00 - 15:00", subject: "23CAI603 - SEC-FSD-II", code: "23CAI603", faculty: "Mr. Sreenath Kocharla" },
                { time: "15:00 - 17:00", subject: "Holistic Activities", code: "HOLISTIC", faculty: "Coordinators" }
            ]
        },
        {
            day: "Tuesday",
            slots: [
                { time: "09:10 - 10:10", subject: "23CAI109 - DL", code: "23CAI109", faculty: "Dr. Vamsi Bandi" },
                { time: "10:10 - 11:10", subject: "23PHY102 - IQTA", code: "23PHY102", faculty: "Dr. Rajesh Dagupati" },
                { time: "11:10 - 12:10", subject: "23CAI107 - BDA", code: "23CAI107", faculty: "Dr. Purandhar N" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "LUNCH", faculty: "" },
                { time: "13:00 - 14:00", subject: "OE-I", code: "OE-I", faculty: "Faculty" },
                { time: "14:00 - 15:00", subject: "23CAI108 - CC for AI", code: "23CAI108", faculty: "Mr. K. Muhammad" },
                { time: "15:00 - 17:00", subject: "23CAI603 - SEC-FSD-II", code: "23CAI603", faculty: "Mr. Sreenath Kocharla" }
            ]
        },
        {
            day: "Wednesday",
            slots: [
                { time: "09:10 - 12:10", subject: "23CAI205 - BDA LAB", code: "23CAI205", faculty: "Dr. Purandhar N" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "LUNCH", faculty: "" },
                { time: "13:00 - 14:00", subject: "OE-I", code: "OE-I", faculty: "Faculty" },
                { time: "14:00 - 15:00", subject: "23CAI109 - DL", code: "23CAI109", faculty: "Dr. Vamsi Bandi" },
                { time: "15:00 - 16:00", subject: "23CAI108 - CC for AI", code: "23CAI108", faculty: "Mr. K. Muhammad" },
                { time: "16:00 - 17:00", subject: "23CAI4M07 - PE-I - MOOC-DS", code: "23CAI4M07", faculty: "Dr. A. Poongodai" }
            ]
        },
        {
            day: "Thursday",
            slots: [
                { time: "09:10 - 10:10", subject: "23CAI108 - CC for AI", code: "23CAI108", faculty: "Mr. K. Muhammad" },
                { time: "10:10 - 11:10", subject: "Aptitude", code: "Aptitude", faculty: "Dr. Dasthagiri Basha" },
                { time: "11:10 - 12:10", subject: "23PHY102 - IQTA", code: "23PHY102", faculty: "Dr. Rajesh Dagupati" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "LUNCH", faculty: "" },
                { time: "13:00 - 14:00", subject: "23CAI107 - BDA", code: "23CAI107", faculty: "Dr. Purandhar N" },
                { time: "14:00 - 15:00", subject: "23CAI109 - DL", code: "23CAI109", faculty: "Dr. Vamsi Bandi" },
                { time: "15:00 - 17:00", subject: "Holistic Activities", code: "HOLISTIC", faculty: "Coordinators" }
            ]
        },
        {
            day: "Friday",
            slots: [
                { time: "09:10 - 12:10", subject: "23CAI206 - DL LAB", code: "23CAI206", faculty: "Dr. Vamsi Bandi" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "LUNCH", faculty: "" },
                { time: "13:00 - 14:00", subject: "23CAI4M02 - PE-I - MOOC-IOT", code: "23CAI4M02", faculty: "Mr. Sreenath Kocharla" },
                { time: "14:00 - 15:00", subject: "23PHY102 - IQTA", code: "23PHY102", faculty: "Dr. Rajesh Dagupati" },
                { time: "15:00 - 16:00", subject: "23CAI4M07 - PE-I - MOOC-DS", code: "23CAI4M07", faculty: "Dr. A. Poongodai" },
                { time: "16:00 - 17:00", subject: "23ENG901 - TPW & IPR", code: "23ENG901", faculty: "Mr. Viswanath J" }
            ]
        },
        {
            day: "Saturday",
            slots: [
                { time: "09:10 - 10:10", subject: "23CAI4M07 - PE-I - MOOC-DS", code: "23CAI4M07", faculty: "Dr. A. Poongodai" },
                { time: "10:10 - 11:10", subject: "23CAI4M02 - PE-I - MOOC-IOT", code: "23CAI4M02", faculty: "Mr. Sreenath Kocharla" },
                { time: "11:10 - 12:10", subject: "23ENG901 - TPW & IPR", code: "23ENG901", faculty: "Mr. Viswanath J" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "LUNCH", faculty: "" },
                { time: "13:00 - 17:00", subject: "23CAI701 - Summer Internship I", code: "23CAI701", faculty: "Coordinators" }
            ]
        }
    ],

    // Mid-Term Exam Schedule
    exams: [
        {
            code: "23CAI4M07",
            subject: "23CAI4M07 - PE-I - MOOC-DS",
            type: "Mid-Term Exam I",
            date: "2026-08-21",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Exploratory Data Analysis", "Unit 2: Statistical Inference", "Unit 3: Regression & Classification Models"],
            priority: "URGENT",
            status: "Orange Tier (63.64%) — Intensive Revision Required"
        },
        {
            code: "23ENG901",
            subject: "23ENG901 - TPW & IPR",
            type: "Mid-Term Exam I",
            date: "2026-08-24",
            time: "02:00 PM - 04:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Technical Writing Principles", "Unit 2: Patents, Copyrights & IPR Laws"],
            priority: "CRITICAL",
            status: "Red Tier (42.86%) — Critical Priority"
        },
        {
            code: "23CAI109",
            subject: "23CAI109 - DL",
            type: "Mid-Term Exam I",
            date: "2026-08-27",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Artificial Neural Networks", "Unit 2: Convolutional Neural Nets (CNN)", "Unit 3: Recurrent Nets & LSTMs"],
            priority: "HIGH",
            status: "Green Tier (92.86%)"
        },
        {
            code: "23CAI107",
            subject: "23CAI107 - BDA",
            type: "Mid-Term Exam I",
            date: "2026-08-29",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Hadoop Ecosystem & HDFS", "Unit 2: MapReduce & Apache Spark"],
            priority: "MEDIUM",
            status: "Green Tier (85.71%)"
        }
    ],

    // MITS Core Subject Documents
    documents: [
        {
            id: "doc-1",
            title: "23CAI109 - DL (Deep Learning) Revision Notes",
            type: "Notes",
            subject: "23CAI109 - DL",
            code: "23CAI109",
            content: `Deep Learning (23CAI109) - Dr. Vamsi Bandi:
- Activation Functions: Sigmoid f(x)=1/(1+e^-x), ReLU f(x)=max(0,x), Softmax for multi-class classification.
- CNN Architecture: Convolutional layers (Feature Extraction Filters) -> Max Pooling (Dimensionality Reduction) -> Dense Layers.
- Optimizers: Adam Optimizer combines Momentum and RMSprop to adjust learning rates dynamically.`
        },
        {
            id: "doc-2",
            title: "23CAI107 - BDA (Big Data Analytics) Revision Notes",
            type: "Notes",
            subject: "23CAI107 - BDA",
            code: "23CAI107",
            content: `Big Data Analytics (23CAI107) - Dr. Purandhar N:
- 5 V's of Big Data: Volume, Velocity, Variety, Veracity, Value.
- HDFS Architecture: NameNode (Metadata & namespace manager) + DataNodes (Block storage 128MB).
- MapReduce Architecture: Map() -> Shuffle & Sort -> Reduce().
- Apache Spark: Resilient Distributed Datasets (RDDs) for in-memory processing.`
        },
        {
            id: "doc-3",
            title: "23PHY102 - IQTA (Quantum Tech) Revision Notes",
            type: "Notes",
            subject: "23PHY102 - IQTA",
            code: "23PHY102",
            content: `Intro to Quantum Technology (23PHY102) - Dr. Rajesh Dagupati:
- Qubit Superposition: Quantum state |psi> = alpha|0> + beta|1> where |alpha|^2 + |beta|^2 = 1.
- Quantum Gates: Hadamard Gate (H) generates 50/50 superposition state. Pauli-X acts as quantum NOT gate.`
        },
        {
            id: "doc-4",
            title: "23CAI4M02 - PE-I - MOOC-IOT Notes",
            type: "Notes",
            subject: "23CAI4M02 - PE-I - MOOC-IOT",
            code: "23CAI4M02",
            content: `Internet of Things (23CAI4M02) - Mr. Sreenath Kocharla:
- IoT Architecture: Perception Layer (Sensors) -> Network Layer (MQTT/CoAP) -> Application Layer (Cloud).
- Protocols: MQTT is lightweight publish/subscribe over TCP.`
        }
    ]
};
