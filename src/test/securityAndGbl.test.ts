import { describe, it, expect } from 'vitest';
import { sanitizePreviewHtml, parseStudentHtml } from '../utils/htmlSecurity';
import { GBL_STAGES } from '../data/curriculum';
import { auditStudentHtml, askAiMentor } from '../services/aiMentor';
import { calculateLevel } from '../contexts/AuthContext';

describe('HTML Security & XSS Prevention', () => {
  it('strips <script> tags, inline event handlers, and javascript: URIs', () => {
    const malicious = `
      <h1>Hello</h1>
      <script>alert('xss')</script>
      <img src="x" onerror="alert(1)" alt="test" />
      <a href="javascript:alert(2)">Click</a>
    `;
    const safe = sanitizePreviewHtml(malicious);
    expect(safe).not.toContain('<script>');
    expect(safe).not.toContain('onerror=');
    expect(safe).not.toMatch(/javascript:/i);
  });
});

describe('GBL Curriculum & Automated Mission Checks', () => {
  it('has 6 complete GBL stages with solution codes passing 100% of mission checks', () => {
    expect(GBL_STAGES.length).toBe(6);

    for (const stage of GBL_STAGES) {
      const doc = parseStudentHtml(stage.solutionCode);
      for (const mission of stage.missionChecks) {
        expect(
          mission.check(stage.solutionCode, doc),
          `Stage "${stage.id}" solution failed check "${mission.id}"`,
        ).toBe(true);
      }
      expect(stage.quiz.length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('Free Local AI Mentor', () => {
  it('detects missing alt attributes and unsafe target="_blank" links', () => {
    const issues = auditStudentHtml(
      '<h1>Test</h1><img src="https://example.com/a.jpg" /><a href="https://example.com" target="_blank">Go</a>',
    );
    expect(issues.some((i) => i.message.includes('alt'))).toBe(true);
    expect(issues.some((i) => i.message.includes('noopener'))).toBe(true);
  });

  it('responds in Thai without requiring any paid API key', async () => {
    const res = await askAiMentor({
      prompt: 'ตรวจโค้ดให้หน่อย',
      code: '<!DOCTYPE html><html><head><title>Hi</title></head><body><h1>สวัสดี</h1></body></html>',
      user: null,
    });
    expect(res.source).toBe('local-ai');
    expect(res.reply.length).toBeGreaterThan(10);
  });
});

describe('GBL XP & Level Progression', () => {
  it('calculates levels accurately', () => {
    expect(calculateLevel(0)).toBe(1);
    expect(calculateLevel(250)).toBe(2);
    expect(calculateLevel(1000)).toBe(5);
  });
});
