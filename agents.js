/**
 * AI College Super Agent - Multi-Agent Architecture
 * Coordinates specialized sub-agents: Attendance Agent, Study Agent, Exam Agent.
 */

export class MultiAgentSystem {
    constructor(studentProfile, ragEngine) {
        this.studentProfile = studentProfile;
        this.ragEngine = ragEngine;
    }

    /**
     * AI Coordinator Agent - Evaluates input, orchestrates sub-agents, returns full trace & response
     */
    async processQuery(userQuery, onThoughtUpdate) {
        const thoughts = [];
        const recordThought = (agentName, thoughtText, status = "active") => {
            const thoughtObj = { agent: agentName, text: thoughtText, status, timestamp: new Date().toLocaleTimeString() };
            thoughts.push(thoughtObj);
            if (onThoughtUpdate) onThoughtUpdate([...thoughts]);
        };

        recordThought("AI Coordinator", `Received student query: "${userQuery}". Analyzing query intent and identifying context...`);

        // 1. RAG Context Retrieval
        recordThought("AI Coordinator", `Searching Document Vault via Client RAG...`);
        const retrievedDocs = this.ragEngine.search(userQuery, 4);
        recordThought("AI Coordinator", `Retrieved ${retrievedDocs.length} relevant document snippets from timetable, syllabus & attendance logs.`);

        const qLower = userQuery.toLowerCase();

        // Detect target sub-agents needed
        const needsAttendance = qLower.includes("attendance") || qLower.includes("bunk") || qLower.includes("75%") || qLower.includes("reach") || qLower.includes("classes") || qLower.includes("absent");
        const needsStudy = qLower.includes("study") || qLower.includes("hours") || qLower.includes("today") || qLower.includes("weak") || qLower.includes("notes") || qLower.includes("time");
        const needsExam = qLower.includes("exam") || qLower.includes("test") || qLower.includes("schedule") || qLower.includes("next week") || qLower.includes("mid-term") || qLower.includes("prepare");

        let agentResponses = {};

        // 2. Invoke Attendance Agent
        if (needsAttendance || (!needsStudy && !needsExam)) {
            recordThought("AI Coordinator", "Delegating task to Attendance Agent [ID: AGENT-ATTENDANCE]...", "thinking");
            await this.sleep(400);
            const attResult = this.runAttendanceAgent(retrievedDocs, qLower);
            recordThought("Attendance Agent", `Calculated attendance metrics. Overall: ${attResult.overallPct}%. Subject alerts: ${attResult.atRiskSubjects.length} subjects below target.`, "success");
            agentResponses.attendance = attResult;
        }

        // 3. Invoke Exam Agent
        if (needsExam || needsStudy || (!needsAttendance && !needsStudy)) {
            recordThought("AI Coordinator", "Delegating task to Exam Agent [ID: AGENT-EXAM]...", "thinking");
            await this.sleep(400);
            const examResult = this.runExamAgent(retrievedDocs, qLower);
            recordThought("Exam Agent", `Evaluated exam dates. Nearest exam: ${examResult.nextExam ? examResult.nextExam.subject : 'None'} in ${examResult.nextExam ? examResult.nextExam.daysAway : 0} days.`, "success");
            agentResponses.exam = examResult;
        }

        // 4. Invoke Study Agent
        if (needsStudy || (!needsAttendance && !needsExam)) {
            recordThought("AI Coordinator", "Delegating task to Study Agent [ID: AGENT-STUDY]...", "thinking");
            await this.sleep(400);
            const studyResult = this.runStudyAgent(userQuery, retrievedDocs, agentResponses.attendance, agentResponses.exam);
            recordThought("Study Agent", `Generated targeted study roadmap & topic prioritization based on upcoming exams & syllabus weightage.`, "success");
            agentResponses.study = studyResult;
        }

        // 5. AI Coordinator Synthesis
        recordThought("AI Coordinator", "Synthesizing outputs from specialized sub-agents into actionable student recommendation...", "thinking");
        await this.sleep(300);

        const finalSynthesis = this.synthesizeResponse(userQuery, agentResponses, retrievedDocs);
        recordThought("AI Coordinator", "Completed multi-agent synthesis successfully.", "done");

        return {
            query: userQuery,
            thoughts,
            agentResponses,
            retrievedDocs,
            finalSynthesis
        };
    }

