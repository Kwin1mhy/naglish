/* สถานะผู้ใช้ (S) และการบันทึก
   ตอนนี้เก็บใน localStorage ของเบราว์เซอร์
   ★ จุดเชื่อม Database: เปลี่ยน save() และการโหลด S ตรงนี้ให้เรียก API แทน */
const KEY='jibjib-v1';let S={in:false,name:'',l:'th',ans:{},les:{},cur:0,cat:'all',lesson:0,best:null,hs:{},st:'lkb',train:0,mock:null,bcat:'all'};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.claude?.hot?.snapshot?.(()=>S)};
const setL=l=>{S.l=l;document.body.dataset.l=l;document.documentElement.lang=l;for(const k of['th','en'])$(k).setAttribute('aria-pressed',k===l);save()};
