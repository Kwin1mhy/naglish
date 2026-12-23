/* วาดนาคน้อยแบบเลื้อยบน canvas (ใช้ในเกม) */
/* นาคน้อยแบบเลื้อย วาดบน canvas */
const dot=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
function nHead(x,z,o={}){const f=(c,P)=>{x.fillStyle=c;x.beginPath();x.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=4)x.quadraticCurveTo(P[i],P[i+1],P[i+2],P[i+3]);x.fill()},k=z;const now=performance.now(),bl=now%3300<130;
f('#f4502a',[-.02*k,-.42*k,-.55*k,-.72*k,-.58*k,-1.12*k,.2*k,-1.05*k,.28*k,-.42*k]);f('#ffd338',[.04*k,-.45*k,-.28*k,-.66*k,-.28*k,-.9*k,.14*k,-.8*k,.17*k,-.45*k]);
f('#f4502a',[-.32*k,-.24*k,-.72*k,-.5*k,-.92*k,-.3*k,-.74*k,-.12*k,-.88*k,.12*k,-.6*k,.2*k,-.34*k,.18*k]);f('#ffd338',[-.36*k,-.12*k,-.6*k,-.28*k,-.72*k,-.18*k,-.6*k,0,-.36*k,.08*k]);
dot(x,0,0,k*.58,'#12a585');dot(x,.03*k,-.05*k,k*.54,'#1fc29c');x.fillStyle='#a5f2d8';x.beginPath();x.ellipse(.38*k,.17*k,.33*k,.25*k,0,0,7);x.fill();
if(o.open){x.fillStyle='#b93211';x.beginPath();x.ellipse(.42*k,.26*k,.2*k,.15*k,0,0,7);x.fill();dot(x,.4*k,.34*k,.08*k,'#ff9a76')}else{x.strokeStyle='#14324f';x.lineWidth=k*.05;x.lineCap='round';x.beginPath();x.arc(.4*k,.16*k,.17*k,.35,2.5);x.stroke()}
x.fillStyle='#fff';x.beginPath();x.moveTo(.27*k,.24*k);x.lineTo(.36*k,.27*k);x.lineTo(.3*k,.37*k);x.fill();
if(bl||o.sad){x.strokeStyle='#14324f';x.lineWidth=k*.07;x.lineCap='round';x.beginPath();x.moveTo(.02*k,-.14*k);x.lineTo(.26*k,-.12*k);x.stroke()}else{dot(x,.14*k,-.15*k,.21*k,'#fff');dot(x,.19*k,-.14*k,.14*k,'#14324f');dot(x,.23*k,-.2*k,.05*k,'#fff')}
dot(x,-.06*k,.2*k,.1*k,'#ff9a76');dot(x,.6*k,.08*k,.035*k,'#0b7d68')}
function naga(x,X,Y,z,ph,o={}){x.save();x.translate(X,Y);if(o.dir<0)x.scale(-1,1);const n=o.n||11,run=o.run||0,P=[];for(let i=0;i<=n;i++){const r=z*(.34-.2*i/n);P.push([-i*z*.34,-r-(Math.sin(ph-i*.95)+1)/2*z*(.1+.42*run)*Math.min(1,i/2),r])}
x.fillStyle='#0002';x.beginPath();x.ellipse(-n*z*.15,z*.02+(o.air||0),n*z*.2+z*.3,z*.1,0,0,7);x.fill();
const[tx,ty]=P[n],w=Math.sin(ph*1.3)*.3;x.save();x.translate(tx,ty);x.rotate(-.9+w);x.fillStyle='#f4502a';x.beginPath();x.moveTo(0,z*.14);x.quadraticCurveTo(-z*.5,z*.2,-z*.62,-z*.12);x.quadraticCurveTo(-z*.28,-z*.3,0,-z*.14);x.fill();x.fillStyle='#ffd338';x.beginPath();x.ellipse(-z*.18,0,z*.17,z*.08,.1,0,7);x.fill();x.restore();
for(const[dy,c]of[[.05,'#0b7d68'],[0,'#1fc29c']])for(let i=n;i>0;i--)for(let m=0;m<1;m+=.2){const a=P[i],b=P[i-1];dot(x,a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m+dy*z,a[2]+(b[2]-a[2])*m-(dy?0:z*.03),c)}
for(let i=1;i<n;i+=2)dot(x,P[i][0],P[i][1]-P[i][2]*.45,P[i][2]*.24,'#12a585');
const bob=Math.sin(ph*2)*z*.05*(1+run),hx=z*(.28+run*.18),hy=-z*1.28+bob;x.lineCap='round';x.strokeStyle='#1fc29c';x.lineWidth=z*.66;x.beginPath();x.moveTo(-z*.05,-z*.35);x.quadraticCurveTo(z*.2,-z*.6,hx-z*.06,hy);x.stroke();x.strokeStyle='#fff2c4';x.lineWidth=z*.26;x.beginPath();x.moveTo(z*.16,-z*.24);x.quadraticCurveTo(z*.34,-z*.55,hx+z*.1,hy+z*.2);x.stroke();
x.translate(hx,hy);x.rotate(run*.08+Math.sin(ph)*.05);nHead(x,z*.95,o);x.restore()}
const fit=(cv,h)=>{const w=cv.clientWidth,d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;const x=cv.getContext('2d');x.scale(d,d);return[x,w]};
