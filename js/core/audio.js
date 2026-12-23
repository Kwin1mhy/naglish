/* เสียง: เล่นไฟล์พากย์นาคน้อย, เสียงอ่านสำรองของเครื่อง, เสียงบี๊บในเกม */
// เลือกเสียงผู้หญิงภาษาอังกฤษที่ดีที่สุดในเครื่อง เรียงตามลำดับที่ชอบ
const FEM=['ana','jenny','aria','ava','samantha','google us english','emma','michelle','zira','allison','susan','zoe','nicky','joelle','sonia','libby','google uk english female','karen','moira','tessa','hazel','serena','victoria','female'];
let vo=null;const pickVoice=()=>{try{const L=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),has=(v,n)=>new RegExp('\\b'+n+'(?![a-z])','i').test(v.name);vo=null;for(const n of FEM){const c=L.filter(v=>has(v,n));if(c.length){vo=c.find(v=>/natural|premium|enhanced/i.test(v.name))||c[0];break}}}catch(e){}};
pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}
const au=new Audio(),BUF={};let ac,vs;
const ctx=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)({latencyHint:'interactive'});if(ac.state!=='running')ac.resume()}catch(e){}return ac};
// โหลดและถอดรหัสเสียงไว้ล่วงหน้า กดแล้วดังทันที
{const q=[...new Set(Object.values(VO))],oc=new(window.OfflineAudioContext||webkitOfflineAudioContext)(1,1,44100),go=async()=>{while(q.length){const f=q.shift();try{const b=await(await fetch(VOICE_DIR+f)).arrayBuffer();BUF[f]=await oc.decodeAudioData(b)}catch(e){}}};for(let i=0;i<5;i++)go()}
for(const e of['pointerdown','keydown'])addEventListener(e,ctx,true);
function speak(s,cute){const f=VO[s];try{speechSynthesis.cancel()}catch(e){}if(!f)return synth(s,cute);if(vs)try{vs.stop()}catch(e){}au.pause();if(BUF[f]&&ctx()){vs=ac.createBufferSource();vs.buffer=BUF[f];vs.connect(ac.destination);vs.start();return true}au.src=VOICE_DIR+f;au.play().catch(e=>{if(e.name!=='AbortError'&&e.name!=='NotAllowedError')synth(s,cute)});return true}
function synth(s,cute){try{if(!vo)pickVoice();const u=new SpeechSynthesisUtterance(s);if(vo)u.voice=vo;u.lang=vo?vo.lang:'en-US';u.pitch=1;u.rate=cute?1:.88;speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(e){return false}}
function blip(ok,k=0){try{if(!ctx())return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime,b=ok?520*Math.pow(1.0595,Math.min(k,16)):240;o.type='triangle';o.frequency.setValueAtTime(b,n);o.frequency.exponentialRampToValueAtTime(ok?b*1.5:150,n+.12);g.gain.setValueAtTime(.1,n);g.gain.exponentialRampToValueAtTime(.001,n+.22);o.connect(g).connect(ac.destination);o.start();o.stop(n+.22)}catch(e){}}
