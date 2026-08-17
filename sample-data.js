/**
 * AI College Super Agent - Madanapalle Institute of Technology & Science (MITS) Data
 * III CAI - I SEM | Dept of Computer Science and Engineering (Artificial Intelligence)
 */

export const INITIAL_STUDENT_PROFILE = {
    name: "Shaik Samreen Sufiya",
    college: "Madanapalle Institute of Technology & Science (MITS)",
    department: "Computer Science and Engineering (Artificial Intelligence)",
    major: "B.Tech CSE (AI)",
    semester: 5, // III CAI - I SEM
    academicYear: "2026-2027",
    targetAttendance: 75,

    // Real Attendance Data (User's 12 Subjects)
    attendance: [
        {
            code: "APPTITUDE",
            subject: "Quantitative Aptitude",
            faculty: "Dr. Dasthagiri Basha",
            attended: 4,
            total: 4,
            target: 75
        },
        {
            code: "23PHY102",
            subject: "IQTA (Intro to Quantum Tech)",
            faculty: "Dr. Rajesh Dagupati",
            attended: 10,
            total: 12,
            target: 75
        },
        {
            code: "23ENG901",
            subject: "TPW & IPR (Tech Writing & IPR)",
            faculty: "Mr. Viswanath J",
            attended: 3,
            total: 7,
            target: 75
        },
        {
            code: "23CAI107",
            subject: "BDA (Big Data Analytics)",
            faculty: "Dr. Purandhar N",
            attended: 12,
            total: 14,
            target: 75
        },
        {
            code: "23CAI108",
            subject: "CC for AI (Cloud Computing)",
            faculty: "Mr. K. Muhammad",
            attended: 12,
            total: 14,
            target: 75
        },
        {
            code: "23CAI109",
            subject: "DL (Deep Learning)",
            faculty: "Dr. Vamsi Bandi",
            attended: 13,
            total: 14,
            target: 75
        },
        {
            code: "23CAI205",
            subject: "BDA LAB (Big Data Analytics Lab)",
            faculty: "Dr. Purandhar N",
            attended: 12,
            total: 15,
            target: 75
        },
        {
            code: "23CAI206",
            subject: "DL LAB (Deep Learning Lab)",
            faculty: "Dr. Vamsi Bandi",
            attended: 12,
            total: 15,
            target: 75
        },
        {
            code: "23CAI4M02",
            subject: "PE-I - MOOC - IOT (Internet of Things)",
            faculty: "Mr. Sreenath Kocharla",
            attended: 9,
            total: 11,
            target: 75
        },
        {
            code: "23CAI603",
            subject: "SEC - FSD - II (Full Stack Dev)",
            faculty: "Mr. Sreenath Kocharla",
            attended: 12,
            total: 12,
            target: 75
        },
        {
            code: "23CAI4M07",
            subject: "PE-I - MOOC - DS (Data Science)",
            faculty: "Dr. A. Poongodai",
            attended: 7,
            total: 11,
            target: 75
        },
        {
            code: "Verbal",
            subject: "Verbal Ability III",
            faculty: "Mr. Ram Mohan",
            attended: 4,
            total: 5,
            target: 75
        }
    ],

    // MITS Official Weekly Class Timetable (From Official Schedule Image)
    timetable: [
        {
            day: "Monday",
            slots: [
                { time: "09:10 - 10:10", subject: "BDA (Big Data Analytics)", code: "23CAI107", room: "Classroom 1", faculty: "Dr. Purandhar N" },
                { time: "10:10 - 11:10", subject: "MOOC-IOT", code: "23CAI4M02", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "11:10 - 12:10", subject: "Verbal Ability", code: "Verbal", room: "Classroom 1", faculty: "Mr. Ram Mohan" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "BREAK", room: "Cafeteria", faculty: "" },
                { time: "13:00 - 14:00", subject: "Open Elective I (OE-I)", code: "OE-I", room: "Lecture Hall", faculty: "Faculty" },
                { time: "14:00 - 15:00", subject: "FSD-II (Full Stack Dev)", code: "23CAI603", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "15:00 - 17:00", subject: "Holistic Activities", code: "HOLISTIC", room: "Ground / Auditorium", faculty: "Coordinators" }
            ]
        },
        {
            day: "Tuesday",
            slots: [
                { time: "09:10 - 10:10", subject: "DL (Deep Learning)", code: "23CAI109", room: "Classroom 1", faculty: "Dr. Vamsi Bandi" },
                { time: "10:10 - 11:10", subject: "IQTA (Quantum Tech)", code: "23PHY102", room: "Classroom 1", faculty: "Dr. Rajesh Dagupati" },
                { time: "11:10 - 12:10", subject: "BDA (Big Data Analytics)", code: "23CAI107", room: "Classroom 1", faculty: "Dr. Purandhar N" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "BREAK", room: "Cafeteria", faculty: "" },
                { time: "13:00 - 14:00", subject: "Open Elective I (OE-I)", code: "OE-I", room: "Lecture Hall", faculty: "Faculty" },
                { time: "14:00 - 15:00", subject: "CC for AI (Cloud Computing)", code: "23CAI108", room: "Classroom 1", faculty: "Mr. K. Muhammad" },
                { time: "15:00 - 17:00", subject: "FSD-II (Full Stack Dev)", code: "23CAI603", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" }
            ]
        },
        {
            day: "Wednesday",
            slots: [
                { time: "09:10 - 12:10", subject: "BDA LAB (Big Data Lab)", code: "23CAI205", room: "Computer Lab 3", faculty: "Dr. Purandhar N" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "BREAK", room: "Cafeteria", faculty: "" },
                { time: "13:00 - 14:00", subject: "Open Elective I (OE-I)", code: "OE-I", room: "Lecture Hall", faculty: "Faculty" },
                { time: "14:00 - 15:00", subject: "DL (Deep Learning)", code: "23CAI109", room: "Classroom 1", faculty: "Dr. Vamsi Bandi" },
                { time: "15:00 - 16:00", subject: "CC for AI (Cloud Computing)", code: "23CAI108", room: "Classroom 1", faculty: "Mr. K. Muhammad" },
                { time: "16:00 - 17:00", subject: "MOOC-DS (Data Science)", code: "23CAI4M07", room: "Classroom 1", faculty: "Dr. A. Poongodai" }
            ]
        },
        {
            day: "Thursday",
            slots: [
                { time: "09:10 - 10:10", subject: "CC for AI (Cloud Computing)", code: "23CAI108", room: "Classroom 1", faculty: "Mr. K. Muhammad" },
                { time: "10:10 - 11:10", subject: "Quantitative Aptitude", code: "Aptitude", room: "Classroom 1", faculty: "Dr. Dasthagiri Basha" },
                { time: "11:10 - 12:10", subject: "IQTA (Quantum Tech)", code: "23PHY102", room: "Classroom 1", faculty: "Dr. Rajesh Dagupati" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "BREAK", room: "Cafeteria", faculty: "" },
                { time: "13:00 - 14:00", subject: "BDA (Big Data Analytics)", code: "23CAI107", room: "Classroom 1", faculty: "Dr. Purandhar N" },
                { time: "14:00 - 15:00", subject: "DL (Deep Learning)", code: "23CAI109", room: "Classroom 1", faculty: "Dr. Vamsi Bandi" },
                { time: "15:00 - 17:00", subject: "Holistic Activities", code: "HOLISTIC", room: "Ground", faculty: "Coordinators" }
            ]
        },
        {
            day: "Friday",
            slots: [
                { time: "09:10 - 12:10", subject: "DL LAB (Deep Learning Lab)", code: "23CAI206", room: "AI Lab 2", faculty: "Dr. Vamsi Bandi" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "BREAK", room: "Cafeteria", faculty: "" },
                { time: "13:00 - 14:00", subject: "MOOC-IOT", code: "23CAI4M02", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "14:00 - 15:00", subject: "IQTA (Quantum Tech)", code: "23PHY102", room: "Classroom 1", faculty: "Dr. Rajesh Dagupati" },
                { time: "15:00 - 16:00", subject: "MOOC-DS (Data Science)", code: "23CAI4M07", room: "Classroom 1", faculty: "Dr. A. Poongodai" },
                { time: "16:00 - 17:00", subject: "TPW & IPR (Tech Writing)", code: "23ENG901", room: "Classroom 1", faculty: "Mr. Viswanath J" }
            ]
        },
        {
            day: "Saturday",
            slots: [
                { time: "09:10 - 10:10", subject: "MOOC-DS (Data Science)", code: "23CAI4M07", room: "Classroom 1", faculty: "Dr. A. Poongodai" },
                { time: "10:10 - 11:10", subject: "MOOC-IOT", code: "23CAI4M02", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "11:10 - 12:10", subject: "TPW & IPR (Tech Writing)", code: "23ENG901", room: "Classroom 1", faculty: "Mr. Viswanath J" },
                { time: "12:10 - 13:00", subject: "LUNCH BREAK", code: "BREAK", room: "Cafeteria", faculty: "" },
                { time: "13:00 - 17:00", subject: "Summer Internship I", code: "23CAI701", room: "Project Center", faculty: "Coordinators" }
            ]
        }
    ],

    // Mid-Term & Semester Exam Schedule
    exams: [
        {
            code: "23CAI4M07",
            subject: "MOOC-DS (Data Science)",
            type: "Mid-Term Exam I",
            date: "2026-08-21",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Exploratory Data Analysis & Pandas", "Unit 2: Statistical Inference & Hypothesis Testing", "Unit 3: Regression & Classification Models"],
            priority: "URGENT",
            status: "Orange Tier Attendance (63.64%) — Intensive Revision"
        },
        {
            code: "23ENG901",
            subject: "TPW & IPR (Tech Writing)",
            type: "Mid-Term Exam I",
            date: "2026-08-24",
            time: "02:00 PM - 04:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Technical Report Structure & Research Papers", "Unit 2: Patents, Trademarks & Copyright Laws"],
            priority: "CRITICAL",
            status: "Red Tier Attendance (42.86%) — Critical Priority"
        },
        {
            code: "23CAI109",
            subject: "DL (Deep Learning)",
            type: "Mid-Term Exam I",
            date: "2026-08-27",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Artificial Neural Networks & Backpropagation", "Unit 2: Convolutional Neural Networks (CNNs)", "Unit 3: Recurrent Neural Nets & LSTMs"],
            priority: "HIGH",
            status: "Green Tier Attendance (92.86%)"
        },
        {
            code: "23CAI107",
            subject: "BDA (Big Data Analytics)",
            type: "Mid-Term Exam I",
            date: "2026-08-29",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Hadoop Architecture & HDFS", "Unit 2: MapReduce Paradigm & Apache Spark"],
            priority: "MEDIUM",
            status: "Green Tier Attendance (85.71%)"
        }
    ],

    // Core Subject Knowledge Base for RAG & Concept Explainer
    documents: [
        {
            id: "doc-1",
            title: "23CAI109 - Deep Learning (DL) Core Concepts",
            type: "Syllabus Notes",
            subject: "DL (Deep Learning)",
            code: "23CAI109",
            content: `Deep Learning (23CAI109) Summary:
- Perceptron & Activation Functions: Sigmoid f(x) = 1/(1+e^-x), ReLU f(x) = max(0,x), Leaky ReLU, Softmax for multi-class.
- Convolutional Neural Networks (CNN): Convolution layer (kernel operations), Pooling layer (Max pooling for spatial reduction), Fully Connected layer.
- Optimization Algorithms: Stochastic Gradient Descent (SGD), Adam Optimizer (adaptive moment estimation), RMSprop.
- Loss Functions: Binary Cross-Entropy, Categorical Cross-Entropy, Mean Squared Error (MSE).
- Vanishing Gradient Problem: Addressed by ReLU activations, Residual Connections (ResNet), and LSTM gates.`
        },
        {
            id: "doc-2",
            title: "23CAI107 - Big Data Analytics (BDA) Core Concepts",
            type: "Syllabus Notes",
            subject: "BDA (Big Data Analytics)",
            code: "23CAI107",
            content: `Big Data Analytics (23CAI107) Summary:
- The 5 V's of Big Data: Volume, Velocity, Variety, Veracity, Value.
- Hadoop Ecosystem: HDFS (Hadoop Distributed File System - NameNode & DataNode architecture) + YARN (Yet Another Resource Negotiator).
- MapReduce Framework: Map function (key-value output) -> Shuffle & Sort -> Reduce function (aggregation).
- Apache Spark: Resilient Distributed Datasets (RDDs), In-Memory Processing, Spark SQL, PySpark.`
        },
        {
            id: "doc-3",
            title: "23PHY102 - Introduction to Quantum Technology (IQTA)",
            type: "Syllabus Notes",
            subject: "IQTA (Intro to Quantum Tech)",
            code: "23PHY102",
            content: `Quantum Technology & Applications (23PHY102) Summary:
- Qubits & Superposition: State |psi> = alpha|0> + beta|1> where |alpha|^2 + |beta|^2 = 1.
- Quantum Entanglement: Bell states, EPR paradox, spooky action at a distance.
- Quantum Gates: Pauli-X (NOT), Pauli-Z (Phase flip), Hadamard (H gate - creates 50/50 superposition), CNOT (Controlled-NOT).
- Quantum Algorithms: Grover's Search Algorithm O(sqrt(N)), Shor's Factoring Algorithm.`
        },
        {
            id: "doc-4",
            title: "23CAI4M02 - Internet of Things (PE-I MOOC IOT)",
            type: "Syllabus Notes",
            subject: "PE-I - MOOC - IOT",
            code: "23CAI4M02",
            content: `Internet of Things (23CAI4M02) Core Concepts:
- IoT Architecture: Perception Layer (Sensors & Actuators) -> Network Layer (Gateways, MQTT, CoAP) -> Application Layer (Cloud Analytics).
- Protocols: MQTT (Lightweight Publish/Subscribe messaging over TCP), CoAP (Constrained Application Protocol over UDP).
- Microcontrollers: ESP32 (built-in Wi-Fi/BLE), Arduino Uno, Raspberry Pi.`
        }
    ]
};
