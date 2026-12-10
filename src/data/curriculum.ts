import type { BadgeDefinition, GblStage } from '../types';

export const BADGES: BadgeDefinition[] = [
  {
    id: 'welcome-architect',
    title: 'สถาปนิกหน้าใหม่',
    description: 'เริ่มต้นการผจญภัยใน WebCraft Studio',
    icon: 'Compass',
    color: '#E54D2E',
  },
  {
    id: 'badge-structure',
    title: 'ผู้วางศิลาฤกษ์ HTML',
    description: 'พิชิตด่านโครงสร้างพื้นฐานเอกสาร HTML5',
    icon: 'Blocks',
    color: '#2554C7',
  },
  {
    id: 'badge-text',
    title: 'นักประพันธ์ตัวอักษร',
    description: 'พิชิตด่านการจัดรูปแบบข้อความและรายการ',
    icon: 'Type',
    color: '#13795B',
  },
  {
    id: 'badge-links',
    title: 'ผู้สร้างสะพานมิติ',
    description: 'พิชิตด่านการเชื่อมโยงลิงก์อย่างปลอดภัย',
    icon: 'Link2',
    color: '#7C3AED',
  },
  {
    id: 'badge-images',
    title: 'ภัณฑารักษ์ภาพดิจิทัล',
    description: 'พิชิตด่านการแทรกและกำหนดคำอธิบายรูปภาพ',
    icon: 'Image',
    color: '#D97706',
  },
  {
    id: 'badge-tables',
    title: 'จอมตารางสถาปนิก',
    description: 'พิชิตด่านการจัดเรียงข้อมูลด้วยตาราง HTML',
    icon: 'Table',
    color: '#0F766E',
  },
  {
    id: 'badge-boss',
    title: 'ผู้พิชิตปราสาทเว็บแรก',
    description: 'สร้างหน้าโปรไฟล์ HTML ครบทั้ง 5 องค์ประกอบ',
    icon: 'Crown',
    color: '#E54D2E',
  },
  {
    id: 'perfect-quiz',
    title: 'สมองเพชร 100%',
    description: 'ทำแบบทดสอบหลังเรียนได้คะแนนเต็ม 100%',
    icon: 'Sparkles',
    color: '#E59A1B',
  },
  {
    id: 'master-architect',
    title: 'มหาสถาปนิกหน้าเว็บ',
    description: 'ผ่านภารกิจครบทุกด่านใน WebCraft Studio',
    icon: 'Award',
    color: '#18181B',
  },
];

