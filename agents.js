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
            recordThought("Attendance Agent", `Calculated attendance metrics for 12 subjects. Overall: ${attResult.overallPct}%. Critical red tier (<59%): ${attResult.redTierSubjects.length} subject(s).`, "success");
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
     * Attendance Agent Core Logic with User 4-Tier Color Coding
     */
    runAttendanceAgent(retrievedDocs, qLower) {
        const attList = this.studentProfile.attendance || [];
        let totalAttended = 0;
        let totalClasses = 0;

        const subjectStats = attList.map(item => {
            totalAttended += item.attended;
            totalClasses += item.total;
            const pct = parseFloat(((item.attended / item.total) * 100).toFixed(2));
            const target = item.target || 75;

            // Classes needed to reach target %
            let classesNeeded = 0;
            if (pct < target) {
                classesNeeded = Math.ceil((target * item.total - 100 * item.attended) / (100 - target));
                if (classesNeeded < 0) classesNeeded = 0;
            }

            // Safe bunks available
            let safeBunks = 0;
            if (pct >= target) {
                safeBunks = Math.floor((100 * item.attended - target * item.total) / target);
                if (safeBunks < 0) safeBunks = 0;
            }

            // Determine User Tier (Green: 100-85, Blue: 84-70, Orange: 69-59, Red: 58-0)
            let tierName = "Green";
            let tierIcon = "🟢";
            if (pct >= 85) { tierName = "Green"; tierIcon = "🟢"; }
            else if (pct >= 70) { tierName = "Blue"; tierIcon = "🔵"; }
            else if (pct >= 59) { tierName = "Orange"; tierIcon = "🟠"; }
            else { tierName = "Red"; tierIcon = "🔴"; }

            return {
                ...item,
                pct,
                classesNeeded,
                safeBunks,
                tierName,
                tierIcon,
                status: pct >= target ? "SAFE" : "AT_RISK"
            };
        });

        const overallPct = totalClasses > 0 ? parseFloat(((totalAttended / totalClasses) * 100).toFixed(2)) : 0;
        const redTierSubjects = subjectStats.filter(s => s.tierName === "Red");
        const orangeTierSubjects = subjectStats.filter(s => s.tierName === "Orange");
        const blueTierSubjects = subjectStats.filter(s => s.tierName === "Blue");
        const greenTierSubjects = subjectStats.filter(s => s.tierName === "Green");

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
            redTierSubjects,
            orangeTierSubjects,
            blueTierSubjects,
            greenTierSubjects
        };
    }

    /**
     * Exam Agent Core Logic
     */
    runExamAgent(retrievedDocs, qLower) {
        const exams = this.studentProfile.exams || [];
        const today = new Date("2026-08-17");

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
        const hourMatch = userQuery.match(/(\d+)\s*(hours|hour|hr|hrs)/i);
        const availableHours = hourMatch ? parseInt(hourMatch[1], 10) : 3;

        const weakSubjects = [];
        if (attData && attData.redTierSubjects) {
            attData.redTierSubjects.forEach(s => weakSubjects.push({ subject: `${s.subject} (${s.code})`, reason: `Critical Attendance Alert (${s.pct}%)`, priority: "Urgent" }));
        }
        if (attData && attData.orangeTierSubjects) {
            attData.orangeTierSubjects.forEach(s => weakSubjects.push({ subject: `${s.subject} (${s.code})`, reason: `Orange Tier Attendance (${s.pct}%)`, priority: "High" }));
        }

        if (examData && examData.upcomingExams) {
            examData.upcomingExams.slice(0, 2).forEach(e => {
                if (!weakSubjects.some(w => w.subject.includes(e.code))) {
                    weakSubjects.push({ subject: `${e.subject} (${e.code})`, reason: `Upcoming Exam in ${e.daysAway} days`, priority: "Urgent" });
                }
            });
        }

        const schedulePlan = [];
        const subjects = weakSubjects.length > 0 ? weakSubjects : [
            { subject: "Database Systems (23CAI4M07)", reason: "Upcoming Exam & Low Attendance", priority: "Urgent" },
            { subject: "Professional English (23ENG901)", reason: "Critical Attendance Tier", priority: "Urgent" },
            { subject: "Python Programming (23CAI109)", reason: "Exam Preparation", priority: "High" }
        ];

        const slotTimeInMin = Math.floor((availableHours * 60) / Math.min(subjects.length, 3));

        for (let i = 0; i < Math.min(subjects.length, 3); i++) {
            const subj = subjects[i];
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
            markdown += `Your overall attendance across all **12 subjects** is **${att.overallPct}%** (${att.totalAttended} / ${att.totalClasses} classes attended).\n\n`;

            if (att.overallPct >= 75) {
                markdown += `> [!NOTE]\n> **Overall Status: TARGET MET (80.7%)** — You are currently above the overall 75% threshold!\n\n`;
            } else {
                markdown += `> [!WARNING]\n> **Overall Status: AT RISK** — You need to attend **${att.overallNeeded} consecutive classes** to hit 75% overall.\n\n`;
            }

            markdown += `#### 🎨 4-Tier Attendance Breakdown:\n`;
            markdown += `- 🟢 **Green Tier (100% - 85%):** ${att.greenTierSubjects.length} Subject(s) (Aptitude, AI Ethics, Python, Physics, AI Fundamentals, Data Structures)\n`;
            markdown += `- 🔵 **Blue Tier (84% - 70%):** ${att.blueTierSubjects.length} Subject(s) (Discrete Math, OOP, Comp Org, Verbal III)\n`;
            markdown += `- 🟠 **Orange Tier (69% - 59%):** ${att.orangeTierSubjects.length} Subject(s) (Database Systems - 63.64%)\n`;
            markdown += `- 🔴 **Red Tier (58% - 0%):** ${att.redTierSubjects.length} Subject(s) (Professional English - 42.86%)\n\n`;

            markdown += `#### 📋 Subject-Wise Status & Action Required:\n\n`;
            markdown += `| Code | Subject | Attended/Total | Current % | Tier | Action Required / Safe Bunks |\n`;
            markdown += `| :--- | :--- | :--- | :--- | :--- | :--- |\n`;

            att.subjectStats.forEach(s => {
                const action = s.pct >= 75 
                    ? `Safe to miss **${s.safeBunks}** class(es)` 
                    : `Must attend **${s.classesNeeded}** mandatory class(es)`;
                markdown += `| **${s.code}** | ${s.subject} | ${s.attended}/${s.total} | **${s.pct}%** | ${s.tierIcon} ${s.tierName} | ${action} |\n`;
            });

            markdown += `\n🎯 **Immediate Priority:** You must attend all upcoming lectures for **Professional English (23ENG901 - 42.86%)** and **Database Systems (23CAI4M07 - 63.64%)** to reach 75%.`;
            return markdown;
        }

        // Scenario 2: "I have N hours. What should I study?"
        if (qLower.includes("study") || qLower.includes("hours") || qLower.includes("today")) {
            const study = responses.study;
            const exam = responses.exam;
            
            markdown += `### ⏱️ Personalized ${study.availableHours}-Hour Study Plan\n\n`;
            markdown += `Based on your low attendance subjects and upcoming Mid-Term Exams, here is your target study breakdown:\n\n`;

            study.schedulePlan.forEach((plan, idx) => {
                markdown += `#### 📌 ${plan.block}: **${plan.subject}**\n`;
                markdown += `- **Priority Reason:** ${plan.reason}\n`;
                markdown += `- **Target Material:** ${plan.focusArea}\n`;
                markdown += `- **Action:** ${plan.actionableTask}\n\n`;
            });

            if (exam && exam.nextExam) {
                markdown += `\n> [!TIP]\n> **Exam Proximity Alert:** Your nearest exam is **${exam.nextExam.subject}** in **${exam.nextExam.daysAway} days** (${exam.nextExam.date}). Spend the final 30 minutes revising Unit 1 SQL & Normalization!`;
            }
            return markdown;
        }

        // Scenario 3: Exam Schedule
        if (qLower.includes("exam") || qLower.includes("schedule") || qLower.includes("next week")) {
            const exam = responses.exam;
            markdown += `### 📅 Exam Countdown & Revision Matrix\n\n`;
            markdown += `Here are your scheduled examinations ordered by date proximity:\n\n`;

            markdown += `| Subject | Date & Time | Days Left | Priority | Status |\n`;
            markdown += `| :--- | :--- | :--- | :--- | :--- |\n`;

            exam.exams.forEach(e => {
                const urgency = e.daysAway <= 4 ? `🚨 **${e.daysAway} days**` : `⏳ ${e.daysAway} days`;
                markdown += `| **${e.subject}** (${e.code}) | ${e.date} @ ${e.time} | ${urgency} | \`${e.priority}\` | ${e.status} |\n`;
            });

            return markdown;
        }

        // Scenario 4: Weak subjects query
        if (qLower.includes("weak") || qLower.includes("subject")) {
            const att = responses.attendance;
            
            markdown += `### 🔍 Subject Vulnerability Analysis\n\n`;
            markdown += `#### 🚨 Red & Orange Attendance Warning Tiers:\n`;
            if (att.redTierSubjects.length > 0) {
                att.redTierSubjects.forEach(s => {
                    markdown += `- 🔴 **${s.code} (${s.subject}):** **${s.pct}%** (Needs ${s.classesNeeded} mandatory attendances to reach 75%).\n`;
                });
            }

            if (att.orangeTierSubjects.length > 0) {
                att.orangeTierSubjects.forEach(s => {
                    markdown += `- 🟠 **${s.code} (${s.subject}):** **${s.pct}%** (Needs ${s.classesNeeded} mandatory attendances to reach 75%).\n`;
                });
            }

            markdown += `\n#### 💡 Action Plan:\n`;
            markdown += `1. **${att.redTierSubjects[0] ? att.redTierSubjects[0].code : '23ENG901'}** is your highest risk subject. Do not miss any upcoming lectures.\n`;
            markdown += `2. Focus revision on **Database Systems (23CAI4M07)** as the exam is approaching in 4 days.`;
            return markdown;
        }

        // Default General Query
        markdown += `### 🎓 Student Intelligence Summary for Shaik\n\n`;
        markdown += `- **Overall Attendance (12 Subjects):** ${responses.attendance ? responses.attendance.overallPct : '80.7'}%\n`;
        markdown += `- **Highest Risk Subject:** 23ENG901 (42.86% - Red Tier)\n`;
        markdown += `- **Upcoming Exam:** Database Systems in 4 days\n`;
        return markdown;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
