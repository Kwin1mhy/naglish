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
python -m http.server
```

แล้วเปิด http://localhost:8000

## Structure

```
index.html   หน้าเว็บทั้งหมด
voice/       เสียงพากย์
docs/        ภาพประกอบ README
```

## Notes

- โปรเจ็กต์นักศึกษา ไม่ใช่เว็บทางการของ KMITL
- โจทย์ทั้งหมดแต่งขึ้นเพื่อฝึก ไม่ใช่ข้อสอบจริง
- เป็นเว็บต้นแบบ ระบบล็อกอินเป็นแบบจำลอง ความคืบหน้าเก็บในเบราว์เซอร์ของผู้ใช้เท่านั้น
