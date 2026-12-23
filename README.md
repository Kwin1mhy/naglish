# Naglish

เว็บติวภาษาอังกฤษสองภาษาสำหรับ KMITL Exit Exam ไปกับนาคน้อย พญานาคตัวจิ๋วจากปะทิวที่ฝันอยากเรียนจบ

A bilingual (Thai/English) practice site for the KMITL English Exit Exam, guided by NakNoi the little naga.

![HTML5](https://img.shields.io/badge/HTML5-14324f) ![CSS3](https://img.shields.io/badge/CSS3-1779ba) ![JavaScript](https://img.shields.io/badge/JavaScript-f4502a)

![หน้าแรกของ Naglish](docs/home.png)

## Features

| | ไทย | English |
|---|---|---|
| Question bank | ข้อสอบฝึก 99 ข้อ พร้อมคำอธิบายสองภาษา | 99 practice questions explained in both languages |
| Lessons | บทเรียน 10 บท | 10 short lessons |
| Mock test | จับเวลา 80 ข้อ หรือ 20 ข้อ | Timed tests with 80 or 20 questions |
| Games | เกมคำศัพท์และประโยค 7 เกม พร้อมสตรีค | 7 word and sentence games with streaks |
| Language | สลับไทย/อังกฤษได้ทุกหน้า | Switch between Thai and English on any page |

## Tech

- HTML, CSS และ JavaScript ล้วน ไม่มี framework และไม่ต้อง build
- เกมวาดด้วย Canvas API ภาพประกอบเป็น SVG
- เก็บความคืบหน้าใน `localStorage`
- เสียงพากย์เป็น MP3 และใช้ Web Speech API กับคำที่ไม่มีไฟล์เสียง

## Run locally

```bash
git clone https://github.com/Kwin1mhy/naglish.git
cd naglish
npm start
```

แล้วเปิด http://localhost:3000 (ต้องมี Node.js)

## Structure

```
index.html              หน้าเว็บ (HTML ล้วน) + ลำดับการโหลด css/js
assets/voice/           ไฟล์เสียงพากย์นาคน้อย v01–v91.mp3
docs/                   ภาพประกอบ README

css/
  base.css              สีธีม ตัวอักษร ปุ่ม แอนิเมชันนาคน้อย
  layout.css            ส่วนหัว (เมนู) และส่วนท้าย
  pages/                หน้าก่อนล็อกอิน: home, about, books, login
  app/study.css         หน้าหลังล็อกอิน: บึงของฉัน คลังข้อสอบ บทเรียน ลองสอบ
  app/games.css         ห้องเกม

js/
  data/                 ★ เนื้อหาทั้งหมด (จะย้ายไป Database)
    questions.js          ข้อสอบ + หมวด
    lessons.js            บทเรียน
    books.js              หนังสือแนะนำ
    game-words.js         คำศัพท์/ประโยคที่ใช้ในเกม
    mascot-lines.js       คำพูดนาคน้อย
    voice-map.js          ประโยค → ไฟล์เสียง
  core/
    helpers.js            ตัวช่วย $(), t() สองภาษา, shuf()
    storage.js          ★ สถานะผู้ใช้และการบันทึก (จุดเชื่อม Database)
    audio.js              เล่นเสียง
    router.js             เปลี่ยนหน้าตาม #hash
    actions.js            ปุ่มทั้งเว็บ (data-a="ชื่อ" → A.ชื่อ)
    input.js              เมาส์ นิ้ว คีย์บอร์ด
  mascot/               วาดนาคน้อย (SVG, canvas) และการจิ้มให้พูด
  components/           การ์ดข้อสอบที่ใช้ซ้ำ
  pages/                หน้าแรก, หน้าหนังสือ
  app/                  หน้าหลังล็อกอิน (dashboard, question-bank, lessons, mock-test)
  games/                engine.js ระบบกลาง + ไฟล์ละเกม
  main.js               เริ่มต้นเว็บ
```

ไฟล์ js ใช้ตัวแปรร่วมกัน จึงต้องโหลดตามลำดับใน `index.html`: ตัวช่วย → ข้อมูล → ระบบ → หน้า → เกม → ปุ่ม → main
ถ้าเพิ่มไฟล์ใหม่ อย่าลืมใส่ `<script>` ให้ถูกตำแหน่ง

## เตรียมเชื่อม Database

- **ข้อมูลเนื้อหา** อยู่ใน `js/data/` ทั้งหมด เปลี่ยนให้ดึงจาก API ได้โดยไม่ต้องแตะหน้าอื่น
- **ข้อมูลผู้ใช้** (คำตอบ บทที่เรียน คะแนน สถิติเกม) อยู่ในตัวแปร `S` ใน `js/core/storage.js` ตอนนี้ `save()` เก็บลง localStorage
- **ล็อกอิน** อยู่ใน `js/core/actions.js` (`$('lf').onsubmit`) ตอนนี้เป็นแบบจำลอง

## Notes

- โปรเจ็กต์นักศึกษา ไม่ใช่เว็บทางการของ KMITL
- โจทย์ทั้งหมดแต่งขึ้นเพื่อฝึก ไม่ใช่ข้อสอบจริง
- เป็นเว็บต้นแบบ ระบบล็อกอินเป็นแบบจำลอง ความคืบหน้าเก็บในเบราว์เซอร์ของผู้ใช้เท่านั้น
