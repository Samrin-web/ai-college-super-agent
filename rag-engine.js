/**
 * AI College Super Agent - Client-Side Document RAG & Context Indexer
 */

export class RAGEngine {
    constructor() {
        this.chunks = [];
    }

    /**
     * Index all student documents into searchable chunks
     */
    indexDocuments(documents = [], studentProfile = {}) {
        this.chunks = [];

        // 1. Index explicit uploaded notes/syllabus documents
        documents.forEach(doc => {
            const paragraphs = doc.content.split('\n').filter(line => line.trim().length > 0);
            paragraphs.forEach((p, idx) => {
                this.chunks.push({
                    id: `${doc.id}-p${idx}`,
                    sourceTitle: doc.title,
                    type: doc.type,
                    subject: doc.subject || "General",
                    code: doc.code || "",
                    content: p.trim(),
                    keywords: this.extractKeywords(p)
                });
            });
        });

        // 2. Index Attendance Data into searchable context
        if (studentProfile.attendance) {
            studentProfile.attendance.forEach(att => {
                const currentPct = ((att.attended / att.total) * 100).toFixed(1);
                const content = `Subject: ${att.subject} (${att.code}). Attended ${att.attended} out of ${att.total} classes. Current attendance percentage is ${currentPct}%. Target required is ${att.target}%. Professor: ${att.professor}.`;
                this.chunks.push({
                    id: `att-${att.code}`,
                    sourceTitle: "Official Attendance Records",
                    type: "Attendance Record",
                    subject: att.subject,
                    code: att.code,
                    content: content,
                    keywords: this.extractKeywords(content + " attendance percentage target bunks miss present")
                });
            });
        }

        // 3. Index Timetable Data
        if (studentProfile.timetable) {
            studentProfile.timetable.forEach(daySchedule => {
                const dayText = daySchedule.slots.map(s => `${s.time}: ${s.subject} (${s.code}) in ${s.room}`).join("; ");
                const content = `Timetable schedule for ${daySchedule.day}: ${dayText}.`;
                this.chunks.push({
                    id: `tt-${daySchedule.day}`,
                    sourceTitle: "Weekly Timetable",
                    type: "Timetable",
                    subject: "General Timetable",
                    code: "",
                    content: content,
                    keywords: this.extractKeywords(content + ` timetable schedule classes ${daySchedule.day}`)
                });
            });
        }

        // 4. Index Exam Schedule Data
        if (studentProfile.exams) {
            studentProfile.exams.forEach(exam => {
                const content = `Exam Notice: ${exam.subject} (${exam.code}) ${exam.type} scheduled on ${exam.date} at ${exam.time}. Weightage: ${exam.weightage}. Priority: ${exam.priority}. Syllabus topics: ${exam.syllabusUnits.join(", ")}. Status: ${exam.status}.`;
                this.chunks.push({
                    id: `exam-${exam.code}`,
                    sourceTitle: "Exam Schedule Notice",
                    type: "Exam Schedule",
                    subject: exam.subject,
                    code: exam.code,
                    content: content,
                    keywords: this.extractKeywords(content + " exam mid-term test revision study priority date schedule")
                });
            });
        }
    }

    /**
     * Search relevant document chunks given a query string
     */
    search(query, topK = 4) {
        if (!query || this.chunks.length === 0) return [];

        const queryTokens = this.extractKeywords(query);
        if (queryTokens.length === 0) return this.chunks.slice(0, topK);

        const scoredChunks = this.chunks.map(chunk => {
            let score = 0;
            queryTokens.forEach(token => {
                if (chunk.keywords.includes(token)) {
                    score += 2.5;
                }
                const regex = new RegExp(`\\b${token}\\b`, 'i');
                if (regex.test(chunk.content)) {
                    score += 1.5;
                }
            });

            // Boost exact matches for key entities
            if (query.toLowerCase().includes("attendance") && chunk.type === "Attendance Record") score += 3.0;
            if (query.toLowerCase().includes("exam") && chunk.type === "Exam Schedule") score += 3.0;
            if ((query.toLowerCase().includes("study") || query.toLowerCase().includes("today")) && chunk.type === "Timetable") score += 2.0;

            return { ...chunk, score };
        });

        scoredChunks.sort((a, b) => b.score - a.score);
        return scoredChunks.filter(c => c.score > 0).slice(0, topK);
    }

    /**
     * Simple keyword token extraction
     */
    extractKeywords(text) {
        if (!text) return [];
        return text
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 2 && !STOP_WORDS.has(word));
    }
}

const STOP_WORDS = new Set([
    "the", "is", "at", "which", "on", "and", "a", "an", "in", "to", "for", "of", "with",
    "this", "that", "it", "from", "by", "are", "be", "or", "as", "was", "were", "what",
    "can", "how", "i", "you", "my", "me", "have", "should", "do", "does", "did"
]);
