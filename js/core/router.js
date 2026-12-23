/* เปลี่ยนหน้าตาม #hash ใน URL และสร้างเมนู */
const PUB=['home','about','books','login'],APP=['dash','bank','learn','mock','game'],NM={home:['หน้าแรก','Home'],about:['เกี่ยวกับเรา','About us'],books:['หนังสือยอดนิยม','Popular books'],dash:['บึงของฉัน','My pond'],bank:['คลังข้อสอบ','Question bank'],learn:['บทเรียน','Lessons'],mock:['ลองสอบ','Mock test'],game:['เกม','Games']};
let want='dash',view='';
function draw(){if(APP.includes(view)){$('view').innerHTML=V[view]();if(view==='game'){C=CM=0;if(gm==='train')train();trkStart()}clock()}}
function route(){stop();let v=location.hash.slice(1);if(![...PUB,...APP].includes(v))v='home';if(APP.includes(v)&&!S.in){want=v;v='login'}if(v==='login'&&S.in)v='dash';const ch=v!==view;view=v;document.querySelectorAll('main>section').forEach(s=>s.hidden=!s.dataset.v.split(' ').includes(v));
$('nav').innerHTML=(S.in?['home',...APP,'books','about']:['home','about','books']).map(k=>`<a href="#${k}" class="${k===v?'on':''}" ${k===v?'aria-current="page"':''}>${t(...NM[k])}</a>`).join('');{const n=$('nav'),o=n.querySelector('.on');if(o)n.scrollLeft=o.offsetLeft-n.offsetLeft-60}$('inbtn').hidden=S.in;$('outbtn').hidden=!S.in;draw();if(ch)scrollTo(0,0)}
const nav=v=>{if(location.hash==='#'+v)route();else location.hash=v};
addEventListener('hashchange',route);
