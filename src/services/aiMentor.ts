import type { GblStage, UserProgress } from '../types';
import { GBL_STAGES } from '../data/curriculum';
import { parseStudentHtml } from '../utils/htmlSecurity';

export interface AiAnalysisResult {
  reply: string;
  source: 'local-ai' | 'gemini-free';
  suggestions: string[];
}

export interface HtmlAuditIssue {
  level: 'error' | 'warning' | 'good';
  message: string;
}

/**
 * 100% Free Local HTML AST & Semantic Analyzer (Zero API Key, Zero Cost, Instant)
 */
export function auditStudentHtml(code: string, stage?: GblStage): HtmlAuditIssue[] {
  const issues: HtmlAuditIssue[] = [];
  const doc = parseStudentHtml(code);

  if (!/<!doctype\s+html>/i.test(code)) {
    issues.push({
      level: 'warning',
      message: 'ยังไม่ได้ประกาศ <!DOCTYPE html> ที่บรรทัดแรกสุด แนะนำให้ใส่เพื่อให้เบราว์เซอร์ทำงานในโหมด HTML5 มาตรฐาน',
    });
  }

  if (/<script[\s>]/i.test(code)) {
    issues.push({
      level: 'error',
      message: 'ตรวจพบแท็ก <script> ซึ่งถูกบล็อกโดยระบบความปลอดภัยของห้องทดลอง HTML เพื่อป้องกัน XSS',
    });
  }

  const imgs = Array.from(doc.body.querySelectorAll('img'));
  const imgWithoutAlt = imgs.filter((img) => !(img.getAttribute('alt') || '').trim());
  if (imgWithoutAlt.length > 0) {
    issues.push({
      level: 'warning',
      message: `พบรูปภาพ ${imgWithoutAlt.length} รูปที่ยังไม่มีคำอธิบาย alt="..." ควรเพิ่มเพื่อผู้พิการทางสายตาและ SEO`,
    });
  }

  const links = Array.from(doc.body.querySelectorAll('a'));
  const unsafeBlankLinks = links.filter(
    (a) => a.getAttribute('target') === '_blank' && !(a.getAttribute('rel') || '').toLowerCase().includes('noopener'),
  );
  if (unsafeBlankLinks.length > 0) {
    issues.push({
      level: 'warning',
      message: 'พบลิงก์ target="_blank" ที่ยังไม่ได้ใส่ rel="noopener noreferrer" แนะนำให้ใส่เพิ่มความปลอดภัย',
    });
  }

  // Check unbalanced common paired tags
  const pairedTags = ['h1', 'h2', 'p', 'a', 'ul', 'ol', 'li', 'table', 'tr', 'td', 'th', 'strong'];
  for (const tag of pairedTags) {
    const openCount = (code.match(new RegExp(`<${tag}(\\s|>)`, 'gi')) || []).length;
    const closeCount = (code.match(new RegExp(`</${tag}\\s*>`, 'gi')) || []).length;
    if (openCount > closeCount) {
      issues.push({
        level: 'error',
        message: `ดูเหมือนคุณจะลืมปิดแท็ก </${tag}> (เปิดไว้ ${openCount} แต่ปิด ${closeCount})`,
      });
    }
  }

  if (stage) {
    const passed = stage.missionChecks.filter((m) => m.check(code, doc));
    const failed = stage.missionChecks.filter((m) => !m.check(code, doc));
    if (failed.length === 0) {
      issues.push({
        level: 'good',
        message: `ยอดเยี่ยมมาก! โค้ดของคุณผ่านเงื่อนไขภารกิจ "${stage.missionTitle}" ครบทั้ง ${passed.length} ข้อแล้ว!`,
      });
    } else {
      issues.push({
        level: 'warning',
        message: `ภารกิจปัจจุบันผ่านแล้ว ${passed.length}/${stage.missionChecks.length} ข้อ — จุดถัดไป: ${failed[0].hint}`,
      });
    }
  }

  if (issues.length === 0) {
    issues.push({
      level: 'good',
      message: 'โค้ดของคุณสะอาด เรียบร้อย และตรงตามมาตรฐาน HTML5 + ความปลอดภัยพื้นฐานแล้ว!',
    });
  }

  return issues;
}