export const GBL_STAGES: GblStage[] = [
  {
    id: 'html-structure',
    order: 1,
    zoneName: 'ด่านที่ 1 • แท่นพิมพ์รากฐาน',
    title: 'โครงสร้างเอกสาร HTML',
    subtitle: 'เรียนรู้โครงกระดูกหลักของทุกหน้าเว็บตั้งแต่ <!DOCTYPE html> ถึง <body>',
    difficulty: 'เริ่มต้น',
    accentColor: '#2554C7',
    badgeId: 'badge-structure',
    badgeTitle: 'ผู้วางศิลาฤกษ์ HTML',
    xpReward: 150,
    estimatedMinutes: 8,
    storyIntro:
      'ก่อนจะสร้างเมืองดิจิทัลได้ เราต้องวางพิมพ์เขียวรากฐานให้มั่นคง! ภารกิจแรกของคุณคือการสร้างโครงสร้างเอกสาร HTML5 ที่เบราว์เซอร์ทุกตัวอ่านเข้าใจได้ทันที',
    sections: [
      {
        title: '1. โครงกระดูกหลักของเอกสาร HTML5',
        explanation:
          'ทุกหน้าเว็บเปรียบเสมือนบ้าน 1 หลัง โดยมี <!DOCTYPE html> เป็นป้ายประกาศว่าเป็นมาตรฐาน HTML5, แท็ก <html> เป็นกรอบบ้านทั้งหมด, <head> คือห้องควบคุมข้อมูลเบื้องหลัง (เช่น ชื่อแท็บและรหัสภาษาไทย UTF-8) และ <body> คือพื้นที่ห้องรับแขกที่ผู้ใช้มองเห็นจริงบนหน้าจอ',
        codeExample: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>หน้าเว็บแรกของฉัน</title>
  </head>
  <body>
    <h1>สวัสดีชาวโลก!</h1>
  </body>
</html>`,
        proTip:
          'ใส่ lang="th" ในแท็ก <html> และ <meta charset="UTF-8" /> ใน <head> เสมอ เพื่อให้ภาษาไทยแสดงผลคมชัดไม่เป็นภาษาต่างดาว',
      },
      {
        title: '2. แท็กเปิด (Opening Tag) และแท็กปิด (Closing Tag)',
        explanation:
          'คำสั่ง HTML ส่วนใหญ่มักมาเป็นคู่ เช่น <h1>...</h1> โดยแท็กปิดจะมีเครื่องหมายทับ (/) นำหน้าชื่อแท็กเสมอ หากลืมปิดแท็กอาจทำให้เลย์เอาต์ของหน้าเว็บเพี้ยนได้',
        codeExample: `<title>WebCraft Studio</title>
<body>
  <p>เนื้อหาทุกอย่างที่ต้องการให้แสดงผลจะอยู่ใน body</p>
</body>`,
      },
    ],
    quickTags: [
      { label: '<!DOCTYPE html>', snippet: '<!DOCTYPE html>\n' },
      { label: '<title>', snippet: '<title>หน้าเว็บแรกของฉัน</title>' },
      { label: '<h1>', snippet: '<h1>ยินดีต้อนรับสู่หน้าเว็บของฉัน</h1>' },
      { label: '<p>', snippet: '<p>ฉันกำลังเรียนเขียน HTML5!</p>' },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <!-- ภารกิจ 1: เปลี่ยนข้อความใน <title> -->
    <title></title>
  </head>
  <body>
    <!-- ภารกิจ 2: เพิ่มหัวข้อ <h1> และย่อหน้า <p> ด้านล่างนี้ -->
    
  </body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>หน้าเว็บแรกของฉัน</title>
  </head>
  <body>
    <h1>สวัสดีโลก HTML5!</h1>
    <p>นี่คือหน้าเว็บแรกที่ฉันสร้างด้วยโครงสร้างที่ถูกต้อง</p>
  </body>
</html>`,
    missionTitle: 'ภารกิจวางศิลาฤกษ์เว็บแรก',
    missionDescription: 'สร้างเอกสาร HTML5 ที่มีประกาศ DOCTYPE, ชื่อแท็บ <title>, หัวข้อ <h1> และย่อหน้า <p>',
    missionChecks: [
      {
        id: 'doctype',
        label: 'ประกาศมาตรฐาน <!DOCTYPE html> ที่บรรทัดแรก',
        hint: 'พิมพ์ <!DOCTYPE html> ไว้บนสุดของโค้ด',
        check: (html) => /<!doctype\s+html>/i.test(html),
      },
      {
        id: 'title',
        label: 'กำหนดชื่อหน้าเว็บในแท็ก <title> ไม่ให้ว่างเปล่า',
        hint: 'ใส่ข้อความใน <title>เช่น เว็บแรกของฉัน</title>',
        check: (_html, doc) => (doc.querySelector('title')?.textContent?.trim().length ?? 0) >= 2,
      },
      {
        id: 'h1',
        label: 'เพิ่มหัวข้อหลัก <h1> ในส่วน <body>',
        hint: 'เพิ่ม <h1>สวัสดีชาวโลก</h1> ภายในแท็ก <body>...</body>',
        check: (_html, doc) => (doc.body.querySelector('h1')?.textContent?.trim().length ?? 0) >= 2,
      },
      {
        id: 'p',
        label: 'เพิ่มข้อความย่อหน้า <p> ในส่วน <body>',
        hint: 'เพิ่ม <p>แนะนำตัวสั้นๆ</p> ใต้ <h1>',
        check: (_html, doc) => (doc.body.querySelector('p')?.textContent?.trim().length ?? 0) >= 3,
      },
    ],
    quiz: [
      {
        id: 's1-q1',
        question: 'แท็กใดใช้ประกาศให้เบราว์เซอร์ทราบว่าเอกสารนี้เป็นมาตรฐาน HTML5?',
        options: ['<html>', '<!DOCTYPE html>', '<meta html5>', '<version html5>'],
        correctIndex: 1,
        explanation: '<!DOCTYPE html> คือคำสั่งประกาศมาตรฐาน HTML5 ที่ต้องวางไว้บรรทัดแรกสุดของไฟล์',
      },
      {
        id: 's1-q2',
        question: 'เนื้อหาที่ต้องการให้แสดงผลบนหน้าจอเว็บไซต์ต้องเขียนไว้ภายในแท็กใด?',
        options: ['<head>', '<meta>', '<body>', '<title>'],
        correctIndex: 2,
        explanation: 'แท็ก <body> ใช้ครอบเนื้อหาทั้งหมดที่แสดงผลให้ผู้ใช้มองเห็นบนหน้าเว็บ',
      },
      {
        id: 's1-q3',
        question: 'แท็ก <meta charset="UTF-8" /> มีหน้าที่สำคัญอย่างไรในการทำเว็บภาษาไทย?',
        options: [
          'เปลี่ยนสีพื้นหลังเว็บ',
          'กำหนดรหัสอักขระให้รองรับภาษาไทยและภาษาสากลอย่างถูกต้อง',
          'เพิ่มความเร็วอินเทอร์เน็ต',
          'สร้างลิงก์เชื่อมหน้าเว็บ',
        ],
        correctIndex: 1,
        explanation: 'UTF-8 เป็นรหัสอักขระสากลที่รองรับตัวอักษรไทย ทำให้อ่านออกไม่เพี้ยน',
      },
      {
        id: 's1-q4',
        question: 'แท็ก <title> จะแสดงผลที่ตำแหน่งใดของเว็บเบราว์เซอร์?',
        options: [
          'ตรงกลางหน้าเว็บขนาดใหญ่ที่สุด',
          'ด้านล่างสุดของหน้าเว็บ',
          'บนแถบแท็บ (Tab) ของเบราว์เซอร์',
          'ในช่องพิมพ์โค้ดเท่านั้น',
        ],
        correctIndex: 2,
        explanation: 'ข้อความใน <title> จะแสดงบนแท็บของเบราว์เซอร์และใช้เป็นชื่อเวลาบุ๊กมาร์กหน้าเว็บ',
      },
    ],
  },
  {
    id: 'text-tags',
    order: 2,
    zoneName: 'ด่านที่ 2 • หอสมุดตัวอักษร',
    title: 'การใช้แท็กข้อความ',
    subtitle: 'จัดลำดับหัวข้อ เน้นคำสำคัญ และสร้างรายการให้อ่านง่ายแบบมืออาชีพ',
    difficulty: 'เริ่มต้น',
    accentColor: '#13795B',
    badgeId: 'badge-text',
    badgeTitle: 'นักประพันธ์ตัวอักษร',
    xpReward: 180,
    estimatedMinutes: 10,
    storyIntro:
      'ข้อความที่กองรวมกันเป็นพืดทำให้อ่านยาก! หอสมุดตัวอักษรจะสอนให้คุณจัดลำดับความสำคัญด้วย <h1>-<h6>, เน้นคำด้วย <strong>/<em> และจัดรายการด้วย <ul>/<li>',
    sections: [
      {
        title: '1. ลำดับหัวข้อ <h1> ถึง <h6> และย่อหน้า <p>',
        explanation:
          'HTML มีหัวข้อ 6 ระดับ โดย <h1> สำคัญและใหญ่ที่สุด (ควรมี 1 อันต่อหน้า) และเล็กลงไปเรื่อยๆ จนถึง <h6> ส่วน <p> ใช้แบ่งย่อหน้า และ <hr /> ใช้ขีดเส้นคั่นเนื้อหา',
        codeExample: `<h1>คู่มือการเรียนคอมพิวเตอร์</h1>
<h2>บทที่ 1: รู้จักกับข้อความ</h2>
<p>การจัดหัวข้อที่ดีช่วยให้ผู้อ่าน <strong>เข้าใจโครงสร้าง</strong> ได้ทันที</p>
<hr />`,
      },
      {
        title: '2. การเน้นข้อความและรายการ (Lists)',
        explanation:
          'ใช้ <strong> เพื่อเน้นตัวหนาที่มีความสำคัญ, <em> เพื่อเน้นตัวเอียง และใช้ <ul> (รายการแบบจุด) หรือ <ol> (รายการแบบตัวเลข) ครอบ <li> แต่ละข้อ',
        codeExample: `<p>ทักษะสำคัญของนักพัฒนาเว็บคือ <strong>การคิดเป็นระบบ</strong> และ <em>ความละเอียดรอบคอบ</em></p>
<ul>
  <li>โครงสร้าง HTML</li>
  <li>การจัดรูปแบบข้อความ</li>
  <li>ความปลอดภัยไซเบอร์เบื้องต้น</li>
</ul>`,
        proTip: 'การใช้ <strong> และ <em> ดีกว่า <b> และ <i> เพราะโปรแกรมอ่านหน้าจอ (Screen Reader) เข้าใจความสำคัญของคำด้วย',
      },
    ],
    quickTags: [
      { label: '<h2>', snippet: '<h2>หัวข้อย่อย</h2>' },
      { label: '<strong>', snippet: '<strong>คำสำคัญ</strong>' },
      { label: '<em>', snippet: '<em>คำเน้นเอียง</em>' },
      { label: '<ul><li>', snippet: '<ul>\n  <li>รายการที่ 1</li>\n  <li>รายการที่ 2</li>\n</ul>' },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>บทความแนะนำตัว</title>
  </head>
  <body>
    <h1>บันทึกของนักพัฒนาเว็บ</h1>
    <!-- เพิ่มหัวข้อย่อย <h2>, ย่อหน้าที่มี <strong> และรายการ <ul> ที่มี <li> อย่างน้อย 2 ข้อ -->
    <p>สวัสดี ฉันชอบการเรียนรู้เรื่องหน้าเว็บ</p>
  </body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>บทความแนะนำตัว</title>
  </head>
  <body>
    <h1>บันทึกของนักพัฒนาเว็บ</h1>
    <h2>สิ่งที่ฉันอยากสร้าง</h2>
    <p>ฉันกำลังฝึกเขียน <strong>HTML5</strong> อย่าง <em>ตั้งใจ</em> เพื่อสร้างเว็บไซต์ของตัวเอง</p>
    <ul>
      <li>เว็บแนะนำโรงเรียน</li>
      <li>เว็บพอร์ตโฟลิโอส่วนตัว</li>
    </ul>
  </body>
</html>`,
    missionTitle: 'ภารกิจจัดหน้าหอสมุดตัวอักษร',
    missionDescription: 'จัดโครงสร้างบทความด้วย <h2>, เน้นคำสำคัญด้วย <strong> และสร้างรายการ <ul> ที่มี <li> อย่างน้อย 2 ข้อ',
    missionChecks: [
      {
        id: 'h2',
        label: 'เพิ่มหัวข้อย่อย <h2> เพื่อแบ่งส่วนเนื้อหา',
        hint: 'เพิ่ม <h2>หัวข้อย่อย</h2> ใต้ <h1>',
        check: (_html, doc) => (doc.body.querySelector('h2')?.textContent?.trim().length ?? 0) >= 2,
      },
      {
        id: 'strong',
        label: 'เน้นคำสำคัญด้วยแท็ก <strong>',
        hint: 'ครอบคำสำคัญในย่อหน้าด้วย <strong>คำสำคัญ</strong>',
        check: (_html, doc) => (doc.body.querySelector('strong')?.textContent?.trim().length ?? 0) >= 1,
      },
      {
        id: 'list',
        label: 'สร้างรายการ <ul> ที่มีสมาชิก <li> อย่างน้อย 2 ข้อ',
        hint: 'ใช้ <ul> ครอบ <li>ข้อ 1</li> และ <li>ข้อ 2</li>',
        check: (_html, doc) => doc.body.querySelectorAll('ul > li').length >= 2,
      },
    ],
    quiz: [
      {
        id: 's2-q1',
        question: 'แท็กหัวข้อใดมีขนาดใหญ่และสำคัญที่สุดในหน้าเว็บ?',
        options: ['<h6>', '<h1>', '<head>', '<title>'],
        correctIndex: 1,
        explanation: '<h1> เป็นหัวข้อระดับสูงสุดและมีขนาดใหญ่ที่สุด ส่วน <h6> เล็กที่สุด',
      },
      {
        id: 's2-q2',
        question: 'หากต้องการสร้างรายการแบบเรียงลำดับตัวเลข (1, 2, 3) ควรใช้แท็กใดครอบ <li>?',
        options: ['<ul>', '<ol>', '<dl>', '<list>'],
        correctIndex: 1,
        explanation: '<ol> ย่อมาจาก Ordered List ใช้สร้างรายการที่มีลำดับตัวเลข ส่วน <ul> เป็นแบบจุด',
      },
      {
        id: 's2-q3',
        question: 'แท็กใดใช้เน้นข้อความให้เป็นตัวหนาพร้อมสื่อความหมายว่าสำคัญ (Semantic)?',
        options: ['<em>', '<strong>', '<br>', '<hr>'],
        correctIndex: 1,
        explanation: '<strong> แสดงผลเป็นตัวหนาและบอกความสำคัญของข้อความต่อ Search Engine และโปรแกรมอ่านหน้าจอ',
      },
      {
        id: 's2-q4',
        question: 'แท็ก <br> ทำหน้าที่อะไรในเอกสาร HTML?',
        options: [
          'สร้างตัวหนา',
          'ขีดเส้นใต้',
          'ขึ้นบรรทัดใหม่โดยไม่ต้องเริ่มย่อหน้าใหม่',
          'สร้างกรอบสี่เหลี่ยม',
        ],
        correctIndex: 2,
        explanation: '<br> (Line Break) ใช้ตัดขึ้นบรรทัดใหม่ทันที และเป็นแท็กเดี่ยวที่ไม่ต้องมีแท็กปิด',
      },
    ],
  },
  {
    id: 'links',
    order: 3,
    zoneName: 'ด่านที่ 3 • สะพานมิติ',
    title: 'การเชื่อมโยงลิงก์',
    subtitle: 'สร้างสะพานเชื่อมโลกอินเทอร์เน็ตด้วยแท็ก <a> อย่างถูกต้องและปลอดภัย',
    difficulty: 'เริ่มต้น',
    accentColor: '#7C3AED',
    badgeId: 'badge-links',
    badgeTitle: 'ผู้สร้างสะพานมิติ',
    xpReward: 200,
    estimatedMinutes: 10,
    storyIntro:
      'หัวใจของคำว่า HyperText ใน HTML คือการเชื่อมโยง! มาสร้างสะพานลิงก์เชื่อมไปยังเว็บไซต์ภายนอกและจุดต่างๆ ในหน้าเดียวกัน พร้อมใส่เกราะป้องกันความปลอดภัยให้ลิงก์',
    sections: [
      {
        title: '1. โครงสร้างของแท็ก <a> และแอตทริบิวต์ href',
        explanation:
          'แท็ก <a> (Anchor) ใช้สร้างลิงก์ โดยต้องระบุปลายทางไว้ในแอตทริบิวต์ href="..." เช่น URL ของเว็บไซต์ หรือ #id เพื่อกระโดดไปยังส่วนอื่นในหน้าเดียวกัน',
        codeExample: `<a href="https://www.w3schools.com">เรียนรู้เพิ่มเติมที่ W3Schools</a>
<a href="#contact">ข้ามไปส่วนติดต่อเรา</a>`,
      },
      {
        title: '2. การเปิดแท็บใหม่อย่างปลอดภัย (Security Best Practice)',
        explanation:
          'เมื่อใส่ target="_blank" เพื่อเปิดลิงก์ในแท็บใหม่ นักพัฒนาที่ใส่ใจความปลอดภัยควรใส่ rel="noopener noreferrer" ควบคู่เสมอ เพื่อป้องกันหน้าเว็บปลายทางแอบเข้าถึงหน้าเดิม (Tabnabbing)',
        codeExample: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
  เปิดคู่มือ MDN ในแท็บใหม่ (ปลอดภัย)
</a>`,
        proTip: 'ควรเขียนข้อความในลิงก์ให้สื่อความหมาย เช่น "อ่านบทเรียน HTML" แทนการเขียนแค่คำว่า "คลิกที่นี่"',
      },
    ],
    quickTags: [
      {
        label: '<a> ลิงก์ปลอดภัย',
        snippet: '<a href="https://www.google.com" target="_blank" rel="noopener noreferrer">ไปที่ Google</a>',
      },
      { label: 'ลิงก์ข้ามส่วน #', snippet: '<a href="#about">ไปยังส่วนเกี่ยวกับฉัน</a>' },
      { label: 'ลิงก์อีเมล', snippet: '<a href="mailto:student@school.ac.th">ส่งอีเมลติดต่อ</a>' },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>รวมลิงก์แหล่งเรียนรู้</title>
  </head>
  <body>
    <h1>แหล่งเรียนรู้เขียนเว็บของฉัน</h1>
    <p>คลิกลิงก์ด้านล่างเพื่อศึกษาต่อ:</p>
    <!-- ภารกิจ: สร้างลิงก์ https:// อย่างน้อย 1 ลิงก์ที่เปิดแท็บใหม่ (target="_blank") และใส่ rel="noopener noreferrer" -->
    
  </body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>รวมลิงก์แหล่งเรียนรู้</title>
  </head>
  <body>
    <h1>แหล่งเรียนรู้เขียนเว็บของฉัน</h1>
    <p>คลิกลิงก์ด้านล่างเพื่อศึกษาต่อ:</p>
    <ul>
      <li>
        <a href="https://www.w3schools.com/html/" target="_blank" rel="noopener noreferrer">
          คู่มือ HTML บน W3Schools
        </a>
      </li>
      <li>
        <a href="#footer">ข้ามไปยังด้านล่าง</a>
      </li>
    </ul>
    <p id="footer">จัดทำโดยนักเรียน ม.6</p>
  </body>
</html>`,
    missionTitle: 'ภารกิจสร้างสะพานลิงก์ปลอดภัย',
    missionDescription: 'สร้างลิงก์ <a> ไปยังเว็บภายนอก (https://) ที่เปิดแท็บใหม่และมีเกราะความปลอดภัย rel="noopener"',
    missionChecks: [
      {
        id: 'has-a-https',
        label: 'สร้างแท็ก <a> ที่มี href ขึ้นต้นด้วย https://',
        hint: 'ตัวอย่าง: <a href="https://www.w3schools.com">W3Schools</a>',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('a')).some((a) =>
            (a.getAttribute('href') || '').startsWith('https://'),
          ),
      },
      {
        id: 'has-text',
        label: 'ข้อความของลิงก์ชัดเจนไม่ว่างเปล่า',
        hint: 'ใส่ชื่อเว็บไซต์ระหว่าง <a>...</a>',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('a')).some((a) => (a.textContent?.trim().length ?? 0) >= 3),
      },
      {
        id: 'target-blank',
        label: 'กำหนดให้เปิดในแท็บใหม่ด้วย target="_blank"',
        hint: 'เพิ่ม target="_blank" ในแท็ก <a>',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('a')).some((a) => a.getAttribute('target') === '_blank'),
      },
      {
        id: 'rel-noopener',
        label: 'เพิ่มความปลอดภัยด้วย rel="noopener noreferrer"',
        hint: 'ใส่ rel="noopener noreferrer" คู่กับ target="_blank"',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('a')).some((a) =>
            (a.getAttribute('rel') || '').toLowerCase().includes('noopener'),
          ),
      },
    ],
    quiz: [
      {
        id: 's3-q1',
        question: 'แอตทริบิวต์ใดของแท็ก <a> ที่ใช้ระบุ URL ปลายทางของลิงก์?',
        options: ['src', 'href', 'link', 'url'],
        correctIndex: 1,
        explanation: 'href (Hypertext Reference) ใช้กำหนดที่อยู่ปลายทางของลิงก์ในแท็ก <a>',
      },
      {
        id: 's3-q2',
        question: 'หากต้องการให้ลิงก์เปิดขึ้นในแท็บใหม่ของเบราว์เซอร์ ต้องใส่แอตทริบิวต์ใด?',
        options: ['open="new"', 'target="_blank"', 'window="tab"', 'newtab="true"'],
        correctIndex: 1,
        explanation: 'target="_blank" สั่งให้เบราว์เซอร์เปิดลิงก์ในแท็บหรือหน้าต่างใหม่',
      },
      {
        id: 's3-q3',
        question: 'เหตุใดจึงควรใส่ rel="noopener noreferrer" เมื่อใช้ target="_blank"?',
        options: [
          'เพื่อทำให้ลิงก์เปลี่ยนเป็นสีเขียว',
          'เพื่อป้องกันช่องโหว่ด้านความปลอดภัยไม่ให้แท็บใหม่ควบคุมหน้าเดิมได้',
          'เพื่อทำให้โหลดรูปภาพเร็วขึ้น',
          'เพื่อบังคับให้ต้องล็อกอินก่อนคลิก',
        ],
        correctIndex: 1,
        explanation: 'rel="noopener noreferrer" ป้องกันการโจมตีแบบ Reverse Tabnabbing และซ่อนข้อมูล Referrer ที่ไม่จำเป็น',
      },
      {
        id: 's3-q4',
        question: 'ลิงก์แบบ <a href="#top">กลับขึ้นด้านบน</a> มีการทำงานอย่างไร?',
        options: [
          'เปิดเว็บไซต์ชื่อ top.com',
          'กระโดดไปยังองค์ประกอบที่มี id="top" ในหน้าเว็บเดียวกัน',
          'ส่งอีเมลหาผู้ดูแลระบบ',
          'ลบเนื้อหาด้านบนออก',
        ],
        correctIndex: 1,
        explanation: 'เครื่องหมาย # ตามด้วยชื่อ id เป็นการสร้าง Internal Anchor Link ภายในหน้าเดียวกัน',
      },
    ],
  },
  {
    id: 'images',
    order: 4,
    zoneName: 'ด่านที่ 4 • ห้องจัดแสดงภาพ',
    title: 'การแสดงรูปภาพ',
    subtitle: 'แทรกรูปภาพด้วยแท็ก <img> พร้อมคำอธิบาย alt เพื่อทุกคนบนโลกเว็บ',
    difficulty: 'เริ่มต้น',
    accentColor: '#D97706',
    badgeId: 'badge-images',
    badgeTitle: 'ภัณฑารักษ์ภาพดิจิทัล',
    xpReward: 200,
    estimatedMinutes: 10,
    storyIntro:
      'ภาพหนึ่งภาพแทนคำพูดนับพันคำ! มาเรียนรู้วิธีนำรูปภาพมาจัดแสดงในแกลเลอรีอย่างคมชัด พร้อมใส่คำอธิบาย alt และเคารพลิขสิทธิ์ภาพตามกฎหมายคอมพิวเตอร์',
    sections: [
      {
        title: '1. แท็ก <img> แท็กเดี่ยวที่ต้องมี src และ alt',
        explanation:
          'แท็ก <img> เป็นแท็กว่าง (Void Element) ที่ไม่ต้องมีแท็กปิด โดยมี 2 แอตทริบิวต์ที่สำคัญมากคือ src (ที่อยู่ไฟล์รูปภาพ) และ alt (ข้อความอธิบายภาพเมื่อภาพโหลดไม่ได้ หรือสำหรับผู้พิการทางสายตา)',
        codeExample: `<img
  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
  alt="คอมพิวเตอร์โน้ตบุ๊กสำหรับเขียนโค้ด"
  width="420"
/>`,
        proTip:
          'เคารพลิขสิทธิ์เสมอ! เลือกใช้ภาพที่อนุญาตให้ใช้ฟรี (เช่น Unsplash, Pexels หรือภาพที่ถ่ายเอง) เพื่อไม่ให้ละเมิด พ.ร.บ. ลิขสิทธิ์',
      },
      {
        title: '2. การจัดคำบรรยายใต้ภาพด้วย <figure> และ <figcaption>',
        explanation:
          'หากต้องการให้ภาพมีคำบรรยายใต้ภาพอย่างเป็นระเบียบ แนะนำให้ครอบ <img> ด้วยแท็ก <figure> และใส่คำบรรยายใน <figcaption>',
        codeExample: `<figure>
  <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500" alt="โต๊ะทำงานนักพัฒนาเว็บ" width="360" />
  <figcaption>ภาพที่ 1: มุมเขียนโค้ดของนักเรียน ม.6</figcaption>
</figure>`,
      },
    ],
    quickTags: [
      {
        label: '<img> พร้อม alt',
        snippet:
          '<img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500" alt="โต๊ะเขียนโปรแกรม" width="360" />',
      },
      {
        label: '<figure> + คำบรรยาย',
        snippet:
          '<figure>\n  <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500" alt="คอมพิวเตอร์" width="360" />\n  <figcaption>คำบรรยายใต้ภาพ</figcaption>\n</figure>',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>แกลเลอรีภาพของฉัน</title>
  </head>
  <body>
    <h1>ห้องจัดแสดงภาพดิจิทัล</h1>
    <!-- ภารกิจ: แทรกรูปภาพ <img> ที่มีทั้ง src, alt และ width พร้อมใส่คำบรรยายใน <figcaption> -->
    <figure>
      
      <figcaption></figcaption>
    </figure>
  </body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>แกลเลอรีภาพของฉัน</title>
  </head>
  <body>
    <h1>ห้องจัดแสดงภาพดิจิทัล</h1>
    <figure>
      <img
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
        alt="หน้าจอโน้ตบุ๊กกำลังเขียนโค้ด HTML"
        width="400"
      />
      <figcaption>บรรยากาศการฝึกเขียนเว็บไซต์เบื้องต้น</figcaption>
    </figure>
  </body>
</html>`,
    missionTitle: 'ภารกิจจัดแสดงภาพในแกลเลอรี',
    missionDescription: 'แทรกแท็ก <img> ที่มีทั้ง src, alt และ width พร้อมเขียนคำบรรยายภาพใน <figcaption>',
    missionChecks: [
      {
        id: 'img-src',
        label: 'มีแท็ก <img> ที่ระบุที่อยู่ภาพใน src="..."',
        hint: 'ใส่ src="https://..." ในแท็ก <img> (กดปุ่มแทรกแท็กด่วนด้านบนได้เลย)',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('img')).some((img) => (img.getAttribute('src') || '').trim().length > 5),
      },
      {
        id: 'img-alt',
        label: 'ระบุคำอธิบายภาพใน alt="..." เพื่อการเข้าถึงที่ดี',
        hint: 'เพิ่ม alt="คำอธิบายรูปภาพนี้" ในแท็ก <img>',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('img')).some((img) => (img.getAttribute('alt') || '').trim().length >= 3),
      },
      {
        id: 'img-width',
        label: 'กำหนดความกว้างของภาพด้วย width="..."',
        hint: 'เพิ่ม width="360" ในแท็ก <img>',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('img')).some((img) => Boolean(img.getAttribute('width'))),
      },
      {
        id: 'figcaption',
        label: 'ใส่คำบรรยายใต้ภาพในแท็ก <figcaption>',
        hint: 'พิมพ์ข้อความอธิบายภาพภายใน <figcaption>...</figcaption>',
        check: (_html, doc) => (doc.body.querySelector('figcaption')?.textContent?.trim().length ?? 0) >= 3,
      },
    ],
    quiz: [
      {
        id: 's4-q1',
        question: 'แอตทริบิวต์ใดของแท็ก <img> ที่ใช้ระบุข้อความสำรองเมื่อรูปภาพโหลดไม่ขึ้น?',
        options: ['title', 'alt', 'src', 'caption'],
        correctIndex: 1,
        explanation: 'alt (Alternative Text) ใช้แสดงคำอธิบายเมื่อภาพโหลดไม่สำเร็จและช่วยโปรแกรมอ่านหน้าจอสำหรับผู้พิการทางสายตา',
      },
      {
        id: 's4-q2',
        question: 'ข้อใดเขียนแท็กแทรกรูปภาพในภาษา HTML ได้ถูกต้องที่สุด?',
        options: [
          '<image href="cat.jpg">',
          '<img src="cat.jpg" alt="แมวสีส้ม" />',
          '<pic url="cat.jpg">แมว</pic>',
          '<img link="cat.jpg"></img>',
        ],
        correctIndex: 1,
        explanation: 'แท็ก <img> ใช้ src ระบุที่อยู่ภาพ ใส่ alt อธิบายภาพ และเป็นแท็กเดี่ยวไม่ต้องมี </img>',
      },
      {
        id: 's4-q3',
        question: 'แท็กใดเหมาะสำหรับใส่คำบรรยายใต้รูปภาพที่อยู่ภายใน <figure>?',
        options: ['<caption>', '<figcaption>', '<legend>', '<label>'],
        correctIndex: 1,
        explanation: '<figcaption> ใช้คู่กับ <figure> เพื่อแสดงคำบรรยายของรูปภาพหรือแผนภาพโดยเฉพาะ',
      },
      {
        id: 's4-q4',
        question: 'ข้อใดคือแนวปฏิบัติที่ดีด้านกฎหมายคอมพิวเตอร์และลิขสิทธิ์เมื่อนำภาพมาใช้บนเว็บ?',
        options: [
          'คัดลอกภาพจากเว็บใดก็ได้โดยไม่ต้องอ้างอิง',
          'เลือกใช้ภาพที่ถ่ายเองหรือภาพสัญญาอนุญาตเสรี (Creative Commons / Royalty-Free) พร้อมให้เครดิตเมื่อจำเป็น',
          'ลบชื่อเจ้าของภาพออกก่อนนำมาใช้',
          'ไม่ต้องใส่ alt เพื่อซ่อนที่มาของภาพ',
        ],
        correctIndex: 1,
        explanation: 'การเคารพลิขสิทธิ์โดยใช้ภาพที่ได้รับอนุญาตหรือถ่ายเองช่วยป้องกันการละเมิดกฎหมายลิขสิทธิ์',
      },
    ],
  },
  {
    id: 'tables',
    order: 5,
    zoneName: 'ด่านที่ 5 • ตารางสถาปนิก',
    title: 'การสร้างตารางข้อมูล',
    subtitle: 'จัดระเบียบข้อมูลตารางเรียนและสถิติให้ชัดเจนด้วย <table>, <tr>, <th>, <td>',
    difficulty: 'ปานกลาง',
    accentColor: '#0F766E',
    badgeId: 'badge-tables',
    badgeTitle: 'จอมตารางสถาปนิก',
    xpReward: 240,
    estimatedMinutes: 12,
    storyIntro:
      'ตารางเรียน ตารางคะแนน หรือข้อมูลสถิติ จะอ่านง่ายขึ้นสิบเท่าเมื่อจัดเป็นแถวและคอลัมน์! มาประกอบชิ้นส่วน <table> ทีละแถวอย่างแม่นยำกันเถอะ',
    sections: [
      {
        title: '1. องค์ประกอบหลักของตาราง HTML',
        explanation:
          'ตารางเริ่มจาก <table> ครอบทั้งหมด ภายในแบ่งเป็นส่วนหัวตาราง <thead> และส่วนเนื้อหา <tbody> แต่ละแนวนอนคือแถว <tr> (Table Row) โดยช่องหัวคอลัมน์ใช้ <th> (Table Header) และช่องข้อมูลทั่วไปใช้ <td> (Table Data)',
        codeExample: `<table>
  <thead>
    <tr>
      <th>คาบที่</th>
      <th>รายวิชา</th>
      <th>ห้องเรียน</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>วิทยาการคำนวณ</td>
      <td>Lab คอม 2</td>
    </tr>
    <tr>
      <td>2</td>
      <td>การสร้างเว็บไซต์</td>
      <td>Lab คอม 2</td>
    </tr>
  </tbody>
</table>`,
        proTip: 'จำง่ายๆ: <tr> = แถว (Row), <th> = หัวตารางตัวหนา (Header), <td> = ข้อมูลในช่อง (Data)',
      },
    ],
    quickTags: [
      { label: '<tr> แถวใหม่', snippet: '<tr>\n  <td>ข้อมูล 1</td>\n  <td>ข้อมูล 2</td>\n</tr>' },
      { label: '<th> หัวคอลัมน์', snippet: '<th>หัวข้อ</th>' },
      { label: '<td> ช่องข้อมูล', snippet: '<td>ข้อมูล</td>' },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>ตารางเรียน ม.6</title>
  </head>
  <body>
    <h1>ตารางเรียนวิชาคอมพิวเตอร์</h1>
    <table>
      <thead>
        <tr>
          <!-- ภารกิจ 1: เพิ่มหัวคอลัมน์ <th> อย่างน้อย 3 ช่อง -->
          <th>วัน</th>
          <th>วิชา</th>
        </tr>
      </thead>
      <tbody>
        <!-- ภารกิจ 2: เพิ่มแถวข้อมูล <tr> อย่างน้อย 2 แถว พร้อม <td> ให้ครบ -->
        <tr>
          <td>จันทร์</td>
          <td>การสร้างเว็บ HTML</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>ตารางเรียน ม.6</title>
  </head>
  <body>
    <h1>ตารางเรียนวิชาคอมพิวเตอร์</h1>
    <table>
      <thead>
        <tr>
          <th>วัน</th>
          <th>รายวิชา</th>
          <th>ห้องเรียน</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>จันทร์</td>
          <td>การสร้างเว็บ HTML</td>
          <td>ห้องคอม 1</td>
        </tr>
        <tr>
          <td>พุธ</td>
          <td>โครงงานคอมพิวเตอร์</td>
          <td>ห้องคอม 2</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    missionTitle: 'ภารกิจสร้างตารางเรียนสถาปนิก',
    missionDescription: 'สร้างตารางที่มี <th> อย่างน้อย 3 คอลัมน์ และมีแถวข้อมูลใน <tbody> อย่างน้อย 2 แถว',
    missionChecks: [
      {
        id: 'has-table',
        label: 'มีโครงสร้าง <table> ที่สมบูรณ์',
        hint: 'ครอบตารางทั้งหมดด้วย <table>...</table>',
        check: (_html, doc) => Boolean(doc.body.querySelector('table')),
      },
      {
        id: 'three-th',
        label: 'มีหัวคอลัมน์ <th> อย่างน้อย 3 คอลัมน์',
        hint: 'เพิ่ม <th>ห้องเรียน</th> ในแถวหัวตาราง <thead>',
        check: (_html, doc) => doc.body.querySelectorAll('table th').length >= 3,
      },
      {
        id: 'two-rows',
        label: 'มีแถวข้อมูล <tr> ใน <tbody> อย่างน้อย 2 แถว',
        hint: 'เพิ่ม <tr>...</tr> อีก 1 แถวใน <tbody>',
        check: (_html, doc) => doc.body.querySelectorAll('tbody tr').length >= 2,
      },
      {
        id: 'six-td',
        label: 'มีช่องข้อมูล <td> อย่างน้อย 6 ช่อง (2 แถว × 3 คอลัมน์)',
        hint: 'ใส่ <td> 3 ช่องในแต่ละแถวของ <tbody>',
        check: (_html, doc) => doc.body.querySelectorAll('tbody td').length >= 6,
      },
    ],
    quiz: [
      {
        id: 's5-q1',
        question: 'แท็ก <tr> ในตาราง HTML ย่อมาจากอะไรและทำหน้าที่อะไร?',
        options: [
          'Table Right — จัดชิดขวา',
          'Table Row — สร้างแถวแนวนอนของตาราง',
          'Table Rule — สร้างเส้นขอบ',
          'Text Row — สร้างย่อหน้า',
        ],
        correctIndex: 1,
        explanation: '<tr> ย่อมาจาก Table Row ใช้กำหนดแต่ละแถวในตาราง',
      },
      {
        id: 's5-q2',
        question: 'แท็กใดใช้กำหนดช่องหัวตาราง (มักแสดงเป็นตัวหนาและจัดกึ่งกลางอัตโนมัติ)?',
        options: ['<td>', '<th>', '<tr>', '<tb>'],
        correctIndex: 1,
        explanation: '<th> (Table Header) ใช้สำหรับหัวคอลัมน์หรือหัวแถวของตาราง',
      },
      {
        id: 's5-q3',
        question: 'หากต้องการผสานเซลล์แนวนอน 2 คอลัมน์เข้าด้วยกัน ควรใช้แอตทริบิวต์ใด?',
        options: ['rowspan="2"', 'colspan="2"', 'merge="2"', 'span="2"'],
        correctIndex: 1,
        explanation: 'colspan="2" ใช้ผสานคอลัมน์แนวนอน 2 ช่อง ส่วน rowspan ใช้ผสานแถวแนวตั้ง',
      },
      {
        id: 's5-q4',
        question: 'โครงสร้างลำดับการซ้อนแท็กของตารางข้อใดถูกต้องที่สุด?',
        options: [
          '<table> -> <td> -> <tr>',
          '<table> -> <tr> -> <td>',
          '<tr> -> <table> -> <td>',
          '<td> -> <tr> -> <table>',
        ],
        correctIndex: 1,
        explanation: 'ลำดับที่ถูกต้องคือ <table> ครอบแถว <tr> และใน <tr> จึงบรรจุช่อง <th> หรือ <td>',
      },
    ],
  },
  {
    id: 'boss-portfolio',
    order: 6,
    zoneName: 'ด่านบอส • ปราสาทเว็บแรก',
    title: 'ภารกิจรวมพลัง: สร้างพอร์ตโฟลิโอ',
    subtitle: 'รวมทุกวิชาที่เรียนมาสร้างหน้าเว็บแนะนำตัวฉบับสมบูรณ์ด้วยมือคุณเอง!',
    difficulty: 'ท้าทายบอส',
    accentColor: '#E54D2E',
    badgeId: 'badge-boss',
    badgeTitle: 'ผู้พิชิตปราสาทเว็บแรก',
    xpReward: 400,
    estimatedMinutes: 15,
    storyIntro:
      'ถึงเวลาพิสูจน์ฝีมือมหาสถาปนิก! สร้างหน้าเว็บ Portfolio แนะนำตัวของนักเรียน ม.6 ที่รวมครบทั้งโครงสร้าง HTML5, หัวข้อข้อความ, รูปภาพพร้อม alt, ลิงก์ปลอดภัย และตารางทักษะ',
    sections: [
      {
        title: 'แบบแปลนพิชิตด่านบอส (5 องค์ประกอบครบสูตร)',
        explanation:
          'ในด่านนี้ไม่มีคำตอบตายตัว คุณสามารถสร้างสรรค์เนื้อหาของตัวเองได้อย่างอิสระ ขอเพียงครบ 5 องค์ประกอบสำคัญ: (1) โครงสร้าง HTML5 + <title> (2) หัวข้อ <h1> + ย่อหน้า <p> (3) รูปภาพ <img> ที่มี alt (4) ลิงก์ <a> ที่เปิดแท็บใหม่อย่างปลอดภัย (5) ตาราง <table> แสดงทักษะหรือผลงานของคุณ',
        codeExample: `<h1>สวัสดี ฉันชื่อ [ชื่อของคุณ]</h1>
<img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500" alt="ภาพแนะนำตัว" width="320" />
<p>นักเรียนชั้น ม.6 ที่หลงใหลการออกแบบ <strong>เว็บไซต์</strong></p>
<a href="https://github.com" target="_blank" rel="noopener noreferrer">ดูผลงานของฉัน</a>
<table>
  <tr><th>ทักษะ</th><th>ระดับ</th></tr>
  <tr><td>HTML5</td><td>ดีมาก</td></tr>
</table>`,
      },
    ],
    quickTags: [
      {
        label: 'รูปโปรไฟล์',
        snippet:
          '<img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500" alt="รูปโปรไฟล์ของฉัน" width="320" />',
      },
      {
        label: 'ลิงก์ผลงาน',
        snippet: '<a href="https://github.com" target="_blank" rel="noopener noreferrer">คลังผลงานของฉัน</a>',
      },
      {
        label: 'ตารางทักษะ',
        snippet:
          '<table>\n  <thead><tr><th>ทักษะ</th><th>ระดับ</th></tr></thead>\n  <tbody><tr><td>HTML5</td><td>ระดับเซียน</td></tr></tbody>\n</table>',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>Portfolio ของฉัน</title>
  </head>
  <body>
    <h1>พอร์ตโฟลิโอของสถาปนิกเว็บ</h1>
    <p>เขียนแนะนำตัวของคุณตรงนี้ และเติมรูปภาพ ลิงก์ และตารางทักษะให้ครบ!</p>
    
  </body>
</html>`,
    solutionCode: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>Portfolio ของฉัน — ม.6</title>
  </head>
  <body>
    <h1>สวัสดี ฉันคือสถาปนิกหน้าเว็บ ม.6</h1>
    <img
      src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500"
      alt="โต๊ะทำงานเขียนเว็บไซต์ของฉัน"
      width="340"
    />
    <p>ฉันชอบการสร้าง <strong>เว็บไซต์ที่ใช้งานง่าย</strong> และปลอดภัยต่อผู้ใช้งาน</p>
    <p>
      ติดตามผลงานได้ที่
      <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub ของฉัน</a>
    </p>
    <h2>ตารางทักษะด้านคอมพิวเตอร์</h2>
    <table>
      <thead>
        <tr>
          <th>ทักษะ</th>
          <th>ระดับความเชี่ยวชาญ</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>โครงสร้างและแท็ก HTML5</td>
          <td>ผ่านทุกด่าน</td>
        </tr>
        <tr>
          <td>ความปลอดภัยเว็บเบื้องต้น</td>
          <td>ดีมาก</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
    missionTitle: 'ภารกิจบอส: พอร์ตโฟลิโอครบ 5 องค์ประกอบ',
    missionDescription: 'รวมพลังความรู้ทั้ง 5 บท สร้างหน้าเว็บแนะนำตัวที่มีโครงสร้าง, ข้อความ, รูปภาพ, ลิงก์ และตารางครบถ้วน',
    missionChecks: [
      {
        id: 'boss-structure',
        label: 'โครงสร้าง HTML5 ครบ (<!DOCTYPE html> และ <title>)',
        hint: 'ตรวจสอบว่ามี <!DOCTYPE html> และ <title>ชื่อพอร์ต</title>',
        check: (html, doc) =>
          /<!doctype\s+html>/i.test(html) && (doc.querySelector('title')?.textContent?.trim().length ?? 0) >= 2,
      },
      {
        id: 'boss-text',
        label: 'มีหัวข้อ <h1> และเน้นข้อความด้วย <strong>',
        hint: 'ใส่ <h1> และเน้นคำสำคัญด้วย <strong>...</strong>',
        check: (_html, doc) =>
          Boolean(doc.body.querySelector('h1')?.textContent?.trim()) &&
          Boolean(doc.body.querySelector('strong')?.textContent?.trim()),
      },
      {
        id: 'boss-img',
        label: 'แทรกรูปภาพ <img> ที่มีทั้ง src และ alt',
        hint: 'ใส่ <img src="..." alt="..." />',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('img')).some(
            (img) => Boolean(img.getAttribute('src')?.trim()) && Boolean(img.getAttribute('alt')?.trim()),
          ),
      },
      {
        id: 'boss-link',
        label: 'มีลิงก์ <a> แบบปลอดภัย (https:// + target="_blank" + rel="noopener")',
        hint: 'เพิ่ม <a href="https://..." target="_blank" rel="noopener noreferrer">...</a>',
        check: (_html, doc) =>
          Array.from(doc.body.querySelectorAll('a')).some(
            (a) =>
              (a.getAttribute('href') || '').startsWith('https://') &&
              a.getAttribute('target') === '_blank' &&
              (a.getAttribute('rel') || '').toLowerCase().includes('noopener'),
          ),
      },
      {
        id: 'boss-table',
        label: 'มีตาราง <table> ที่มีทั้ง <th> และ <td>',
        hint: 'สร้างตารางทักษะที่มี <th> และ <td> อย่างน้อย 1 แถว',
        check: (_html, doc) =>
          doc.body.querySelectorAll('table th').length >= 2 && doc.body.querySelectorAll('table td').length >= 2,
      },
    ],
    quiz: [
      {
        id: 's6-q1',
        question: 'ข้อใดคือหลักการออกแบบหน้าเว็บ HTML ที่มีคุณภาพ (Semantic & Accessible)?',
        options: [
          'ใช้แท็ก <div> แทนทุกอย่างในหน้าเว็บ',
          'เลือกใช้แท็กตรงตามความหมาย เช่น <h1>, <p>, <table>, <figure> และใส่ alt ให้ภาพ',
          'ไม่ต้องใส่ <!DOCTYPE html> เพื่อลดขนาดไฟล์',
          'เขียนโค้ดทั้งหมดไว้ในบรรทัดเดียว',
        ],
        correctIndex: 1,
        explanation: 'Semantic HTML ช่วยให้ทั้งผู้ใช้ทั่วไป โปรแกรมอ่านหน้าจอ และ Search Engine เข้าใจหน้าเว็บได้ดีที่สุด',
      },
      {
        id: 's6-q2',
        question: 'หากต้องการทดสอบโค้ด HTML ของผู้ใช้บนเว็บสื่อการสอนอย่างปลอดภัยจาก XSS ควรทำอย่างไร?',
        options: [
          'รันโค้ดโดยตรงในหน้าหลักด้วย eval()',
          'รันใน <iframe> ที่กำหนด sandbox และกรองแท็ก <script> / inline event ออก',
          'ปิดระบบยืนยันตัวตนทั้งหมด',
          'บันทึกโค้ดลงใน URL โดยตรง',
        ],
        correctIndex: 1,
        explanation: 'การรัน HTML ใน sandboxed iframe พร้อมกรองสคริปต์ช่วยแยกสภาพแวดล้อมและป้องกันการโจมตี XSS',
      },
      {
        id: 's6-q3',
        question: 'เมื่อนำลิงก์ภายนอกมาใส่ในพอร์ตโฟลิโอพร้อม target="_blank" ควรใส่แอตทริบิวต์ใดคู่กัน?',
        options: ['rel="noopener noreferrer"', 'security="high"', 'safe="true"', 'href="secure"'],
        correctIndex: 0,
        explanation: 'rel="noopener noreferrer" เป็นมาตรฐานความปลอดภัยสำหรับลิงก์ที่เปิดแท็บใหม่',
      },
      {
        id: 's6-q4',
        question: 'องค์ประกอบใดบ้างที่ถือเป็น 5 พื้นฐานหลักของการสร้างหน้าเว็บ HTML ตามหลักสูตรนี้?',
        options: [
          'โครงสร้าง HTML, แท็กข้อความ, ลิงก์, รูปภาพ, ตาราง',
          'ฐานข้อมูล SQL, Python, Docker, Kubernetes, Rust',
          'Photoshop, Premiere, Word, Excel, PowerPoint',
          'CPU, RAM, SSD, Router, Switch',
        ],
        correctIndex: 0,
        explanation: 'ทั้ง 5 เรื่องนี้คือรากฐานสำคัญที่ช่วยให้ผู้เริ่มต้นสร้างหน้าเว็บได้ครบสมบูรณ์!',
      },
    ],
  },
];

export const SANDBOX_TEMPLATES: { id: string; name: string; code: string }[] = [
  {
    id: 'basic',
    name: 'โครงสร้างพื้นฐาน',
    code: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>ทดลองเขียน HTML</title>
  </head>
  <body>
    <h1>สวัสดีชาวโลก!</h1>
    <p>นี่คือพื้นที่ทดลองเขียนโค้ด HTML แบบ Real-time ใน WebCraft Studio</p>
    <a href="https://www.w3schools.com/html/" target="_blank" rel="noopener noreferrer">เรียนรู้เพิ่มเติม</a>
  </body>
</html>`,
  },
  {
    id: 'article',
    name: 'บทความ & รายการ',
    code: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>บทความเทคโนโลยี</title>
  </head>
  <body>
    <h1>3 เคล็ดลับเขียนเว็บให้ปลอดภัย</h1>
    <p>การเขียนเว็บที่ดีไม่ใช่แค่สวย แต่ต้อง <strong>ปลอดภัย</strong> และ <em>เข้าถึงได้ทุกคน</em></p>
    <hr />
    <ol>
      <li>ใช้โครงสร้าง Semantic HTML ที่ถูกต้อง</li>
      <li>ใส่ rel="noopener noreferrer" เมื่อเปิดแท็บใหม่</li>
      <li>ใส่คำอธิบาย alt ให้รูปภาพทุกภาพ</li>
    </ol>
  </body>
</html>`,
  },
  {
    id: 'gallery',
    name: 'แกลเลอรีรูปภาพ',
    code: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>แกลเลอรีของฉัน</title>
  </head>
  <body>
    <h1>มุมเขียนโค้ดในฝัน</h1>
    <figure>
      <img
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
        alt="โน้ตบุ๊กสำหรับเขียนโค้ด"
        width="420"
      />
      <figcaption>ภาพที่ 1: พื้นที่สร้างสรรค์เว็บไซต์</figcaption>
    </figure>
  </body>
</html>`,
  },
  {
    id: 'schedule',
    name: 'ตารางเรียน ม.6',
    code: `<!DOCTYPE html>
<html lang="th">
  <head>
    <meta charset="UTF-8" />
    <title>ตารางเรียน ม.6</title>
  </head>
  <body>
    <h1>ตารางเรียนวิชาคอมพิวเตอร์</h1>
    <table>
      <thead>
        <tr>
          <th>วัน</th>
          <th>หัวข้อ</th>
          <th>สถานะ</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>จันทร์</td>
          <td>โครงสร้าง HTML และแท็กข้อความ</td>
          <td>เรียนแล้ว</td>
        </tr>
        <tr>
          <td>พุธ</td>
          <td>ลิงก์ รูปภาพ และตาราง</td>
          <td>กำลังฝึกฝน</td>
        </tr>
      </tbody>
    </table>
  </body>
</html>`,
  },
];
