// ข้อมูลทั้งหมดของเว็บ แยกไว้ไฟล์เดียวเพื่อให้เพิ่มทีหลังได้ง่าย

// cat = หมวด, q = โจทย์, options = ตัวเลือก, answer = ลำดับข้อที่ถูก (เริ่มจาก 0)
const QUESTIONS = [
  { cat: 'grammar', q: 'She ______ in the lab since 9 o’clock this morning.',
    options: ['works', 'is working', 'has been working', 'worked'], answer: 2,
    th: 'since + เวลาเริ่มต้นที่ยังทำต่อถึงตอนนี้ ใช้ present perfect continuous',
    en: '“Since” with an action that continues to now takes the present perfect continuous.' },
  { cat: 'grammar', q: 'If I ______ more time, I would join the robotics club.',
    options: ['have', 'had', 'will have', 'had had'], answer: 1,
    th: 'ประโยคหลักใช้ would ฝั่ง if จึงใช้ past simple',
    en: '“Would” in the main clause means the if-clause takes the past simple.' },
  { cat: 'grammar', q: 'The report must ______ before Friday.',
    options: ['submit', 'be submitted', 'submitted', 'be submitting'], answer: 1,
    th: 'รายงานถูกส่ง ใช้ passive: must + be + V3',
    en: 'The report is submitted by someone: must + be + past participle.' },
  { cat: 'grammar', q: 'The engineer ______ design won the prize is still a student.',
    options: ['who', 'which', 'whose', 'whom'], answer: 2,
    th: 'แสดงความเป็นเจ้าของ ใช้ whose', en: '“Whose” shows possession.' },
  { cat: 'vocab', q: 'The word closest in meaning to “essential” is ______.',
    options: ['optional', 'necessary', 'expensive', 'similar'], answer: 1,
    th: 'essential = จำเป็น', en: '“Essential” means “necessary”.' },
  { cat: 'vocab', q: 'Please ______ the form and return it to the registrar.',
    options: ['fill out', 'look after', 'give up', 'run into'], answer: 0,
    th: 'fill out = กรอก (แบบฟอร์ม)', en: '“Fill out” a form means to complete it.' },
  { cat: 'vocab', q: 'The opposite of “increase” is ______.',
    options: ['improve', 'include', 'remain', 'decline'], answer: 3,
    th: 'increase = เพิ่มขึ้น ตรงข้ามกับ decline = ลดลง', en: '“Decline” means to go down.' },
  { cat: 'talk', q: 'A: Would you mind opening the window?  B: ______',
    options: ['Yes, please.', 'Not at all.', 'You’re welcome.', 'I think so.'], answer: 1,
    th: 'Would you mind ถามว่ารังเกียจไหม ตอบ Not at all คือยินดีทำให้',
    en: '“Not at all” means you do not mind doing it.' },
  { cat: 'talk', q: 'A: How about grabbing lunch after class?  B: ______',
    options: ['Sounds great.', 'It was delicious.', 'I’m a student.', 'About an hour.'], answer: 0,
    th: 'How about เป็นการชวน', en: '“How about” makes a suggestion.' },
  { cat: 'talk', q: 'A: I failed my driving test again.  B: ______',
    options: ['Congratulations!', 'It’s my pleasure.', 'That’s too bad. Better luck next time.', 'See you.'], answer: 2,
    th: 'ข่าวไม่ดี ตอบด้วยการให้กำลังใจ', en: 'Bad news calls for encouragement.' }
];

const LESSONS = [
  { title: 'Present perfect', form: 'have / has + V3',
    th: 'ใช้กับเรื่องที่เริ่มในอดีตและยังเกี่ยวกับปัจจุบัน มักเจอ since, for, already, yet',
    en: 'For something that began in the past and still matters now. Look for since, for, already and yet.',
    examples: ['I have lived here for three years.', 'They have already eaten.'] },
  { title: 'Passive voice', form: 'be + V3',
    th: 'ใช้เมื่อประธานเป็นผู้ถูกกระทำ', en: 'Use it when the subject receives the action.',
    examples: ['The results were announced today.', 'The form must be signed.'] },
  { title: 'Conditionals', form: 'If + V1, will  /  If + V2, would',
    th: 'ดูว่าประโยคหลักใช้ will หรือ would ก่อน', en: 'Check whether the main clause has “will” or “would”.',
    examples: ['If it rains, we will stay inside.', 'If I were you, I would apply.'] }
];

const BOOKS = [
  { name: 'English Grammar in Use', by: 'Raymond Murphy', cat: 'grammar' },
  { name: 'Practical English Usage', by: 'Michael Swan', cat: 'grammar' },
  { name: 'English Vocabulary in Use', by: 'Michael McCarthy, Felicity O’Dell', cat: 'vocab' },
  { name: '4000 Essential English Words', by: 'Paul Nation', cat: 'vocab' }
];

const WORDS = [
  ['improve', 'ปรับปรุง'], ['delay', 'ล่าช้า'], ['submit', 'ส่งงาน'],
  ['avoid', 'หลีกเลี่ยง'], ['result', 'ผลลัพธ์'], ['compare', 'เปรียบเทียบ']
];
