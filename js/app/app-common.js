/* ส่วนกลางของหน้าหลังล็อกอิน: V เก็บหน้าแต่ละหน้า, หัวหน้า, แถบคะแนน */
const V={};
const seen=c=>Q.filter(q=>q.c===c&&q.id in S.ans),good=l=>l.filter(q=>S.ans[q.id]===q.a).length;
const head=(m,h,p,r='')=>`<div class="band hd"><div class="l">${jib(m)}<div><h1 style="font-size:clamp(27px,3.6vw,38px)">${h}</h1><p>${p}</p></div></div>${r}</div>`;
const bars=a=>a.map(([c,k,n])=>`<div class="br"><span>${t(...CAT[c])}</span><i style="--p:${n?k/n*100:0}%"></i><em>${k}/${n}</em></div>`).join('');
const list=()=>Q.filter(q=>S.cat==='all'||(S.cat==='miss'?q.id in S.ans&&S.ans[q.id]!==q.a:q.c===S.cat));
