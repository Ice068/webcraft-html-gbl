import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { SANDBOX_TEMPLATES } from '../data/curriculum';
import { auditStudentHtml, type HtmlAuditIssue } from '../services/aiMentor';
import { CodeSimulator } from './CodeSimulator';

interface SandboxViewProps {
  code: string;
  onChange: (nextCode: string) => void;
}

export const SandboxView: React.FC<SandboxViewProps> = ({ code, onChange }) => {
  const [activeTemplate, setActiveTemplate] = useState(SANDBOX_TEMPLATES[0].id);
  const [auditIssues, setAuditIssues] = useState<HtmlAuditIssue[] | null>(null);

  const handleSelectTemplate = (id: string, templateCode: string) => {
    setActiveTemplate(id);
    onChange(templateCode);
    setAuditIssues(null);
  };

  const handleQuickAudit = () => {
    setAuditIssues(auditStudentHtml(code));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold uppercase text-[#2554C7]">
            Web Coding Simulator • Real-time Sandbox
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
            ห้องทดลองเขียนโค้ด HTML อิสระ
          </h1>
          <p className="text-sm text-[#52525B] mt-1">
            เลือกแม่แบบเริ่มต้นหรือทดลองสร้างหน้าเว็บในแบบของคุณ พร้อมระบบป้องกัน XSS และตรวจโค้ดด้วย AI ฟรี
          </p>
        </div>

        <button
          type="button"
          onClick={handleQuickAudit}
          className="craft-btn px-4 py-2.5 rounded-xl bg-[#18181B] text-[#FBF9F4] text-xs sm:text-sm font-display font-bold flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#E59A1B]" />
          <span>AI ตรวจคุณภาพ & ความปลอดภัยโค้ด</span>
        </button>
      </div>

      {/* Starter Template Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-[#52525B] mr-1">ตัวอย่างโค้ด:</span>
        {SANDBOX_TEMPLATES.map((tpl) => (
          <button
            key={tpl.id}
            type="button"
            onClick={() => handleSelectTemplate(tpl.id, tpl.code)}
            className={`px-3.5 py-1.5 rounded-xl border-2 border-[#18181B] text-xs font-bold transition-all ${
              activeTemplate === tpl.id
                ? 'bg-[#2554C7] text-white shadow-[2px_2px_0px_#18181B]'
                : 'bg-white text-[#18181B] hover:bg-[#F3EFE6]'
            }`}
          >
            {tpl.name}
          </button>
        ))}
      </div>

      {/* Optional AI Audit Report Banner */}
      {auditIssues && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="craft-card rounded-2xl p-4 bg-[#FFFDF7] space-y-2"
        >
          <div className="text-xs font-bold text-[#18181B] flex items-center justify-between">
            <span>ผลการวิเคราะห์โค้ดโดย น้องพิกเซล AI (ฟรี)</span>
            <button
              type="button"
              onClick={() => setAuditIssues(null)}
              className="text-[#52525B] hover:text-[#18181B] underline"
            >
              ซ่อน
            </button>
          </div>
          <div className="space-y-1.5">
            {auditIssues.map((issue, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#27272A]">
                {issue.level === 'good' && <CheckCircle2 className="w-4 h-4 text-[#13795B] shrink-0 mt-0.5" />}
                {issue.level === 'warning' && <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />}
                {issue.level === 'error' && <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />}
                <span>{issue.message}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <CodeSimulator
        code={code}
        onChange={onChange}
        onReset={() => {
          const tpl = SANDBOX_TEMPLATES.find((t) => t.id === activeTemplate) ?? SANDBOX_TEMPLATES[0];
          onChange(tpl.code);
        }}
        quickTags={[
          { label: '<h1>', snippet: '<h1>หัวข้อใหม่</h1>' },
          { label: '<p>', snippet: '<p>ย่อหน้าข้อความใหม่</p>' },
          {
            label: '<a> ปลอดภัย',
            snippet: '<a href="https://www.google.com" target="_blank" rel="noopener noreferrer">ลิงก์ภายนอก</a>',
          },
          {
            label: '<img>',
            snippet:
              '<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500" alt="คอมพิวเตอร์" width="320" />',
          },
          {
            label: '<table>',
            snippet:
              '<table>\n  <thead><tr><th>หัวข้อ 1</th><th>หัวข้อ 2</th></tr></thead>\n  <tbody><tr><td>ข้อมูล 1</td><td>ข้อมูล 2</td></tr></tbody>\n</table>',
          },
        ]}
        title="HTML5 Live Sandbox"
      />
    </div>
  );
};
