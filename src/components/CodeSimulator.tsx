import React, { useMemo, useState } from 'react';
import {
  RotateCcw,
  ShieldCheck,
  Eye,
  GitFork,
  Copy,
  Check,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import {
  extractDomTree,
  sanitizePreviewHtml,
  type DomTreeNode,
} from '../utils/htmlSecurity';

interface CodeSimulatorProps {
  code: string;
  onChange: (nextCode: string) => void;
  quickTags?: { label: string; snippet: string }[];
  onReset?: () => void;
  onShowSolution?: () => void;
  title?: string;
}

const DomNodeView: React.FC<{ node: DomTreeNode; depth?: number }> = ({ node, depth = 0 }) => (
  <div style={{ paddingLeft: depth * 14 }} className="font-mono text-xs leading-6">
    <div className="inline-flex flex-wrap items-center gap-1.5">
      <span className="px-1.5 py-0.5 rounded bg-[#DBEAFE] text-[#1E40AF] font-semibold">
        &lt;{node.tag}&gt;
      </span>
      {node.attrs.map((attr) => (
        <span key={attr} className="text-[11px] text-[#0F766E]">
          {attr}
        </span>
      ))}
      {node.textPreview && (
        <span className="text-[#52525B] italic">"{node.textPreview}"</span>
      )}
    </div>
    {node.children.map((child, idx) => (
      <DomNodeView key={`${child.tag}-${idx}`} node={child} depth={depth + 1} />
    ))}
  </div>
);

export const CodeSimulator: React.FC<CodeSimulatorProps> = ({
  code,
  onChange,
  quickTags = [],
  onReset,
  onShowSolution,
  title = 'Web Coding Simulator',
}) => {
  const [rightTab, setRightTab] = useState<'preview' | 'dom'>('preview');
  const [copied, setCopied] = useState(false);

  const safeSrcDoc = useMemo(() => sanitizePreviewHtml(code), [code]);
  const domTree = useMemo(() => extractDomTree(code), [code]);
  const lineCount = useMemo(() => Math.max(12, code.split('\n').length), [code]);

  const insertSnippet = (snippet: string) => {
    const bodyCloseIdx = code.toLowerCase().lastIndexOf('</body>');
    if (bodyCloseIdx !== -1) {
      const next = `${code.slice(0, bodyCloseIdx)}    ${snippet}\n  ${code.slice(bodyCloseIdx)}`;
      onChange(next);
    } else {
      onChange(`${code}\n${snippet}`);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="craft-card rounded-3xl overflow-hidden bg-white">
      {/* Studio Toolbar */}
      <div className="bg-[#F3EFE6] border-b-2 border-[#18181B] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E54D2E] border border-[#18181B]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E59A1B] border border-[#18181B]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#13795B] border border-[#18181B]" />
          </div>
          <span className="font-display font-bold text-xs sm:text-sm text-[#18181B] ml-1">
            {title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#FBF9F4] border border-[#18181B] text-xs font-semibold flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#13795B]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
          </button>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#FEE2E2] border border-[#18181B] text-xs font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>รีเซ็ต</span>
            </button>
          )}

          {onShowSolution && (
            <button
              type="button"
              onClick={onShowSolution}
              className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] border border-[#18181B] text-xs font-bold flex items-center gap-1 text-[#92400E]"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>ดูตัวอย่างเฉลย</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick-Insert HTML Tag Chips */}
      {quickTags.length > 0 && (
        <div className="px-4 py-2 bg-[#FBF9F4] border-b border-[#18181B]/15 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#52525B] flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-[#E54D2E]" /> แทรกแท็กด่วน:
          </span>
          {quickTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => insertSnippet(tag.snippet)}
              className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white hover:bg-[#DBEAFE] border border-[#18181B] font-semibold transition-colors"
            >
              + {tag.label}
            </button>
          ))}
        </div>
      )}

      {/* Split Workspace: Editor (Left) + Sandboxed Preview / DOM Tree (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[420px]">
        {/* Code Editor Pane */}
        <div className="bg-[#1C1B18] text-[#F4F1EA] flex flex-col border-b-2 lg:border-b-0 lg:border-r-2 border-[#18181B]">
          <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
            <span>index.html</span>
            <span>Real-time Sync</span>
          </div>
          <div className="flex flex-1 overflow-auto max-h-[460px]">
            {/* Line Numbers */}
            <div
              aria-hidden="true"
              className="py-3.5 px-2.5 text-right font-mono text-xs leading-6 text-[#71717A] select-none bg-[#161513] border-r border-white/10"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i + 1}>{i + 1}</div>
              ))}
            </div>
            {/* Editable Code Textarea */}
            <textarea
              value={code}
              onChange={(e) => onChange(e.target.value)}
              spellCheck={false}
              aria-label="HTML Code Editor"
              className="flex-1 w-full p-3.5 bg-transparent text-[#F4F1EA] font-mono text-xs sm:text-[13px] leading-6 resize-none focus:outline-none min-h-[380px]"
            />
          </div>
        </div>

        {/* Right Live Preview / DOM Inspector Pane */}
        <div className="flex flex-col bg-white">
          <div className="px-3.5 py-2 bg-[#FBF9F4] border-b border-[#18181B]/15 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setRightTab('preview')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  rightTab === 'preview'
                    ? 'bg-[#18181B] text-white'
                    : 'text-[#52525B] hover:bg-[#F3EFE6]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>ผลลัพธ์ (Preview)</span>
              </button>
              <button
                type="button"
                onClick={() => setRightTab('dom')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  rightTab === 'dom'
                    ? 'bg-[#18181B] text-white'
                    : 'text-[#52525B] hover:bg-[#F3EFE6]'
                }`}
              >
                <GitFork className="w-3.5 h-3.5" />
                <span>โครงสร้าง DOM</span>
              </button>
            </div>

            <span
              title="รันใน sandboxed iframe ปิดสคริปต์เพื่อป้องกัน XSS"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#13795B]"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Safe Sandbox</span>
            </span>
          </div>

          {rightTab === 'preview' ? (
            <iframe
              title="HTML Live Preview"
              sandbox=""
              srcDoc={safeSrcDoc}
              className="w-full flex-1 min-h-[380px] bg-white"
            />
          ) : (
            <div className="p-4 flex-1 overflow-auto max-h-[460px] bg-[#FBF9F4]">
              <div className="text-xs font-bold text-[#18181B] mb-2">
                แผนผังแท็ก HTML ที่เบราว์เซอร์อ่านได้ (Live DOM Tree)
              </div>
              {domTree ? (
                <DomNodeView node={domTree} />
              ) : (
                <p className="text-xs text-[#52525B]">ไม่พบโครงสร้าง DOM</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
