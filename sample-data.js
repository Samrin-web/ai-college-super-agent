/**
 * AI College Super Agent - Madanapalle Institute of Technology & Science (MITS) Data
 * STRICT 12 SUBJECTS ONLY FOR SHAIK SAMREEN SUFIYA (B.TECH CSE AI)
 */

export const INITIAL_STUDENT_PROFILE = {
    name: "Shaik Samreen Sufiya",
    college: "Madanapalle Institute of Technology & Science (MITS)",
    department: "Computer Science and Engineering (Artificial Intelligence)",
    major: "B.Tech CSE (AI)",
    semester: 5,
    academicYear: "2026-2027",
    targetAttendance: 75,

    // STRICTLY THE 12 SUBJECTS PROVIDED BY USER
    attendance: [
        { code: "APPTITUDE", subject: "Quantitative Aptitude", attended: 4, total: 4, target: 75, faculty: "Dr. Dasthagiri Basha" },
        { code: "23PHY102", subject: "IQTA (Quantum Tech)", attended: 10, total: 12, target: 75, faculty: "Dr. Rajesh Dagupati" },
        { code: "23ENG901", subject: "TPW & IPR (Tech Writing & IPR)", attended: 3, total: 7, target: 75, faculty: "Mr. Viswanath J" },
        { code: "23CAI107", subject: "BDA (Big Data Analytics)", attended: 12, total: 14, target: 75, faculty: "Dr. Purandhar N" },
        { code: "23CAI108", subject: "CC for AI (Cloud Computing)", attended: 12, total: 14, target: 75, faculty: "Mr. K. Muhammad" },
        { code: "23CAI109", subject: "DL (Deep Learning)", attended: 13, total: 14, target: 75, faculty: "Dr. Vamsi Bandi" },
        { code: "23CAI205", subject: "BDA LAB (Big Data Lab)", attended: 12, total: 15, target: 75, faculty: "Dr. Purandhar N" },
        { code: "23CAI206", subject: "DL LAB (Deep Learning Lab)", attended: 12, total: 15, target: 75, faculty: "Dr. Vamsi Bandi" },
        { code: "23CAI4M02", subject: "PE-I - MOOC - IOT", attended: 9, total: 11, target: 75, faculty: "Mr. Sreenath Kocharla" },
        { code: "23CAI603", subject: "SEC - FSD - II (Full Stack Dev)", attended: 12, total: 12, target: 75, faculty: "Mr. Sreenath Kocharla" },
        { code: "23CAI4M07", subject: "PE-I - MOOC - DS (Data Science)", attended: 7, total: 11, target: 75, faculty: "Dr. A. Poongodai" },
        { code: "Verbal III", subject: "Verbal Ability III", attended: 4, total: 5, target: 75, faculty: "Mr. Ram Mohan" }
    ],

    // MITS Weekly Class Timetable (Mapped Strictly to 12 Subjects)
    timetable: [
        {
            day: "Monday",
            slots: [
                { time: "09:10 - 10:10", subject: "BDA (Big Data Analytics)", code: "23CAI107", room: "Classroom 1", faculty: "Dr. Purandhar N" },
                { time: "10:10 - 11:10", subject: "PE-I MOOC-IOT", code: "23CAI4M02", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "11:10 - 12:10", subject: "Verbal Ability III", code: "Verbal III", room: "Classroom 1", faculty: "Mr. Ram Mohan" },
                { time: "13:00 - 14:00", subject: "TPW & IPR", code: "23ENG901", room: "Classroom 1", faculty: "Mr. Viswanath J" },
                { time: "14:00 - 15:00", subject: "SEC - FSD - II", code: "23CAI603", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" }
            ]
        },
        {
            day: "Tuesday",
            slots: [
                { time: "09:10 - 10:10", subject: "DL (Deep Learning)", code: "23CAI109", room: "Classroom 1", faculty: "Dr. Vamsi Bandi" },
                { time: "10:10 - 11:10", subject: "IQTA (Quantum Tech)", code: "23PHY102", room: "Classroom 1", faculty: "Dr. Rajesh Dagupati" },
                { time: "11:10 - 12:10", subject: "BDA (Big Data Analytics)", code: "23CAI107", room: "Classroom 1", faculty: "Dr. Purandhar N" },
                { time: "14:00 - 15:00", subject: "CC for AI (Cloud Computing)", code: "23CAI108", room: "Classroom 1", faculty: "Mr. K. Muhammad" },
                { time: "15:00 - 17:00", subject: "SEC - FSD - II", code: "23CAI603", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" }
            ]
        },
        {
            day: "Wednesday",
            slots: [
                { time: "09:10 - 12:10", subject: "BDA LAB (Big Data Lab)", code: "23CAI205", room: "Computer Lab 3", faculty: "Dr. Purandhar N" },
                { time: "14:00 - 15:00", subject: "DL (Deep Learning)", code: "23CAI109", room: "Classroom 1", faculty: "Dr. Vamsi Bandi" },
                { time: "15:00 - 16:00", subject: "CC for AI (Cloud Computing)", code: "23CAI108", room: "Classroom 1", faculty: "Mr. K. Muhammad" },
                { time: "16:00 - 17:00", subject: "PE-I MOOC-DS (Data Science)", code: "23CAI4M07", room: "Classroom 1", faculty: "Dr. A. Poongodai" }
            ]
        },
        {
            day: "Thursday",
            slots: [
                { time: "09:10 - 10:10", subject: "CC for AI (Cloud Computing)", code: "23CAI108", room: "Classroom 1", faculty: "Mr. K. Muhammad" },
                { time: "10:10 - 11:10", subject: "Quantitative Aptitude", code: "APPTITUDE", room: "Classroom 1", faculty: "Dr. Dasthagiri Basha" },
                { time: "11:10 - 12:10", subject: "IQTA (Quantum Tech)", code: "23PHY102", room: "Classroom 1", faculty: "Dr. Rajesh Dagupati" },
                { time: "13:00 - 14:00", subject: "BDA (Big Data Analytics)", code: "23CAI107", room: "Classroom 1", faculty: "Dr. Purandhar N" },
                { time: "14:00 - 15:00", subject: "DL (Deep Learning)", code: "23CAI109", room: "Classroom 1", faculty: "Dr. Vamsi Bandi" }
            ]
        },
        {
            day: "Friday",
            slots: [
                { time: "09:10 - 12:10", subject: "DL LAB (Deep Learning Lab)", code: "23CAI206", room: "AI Lab 2", faculty: "Dr. Vamsi Bandi" },
                { time: "13:00 - 14:00", subject: "PE-I MOOC-IOT", code: "23CAI4M02", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "14:00 - 15:00", subject: "IQTA (Quantum Tech)", code: "23PHY102", room: "Classroom 1", faculty: "Dr. Rajesh Dagupati" },
                { time: "15:00 - 16:00", subject: "PE-I MOOC-DS (Data Science)", code: "23CAI4M07", room: "Classroom 1", faculty: "Dr. A. Poongodai" },
                { time: "16:00 - 17:00", subject: "TPW & IPR", code: "23ENG901", room: "Classroom 1", faculty: "Mr. Viswanath J" }
            ]
        },
        {
            day: "Saturday",
            slots: [
                { time: "09:10 - 10:10", subject: "PE-I MOOC-DS (Data Science)", code: "23CAI4M07", room: "Classroom 1", faculty: "Dr. A. Poongodai" },
                { time: "10:10 - 11:10", subject: "PE-I MOOC-IOT", code: "23CAI4M02", room: "Classroom 1", faculty: "Mr. Sreenath Kocharla" },
                { time: "11:10 - 12:10", subject: "TPW & IPR", code: "23ENG901", room: "Classroom 1", faculty: "Mr. Viswanath J" }
            ]
        }
    ],

    // Mid-Term Exam Schedule
    exams: [
        {
            code: "23CAI4M07",
            subject: "PE-I MOOC-DS (Data Science)",
            type: "Mid-Term Exam I",
            date: "2026-08-21",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Exploratory Data Analysis", "Unit 2: Statistical Inference", "Unit 3: Regression & Classification"],
            priority: "URGENT",
            status: "Orange Tier (63.64%) — Intensive Revision"
        },
        {
            code: "23ENG901",
            subject: "TPW & IPR",
            type: "Mid-Term Exam I",
            date: "2026-08-24",
            time: "02:00 PM - 04:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: Technical Writing Principles", "Unit 2: Patents & Copyright Laws"],
            priority: "CRITICAL",
            status: "Red Tier (42.86%) — Mandatory Attendance Needed"
        },
        {
            code: "23CAI109",
            subject: "DL (Deep Learning)",
            type: "Mid-Term Exam I",
            date: "2026-08-27",
            time: "10:00 AM - 12:00 PM",
            weightage: "30%",
            syllabusUnits: ["Unit 1: ANN & Backpropagation", "Unit 2: Convolutional Neural Nets (CNN)", "Unit 3: RNN & LSTM"],
            priority: "HIGH",
            status: "Green Tier (92.86%)"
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
            status: "Green Tier (85.71%)"
        }
    ],

    // MITS Core Subject Notes for RAG & Concept Explainer
    documents: [
        {
            id: "doc-1",
            title: "DL (23CAI109) - Deep Learning Core Concepts",
            type: "Notes",
            subject: "DL (Deep Learning)",
            code: "23CAI109",
            content: `Deep Learning (23CAI109) Core Concepts:
- Activation Functions: Sigmoid f(x)=1/(1+e^-x), ReLU f(x)=max(0,x), Softmax for probability outputs.
- Convolutional Neural Networks (CNN): Convolution Filters (Feature maps) -> Max Pooling (Downsampling) -> Dense Layers.
- Backpropagation & Gradient Descent: Computes partial derivatives using chain rule to update weight parameters w_new = w_old - alpha * dL/dw.
- Optimizers: Adam (Adaptive Moment Estimation) combines momentum and RMSprop.`
        },
        {
            id: "doc-2",
            title: "BDA (23CAI107) - Big Data Analytics Notes",
            type: "Notes",
            subject: "BDA (Big Data Analytics)",
            code: "23CAI107",
            content: `Big Data Analytics (23CAI107) Core Concepts:
- 5 V's: Volume, Velocity, Variety, Veracity, Value.
- HDFS Architecture: Single NameNode (Metadata) + Multiple DataNodes (Data Blocks 128MB).
- MapReduce Architecture: Map() -> Shuffle & Sort -> Reduce().
- Apache Spark: Resilient Distributed Datasets (RDDs), In-Memory Computation (100x faster than Hadoop MapReduce).`
        },
        {
            id: "doc-3",
            title: "IQTA (23PHY102) - Quantum Tech & Applications Notes",
            type: "Notes",
            subject: "IQTA (Quantum Tech)",
            code: "23PHY102",
            content: `Quantum Technology (23PHY102) Core Concepts:
- Qubit Superposition: State |psi> = alpha|0> + beta|1> where |alpha|^2 + |beta|^2 = 1.
- Quantum Gates: Hadamard Gate (H) puts a basis qubit into 50/50 superposition. Pauli-X acts as quantum NOT gate.
- Quantum Entanglement: Measurement of one qubit instantaneously determines state of paired qubit.`
        },
        {
            id: "doc-4",
            title: "PE-I MOOC-IOT (23CAI4M02) - Internet of Things Notes",
            type: "Notes",
            subject: "PE-I - MOOC - IOT",
            code: "23CAI4M02",
            content: `Internet of Things (23CAI4M02) Core Concepts:
- IoT 4-Layer Model: Sensors/Actuators -> Network Gateway (MQTT, CoAP) -> Edge Processing -> Cloud Analytics.
- MQTT Protocol: Lightweight publish/subscribe protocol operating over TCP port 1883 with Quality of Service (QoS 0, 1, 2).`
        }
    ]
};