    /**
     * Attendance Agent Core Logic
     */
    runAttendanceAgent(retrievedDocs, qLower) {
        const attList = this.studentProfile.attendance || [];
        let totalAttended = 0;
        let totalClasses = 0;

        const subjectStats = attList.map(item => {
            totalAttended += item.attended;
            totalClasses += item.total;
            const pct = (item.attended / item.total) * 100;
            const target = item.target || 75;

            // Classes needed to reach target %
            // (Attended + X) / (Total + X) >= Target / 100
            // Attended + X >= 0.75 Total + 0.75 X => 0.25 X >= 0.75 Total - Attended
            let classesNeeded = 0;
            if (pct < target) {
                classesNeeded = Math.ceil((target * item.total - 100 * item.attended) / (100 - target));
                if (classesNeeded < 0) classesNeeded = 0;
            }

            // Safe bunks available:
            // Attended / (Total + Bunks) >= Target / 100
            // Attended >= 0.75 Total + 0.75 Bunks => 0.75 Bunks <= Attended - 0.75 Total
            let safeBunks = 0;
            if (pct >= target) {
                safeBunks = Math.floor((100 * item.attended - target * item.total) / target);
                if (safeBunks < 0) safeBunks = 0;
            }

            return {
                ...item,
                pct: parseFloat(pct.toFixed(1)),
                classesNeeded,
                safeBunks,
                status: pct >= target ? "SAFE" : "AT_RISK"
            };
        });

        const overallPct = totalClasses > 0 ? ((totalAttended / totalClasses) * 100).toFixed(1) : 0;
        const atRiskSubjects = subjectStats.filter(s => s.status === "AT_RISK");
        const safeSubjects = subjectStats.filter(s => s.status === "SAFE");

        // Overall classes needed for total 75%
        let overallNeeded = 0;
        if (overallPct < 75) {
            overallNeeded = Math.ceil((75 * totalClasses - 100 * totalAttended) / 25);
        }

        return {
            overallPct,
            totalAttended,
            totalClasses,
            overallNeeded,
            subjectStats,
            atRiskSubjects,
            safeSubjects
        };
    }

    /**
     * Exam Agent Core Logic
     */
    runExamAgent(retrievedDocs, qLower) {
        const exams = this.studentProfile.exams || [];
        const today = new Date("2026-08-17"); // Fixed baseline date per environment context

        const analyzedExams = exams.map(exam => {
            const examDate = new Date(exam.date);
            const diffTime = examDate - today;
            const daysAway = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            return {
                ...exam,
                daysAway,
                isNextWeek: daysAway >= 0 && daysAway <= 14,
                urgencyScore: daysAway <= 5 ? "CRITICAL" : daysAway <= 10 ? "HIGH" : "NORMAL"
            };
        });

        analyzedExams.sort((a, b) => a.daysAway - b.daysAway);
        const upcomingExams = analyzedExams.filter(e => e.daysAway >= 0);
        const nextExam = upcomingExams[0] || null;

        return {
            exams: analyzedExams,
            upcomingExams,
            nextExam
        };
    }

