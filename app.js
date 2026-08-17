/**
 * AI College Super Agent - Main Application Controller
 */

import { INITIAL_STUDENT_PROFILE } from './sample-data.js';
import { RAGEngine } from './rag-engine.js';
import { MultiAgentSystem } from './agents.js';

class App {
    constructor() {
        this.studentProfile = { ...INITIAL_STUDENT_PROFILE };
        this.ragEngine = new RAGEngine();
        this.multiAgentSystem = new MultiAgentSystem(this.studentProfile, this.ragEngine);

        this.init();
    }

    init() {
        // Index default documents & profile into Client RAG Engine
        this.ragEngine.indexDocuments(this.studentProfile.documents, this.studentProfile);

        // Bind DOM elements
        this.bindElements();
        
        // Initial Renders
        this.renderDocumentVault();
        this.renderAttendanceDashboard();
        this.renderExamRadar();
        this.renderTodaySchedule();
        this.initPredictorWidget();

        // Attach Event Listeners
        this.attachEventListeners();
        this.initThemeSwitcher();
    }

    bindElements() {
        this.chatForm = document.getElementById('chat-form');
        this.chatInput = document.getElementById('chat-input');
        this.chatMessages = document.getElementById('chat-messages');
        this.thoughtStreamBox = document.getElementById('thought-stream-box');
        this.thoughtList = document.getElementById('thought-list');
        this.docListContainer = document.getElementById('document-list');
        this.docCountBadge = document.getElementById('doc-count-badge');
        this.uploadZone = document.getElementById('upload-zone');
        this.fileInput = document.getElementById('file-input');

        // Predictor elements
        this.predictorSubjectSelect = document.getElementById('predictor-subject-select');
        this.attendSlider = document.getElementById('attend-slider');
        this.missSlider = document.getElementById('miss-slider');
        this.attendVal = document.getElementById('attend-val');
        this.missVal = document.getElementById('miss-val');
        this.predictedPct = document.getElementById('predicted-pct');
        this.predictedStatus = document.getElementById('predicted-status');

        // Attendance Meter
        this.overallMeterFill = document.getElementById('overall-meter-fill');
        this.overallAttText = document.getElementById('overall-att-text');
    }

