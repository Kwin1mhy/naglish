/* รวมปุ่มทั้งเว็บ: ปุ่มที่มี data-a="ชื่อ" จะเรียกฟังก์ชันชื่อนั้นใน A
   + ปุ่มภาษา ล็อกอิน ล็อกเอาต์ */
const A={
say(i,e){if(!speak(e.dataset.t))e.append(' '+e.dataset.t)},
pick(i,e){if(e.closest('#tryq')){tp=i;return tryq()}if(view==='bank')S.ans[S.cur]=i;if(view==='learn'){S.lp=i;S.les[S.lesson]=1}if(view==='mock')S.mock.a[S.mock.i]=i;save();draw()},
cat(i,e){S.cat=e.dataset.i;save();draw()},go(i){S.cur=i;save();draw()},redo(){delete S.ans[S.cur];save();draw()},
next(){const L=list(),k=L.findIndex(q=>q.id===S.cur);S.cur=L[(k+1)%L.length].id;save();draw()},
les(i){S.lesson=i;S.lp=null;save();if(view==='learn')draw();else nav('learn');scrollTo(0,0)},
mstart(full){const of=c=>Q.filter(q=>q.c===c),one=c=>{const L=of(c).filter(q=>q.id>24),x=shuf([...new Set(L.map(q=>q.x))])[0];return L.filter(q=>q.x===x)},q=full?[...shuf(of('g')).slice(0,15),...shuf(of('e')).slice(0,5),...of('r'),...of('w'),...of('c')]:[...shuf(of('g')).slice(0,5),...shuf(of('e')).slice(0,2),...one('r'),...one('w'),...one('c')];S.mock={q:q.map(x=>x.id),a:Array(q.length).fill(null),i:0,end:Date.now()+(full?72e5:18e5)};save();draw();scrollTo(0,0)},
mgo(i){S.mock.i=i;S.mock.sure=0;save();draw()},msend(){const m=S.mock;if(m.a.includes(null)&&!m.sure){m.sure=1;draw()}else send()},mreset(){S.mock=null;save();draw()},
gm(i,e){stop();gm=e.dataset.i;draw();scrollTo(0,0)},play,dir(i,e){turn(e.dataset.d)},
pop(i,e){if(!N)return;if(e.dataset.t===N.w[1]){N.s+=hit(1);$('gs').innerHTML=`${t('คะแนน','Score')} ${N.s}`;later(()=>N&&popNew(),160);e.classList.add('gone')}else{hit(0);N.end-=3000;e.disabled=true}},
flip(k){if(!N||N.op.length>1||N.op.includes(k)||N.ok.includes(N.c[k].i))return;N.op.push(k);if(N.c[k].e)speak(N.c[k].x,1);if(N.op.length===2){N.n++;const[a,b]=N.op.map(x=>N.c[x]);if(a.i===b.i){N.ok.push(a.i);N.op=[];hit(1)}else later(()=>{if(N){N.op=[];pairDraw()}},950)}pairDraw();if(N.ok.length===6)later(()=>N&&over('pair',Math.max(10,130-N.n*5)),700)},
tk(i){N&&tkAns(i)},tnx(){if(N)N.h?tkNew():over('ticket',N.s)},st(i,e){station(S.st==='lkb'?'ptw':'lkb');const v=e.firstElementChild;v.classList.remove('flip');void v.getBoundingClientRect();v.classList.add('flip');blip(1)},on(i){T.on.push(i);train()},off(i){T.on.splice(i,1);train()},tn(){S.train++;save();train(1)},
bc(i,e){S.bcat=e.dataset.i;save();books()},try(i,e,ev){ev.preventDefault();$('try').scrollIntoView({behavior:'smooth'})}};
document.addEventListener('click',ev=>{const e=ev.target.closest('[data-a]');if(e)A[e.dataset.a](+e.dataset.i,e,ev)});
$('th').onclick=()=>{setL('th');if(G)bar()};$('en').onclick=()=>{setL('en');if(G)bar()};
$('lf').onsubmit=e=>{e.preventDefault();S.name=$('nick').value.trim()||'NakNoi';S.in=true;save();nav(want)};
$('outbtn').onclick=()=>{S.in=false;save();nav('home')};