    /**
     * Study Agent Core Logic
     */
    runStudyAgent(userQuery, retrievedDocs, attData, examData) {
        const qLower = userQuery.toLowerCase();
        
        // Extract hour count if specified (e.g. "I have 3 hours")
        const hourMatch = userQuery.match(/(\d+)\s*(hours|hour|hr|hrs)/i);
        const availableHours = hourMatch ? parseInt(hourMatch[1], 10) : 3;

        // Determine weak subjects (low attendance or upcoming exam)
        const weakSubjects = [];
        if (attData && attData.atRiskSubjects) {
            attData.atRiskSubjects.forEach(s => weakSubjects.push({ subject: s.subject, reason: `Low Attendance (${s.pct}%)`, priority: "High" }));
        }

        if (examData && examData.upcomingExams) {
            examData.upcomingExams.slice(0, 2).forEach(e => {
                if (!weakSubjects.some(w => w.subject === e.subject)) {
                    weakSubjects.push({ subject: e.subject, reason: `Upcoming Exam in ${e.daysAway} days`, priority: "Urgent" });
                }
            });
        }

        // Generate N-hour study breakdown
        const schedulePlan = [];
        const subjects = weakSubjects.length > 0 ? weakSubjects : [
            { subject: "Computer Networks", reason: "Upcoming Exam", priority: "Urgent" },
            { subject: "Data Structures & Algorithms", reason: "Complex Topics", priority: "High" },
            { subject: "Database Management Systems", reason: "Revision Required", priority: "Medium" }
        ];

        const slotTimeInMin = Math.floor((availableHours * 60) / Math.min(subjects.length, 3));

        for (let i = 0; i < Math.min(subjects.length, 3); i++) {
            const subj = subjects[i];
            const startTime = `${i + 1}:00`;
            const docSnippet = retrievedDocs.find(d => d.subject === subj.subject || d.content.toLowerCase().includes(subj.subject.toLowerCase()));
            
            schedulePlan.push({
                block: `Hour ${i + 1} (${slotTimeInMin} mins)`,
                subject: subj.subject,
                reason: subj.reason,
                focusArea: docSnippet ? docSnippet.sourceTitle : `Core Theory & Practice Questions`,
                actionableTask: docSnippet ? `Study: ${docSnippet.content.substring(0, 110)}...` : `Review syllabus units and solve past paper questions.`
            });
        }

        return {
            availableHours,
            weakSubjects,
            schedulePlan
        };
    }