export function getPersonalizedRecommendation(user: UserProgress | null): string {
  if (!user) {
    return 'แนะนำให้เริ่มที่ "ด่านที่ 1: โครงสร้างเอกสาร HTML" เพื่อวางรากฐานก่อน แล้วค่อยไต่ระดับไปจนถึงด่านบอสครับ!';
  }

  const nextUnfinished = GBL_STAGES.find((s) => !user.completedQuests.includes(s.id));
  const weakQuizStage = GBL_STAGES.find((s) => {
    const score = user.quizScores[s.id];
    return score !== undefined && score < 75;
  });

  if (weakQuizStage) {
    return `จากสถิติของคุณ พี่พิกเซลแนะนำให้ลองทบทวน "${weakQuizStage.title}" อีกนิดนะครับ เพราะคะแนนแบบทดสอบล่าสุดอยู่ที่ ${user.quizScores[weakQuizStage.id]}% ลองทำซ้ำให้เกิน 75% เพื่อเก็บ XP เพิ่ม!`;
  }

  if (nextUnfinished) {
    return `เยี่ยมเลย ${user.displayName}! ตอนนี้คุณอยู่เลเวล ${user.level} (${user.xp} XP) ด่านถัดไปที่เหมาะกับคุณที่สุดคือ "${nextUnfinished.zoneName}: ${nextUnfinished.title}" ใช้เวลาประมาณ ${nextUnfinished.estimatedMinutes} นาทีครับ`;
  }

  return `สุดยอดมาก ${user.displayName}! คุณพิชิตครบทุกด่านแล้ว ลองไปสร้างโปรเจกต์อิสระใน "ห้องทดลองโค้ด (Sandbox)" หรือทำแบบทดสอบทุกด่านให้ได้ 100% เพื่อเก็บเหรียญสมองเพชรกันเถอะ!`;
}

function buildLocalAiResponse(
  prompt: string,
  code: string,
  stage: GblStage | undefined,
  user: UserProgress | null,
): AiAnalysisResult {
  const lower = prompt.toLowerCase();

  // 1. Check code audit intent
  if (lower.includes('ตรวจ') || lower.includes('ผิด') || lower.includes('error') || lower.includes('เช็ค')) {
    const issues = auditStudentHtml(code, stage);
    const lines = issues.map((item) => {
      const icon = item.level === 'good' ? '✅' : item.level === 'error' ? '❌' : '💡';
      return `${icon} ${item.message}`;
    });
    return {
      reply: `น้องพิกเซลตรวจโค้ดให้เรียบร้อยแล้วครับ:\n\n${lines.join('\n')}`,
      source: 'local-ai',
      suggestions: ['ขอคำใบ้ด่านนี้', 'อธิบายแท็กที่สำคัญ', 'แนะนำบทเรียนถัดไป'],
    };
  }

  // 2. Hint intent
  if (lower.includes('คำใบ้') || lower.includes('hint') || lower.includes('ช่วยด่าน') || lower.includes('ทำยังไง')) {
    if (stage) {
      const doc = parseStudentHtml(code);
      const nextTodo = stage.missionChecks.find((m) => !m.check(code, doc));
      if (nextTodo) {
        return {
          reply: `💡 คำใบ้สำหรับภารกิจ "${nextTodo.label}":\n\n${nextTodo.hint}\n\nลองพิมพ์เพิ่มแล้วดูผลลัพธ์ด้านขวาได้ทันทีเลยครับ!`,
          source: 'local-ai',
          suggestions: ['ตรวจโค้ดให้หน่อย', 'อธิบายแท็กนี้แบบง่ายๆ'],
        };
      }
      return {
        reply: `🎉 โค้ดของคุณผ่านครบทุกเงื่อนไขของด่าน "${stage.title}" แล้ว! กดปุ่ม "ส่งภารกิจรับ XP" ด้านบนได้เลยครับ`,
        source: 'local-ai',
        suggestions: ['แนะนำบทเรียนถัดไป'],
      };
    }
  }

  // 3. Personalized recommendation
  if (lower.includes('แนะนำ') || lower.includes('เรียนอะไร') || lower.includes('ด่านไหน') || lower.includes('ต่อไป')) {
    return {
      reply: `🧭 ${getPersonalizedRecommendation(user)}`,
      source: 'local-ai',
      suggestions: ['ตรวจโค้ดให้หน่อย', 'อธิบายโครงสร้าง HTML', 'สอนเรื่องความปลอดภัยเว็บ'],
    };
  }

  // 4. Tag-specific explanations
  if (lower.includes('table') || lower.includes('ตาราง')) {
    return {
      reply:
        '📊 โครงสร้างตาราง HTML จำง่ายๆ เป็น 3 ชั้น:\n1. <table> ครอบทั้งตาราง\n2. <tr> คือแต่ละแถวแนวนอน (Row)\n3. <th> คือช่องหัวคอลัมน์ตัวหนา และ <td> คือช่องข้อมูลทั่วไป\n\nเคล็ดลับ: แยกส่วนหัวไว้ใน <thead> และเนื้อหาไว้ใน <tbody> จะช่วยให้โค้ดอ่านง่ายมากครับ!',
      source: 'local-ai',
      suggestions: ['ตรวจโค้ดให้หน่อย', 'ขอคำใบ้ด่านนี้'],
    };
  }

  if (lower.includes('img') || lower.includes('รูป')) {
    return {
      reply:
        '🖼️ แท็ก <img> เป็นแท็กเดี่ยว (ไม่ต้องมี </img>) ที่มี 2 สิ่งห้ามลืม:\n• src="ที่อยู่รูปภาพ"\n• alt="คำอธิบายภาพ" (สำคัญมากสำหรับผู้พิการทางสายตาและเมื่อภาพโหลดไม่ได้)\n\nและอย่าลืมใช้ภาพที่ถูกลิขสิทธิ์ด้วยนะครับ!',
      source: 'local-ai',
      suggestions: ['ตรวจโค้ดให้หน่อย', 'ขอคำใบ้ด่านนี้'],
    };
  }

  if (lower.includes('ลิงก์') || lower.includes('href') || lower.includes('<a') || lower.includes('ปลอดภัย')) {
    return {
      reply:
        '🔗 แท็ก <a> ใช้สร้างลิงก์เชื่อมหน้าเว็บ เช่น:\n<a href="https://example.com" target="_blank" rel="noopener noreferrer">ชื่อเว็บ</a>\n\n🛡️ เกร็ดความปลอดภัย: เมื่อใช้ target="_blank" เพื่อเปิดแท็บใหม่ ให้ใส่ rel="noopener noreferrer" เสมอ เพื่อป้องกันเว็บปลายทางแอบควบคุมแท็บเดิมของเรา!',
      source: 'local-ai',
      suggestions: ['ตรวจโค้ดให้หน่อย', 'แนะนำบทเรียนถัดไป'],
    };
  }

  if (lower.includes('โครงสร้าง') || lower.includes('doctype') || lower.includes('html')) {
    return {
      reply:
        '🏛️ โครงสร้าง HTML5 เปรียบเหมือนบ้าน 1 หลัง:\n• <!DOCTYPE html> = ใบอนุญาตมาตรฐาน HTML5\n• <html> = ตัวบ้านทั้งหมด\n• <head> = ห้องควบคุม (<meta charset="UTF-8">, <title>)\n• <body> = พื้นที่แสดงผลจริงที่ผู้ใช้มองเห็น (<h1>, <p>, <img>, <table>)',
      source: 'local-ai',
      suggestions: ['ตรวจโค้ดให้หน่อย', 'ขอคำใบ้ด่านนี้'],
    };
  }

  // Default helpful mentor response
  return {
    reply: `สวัสดีครับ! น้องพิกเซล AI ติวเตอร์ฟรีพร้อมช่วยเสมอ 🦉\n\nคุณสามารถให้ผมช่วย:\n• "ตรวจโค้ดให้หน่อย" — เช็คแท็กที่ลืมปิดและจุดความปลอดภัย\n• "ขอคำใบ้ด่านนี้" — บอกก้าวต่อไปของภารกิจ\n• "แนะนำบทเรียนถัดไป" — วิเคราะห์จากคะแนนและ XP ของคุณ\n• หรือถามเรื่องแท็ก HTML เช่น <table>, <img>, <a>, โครงสร้าง HTML ได้เลยครับ!`,
    source: 'local-ai',
    suggestions: ['ตรวจโค้ดให้หน่อย', 'ขอคำใบ้ด่านนี้', 'แนะนำบทเรียนถัดไป'],
  };
}