    attachEventListeners() {
        // Chat Submit
        this.chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = this.chatInput.value.trim();
            if (query) {
                this.handleUserQuery(query);
                this.chatInput.value = '';
            }
        });

        // Prompt Card Buttons
        document.querySelectorAll('.prompt-card-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const query = btn.getAttribute('data-query');
                if (query) {
                    this.handleUserQuery(query);
                }
            });
        });

        // File Uploader
        this.uploadZone.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));

        // Drag & Drop
        this.uploadZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.uploadZone.style.borderColor = 'var(--agent-coordinator)';
        });
        this.uploadZone.addEventListener('dragleave', () => {
            this.uploadZone.style.borderColor = 'var(--border-glass)';
        });
        this.uploadZone.addEventListener('drop', (e) => {
            e.preventDefault();
            this.uploadZone.style.borderColor = 'var(--border-glass)';
            if (e.dataTransfer.files.length) {
                this.fileInput.files = e.dataTransfer.files;
                this.handleFileUpload({ target: this.fileInput });
            }
        });

        // Predictor sliders
        this.predictorSubjectSelect.addEventListener('change', () => this.updatePredictor());
        this.attendSlider.addEventListener('input', () => {
            this.attendVal.textContent = `+${this.attendSlider.value}`;
            this.updatePredictor();
        });
        this.missSlider.addEventListener('input', () => {
            this.missVal.textContent = `-${this.missSlider.value}`;
            this.updatePredictor();
        });
    }

    initThemeSwitcher() {
        const themeBtns = document.querySelectorAll('.theme-btn');
        themeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.getAttribute('data-set-theme');
                document.documentElement.setAttribute('data-theme', theme);
                
                themeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    /**
     * Handle User Query Flow with Agent Visualization
     */
    async handleUserQuery(query) {
        // Append User Message Bubble
        this.appendUserMessage(query);

        // Reset & Show Agent Thought Stream
        this.thoughtStreamBox.classList.remove('hidden');
        this.thoughtList.innerHTML = '';
        this.setAgentStatusActive(true);

        try {
            // Process query through Multi-Agent System
            const result = await this.multiAgentSystem.processQuery(query, (thoughts) => {
                this.renderThoughts(thoughts);
            });

            // Hide Thought Stream after completion
            setTimeout(() => {
                this.thoughtStreamBox.classList.add('hidden');
                this.setAgentStatusActive(false);
            }, 600);

            // Append Final Synthesized Agent Response
            this.appendAgentMessage(result.finalSynthesis);

        } catch (err) {
            console.error("Multi-agent error:", err);
            this.thoughtStreamBox.classList.add('hidden');
            this.setAgentStatusActive(false);
            this.appendAgentMessage("⚠️ An error occurred while processing your request. Please try again.");
        }
    }

    appendUserMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg user-msg';
        msgDiv.innerHTML = `<div class="msg-bubble">${this.escapeHtml(text)}</div>`;
        this.chatMessages.appendChild(msgDiv);
        this.scrollToBottom();
    }

    appendAgentMessage(markdownContent) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg agent-msg';
        
        const html = typeof marked !== 'undefined' ? marked.parse(markdownContent) : markdownContent;

        msgDiv.innerHTML = `
            <div class="agent-header">
                <div class="agent-avatar">AI</div>
                <span>AI Coordinator & Sub-Agent Synthesis</span>
            </div>
            <div class="msg-bubble">${html}</div>
        `;
        this.chatMessages.appendChild(msgDiv);
        this.scrollToBottom();
    }

    renderThoughts(thoughts) {
        this.thoughtList.innerHTML = thoughts.map(t => `
            <div class="thought-item">
                <span class="thought-agent">[${t.agent}]</span>
                <span class="thought-text">${this.escapeHtml(t.text)}</span>
            </div>
        `).join('');
        this.thoughtList.scrollTop = this.thoughtList.scrollHeight;
    }

    setAgentStatusActive(isThinking) {
        const nodes = ['node-coordinator', 'node-attendance', 'node-study', 'node-exam'];
        nodes.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (isThinking) el.classList.add('active-thinking');
                else el.classList.remove('active-thinking');
            }
        });
    }

    /**
     * Render Document Vault List
     */
    renderDocumentVault() {
        const docs = this.studentProfile.documents || [];
        this.docCountBadge.textContent = `${docs.length} Files`;

        this.docListContainer.innerHTML = docs.map(doc => `
            <div class="doc-item">
                <div class="doc-info">
                    <span class="doc-title">${this.escapeHtml(doc.title)}</span>
                    <span class="doc-type">${doc.type} • ${doc.code || 'Gen'}</span>
                </div>
                <span class="badge badge-cyan">RAG Ready</span>
            </div>
        `).join('');
    }

    /**
     * Handle File Upload & Re-indexing
     */
    async handleFileUpload(event) {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const text = await file.text();
            
            const newDoc = {
                id: `upload-${Date.now()}-${i}`,
                title: file.name,
                type: file.name.toLowerCase().includes('syllabus') ? 'Syllabus' : 'Notes',
                subject: 'Uploaded Material',
                code: 'FILE',
                content: text
            };

            this.studentProfile.documents.push(newDoc);
        }

        // Re-index RAG Engine
        this.ragEngine.indexDocuments(this.studentProfile.documents, this.studentProfile);
        this.renderDocumentVault();
        this.appendAgentMessage(`✅ **Indexed ${files.length} new document(s)** into your Document Vault! Document RAG index is updated.`);
    }

    /**
     * Render Attendance Dashboard Panel with Circular Meter
     */
    renderAttendanceDashboard() {
        const listContainer = document.getElementById('subject-progress-list');

        const att = this.studentProfile.attendance || [];
        let totalAttended = 0;
        let totalClasses = 0;

        listContainer.innerHTML = att.map(subj => {
            totalAttended += subj.attended;
            totalClasses += subj.total;
            const pct = ((subj.attended / subj.total) * 100).toFixed(1);
            const isSafe = pct >= 75;

            return `
                <div class="subj-progress-item">
                    <div class="subj-meta">
                        <span class="subj-name">${subj.code}: ${subj.subject}</span>
                        <span class="subj-pct" style="color: ${isSafe ? 'var(--agent-attendance)' : 'var(--agent-danger)'}">${pct}%</span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill ${isSafe ? 'fill-safe' : 'fill-risk'}" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        const overallPct = totalClasses > 0 ? ((totalAttended / totalClasses) * 100).toFixed(1) : 0;
        this.overallAttText.textContent = `${overallPct}%`;

        // Update Circular SVG Dashoffset (Circumference ~ 264)
        const offset = 264 - (264 * (overallPct / 100));
        if (this.overallMeterFill) {
            this.overallMeterFill.style.strokeDashoffset = offset;
            this.overallMeterFill.style.stroke = overallPct >= 75 ? 'var(--agent-attendance)' : 'var(--agent-danger)';
        }
    }

    /**
     * Render Exam Radar Panel
     */
    renderExamRadar() {
        const container = document.getElementById('exam-list');
        const exams = this.studentProfile.exams || [];
        const today = new Date("2026-08-17");

        container.innerHTML = exams.map(exam => {
            const daysAway = Math.ceil((new Date(exam.date) - today) / (1000 * 60 * 60 * 24));
            return `
                <div class="exam-card-item">
                    <div class="exam-details">
                        <span class="exam-code-name">${exam.subject} (${exam.code})</span>
                        <span class="exam-date-str">${exam.type} • ${exam.date}</span>
                    </div>
                    <span class="exam-days-badge">${daysAway} Days Left</span>
                </div>
            `;
        }).join('');
    }

    /**
     * Render Today Schedule
     */
    renderTodaySchedule() {
        const container = document.getElementById('today-slots-list');
        const dayTag = document.getElementById('current-day-tag');

        const mondaySchedule = this.studentProfile.timetable.find(t => t.day === "Monday");
        if (mondaySchedule) {
            dayTag.textContent = mondaySchedule.day;
            container.innerHTML = mondaySchedule.slots.map(slot => `
                <div class="slot-item">
                    <div class="slot-time">${slot.time}</div>
                    <div class="slot-subject">${slot.subject} (${slot.room})</div>
                </div>
            `).join('');
        }
    }

    /**
     * Interactive Bunk Predictor Widget Init
     */
    initPredictorWidget() {
        const att = this.studentProfile.attendance || [];
        this.predictorSubjectSelect.innerHTML = att.map(a => `
            <option value="${a.code}">${a.code} - ${a.subject}</option>
        `).join('');

        this.updatePredictor();
    }

    updatePredictor() {
        const code = this.predictorSubjectSelect.value;
        const subj = this.studentProfile.attendance.find(a => a.code === code);
        if (!subj) return;

        const futureAttend = parseInt(this.attendSlider.value, 10);
        const futureMiss = parseInt(this.missSlider.value, 10);

        const newAttended = subj.attended + futureAttend;
        const newTotal = subj.total + futureAttend + futureMiss;

        const newPct = ((newAttended / newTotal) * 100).toFixed(1);
        const isSafe = newPct >= 75;

        this.predictedPct.textContent = `${newPct}%`;
        this.predictedPct.style.color = isSafe ? 'var(--agent-attendance)' : 'var(--agent-danger)';
        this.predictedStatus.textContent = isSafe 
            ? `✅ Target Met (${newAttended}/${newTotal} classes)` 
            : `⚠️ Below 75% Target (${newAttended}/${newTotal} classes)`;
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
}

// Instantiate app on DOM load
window.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
