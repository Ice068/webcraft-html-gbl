# WebCraft Studio — สถาปนิกหน้าเว็บ (HTML5 GBL Learning Platform)

เว็บสื่อการสอนรายวิชาคอมพิวเตอร์ เรื่อง **หน้าเว็บ (HTML5)** สำหรับนักเรียนระดับมัธยมศึกษาตอนปลาย ออกแบบตามหลัก **Game-Based Learning (GBL)** พร้อม **Web Coding Simulator** แบบ Real-time, **AI ติวเตอร์ฟรี ("น้องพิกเซล")**, ระบบสมาชิก **Firebase Authentication**, และ **Security-First CI/CD**

## จุดเด่นของระบบ (Key Features)

1. **6 ด่านผจญภัยตามหลัก GBL (5 บทเรียนหลัก + 1 ด่านบอส)**
   - ด่านที่ 1: แท่นพิมพ์รากฐาน — โครงสร้างเอกสาร HTML (`<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`)
   - ด่านที่ 2: หอสมุดตัวอักษร — การใช้แท็กข้อความ (`<h1>`-`<h6>`, `<p>`, `<strong>`, `<em>`, `<ul>`/`<li>`)
   - ด่านที่ 3: สะพานมิติ — การเชื่อมโยงลิงก์ (`<a href>`, `target="_blank"`, `rel="noopener noreferrer"`)
   - ด่านที่ 4: ห้องจัดแสดงภาพ — การแทรกรูปภาพ (`<img>`, `src`, `alt`, `<figure>`, `<figcaption>`)
   - ด่านที่ 5: ตารางสถาปนิก — การสร้างตารางข้อมูล (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`)
   - ด่านบอส: ปราสาทเว็บแรก — ภารกิจรวมพลังสร้างหน้าพอร์ตโฟลิโอ HTML ครบทั้ง 5 องค์ประกอบ
   - สะสม **XP, Level, Streak, ดาว 3 ดวง/ด่าน, ตู้เหรียญเกียรติยศ และกระดานอันดับห้องเรียน**
2. **Web Coding Simulator (Real-time Preview + Live DOM Tree)**
   - แก้ไขโค้ด HTML พร้อมปุ่มแทรกแท็กด่วน ดูผลลัพธ์ทันทีใน `<iframe>` แบบ `sandbox=""` ที่ป้องกัน XSS
   - สลับดูแผนผัง **Live DOM Tree** เพื่อเข้าใจการซ้อนแท็ก HTML อย่างเห็นภาพ
3. **น้องพิกเซล AI ติวเตอร์ฟรี 100%**
   - ทำงานฟรีทันทีโดยไม่ต้องใช้ API Key ด้วยระบบวิเคราะห์ AST/DOM ภาษาไทย (ตรวจแท็กลืมปิด, ตรวจ `alt`, ตรวจ `rel="noopener"`, ให้คำใบ้ภารกิจ และแนะนำบทเรียนเฉพาะบุคคล)
   - รองรับการใส่ **Gemini API Key (Free Tier)** เพิ่มเติมได้ตามต้องการ
4. **Security-First Architecture & CI/CD**
   - **Frontend**: Strict `sandbox=""` iframe, HTML sanitization ลบ `<script>` / `on*` / `javascript:`, CSP headers ใน `firebase.json`
   - **Backend**: `firestore.rules` แบบ Default Deny-All, แยก PII (`email`) ออกจาก Leaderboard, บังคับ Schema Validation ทั้ง Create & Update
   - **CI/CD**: GitHub Actions รัน Gitleaks Secret Scan, `npm audit`, ESLint Security Rules, TypeScript Strict Check, Vitest Unit Tests และ CodeQL SAST

## โครงสร้าง Git Branches (เข้าใจง่าย)

- `main` — โค้ดพร้อมขึ้น Production (ผ่าน CI/CD แล้วเท่านั้น)
- `dev` — สาขาหลักสำหรับรวมฟีเจอร์และทดสอบก่อนปล่อยสู่ `main`
- `feature/auth-firebase` — ระบบ Login / Sign Up และ Firestore Security Rules
- `feature/gbl-quest-system` — แผนที่ด่าน GBL, ภารกิจโค้ด, แบบทดสอบ และระบบเหรียญรางวัล
- `feature/html-sandbox-ai` — ห้องทดลองโค้ดปลอดภัย และน้องพิกเซล AI ติวเตอร์ฟรี
- `feature/cicd-security` — GitHub Actions CI/CD, CodeQL, Gitleaks และ Automated Tests

## วิธีรันโปรเจกต์ในเครื่อง (Local Setup)

```bash
npm install
cp .env.example .env   # (ไม่บังคับ: หากยังไม่ใส่คีย์ Firebase สามารถเล่น Demo Mode ได้ทันที!)
npm run dev
```

## คำสั่งทดสอบและตรวจสอบคุณภาพ

```bash
npm run lint       # ตรวจสอบโค้ดและกฎความปลอดภัย
npm run typecheck  # ตรวจสอบ TypeScript Strict Mode
npm test           # รัน Unit Tests (XSS, GBL Missions, AI Mentor)
npm run build      # สร้างไฟล์ Production
```