/**
 * Hybrid Free AI Mentor:
 * - If optional Gemini Free-Tier API key is available (env or session key), calls gemini-2.5-flash.
 * - Otherwise (or if offline/rate-limited), seamlessly uses the 100% Free Local Thai HTML AI Mentor.
 */
export async function askAiMentor(params: {
  prompt: string;
  code: string;
  stage?: GblStage;
  user: UserProgress | null;
  optionalGeminiKey?: string;
}): Promise<AiAnalysisResult> {
  const apiKey = (params.optionalGeminiKey || (import.meta.env.VITE_GEMINI_API_KEY as string) || '').trim();

  if (apiKey) {
    try {
      const systemContext = `คุณคือ "น้องพิกเซล" AI ติวเตอร์สอนเขียน HTML ภาษาไทยสำหรับนักเรียน ม.6 ในเว็บสื่อการสอน WebCraft Studio ตอบสั้น กระชับ เป็นกันเอง อ่านง่าย เน้นให้กำลังใจและสอนหลักความปลอดภัยเว็บเบื้องต้น
ด่านปัจจุบัน: ${params.stage ? `${params.stage.title} (${params.stage.missionDescription})` : 'ห้องทดลองโค้ดอิสระ'}
โค้ด HTML ของนักเรียน:
\`\`\`html
${params.code.slice(0, 1800)}
\`\`\``;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${systemContext}\n\nคำถามจากนักเรียน: ${params.prompt}` }],
              },
            ],
            generationConfig: {
              temperature: 0.5,
              maxOutputTokens: 450,
            },
          }),
        },
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return {
            reply: text,
            source: 'gemini-free',
            suggestions: ['ตรวจโค้ดให้หน่อย', 'ขอคำใบ้ด่านนี้', 'แนะนำบทเรียนถัดไป'],
          };
        }
      }
    } catch {
      // Graceful fallback to local free AI mentor
    }
  }

  return buildLocalAiResponse(params.prompt, params.code, params.stage, params.user);
}