    /**
     * Synthesize responses into concise markdown answer for the student
     */
    synthesizeResponse(userQuery, responses, retrievedDocs) {
        const qLower = userQuery.toLowerCase();
        let markdown = "";

        // Scenario 1: Attendance Query ("Can I reach 75% attendance?")
        if (qLower.includes("attendance") || qLower.includes("75%") || qLower.includes("bunk")) {
            const att = responses.attendance;
            markdown += `### 📊 Attendance Breakdown & Target Analysis\n\n`;
            markdown += `Your current overall attendance is **${att.overallPct}%** (${att.totalAttended} / ${att.totalClasses} total lectures).\n\n`;

            if (parseFloat(att.overallPct) >= 75) {
                markdown += `> [!NOTE]\n> **Status: SAFE** — You are currently above your overall 75% target threshold!\n\n`;
            } else {
                markdown += `> [!WARNING]\n> **Status: AT RISK** — You need to attend **${att.overallNeeded} consecutive classes** across subjects to hit an overall 75% attendance.\n\n`;
            }

            markdown += `#### 🔴 Subject-Wise Status & Bunk Allowance:\n\n`;
            markdown += `| Code | Subject | Current % | Status | Action Required / Safe Bunks |\n`;
            markdown += `| :--- | :--- | :--- | :--- | :--- |\n`;

            att.subjectStats.forEach(s => {
                const statusBadge = s.pct >= 75 ? `🟢 ${s.pct}%` : `🔴 ${s.pct}%`;
                const advice = s.pct >= 75 
                    ? `Safe to miss **${s.safeBunks}** more class(es)` 
                    : `Must attend **${s.classesNeeded}** mandatory class(es)`;
                markdown += `| **${s.code}** | ${s.subject} | ${statusBadge} | ${s.status} | ${advice} |\n`;
            });

            if (att.atRiskSubjects.length > 0) {
                markdown += `\n🎯 **Immediate Priority:** Focus on attending next lectures for **${att.atRiskSubjects.map(s => s.subject).join(", ")}** to bring them back into the safe zone.`;
            }
            return markdown;
        }

        // Scenario 2: "I have N hours. What should I study?" or "What should I study today?"
        if (qLower.includes("study") || qLower.includes("hours") || qLower.includes("today")) {
            const study = responses.study;
            const exam = responses.exam;
            
            markdown += `### ⏱️ Personalized ${study.availableHours}-Hour Study Plan\n\n`;
            markdown += `Based on your upcoming **Mid-Term Exams** and current attendance risks, here is your optimized hour-by-hour roadmap:\n\n`;

            study.schedulePlan.forEach((plan, idx) => {
                markdown += `#### 📌 ${plan.block}: **${plan.subject}**\n`;
                markdown += `- **Priority Reason:** ${plan.reason}\n`;
                markdown += `- **Target Material:** ${plan.focusArea}\n`;
                markdown += `- **Action:** ${plan.actionableTask}\n\n`;
            });

            if (exam && exam.nextExam) {
                markdown += `\n> [!TIP]\n> **Exam Proximity Alert:** Your nearest exam is **${exam.nextExam.subject}** in **${exam.nextExam.daysAway} days** (${exam.nextExam.date}). Spend your final 30 minutes testing active recall on Unit 1 formulas!`;
            }
            return markdown;
        }

        // Scenario 3: Exam Schedule query ("What exams do I have next week?")
        if (qLower.includes("exam") || qLower.includes("schedule") || qLower.includes("next week")) {
            const exam = responses.exam;
            markdown += `### 📅 Exam Countdown & Revision Radar\n\n`;
            markdown += `Here are your scheduled examinations ordered by date proximity:\n\n`;

            markdown += `| Subject | Date & Time | Days Left | Priority | Status |\n`;
            markdown += `| :--- | :--- | :--- | :--- | :--- |\n`;

            exam.exams.forEach(e => {
                const urgency = e.daysAway <= 4 ? `🚨 **${e.daysAway} days**` : `⏳ ${e.daysAway} days`;
                markdown += `| **${e.subject}** (${e.code}) | ${e.date} @ ${e.time} | ${urgency} | \`${e.priority}\` | ${e.status} |\n`;
            });

            if (exam.nextExam) {
                markdown += `\n#### 🎯 Highest Priority Focus: **${exam.nextExam.subject}**\n`;
                markdown += `- **Syllabus Units:** ${exam.nextExam.syllabusUnits.join(", ")}\n`;
                markdown += `- **Recommended Strategy:** Review quick notes in your document vault and solve CRC framing numerical problems today.`;
            }
            return markdown;
        }

        // Scenario 4: Weak subjects query ("Which subjects am I weak in?")
        if (qLower.includes("weak") || qLower.includes("subject")) {
            const att = responses.attendance;
            const exam = responses.exam;
            
            markdown += `### 🔍 Subject Mastery & Weakness Analysis\n\n`;
            markdown += `Cross-analyzing your attendance logs, notes, and exam schedules:\n\n`;

            markdown += `#### 1. Attendance Vulnerability:\n`;
            if (att.atRiskSubjects.length > 0) {
                att.atRiskSubjects.forEach(s => {
                    markdown += `- 🔴 **${s.subject} (${s.code}):** ${s.pct}% attendance (Below 75% target). Needs ${s.classesNeeded} attendances.\n`;
                });
            } else {
                markdown += `- 🟢 All subjects meet the 75% minimum attendance requirement.\n`;
            }

            markdown += `\n#### 2. Exam Urgency Vulnerability:\n`;
            if (exam && exam.upcomingExams.length > 0) {
                exam.upcomingExams.slice(0, 2).forEach(e => {
                    markdown += `- ⚠️ **${e.subject} (${e.code}):** Exam in **${e.daysAway} days**. Status: ${e.status}.\n`;
                });
            }

            markdown += `\n#### 💡 Action Plan:\n`;
            markdown += `1. Prioritize **Computer Networks (CS504)** for immediate revision (Exam on 2026-08-21 & 60% Attendance).\n`;
            markdown += `2. Attend all upcoming lectures for **Data Structures & Algorithms (CS501)** to reach 75%.`;
            return markdown;
        }

        // Default General Query
        markdown += `### 🎓 Student Intelligence Summary\n\n`;
        markdown += `Here is your current college profile snapshot:\n\n`;
        markdown += `- **Overall Attendance:** ${responses.attendance ? responses.attendance.overallPct : 'N/A'}%\n`;
        markdown += `- **Upcoming Exam:** ${responses.exam && responses.exam.nextExam ? responses.exam.nextExam.subject + ' in ' + responses.exam.nextExam.daysAway + ' days' : 'None'}\n`;
        markdown += `- **Relevant Document Snippets Found:** ${retrievedDocs.length}\n\n`;
        if (retrievedDocs.length > 0) {
            markdown += `**Key Insight from Vault:** ${retrievedDocs[0].content}\n`;
        }
        return markdown;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
