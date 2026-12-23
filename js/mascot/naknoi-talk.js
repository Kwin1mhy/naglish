/* จิ้มนาคน้อยแล้วพูด (หน้าแรกและหน้าล็อกอิน) */
const cnt={},moods=new Map();function react(host,z){const L=SHY[z]||SAY,k=cnt[z]=((cnt[z]??-1)+1)%L.length,[a,b]=L[k],shy=!!SHY[z],bx=host.closest('.talk').querySelector('.say');bx.innerHTML=a+`<small>${b}</small>`;speak(a,1);const sp=host.matches('[data-jib]')?host:host.querySelector('[data-jib]');sp.innerHTML=jib(shy?'shy':'hat');sp.style.display='block';const v=sp.firstElementChild;v.classList.add('boing');clearTimeout(moods.get(host));if(shy)moods.set(host,setTimeout(()=>sp.innerHTML=jib('hat'),2600))}
for(const id of['poke','lgj'])$(id).onclick=e=>react($(id),e.target.closest('[data-z]')?.dataset.z||'say');
$('pw').onfocus=()=>react($('lgj'),'pw');
