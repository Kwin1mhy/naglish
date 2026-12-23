/* ตัวช่วยใช้ร่วมกัน: $ หา element, t() ข้อความสองภาษา, สุ่มลำดับ, escape, ไอคอนลำโพง */
const $=i=>document.getElementById(i),t=(a,b)=>`<span lang="th">${a}</span><span lang="en">${b}</span>`,isEn=()=>document.body.dataset.l==='en',shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const spk='<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="#f4502a"/><path d="M12 18h6l8-7v22l-8-7h-6z" fill="#fff"/><path d="M30 16q5 6 0 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
