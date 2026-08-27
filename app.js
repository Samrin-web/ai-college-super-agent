/**
 * AI College Super Agent - Main Application Controller
 * Madanapalle Institute of Technology & Science (MITS) III CAI - I SEM
 */

import { INITIAL_STUDENT_PROFILE } from './sample-data.js';
import { RAGEngine } from './rag-engine.js';
import { MultiAgentSystem } from './agents.js';

class App {
    constructor() {
        // Automatically sync student profile with exact MITS timetable & attendance
        const savedProfile = localStorage.getItem('college_super_agent_profile');
        if (savedProfile) {
            try {
                this.studentProfile = JSON.parse(savedProfile);
                if (this.studentProfile.name !== "Shaik Samreen Sufiya" || !this.studentProfile.timetable || this.studentProfile.timetable.length < 6) {
                    this.studentProfile = JSON.parse(JSON.stringify(INITIAL_STUDENT_PROFILE));
                    localStorage.setItem('college_super_agent_profile', JSON.stringify(this.studentProfile));
                }
            } catch(e) {
                this.studentProfile = JSON.parse(JSON.stringify(INITIAL_STUDENT_PROFILE));
            }
        } else {
            this.studentProfile = JSON.parse(JSON.stringify(INITIAL_STUDENT_PROFILE));
            localStorage.setItem('college_super_agent_profile', JSON.stringify(this.studentProfile));
        }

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
        this.renderHeaderUserInfo();
        this.renderDocumentVault();
        this.renderAttendanceDashboard();
        this.renderExamRadar();
        this.renderTodaySchedule();
        this.initPredictorWidget();
        this.initArenaToolbar();
        this.initMobileNav();

        // Attach Event Listeners
        this.attachEventListeners();
        this.initThemeSwitcher();
        this.initProfileModal();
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

        // Header User Info
        this.headerUserName = document.getElementById('header-user-name');
        this.headerUserSubtext = document.getElementById('header-user-subtext');
        this.headerAvatarText = document.getElementById('header-avatar-text');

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

        // Arena elements
        this.arenaSubjectSelect = document.getElementById('arena-subject-select');
        this.arenaExplainBtn = document.getElementById('arena-explain-btn');
        this.arenaQuizBtn = document.getElementById('arena-quiz-btn');

        // Panels for Mobile
        this.panelLeft = document.getElementById('panel-left');
        this.panelCenter = document.getElementById('panel-center');
        this.panelRight = document.getElementById('panel-right');

        // Modal Elements
        this.editProfileBtn = document.getElementById('edit-profile-btn');
        this.profileModal = document.getElementById('profile-modal');
        this.modalCloseBtn = document.getElementById('modal-close-btn');
        this.saveProfileBtn = document.getElementById('save-profile-btn');
        this.resetProfileBtn = document.getElementById('reset-profile-btn');
        this.addSubjBtn = document.getElementById('add-subj-btn');
        this.subjectsEditorList = document.getElementById('subjects-editor-list');

        this.editName = document.getElementById('edit-name');
        this.editMajor = document.getElementById('edit-major');
        this.editSemester = document.getElementById('edit-semester');
        this.editTarget = document.getElementById('edit-target');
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

    initArenaToolbar() {
        const att = this.studentProfile.attendance || [];
        this.arenaSubjectSelect.innerHTML = att.map(a => `
            <option value="${a.code}">${a.code} - ${a.subject}</option>
        `).join('');

        this.arenaExplainBtn.addEventListener('click', () => {
            const code = this.arenaSubjectSelect.value;
            const subj = att.find(a => a.code === code);
            const query = `Explain ${subj ? subj.subject : code} (${code}) concepts and key formulas for MITS exam`;
            this.handleUserQuery(query);
        });

        this.arenaQuizBtn.addEventListener('click', () => {
            const code = this.arenaSubjectSelect.value;
            const subj = att.find(a => a.code === code);
            const query = `Quiz me on ${subj ? subj.subject : code} (${code})`;
            this.handleUserQuery(query);
        });
    }

    initMobileNav() {
        const mobileBtns = document.querySelectorAll('.mobile-tab-btn');
        mobileBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetPanel = btn.getAttribute('data-mobile-panel');
                mobileBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                if (window.innerWidth <= 900) {
                    this.panelLeft.classList.add('mobile-panel-hidden');
                    this.panelCenter.classList.add('mobile-panel-hidden');
                    this.panelRight.classList.add('mobile-panel-hidden');

                    if (targetPanel === 'left') this.panelLeft.classList.remove('mobile-panel-hidden');
                    else if (targetPanel === 'right') this.panelRight.classList.remove('mobile-panel-hidden');
                    else this.panelCenter.classList.remove('mobile-panel-hidden');
                }
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                this.panelLeft.classList.remove('mobile-panel-hidden');
                this.panelCenter.classList.remove('mobile-panel-hidden');
                this.panelRight.classList.remove('mobile-panel-hidden');
            }
        });
    }

    /**
     * Profile Settings Modal Dialog Logic
     */
    initProfileModal() {
        this.editProfileBtn.addEventListener('click', () => {
            this.openProfileModal();
        });

        this.modalCloseBtn.addEventListener('click', () => {
            this.profileModal.classList.add('hidden');
        });

        // Modal Tab Switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

                btn.classList.add('active');
                document.getElementById(targetTab).classList.add('active');
            });
        });

        // Save Profile Button
        this.saveProfileBtn.addEventListener('click', () => {
            this.saveProfileFromModal();
        });

        // Reset Profile Button
        this.resetProfileBtn.addEventListener('click', () => {
            if (confirm("Reset profile data back to default MITS official schedule?")) {
                localStorage.removeItem('college_super_agent_profile');
                this.studentProfile = JSON.parse(JSON.stringify(INITIAL_STUDENT_PROFILE));
                this.multiAgentSystem.studentProfile = this.studentProfile;
                this.ragEngine.indexDocuments(this.studentProfile.documents, this.studentProfile);
                
                this.renderHeaderUserInfo();
                this.renderAttendanceDashboard();
                this.renderTodaySchedule();
                this.initPredictorWidget();
                this.initArenaToolbar();
                this.profileModal.classList.add('hidden');

                this.appendAgentMessage("🔄 **Profile reset to official MITS III CAI - I SEM schedule.**");
            }
        });

        // Add Subject Row
        this.addSubjBtn.addEventListener('click', () => {
            this.appendSubjectEditRow({ code: "CS101", subject: "New Subject", attended: 10, total: 12 });
        });
    }

    openProfileModal() {
        this.editName.value = this.studentProfile.name || "";
        this.editMajor.value = this.studentProfile.major || "";
        this.editSemester.value = this.studentProfile.semester || 5;
        this.editTarget.value = this.studentProfile.targetAttendance || 75;

        // Populate Subjects List
        this.subjectsEditorList.innerHTML = "";
        (this.studentProfile.attendance || []).forEach(subj => {
            this.appendSubjectEditRow(subj);
        });

        this.profileModal.classList.remove('hidden');
    }

    appendSubjectEditRow(subj) {
        const row = document.createElement('div');
        row.className = 'subj-edit-row';
        row.innerHTML = `
            <input type="text" class="glass-input subj-code" value="${subj.code}" placeholder="Code">
            <input type="text" class="glass-input subj-title" value="${subj.subject}" placeholder="Subject Name">
            <input type="number" class="glass-input subj-attended" value="${subj.attended}" placeholder="Attended" min="0">
            <input type="number" class="glass-input subj-total" value="${subj.total}" placeholder="Total" min="1">
            <button class="remove-subj-btn" title="Remove Subject">&times;</button>
        `;

        row.querySelector('.remove-subj-btn').addEventListener('click', () => {
            row.remove();
        });

        this.subjectsEditorList.appendChild(row);
    }

    saveProfileFromModal() {
        // Extract values
        this.studentProfile.name = this.editName.value.trim() || "Student";
        this.studentProfile.major = this.editMajor.value.trim() || "Degree Program";
        this.studentProfile.semester = parseInt(this.editSemester.value, 10) || 1;
        this.studentProfile.targetAttendance = parseInt(this.editTarget.value, 10) || 75;

        // Extract subjects
        const rows = this.subjectsEditorList.querySelectorAll('.subj-edit-row');
        const updatedAttendance = [];

        rows.forEach(r => {
            const code = r.querySelector('.subj-code').value.trim();
            const subject = r.querySelector('.subj-title').value.trim();
            const attended = parseInt(r.querySelector('.subj-attended').value, 10) || 0;
            const total = parseInt(r.querySelector('.subj-total').value, 10) || 1;

            if (code && subject) {
                updatedAttendance.push({
                    code,
                    subject,
                    attended,
                    total,
                    target: this.studentProfile.targetAttendance,
                    faculty: "Faculty"
                });
            }
        });

        if (updatedAttendance.length > 0) {
            this.studentProfile.attendance = updatedAttendance;
        }

        // Persist to localStorage
        localStorage.setItem('college_super_agent_profile', JSON.stringify(this.studentProfile));

        // Update Multi-Agent System & RAG Engine
        this.multiAgentSystem.studentProfile = this.studentProfile;
        this.ragEngine.indexDocuments(this.studentProfile.documents, this.studentProfile);

        // Re-render UI
        this.renderHeaderUserInfo();
        this.renderAttendanceDashboard();
        this.renderTodaySchedule();
        this.initPredictorWidget();
        this.initArenaToolbar();

        this.profileModal.classList.add('hidden');

        this.appendAgentMessage(`✅ **Profile Updated!** Welcome, **${this.studentProfile.name}**. MITS RAG Engine & agents re-indexed.`);
    }

    renderHeaderUserInfo() {
        this.headerUserName.textContent = this.studentProfile.name;
        this.headerUserSubtext.textContent = `${this.studentProfile.major} • Sem ${this.studentProfile.semester}`;
        
        const parts = this.studentProfile.name.split(' ');
        const initials = parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
        this.headerAvatarText.textContent = initials || "SS";
    }

    /**
     * Helper to get User Defined Color Tier:
     * Green : 100%-85%
     * Blue : 84%-70%
     * Orange : 69%-59%
     * Red : 58%-0%
     */
    getTierColorInfo(pctNum) {
        if (pctNum >= 85.0) {
            return { colorVar: 'var(--tier-green)', fillClass: 'fill-green', badgeClass: 'badge-green', label: 'Green (100%-85%)' };
        } else if (pctNum >= 70.0) {
            return { colorVar: 'var(--tier-blue)', fillClass: 'fill-blue', badgeClass: 'badge-blue', label: 'Blue (84%-70%)' };
        } else if (pctNum >= 59.0) {
            return { colorVar: 'var(--tier-orange)', fillClass: 'fill-orange', badgeClass: 'badge-orange', label: 'Orange (69%-59%)' };
        } else {
            return { colorVar: 'var(--tier-red)', fillClass: 'fill-red', badgeClass: 'badge-red', label: 'Red (58%-0%)' };
        }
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

        // Save updated docs to localStorage
        localStorage.setItem('college_super_agent_profile', JSON.stringify(this.studentProfile));

        // Re-index RAG Engine
        this.ragEngine.indexDocuments(this.studentProfile.documents, this.studentProfile);
        this.renderDocumentVault();
        this.appendAgentMessage(`✅ **Indexed ${files.length} new document(s)** into your Document Vault! Document RAG index is updated.`);
    }

    /**
     * Render Attendance Dashboard Panel with 4-Tier Color Rules
     */
    renderAttendanceDashboard() {
        const listContainer = document.getElementById('subject-progress-list');

        const att = this.studentProfile.attendance || [];
        let totalAttended = 0;
        let totalClasses = 0;

        listContainer.innerHTML = att.map(subj => {
            totalAttended += subj.attended;
            totalClasses += subj.total;
            const pctNum = parseFloat(((subj.attended / subj.total) * 100).toFixed(2));
            const tier = this.getTierColorInfo(pctNum);

            return `
                <div class="subj-progress-item">
                    <div class="subj-meta">
                        <span class="subj-name">${subj.code}: ${subj.subject}</span>
                        <span class="subj-pct" style="color: ${tier.colorVar}">${pctNum}%</span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill ${tier.fillClass}" style="width: ${pctNum}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        const overallPct = totalClasses > 0 ? parseFloat(((totalAttended / totalClasses) * 100).toFixed(2)) : 0;
        this.overallAttText.textContent = `${overallPct}%`;

        const overallTier = this.getTierColorInfo(overallPct);
        const offset = 264 - (264 * (overallPct / 100));
        if (this.overallMeterFill) {
            this.overallMeterFill.style.strokeDashoffset = offset;
            this.overallMeterFill.style.stroke = overallTier.colorVar;
            this.overallAttText.style.color = overallTier.colorVar;
        }
    }

    /**
     * Render Exam Radar Panel
     */
    renderExamRadar() {
        const container = document.getElementById('exam-list');
        const exams = this.studentProfile.exams || [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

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
     * Render Today Schedule matching official MITS Monday-Saturday slots
     */
    renderTodaySchedule() {
        const container = document.getElementById('today-slots-list');
        const dayTag = document.getElementById('current-day-tag');

        // Always use the real current day instead of a hard-coded weekday.
        // MITS timetable is Monday-Saturday; Sunday shows a clear no-classes message.
        const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const todayName = dayNames[new Date().getDay()];
        const todaySchedule = (this.studentProfile.timetable || []).find(t => t.day === todayName);
        dayTag.textContent = todayName;
        if (todaySchedule) {
            container.innerHTML = todaySchedule.slots.map(slot => `
                <div class="slot-item">
                    <div class="slot-time">${slot.time}</div>
                    <div class="slot-subject">${slot.subject} ${slot.faculty ? '• ' + slot.faculty : ''}</div>
                </div>
            `).join('');
        } else {
            container.innerHTML = `<div class="slot-item"><div class="slot-time">Today</div><div class="slot-subject">No regular MITS classes scheduled.</div></div>`;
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
        const subj = (this.studentProfile.attendance || []).find(a => a.code === code);
        if (!subj) return;

        const futureAttend = parseInt(this.attendSlider.value, 10);
        const futureMiss = parseInt(this.missSlider.value, 10);

        const newAttended = subj.attended + futureAttend;
        const newTotal = subj.total + futureAttend + futureMiss;

        const target = this.studentProfile.targetAttendance || 75;
        const newPctNum = parseFloat(((newAttended / newTotal) * 100).toFixed(2));
        const tier = this.getTierColorInfo(newPctNum);
        const isTargetMet = newPctNum >= target;

        this.predictedPct.textContent = `${newPctNum}%`;
        this.predictedPct.style.color = tier.colorVar;
        this.predictedStatus.textContent = isTargetMet
            ? `✅ Target Met (${newAttended}/${newTotal} classes)` 
            : `⚠️ Below ${target}% Target (${newAttended}/${newTotal} classes)`;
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
