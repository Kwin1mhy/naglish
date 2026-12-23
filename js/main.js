/* เริ่มต้นเว็บ (โหลดเป็นไฟล์สุดท้าย) */
function boot(d){if(d&&d.ans)Object.assign(S,d);jibs(document);$('rooms').innerHTML=rooms;$('shelf').innerHTML=BK.map(cover).join('');if(S.name)$('nick').value=S.name;books();tryq();S.hs=S.hs||{};station(S.st);setL(S.l);route()}
const h=window.claude?.hot;h?.ready?h.ready(boot):boot(h?.data??{});
