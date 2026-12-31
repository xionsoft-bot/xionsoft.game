// 그림: 먹선 스타일 관절 인형, 배경, 지도
const INK='#0a0506';let SIL=null,c=null,GT=0;
const pc=new Map(),P2=s=>{let p=pc.get(s);if(!p)pc.set(s,p=new Path2D(s));return p};
function F(s,f,lw=2.4){const p=P2(s);c.fillStyle=SIL||f;c.fill(p);if(lw){c.lineWidth=lw;c.strokeStyle=SIL||INK;c.lineJoin='round';c.stroke(p)}}
function Sd(s,f='rgba(0,0,0,.5)'){if(SIL)return;c.fillStyle=f;c.fill(P2(s))}
function L(s,col,w){c.lineWidth=w;c.strokeStyle=SIL||col;c.lineCap='round';c.lineJoin='round';c.stroke(P2(s))}
function poly(a,f,lw=2.4){c.beginPath();for(let i=0;i<a.length;i+=2)i?c.lineTo(a[i],a[i+1]):c.moveTo(a[i],a[i+1]);c.closePath();c.fillStyle=SIL||f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=SIL||INK;c.lineJoin='round';c.stroke()}}
function seg(x1,y1,x2,y2,w1,w2,col){const a=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(a),ny=Math.cos(a);
 const sh=(k,m)=>{c.beginPath();c.moveTo(x1+nx*w1*k,y1+ny*w1*k);c.quadraticCurveTo((x1+x2)/2+nx*(w1+w2)*.58*k,(y1+y2)/2+ny*(w1+w2)*.58*k,x2+nx*w2*k,y2+ny*w2*k);c.arc(x2,y2,w2*Math.abs(m),a+Math.PI/2*Math.sign(k),a-Math.PI/2*Math.sign(k),k>0);c.lineTo(x1-nx*w1*m,y1-ny*w1*m);c.closePath()};
 sh(1,1);c.fillStyle=SIL||col;c.fill();c.lineWidth=2.4;c.strokeStyle=SIL||INK;c.stroke();
 if(!SIL){c.save();sh(1,1);c.clip();c.lineWidth=(w1+w2)*.55;c.strokeStyle='rgba(0,0,0,.42)';c.beginPath();c.moveTo(x1+nx*w1*.75,y1+ny*w1*.75);c.lineTo(x2+nx*w2*.75,y2+ny*w2*.75);c.stroke();
 c.lineWidth=1.3;c.strokeStyle='rgba(255,226,180,.38)';c.beginPath();c.moveTo(x1-nx*w1*.6,y1-ny*w1*.6);c.lineTo(x2-nx*w2*.6,y2-ny*w2*.6);c.stroke();c.restore()}}
const pt=(x,y,a,l)=>[x+Math.sin(a)*l,y+Math.cos(a)*l];
function at(x,y,r,f){c.save();c.translate(x,y);c.rotate(r);f();c.restore()}
const PI=Math.PI;
// 자세. 각도: 0=아래, PI/2=앞, PI=위
const base={lean:.1,head:0,sa1:-.35,sa2:.75,sw:2.25,ha1:.55,ha2:1.35,sh:0,f1:.38,f2:-.05,b1:-.3,b2:-.5,ly:0,rot:0};
const mk=o=>({...base,...o});
const POSE={
 idle:mk({}),
 guard:mk({lean:.22,sa1:-.7,sa2:-.2,sw:2.0,ha1:1.1,ha2:1.75,sh:-.1,f1:.65,f2:.05,b1:-.5,b2:-.75}),
 cutW:mk({lean:-.18,sa1:-1.35,sa2:-1.0,sw:-1.5,ha1:1.2,ha2:1.7,f1:.2,f2:-.1,b1:-.55,b2:-.35,head:.15}),
 cutS:mk({lean:.42,sa1:1.75,sa2:2.0,sw:2.35,ha1:-.4,ha2:.3,sh:-.4,f1:.95,f2:.1,b1:-.75,b2:-.95,head:-.2}),
 exW:mk({lean:-.3,sa1:3.5,sa2:3.75,sw:4.5,ha1:1.7,ha2:2.1,sh:-.4,f1:1.0,f2:-.5,b1:-.3,b2:-1.2,ly:-64,head:.3}),
 exS:mk({lean:.72,sa1:.95,sa2:.8,sw:.85,ha1:-.9,ha2:-.2,sh:-.6,f1:1.1,f2:.15,b1:-.85,b2:-1.25,head:-.35}),
 bash:mk({lean:.5,sa1:-1.0,sa2:-.4,sw:1.5,ha1:1.5,ha2:1.6,sh:-.25,f1:.95,f2:.1,b1:-.8,b2:-1,head:-.15}),
 roar:mk({lean:-.16,sa1:2.95,sa2:3.1,sw:3.14,ha1:.9,ha2:1.9,sh:.2,f1:.45,f2:.05,b1:-.45,b2:-.4,head:-.35}),
 hit:mk({lean:-.42,sa1:.4,sa2:1.3,sw:1.3,ha1:.1,ha2:1.0,sh:.4,f1:.6,f2:.25,b1:-.15,b2:-.6,head:-.35}),
 block:mk({lean:.02,sa1:-.8,sa2:-.3,sw:1.9,ha1:1.0,ha2:2.0,sh:.12,f1:.55,f2:-.05,b1:-.65,b2:-.85,head:.12}),
 down:mk({lean:-.2,sa1:-.6,sa2:-.3,sw:.2,ha1:1,ha2:.6,rot:-1.45,f1:.3,f2:-.2,b1:0,b2:-.5}),
 kneel:mk({lean:.45,sa1:.7,sa2:1.0,sw:.05,ha1:.2,ha2:.5,sh:.1,f1:1.35,f2:-.1,b1:.1,b2:-1.5,head:.4}),
 // 적
 eidle:mk({lean:.16,sa1:-.2,sa2:.9,sw:1.95,ha1:.2,ha2:.7}),
 eW:mk({lean:-.28,sa1:3.3,sa2:3.7,sw:4.2,ha1:.9,ha2:1.4,f1:.55,f2:-.3,head:.2}),
 eS:mk({lean:.62,sa1:1.15,sa2:1.0,sw:1.05,ha1:-.6,ha2:-.2,f1:1,f2:.1,b1:-.8,b2:-1.1,head:-.3}),
 gidle:mk({lean:.75,head:-.5,sa1:.25,sa2:.6,ha1:.6,ha2:.85,f1:.75,f2:-.45,b1:-.05,b2:-.85}),
 gW:mk({lean:.15,head:-.5,sa1:2.7,sa2:3.6,ha1:2.4,ha2:3.3,f1:.9,f2:-.6,b1:-.2,b2:-1,ly:-16}),
 gS:mk({lean:.95,head:-.75,sa1:1.35,sa2:.9,ha1:1.6,ha2:1.2,f1:1.05,f2:0,b1:-.7,b2:-1.2}),
 cast:mk({lean:-.12,sa1:2.4,sa2:2.75,sw:3.1,ha1:2.1,ha2:2.6,head:-.3}),
 ghit:mk({lean:.1,head:-.8,sa1:1,sa2:1.6,ha1:.8,ha2:1.5,f1:.7,f2:.1,b1:0,b2:-.8})
};
let steel='#6a717c',steelD='#444a55',steelL='#828a95',GEAR={w:0,s:0,a:0};const bone='#cbbd9b',boneD='#a59574';
function skullF(s=1,col=bone,eye='#e8392f'){c.save();c.scale(s,s);
 F('M-12,-6 Q-15,-27 1,-28 Q15,-27 14,-13 L15,-7 L12,-3 L11,4 L2,5 L-2,-2Z',col);Sd('M-12,-6 Q-15,-27 1,-28 Q-8,-20 -4,-6 L-2,-2Z');
 F('M3,-16 Q8,-19 12,-15 L11,-9 L4,-9Z',INK,0);if(!SIL){c.fillStyle=eye;c.beginPath();c.arc(8.5,-12.5,1.9,0,7);c.fill()}
 F('M12,-6 L14,-6 L12.5,-2Z',INK,0);L('M4,1 V4 M7,1 V4 M10,0 V4',INK,1.2);c.restore()}
function blade(len,w,col,g){F(`M${-w},8 L${-w*.8},${len-10} L0,${len} L${w*.8},${len-10} L${w},8Z`,col);Sd(`M0,8 L0,${len} L${-w*.8},${len-10} L${-w},8Z`,'rgba(0,0,0,.42)');Sd(`M${w*.35},10 L${w*.3},${len-14} L${w*.65},${len-14} L${w*.75},10Z`,'rgba(255,240,215,.45)');F('M-2.5,-9 H2.5 V8 H-2.5Z','#3a2018');F('M-11,5 L11,5 L13,9 L-13,9Z',g);F('M-4,-13 H4 V-8 H-4Z',g)}
const SKIN={
hero:{th:29,sn:29,to:47,a1:22,a2:21,h:138,blood:'#8d1210',
 back(a,s,h){const w=GT*.004;const sx=s[0],sy=s[1],v=a.wind||0;
  c.beginPath();c.moveTo(sx-2,sy-2);c.bezierCurveTo(sx-26-v*.4,sy+16,sx-26-v+Math.sin(w)*4,sy+48,sx-36-v*1.3+Math.sin(w+1)*7,sy+88-v*.5);
  c.lineTo(sx-27-v+Math.sin(w+1.4)*5,sy+80-v*.4);c.lineTo(sx-20-v+Math.sin(w+1.8)*5,sy+93-v*.4);c.lineTo(sx-11-v*.7,sy+82);c.lineTo(h[0]+4,h[1]+12);c.lineTo(sx+8,sy+4);c.closePath();
  c.fillStyle=SIL||'#6b1416';c.fill();c.lineWidth=2.6;c.strokeStyle=SIL||INK;c.stroke();
  if(!SIL){c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=5;c.beginPath();c.moveTo(sx-8,sy+12);c.quadraticCurveTo(sx-18-v*.5,sy+44,sx-20-v,sy+80-v*.4);c.stroke()}},
 leg(x,y,k,f,far){seg(x,y,k[0],k[1],9.5,7,far?'#33373f':steelD);seg(k[0],k[1],f[0],f[1],7.5,5.5,far?'#3d424c':steel);at(k[0],k[1],0,()=>F('M-5,-7 L6,-8 L9,0 L5,7 L-5,5Z',far?'#4a505a':steelL));at(f[0],f[1],0,()=>{F('M-7,-5 L5,-6 L17,2 L17,6 L-8,6Z',far?'#33373f':steelD)})},
 torso(){F('M-16,-45 Q-21,-26 -13,-11 L13,-11 Q24,-28 15,-46 Q0,-53 -16,-45Z',steel);Sd('M-16,-45 Q-21,-26 -13,-11 L1,-11 Q-8,-28 -3,-49Z');Sd('M9,-44 Q17,-28 10,-16 L12,-14 Q21,-28 13,-44Z','rgba(255,228,185,.5)');L('M-14,-24 Q2,-17 18,-26 M4,-49 Q8,-30 3,-12','#23262c',1.6);if(GEAR.a)L('M-15,-43 Q0,-50 14,-44 M-13,-19 L16,-20','#c9a23f',2.2);
  F('M-14,-14 L14,-14 L19,15 L10,11 L6,24 L-2,13 L-9,22 L-17,12Z','#8a1b1b');Sd('M-14,-14 L0,-14 L-3,13 L-9,22 L-17,12Z');F('M4,-7 L9,0 L4,7 L-1,0Z','#5b1512',1.2);L('M-3,-6 L10,5 M9,-7 L-2,6 M-4,0 L11,-1','#cbbd9b',1.3);F('M-15,-17 H15 V-10 H-15Z','#4b2c1c');F('M1,-18 H9 V-9 H1Z','#b08a3e')},
 head(){const w=Math.sin(GT*.005)*3;F(`M0,-30 Q-10,-46 -26,-40 L-20,-36 Q-34,-34 -38,${-22+w} L-28,-25 Q-32,-16 -34,${-8+w} Q-18,-14 -11,-24Z`,'#a3201c');Sd(`M-11,-24 Q-22,-26 -38,${-22+w} L-28,-25 Q-32,-16 -34,${-8+w} Q-18,-14 -11,-24Z`);
  F('M-11,0 L-13,-17 Q-11,-32 2,-32 Q15,-31 15,-15 L16,-3 L8,5 L-6,3Z',steel);Sd('M-11,0 L-13,-17 Q-11,-32 2,-32 Q-6,-24 -4,-10 L-3,4Z');Sd('M9,-29 Q13,-24 13,-17 L11,-17 Q11,-24 6,-29Z','rgba(255,228,185,.6)');
  F('M1,-19 L16,-18 L16,-13 L1,-14Z',INK,0);F('M8,-13 L11,-13 L10,3 L8,3Z',INK,0);L('M2,-32 Q5,-26 5,-19','#23262c',2);if(!SIL){c.fillStyle='#ffb765';c.fillRect(8,-17,4,1.8)}},
 off(s,e,h,p){seg(s[0],s[1],e[0],e[1],7,6,steelD);seg(e[0],e[1],h[0],h[1],6.5,5,steel);at(h[0]+2,h[1],-p.sh,()=>{F('M-15,-35 Q3,-42 19,-34 Q22,2 4,38 Q-16,6 -15,-35Z','#3a2523',3);F('M-11,-31 Q3,-37 15,-30 Q17,1 4,30 Q-12,4 -11,-31Z',['#5d4630','#7e1c1b','#23304a'][GEAR.s],1.6);Sd('M-11,-31 Q-4,-34 0,-34 L1,24 Q-12,4 -11,-31Z');F('M1,-35 L6,-35 L6,28 L4,31 L1,27Z',steel,1.4);F('M-12,-12 L17,-12 L17,-6 L-12,-6Z',steel,1.4);F('M-3,-16 L10,-16 L12,-9 L10,-2 L-3,-2 L-5,-9Z','#9aa2ac',2);Sd('M-3,-16 L3,-16 L3,-2 L-3,-2 L-5,-9Z');if(GEAR.s===2){F('M-15,-35 L-19,-46 L-7,-38Z M19,-34 L24,-45 L11,-38Z','#c9a23f',2);F('M4,-14 l5,5 l-5,5 l-5,-5Z','#e8392f',1.2)}L('M-7,2 L0,12 M10,-28 L14,-20 M8,4 L12,9','#d8c9a5',1.1)})},
 arm(s,e,h,p){at(h[0],h[1],-p.sw,()=>{blade([74,86,96][GEAR.w],[4.6,5.8,7.4][GEAR.w],['#8f8a82','#c3cbd4','#a9b4c4'][GEAR.w],['#5a4632','#8d6b32','#c9a23f'][GEAR.w]);if(GEAR.w===2)L('M0,16 V78','#e8392f',1.8)});seg(s[0],s[1],e[0],e[1],7.5,6,steelD);seg(e[0],e[1],h[0],h[1],7,5.5,steel);at(h[0],h[1],-p.sa2,()=>F('M-6,-4 L6,-4 L6,6 L-5,6Z','#30333a'));at(s[0],s[1],-p.sa1*.6,()=>{F('M-12,-7 Q-1,-17 12,-7 L11,8 L-11,8Z',steelL);Sd('M-12,-7 Q-6,-13 -1,-13 L-2,8 L-11,8Z');L('M-11,1 H11',GEAR.a?'#c9a23f':'#23262c',1.8);if(GEAR.a===2){F('M-9,-10 L-14,-25 L-2,-14Z',steelL);F('M1,-15 L6,-28 L10,-10Z',steelL)}})}},
skel:{th:27,sn:28,to:44,a1:22,a2:21,h:128,blood:'#cbbd9b',
 leg(x,y,k,f,far){const q=far?boneD:bone;seg(x,y,k[0],k[1],4,3.2,q);seg(k[0],k[1],f[0],f[1],3.4,2.6,q);at(k[0],k[1],0,()=>F('M-4,-4 L4,-5 L5,3 L-4,4Z',q));at(f[0],f[1],0,()=>F('M-4,-3 L4,-3 L13,3 L13,5 L-5,5Z',q))},
 torso(){L('M0,0 Q-5,-20 0,-44',INK,9);L('M0,0 Q-5,-20 0,-44',boneD,4.6);F('M-9,-6 Q0,-11 10,-6 L7,5 L0,1 L-7,5Z',bone);
  for(let i=0;i<4;i++){const y=-39+i*6.5,w=15-i*1.7;L(`M-3,${y} Q${-w-4},${y+1} ${-w+3},${y+6} M-1,${y} Q${w+6},${y-2} ${w},${y+6} Q${w-5},${y+8} 5,${y+6}`,INK,5.2);L(`M-3,${y} Q${-w-4},${y+1} ${-w+3},${y+6} M-1,${y} Q${w+6},${y-2} ${w},${y+6} Q${w-5},${y+8} 5,${y+6}`,i%2?boneD:bone,2.7)}
  F('M-10,-7 L11,-7 L14,17 L8,12 L4,23 L-2,11 L-8,19 L-13,9Z','#3f3430');Sd('M-10,-7 L0,-7 L-2,11 L-8,19 L-13,9Z')},
 head(){F('M-13,-12 Q-14,-33 2,-33 Q17,-32 17,-17 L-13,-14Z','#5b4030',0);skullF(1.02);F('M-15,-15 Q-15,-35 2,-35 Q18,-34 19,-19 L-15,-14Z','#64503f');Sd('M-15,-15 Q-15,-35 2,-35 Q-7,-27 -6,-15Z');L('M-14,-16 L18,-20','#2a1b14',2)},
 off(s,e,h){seg(s[0],s[1],e[0],e[1],3.4,3,boneD);seg(e[0],e[1],h[0],h[1],3,2.4,boneD);at(h[0],h[1],0,()=>{L('M0,0 L5,5 M0,0 L2,7 M0,0 L-2,6',INK,4);L('M0,0 L5,5 M0,0 L2,7 M0,0 L-2,6',boneD,2)})},
 arm(s,e,h,p){at(h[0],h[1],-p.sw,()=>{F('M-4,6 L-6,46 Q-4,60 7,66 L6,40 L4,6Z','#8a6a4e');Sd('M-4,6 L-6,46 L0,50 L0,6Z');L('M6,20 L2,24 M7,42 L2,44',INK,2);F('M-8,4 H8 V8 H-8Z','#4c3a2c');F('M-2,-8 H2 V5 H-2Z','#2e1c14')});seg(s[0],s[1],e[0],e[1],3.8,3.2,bone);seg(e[0],e[1],h[0],h[1],3.4,2.8,bone);at(s[0],s[1],0,()=>F('M-9,-6 Q0,-13 9,-5 L7,5 L-8,5Z','#5a4636'))}},
cult:{th:26,sn:26,to:46,a1:21,a2:20,h:130,blood:'#8d1210',robe:1,
 leg(){},
 torso(a){const w=Math.sin(GT*.003+a.x)*3;F(`M-13,-46 Q-22,-10 -25,${a.hy-3} L-14,${a.hy-7} L-8,${a.hy} L2,${a.hy-6} L10,${a.hy} L${23+w},${a.hy-4} Q18,-14 13,-46Z`,'#3c2f4a');Sd(`M-13,-46 Q-22,-10 -25,${a.hy-3} L-14,${a.hy-7} L-8,${a.hy} Q-9,-10 -2,-46Z`);L(`M5,-10 Q6,20 9,${a.hy-10}`,'#1a1322',2.4);F('M-15,-12 L15,-12 L15,-6 L-15,-6Z','#b08a3e',1.8);F(`M6,-6 L10,-6 L${12+w*.5},22 L7,20Z`,'#8f6d2c',1.4)},
 head(){F('M-14,6 Q-24,-22 -6,-36 Q4,-44 9,-34 Q21,-24 18,2 L6,9Z','#4c3b5e');Sd('M-14,6 Q-24,-22 -6,-36 Q-8,-18 -2,8Z');F('M2,3 Q-3,-20 9,-27 Q18,-20 16,0Z','#08050a',1.4);if(!SIL){const g=.7+.3*Math.sin(GT*.006);c.fillStyle=`rgba(190,150,255,${g})`;c.beginPath();c.ellipse(7,-12,2.2,1.5,.3,0,7);c.ellipse(13,-12,1.8,1.4,-.3,0,7);c.fill()}},
 off(s,e,h){seg(s[0],s[1],e[0],e[1],7,8,'#32273f');seg(e[0],e[1],h[0],h[1],8,8,'#3c2f4a');at(h[0],h[1],0,()=>{F('M-2,-3 L8,-6 L9,4 L0,5Z','#9c8f7c');F('M-3,-18 L13,-21 L15,-4 L0,-2Z','#5a1b1b');L('M1,-14 L10,-16 M2,-10 L11,-12',bone,1.2)})},
 arm(s,e,h,p){at(h[0],h[1],-p.sw,()=>{L('M0,-46 L0,38',INK,7);L('M0,-46 L0,38','#5a3f2b',3.6);at(0,46,PI,()=>skullF(.62,'#bcae8c','#be96ff'));});seg(s[0],s[1],e[0],e[1],7.5,8,'#4c3b5e');seg(e[0],e[1],h[0],h[1],8,9,'#4c3b5e');at(h[0],h[1],0,()=>F('M-4,-4 L4,-4 L5,4 L-4,4Z','#9c8f7c'))}},
ghoul:{th:28,sn:28,to:46,a1:28,a2:30,h:104,blood:'#5b1210',
 leg(x,y,k,f,far){const q=far?'#59604c':'#7d8468';seg(x,y,k[0],k[1],8,5.5,q);seg(k[0],k[1],f[0],f[1],5.5,3.6,q);at(f[0],f[1],0,()=>{F('M-5,-3 L4,-4 L16,3 L10,5 L-6,5Z',q)})},
 torso(){F('M-11,-46 Q-24,-26 -11,2 L10,3 Q12,-10 17,-26 Q19,-42 12,-48Z','#7d8468');Sd('M-11,-46 Q-24,-26 -11,2 L-2,2 Q-10,-22 -2,-47Z');L('M2,-38 Q12,-37 15,-31 M1,-31 Q11,-30 14,-24 M0,-24 Q9,-23 12,-17','#3b3f30',2);L('M-15,-38 l-5,-3 M-18,-29 l-5,-2 M-17,-19 l-5,0 M-14,-9 l-5,2',INK,5);L('M-15,-38 l-5,-3 M-18,-29 l-5,-2 M-17,-19 l-5,0 M-14,-9 l-5,2',bone,2.4);F('M-12,-3 L12,-2 L12,15 L5,10 L0,18 L-6,9 L-13,13Z','#4a2f28')},
 head(){F('M-9,2 Q-17,-18 -3,-26 Q11,-30 17,-17 L22,-10 L18,-6 L8,-3Z','#8a9173');Sd('M-9,2 Q-17,-18 -3,-26 Q-8,-14 0,-1Z');F('M4,-4 L20,-7 L19,5 L8,8 L2,3Z','#3d0d0d');L('M7,-3 L8,1 L10,-4 L12,1 L14,-5 L16,0 L18,-5 M9,6 L11,2 L13,5 L15,2 L17,4',bone,1.7);F('M7,-17 L15,-15 L13,-11 L7,-12Z',INK,0);if(!SIL){c.fillStyle='#ffe27a';c.beginPath();c.arc(11,-14,1.7,0,7);c.fill()}F('M-10,-14 L-20,-24 L-7,-22Z','#8a9173')},
 off(s,e,h,p){seg(s[0],s[1],e[0],e[1],6,4.6,'#59604c');seg(e[0],e[1],h[0],h[1],4.8,3.6,'#59604c');at(h[0],h[1],-p.ha2,()=>claw('#59604c'))},
 arm(s,e,h,p){seg(s[0],s[1],e[0],e[1],7.5,5.2,'#8a9173');seg(e[0],e[1],h[0],h[1],5.5,4,'#7d8468');at(h[0],h[1],-p.sa2,()=>claw('#8a9173'))}},
keeper:{th:32,sn:31,to:56,a1:27,a2:26,h:156,blood:'#8d1210',
 leg(x,y,k,f,far){const q=far?'#2c2723':'#40382f';seg(x,y,k[0],k[1],13,10,q);seg(k[0],k[1],f[0],f[1],10,8,q);at(f[0],f[1],0,()=>F('M-10,-9 L8,-9 L20,0 L20,6 L-11,6Z','#241914'))},
 torso(){F('M-22,-52 Q-34,-24 -24,2 L24,2 Q34,-28 20,-55 Q0,-64 -22,-52Z','#5d5142');Sd('M-22,-52 Q-34,-24 -24,2 L-3,2 Q-14,-28 -5,-60Z');F('M-25,-2 L25,-2 L31,38 L19,32 L10,42 L0,31 L-12,40 L-30,32Z','#4b4034');Sd('M-25,-2 L-3,-2 L0,31 L-12,40 L-30,32Z');L('M-18,-46 L16,-4 M14,-50 L-14,-6',INK,7);L('M-18,-46 L16,-4 M14,-50 L-14,-6','#8a7f6d',3);F('M-27,-7 H27 V2 H-27Z','#2c1a12');F('M-5,-9 H8 V4 H-5Z','#9a7a3a')},
 head(){F('M-15,4 Q-18,-30 1,-34 Q20,-32 19,-6 L15,7 L-4,9Z','#8f7d5f');Sd('M-15,4 Q-18,-30 1,-34 Q-7,-18 -4,9Z');F('M3,-18 l8,-1 l0,8 l-8,0Z',INK,0);L('M4,-1 L15,-2 M6,-4 V3 M9,-4 V2 M12,-5 V1',INK,1.7);L('M5,-32 L2,-20 L6,-10',INK,1.5);if(!SIL){c.fillStyle='#e8392f';c.beginPath();c.arc(8,-14.5,2,0,7);c.fill()}F('M-17,2 L18,5 L17,10 L-16,9Z','#6d5a3f')},
 off(s,e,h){seg(s[0],s[1],e[0],e[1],10,9,'#4b4034');seg(e[0],e[1],h[0],h[1],9,7,'#6d604e');at(h[0],h[1],0,()=>{F('M-7,-5 L7,-5 L7,7 L-6,7Z','#7d6a54');L('M0,7 V14','#111',2);F('M-7,14 L7,14 L9,34 L-9,34Z','#2c2723');Sd('M-4,17 L4,17 L6,31 L-6,31Z','#ffb14d')});},
 arm(s,e,h,p){at(h[0],h[1],-p.sw,()=>{L('M0,-30 L0,56',INK,9);L('M0,-30 L0,56','#6a4a30',5);F('M-15,52 L15,52 L17,84 Q0,104 -17,84Z','#7a7f86',3);Sd('M-15,52 L0,52 L0,95 Q-10,93 -17,84Z');L('M-12,84 Q0,98 12,85','#d8d2c4',1.6);F('M8,60 L15,62 L16,80 L10,88Z','#6b1512',0)});seg(s[0],s[1],e[0],e[1],11,9,'#5d5142');seg(e[0],e[1],h[0],h[1],9.5,7.5,'#7d6a54');at(s[0],s[1],0,()=>{F('M-16,-8 Q0,-23 16,-7 L13,10 L-14,10Z','#73777d');L('M-13,2 H14','#2c2c2c',2);F('M0,-16 L4,-28 L7,-14Z',bone)})}},
king:{th:36,sn:36,to:58,a1:31,a2:30,h:182,blood:'#cbbd9b',robe:1,
 back(a,s){const w=Math.sin(GT*.002)*5;poly([s[0]-14,s[1]-4,s[0]-40,s[1]+40,s[0]-56+w,-6,s[0]-42+w,-14,s[0]-34,-2,s[0]-10,-10,s[0]+16,s[1]+10],'#4a1016',3)},
 leg(){},
 torso(a){F(`M-15,-6 Q-26,30 -32,${a.hy-3} L-18,${a.hy-9} L-8,${a.hy} L4,${a.hy-8} L14,${a.hy} L30,${a.hy-5} Q22,26 16,-6Z`,'#2e161b');Sd(`M-15,-6 Q-26,30 -32,${a.hy-3} L-18,${a.hy-9} L-8,${a.hy} Q-8,20 -2,-6Z`);
  if(!SIL){const g=c.createRadialGradient(2,-32,2,2,-32,24),k=.7+.3*Math.sin(GT*.005);g.addColorStop(0,`rgba(255,70,40,${k})`);g.addColorStop(1,'rgba(120,0,0,0)');c.fillStyle=g;c.fillRect(-26,-60,52,56)}
  L('M0,0 Q-6,-26 0,-58',INK,11);L('M0,0 Q-6,-26 0,-58',boneD,6);for(let i=0;i<5;i++){const y=-52+i*8,w=22-i*2,d=`M-3,${y} Q${-w-5},${y+1} ${-w+4},${y+8} M-1,${y} Q${w+7},${y-3} ${w},${y+8} Q${w-6},${y+10} 7,${y+7}`;L(d,INK,7);L(d,i%2?boneD:bone,3.8)}
  F('M-20,-9 L20,-9 L18,2 L-19,2Z','#8d6b32');F('M-4,-11 L7,-11 L9,5 L1,11 L-6,5Z',bone)},
 head(){skullF(1.32,'#d6c8a5','#ff5a35');F('M-17,-29 L-22,-52 L-11,-41 L-5,-60 L3,-42 L14,-57 L14,-40 L24,-47 L20,-26 Q0,-33 -17,-29Z','#a67f35',2.8);Sd('M-17,-29 L-22,-52 L-11,-41 L-5,-60 L-1,-32Z');F('M2,-39 l4,4 l-4,4 l-4,-4Z','#b3211c',1.2);F('M4,5 L16,4 L15,16 L7,18Z',boneD);L('M7,7 V11 M11,6 V11',INK,1.4)},
 off(s,e,h){seg(s[0],s[1],e[0],e[1],5.5,4.8,boneD);seg(e[0],e[1],h[0],h[1],4.8,4,boneD);at(h[0],h[1],0,()=>claw(boneD,1.15))},
 arm(s,e,h,p){at(h[0],h[1],-p.sw,()=>{L('M0,-52 L0,74',INK,9);L('M0,-52 L0,74','#4b3527',5);F('M-4,66 Q34,62 60,26 Q58,74 4,86 L-6,82Z','#9ba0a4',3);Sd('M4,74 Q40,70 60,26 Q58,74 4,86Z','rgba(0,0,0,.35)');L('M4,68 Q34,62 56,34','#e8dfcd',1.6)});seg(s[0],s[1],e[0],e[1],6,5.2,bone);seg(e[0],e[1],h[0],h[1],5.2,4.4,bone);at(s[0],s[1],0,()=>{F('M-20,-6 Q-4,-24 18,-8 L20,8 L6,4 L-6,12 L-20,8Z','#5e141a',2.8);F('M-10,-12 L-14,-28 L-2,-16Z',bone);F('M4,-15 L6,-31 L13,-12Z',bone)})}}
};
function claw(q,s=1){c.save();c.scale(s,s);F('M-5,-3 L5,-3 L6,7 L-5,7Z',q);for(const x of[-4,0,4])F(`M${x-2},5 L${x+2},5 L${x*1.6+3},20Z`,bone,1.6);c.restore()}
function drawActor(a){let spr;if(a.k==='hero'){spr=a.spr?IMG[a.spr]:null;if(!imgOk(spr)){spr=IMG[heroIdleKey()];if(!imgOk(spr))spr=IMG['hero_w'+GEAR.w]}}else spr=IMG[a.k];if(imgOk(spr)){drawSpriteActor(a,spr);return}if(SKIN[a.k].custom){c.save();c.translate(a.x+a.dx,a.y||0);if(!SIL){c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(0,5,50*a.s,8*a.s,0,0,7);c.fill()}c.globalAlpha=a.al??1;c.scale(a.face*a.s*(a.sq||1),a.s/(a.sq||1));SKIN[a.k].custom(a);c.restore();return}const p=a.p,k=SKIN[a.k],br=Math.sin(GT*.0024+a.seed)*(a.dead?0:1);c.save();c.translate(a.x+a.dx,a.y||0);
 if(!SIL){c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(0,4,34*a.s,7*a.s,0,0,7);c.fill()}
 c.scale(a.face*a.s*(a.sq||1),a.s/(a.sq||1));if(p.rot){c.translate(-8,-8);c.rotate(p.rot);c.translate(8,8)}c.globalAlpha=a.al??1;
 const L1=k.th,L2=k.sn,fk=pt(0,0,p.f1,L1),ff=pt(...fk,p.f2,L2),bk=pt(0,0,p.b1,L1),bf=pt(...bk,p.b2,L2);
 const drop=Math.max(ff[1],bf[1])+4,hy=-(drop)+(-p.ly?0:br*.8)+p.ly;a.hy=drop-br*.8;const off=q=>[q[0],q[1]+hy],hip=[0,hy];
 const ln=p.lean+br*.018,s=[Math.sin(ln)*k.to,hy-Math.cos(ln)*k.to];
 k.back?.(a,s,hip);k.leg(0,hy,off(bk),off(bf),true);k.leg(3,hy,off(fk),off(ff),false);
 at(0,hy,ln,()=>k.torso(a));at(s[0]+1,s[1]-1,ln*.4+p.head,()=>k.head(a));
 const tr=a.k==='hero'&&!a.dead?Math.sin(GT*.047)*.016+Math.sin(GT*.071)*.012:0;const he=pt(s[0]+6,s[1]+8,p.ha1+br*.03+tr,k.a1),hh=pt(...he,p.ha2+tr*2.4,k.a2),se=pt(s[0]-5,s[1]+8,p.sa1-br*.03,k.a1),sh=pt(...se,p.sa2,k.a2);
 k.off([s[0]+6,s[1]+8],he,hh,p,a);k.arm([s[0]-5,s[1]+8],se,sh,p,a);c.restore()}
// ---------- 도형-배경 융합: 배경을 뒤로 밀고 지평 안개를 얹는다 ----------
let AMB={c:'#000000',a:0};
function pushBack(k,r){const T=r.y0,H=r.h,W=r.w,L=r.x0;
 // 1) 벽(상단)을 잿빛 매트 스크림으로 뒤로 밀어냄
 const g=c.createLinearGradient(0,T,0,T+H);
 if(k==='crypt'){g.addColorStop(0,'rgba(8,9,13,.56)');g.addColorStop(.42,'rgba(9,11,16,.32)');g.addColorStop(.66,'rgba(7,8,12,.12)');g.addColorStop(1,'rgba(0,0,0,0)')}
 else if(k==='mine'){g.addColorStop(0,'rgba(14,8,8,.56)');g.addColorStop(.42,'rgba(18,10,9,.32)');g.addColorStop(.66,'rgba(12,6,6,.12)');g.addColorStop(1,'rgba(0,0,0,0)')}
 else if(k==='port'){g.addColorStop(0,'rgba(8,14,20,.56)');g.addColorStop(.42,'rgba(10,18,24,.30)');g.addColorStop(.66,'rgba(8,14,18,.12)');g.addColorStop(1,'rgba(0,0,0,0)')}
 else if(k==='town'){g.addColorStop(0,'rgba(10,10,18,.40)');g.addColorStop(.5,'rgba(10,10,16,.20)');g.addColorStop(.8,'rgba(8,8,12,.06)');g.addColorStop(1,'rgba(0,0,0,0)')}
 else{g.addColorStop(0,'rgba(10,6,10,.46)');g.addColorStop(.5,'rgba(10,7,12,.20)');g.addColorStop(1,'rgba(0,0,0,0)')}
 c.fillStyle=g;c.fillRect(L,T,W,H);
 // 2) 지평 안개 띠 + 바닥 앞쪽 가라앉히기 (바닥선은 배경별 고정 비율)
 const fv=k==='crypt'?.63:k==='mine'?.655:k==='port'?.66:k==='town'?.84:.80;
 const hy=T+H*fv;
 if(k!=='town'&&k!=='title'){
  const mc=k==='mine'?'98,52,38':k==='port'?'108,146,166':k==='d6'?'120,54,60':k==='d5'?'94,102,114':'74,94,118';
  const mg=c.createLinearGradient(0,hy-34,0,hy+40);
  mg.addColorStop(0,`rgba(${mc},0)`);mg.addColorStop(.5,`rgba(${mc},.20)`);mg.addColorStop(1,`rgba(${mc},0)`);
  c.fillStyle=mg;c.fillRect(L,hy-34,W,74);
 }
 const fg=c.createLinearGradient(0,hy+6,0,T+H);
 fg.addColorStop(0,'rgba(5,4,6,0)');fg.addColorStop(1,k==='town'?'rgba(5,4,7,.34)':'rgba(5,4,6,.46)');
 c.fillStyle=fg;c.fillRect(L,hy+6,W,Math.max(1,T+H-hy-6));
 // 3) 좌우 가장자리 비네트 (캐릭터 쪽 시선 집중)
 const vw=W*.15;
 const vl=c.createLinearGradient(L,0,L+vw,0);vl.addColorStop(0,'rgba(6,5,8,.44)');vl.addColorStop(1,'rgba(6,5,8,0)');c.fillStyle=vl;c.fillRect(L,T,vw,H);
 const vr=c.createLinearGradient(L+W,0,L+W-vw,0);vr.addColorStop(0,'rgba(6,5,8,.44)');vr.addColorStop(1,'rgba(6,5,8,0)');c.fillStyle=vr;c.fillRect(L+W-vw,T,vw,H);
}
// ---------- 배경
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
const TW=320,TS=2;let tiles={};
function makeTile(v){const t=document.createElement('canvas');t.width=TW*TS;t.height=600*TS;const o=c;c=t.getContext('2d');c.scale(TS,TS);c.translate(0,440);if(v>1){mineTile(v===3);c=o;return t}const r=rng(77+v*13);const king=v===1;
 c.fillStyle=king?'#2a1216':'#251a1e';c.fillRect(0,-440,TW,420);
 for(let y=-440,row=0;y<-24;y+=22,row++){for(let x=row%2?-20:0;x<TW;x+=40){const q=r()*12|0;c.fillStyle=king?`rgb(${46+q},${20+q*.6},${24+q*.6})`:`rgb(${42+q},${31+q},${35+q})`;c.beginPath();c.roundRect(x+1.5,y+1.5,37,19,3);c.fill();if(r()<.3){c.strokeStyle='#0a0506';c.lineWidth=1.2;c.beginPath();const a=x+8+r()*20;c.moveTo(a,y+2);c.lineTo(a+r()*8-4,y+10);c.lineTo(a+r()*12-6,y+20);c.stroke()}}}
 // 납골 아치
 const arch=x=>{F(`M${x-56},-24 L${x-56},-150 Q${x-54},-214 ${x},-228 Q${x+54},-214 ${x+56},-150 L${x+56},-24Z`,king?'#4d2628':'#54454a',3.4);F(`M${x-43},-24 L${x-43},-148 Q${x-42},-200 ${x},-211 Q${x+42},-200 ${x+43},-148 L${x+43},-24Z`,'#0c0708',3);
  for(let i=0;i<7;i++){const a=-PI+i*PI/6;L(`M${x+Math.cos(a)*44},${-150+Math.sin(a)*60} L${x+Math.cos(a)*56},${-150+Math.sin(a)*74}`,INK,2)}
  if(king){c.fillStyle='rgba(150,20,15,.28)';c.fillRect(x-42,-150,84,126);F(`M${x-22},-24 L${x-24},-120 L${x-14},-146 L${x},-128 L${x+14},-146 L${x+24},-120 L${x+22},-24Z`,'#3a1a1c')}
  else for(let y=-40,j=0;y>-190;y-=17,j++)for(let i=0;i<5;i++){const sx=x-33+i*16+(j%2?4:0);if(sx>x+36||(y<-160&&Math.abs(sx-x)>22)||r()<.13)continue;const g=.32+r()*.3;c.save();c.translate(sx,y);c.scale(r()<.5?-.56:.56,.56);c.globalAlpha=g;skullF(1,'#b9a988','#000');c.restore()}};
 arch(80);if(!king)arch(240);else{arch(240)}
 const pil=x=>{F(`M${x-17},-24 L${x-14},-400 L${x+14},-400 L${x+17},-24Z`,king?'#5a2b2c':'#5e4f52',3.2);Sd(`M${x-17},-24 L${x-14},-400 L${x-3},-400 L${x-4},-24Z`);F(`M${x-23},-22 L${x-20},-42 L${x+20},-42 L${x+23},-22Z`,king?'#6b3331':'#6c5c5d',3);L(`M${x-14},-110 L${x+15},-106 M${x-15},-240 L${x+14},-244 M${x+2},-106 l5,30 l-4,12`,INK,1.8)};
 pil(160);pil(0);pil(TW);
 F('M151,-150 L169,-150 L165,-132 L155,-132Z','#2b2422',2.6);
 // 바닥
 const g=c.createLinearGradient(0,-24,0,160);g.addColorStop(0,king?'#3a1b1c':'#3b2d2f');g.addColorStop(1,'#0c0607');c.fillStyle=g;c.fillRect(0,-24,TW,190);
 c.strokeStyle=INK;for(const[y,w]of[[-24,3.4],[-10,1.6],[10,2],[38,2.4],[80,3]]){c.lineWidth=w;c.beginPath();c.moveTo(0,y);c.lineTo(TW,y);c.stroke()}
 c.lineWidth=1.8;let yy=[-24,-10,10,38,80,150];for(let i=0;i<5;i++)for(let x=(i%2?32:0);x<TW;x+=64){c.beginPath();c.moveTo(x+6,yy[i]);c.lineTo(x-2,yy[i+1]);c.stroke()}
 for(let i=0;i<14;i++){c.fillStyle='rgba(150,130,110,.25)';c.beginPath();c.ellipse(r()*TW,-16+r()*70,1.5+r()*3,1+r()*1.4,0,0,7);c.fill()}
 c=o;return t}
function flame(x,y,s=1){if(SIL)return;c.save();c.translate(x,y);c.scale(s,s);const f=(q,a)=>Math.sin(GT*.011*q+x)*a;
 // 아주 옅은 온기(배경과 섞임) — 발광 효과 아님
 c.fillStyle='rgba(150,60,25,.10)';c.beginPath();c.ellipse(0,-15,13,24,0,0,7);c.fill();
 const fl=(w,h,ox,tipOff,col,ink)=>{const tipx=ox+f(1.7,3.2)+tipOff,tipy=-h+f(2.1,2.2);
  c.beginPath();c.moveTo(-w,1.5);c.bezierCurveTo(-w*1.18,-h*.30,-w*.55+ox*.4,-h*.64,tipx,tipy);c.bezierCurveTo(w*.55+ox*.5,-h*.68,w*1.28,-h*.34,w,1.5);c.quadraticCurveTo(w*.45,6.2,0,4.4);c.quadraticCurveTo(-w*.5,6.2,-w,1.5);c.closePath();
  c.fillStyle=col;c.fill();if(ink){c.lineWidth=ink;c.strokeStyle=INK;c.lineJoin='round';c.stroke()}};
 fl(11.5,36,0,-1,'#0a0506',5.2);
 fl(8.8,31,0,-.5,'#b3211c',0);
 fl(6.2,22.5,1,-.4,'#e08a2c',0);
 fl(3.4,13,1.6,-.2,'#ffe3a0',0);
 // 불티(뾰족한 판화 조각)
 for(let k=0;k<2;k++){const ph=(GT*.0016+k*.47)%1,tx=f(2.3+k,5.5)-6+k*12,ty=-20-ph*22;c.save();c.translate(tx,ty);c.rotate(f(1.9+k*.7,1.2));c.globalAlpha=Math.min(1,(1-ph)*1.6);c.beginPath();c.moveTo(0,-2.6);c.lineTo(1.3,0);c.lineTo(0,2.2);c.lineTo(-1.3,0);c.closePath();c.fillStyle=k?'#ffcf6a':'#e06a2a';c.fill();c.restore()}
 c.globalAlpha=1;c.restore()}
function props(k,x,done){if(['cart','cage','vein'].includes(k))return mineProps(k,x,done);if(drawPropImg(k,x,done))return;c.save();c.translate(x,0);
 if(k==='chest'){F('M-30,4 L-28,-26 L28,-26 L30,4Z','#5a3520',3);Sd('M-30,4 L-28,-26 L-6,-26 L-6,4Z');if(done){F('M-28,-26 L-33,-54 Q0,-64 33,-54 L28,-26Z','#40240f',3);F('M-24,-26 L24,-26 L20,-31 L-20,-31Z','#0a0506')}else{F('M-30,-26 Q-28,-46 0,-47 Q28,-46 30,-26Z','#6b4128',3)}L('M-17,3 V-26 M17,3 V-26','#8d8f92',5);F('M-6,-32 H6 V-18 H-6Z','#b08a3e')}
 if(k==='camp'){L('M-24,2 L18,-8 M24,2 L-18,-8',INK,12);L('M-24,2 L18,-8 M24,2 L-18,-8','#5a3a24',7);flame(0,-6,done?.6:1.5)}
 if(k==='altar'){F('M-34,4 L-26,-10 L-26,-40 L26,-40 L26,-10 L34,4Z','#5d5054',3);Sd('M-34,4 L-26,-10 L-26,-40 L-6,-40 L-6,4Z');F('M-34,-40 H34 V-50 H-34Z','#75666a',3);F('M-9,-50 L-13,-104 L0,-122 L13,-104 L9,-50Z','#847477',3);Sd('M-9,-50 L-13,-104 L0,-122 L0,-50Z');F('M0,-100 l6,9 l-6,9 l-6,-9Z',done?'#2a1d20':'#c42a22',2);if(!done){flame(-24,-52,.35);flame(24,-52,.35)}}
 c.restore()}
// ---------- 월드맵 (양피지)
const DUN=[{x:.355,y:.775,n:'잊힌 납골당',k:'crypt'},{x:.385,y:.30,n:'썩은 숲',k:'wood'},{x:.25,y:.58,n:'붉은 광산',k:'mine'},{x:.16,y:.345,n:'가라앉은 항구',k:'port'},{x:.875,y:.175,n:'검은 성',k:'castle'},{x:.575,y:.36,n:'재의 종탑',k:'d5'},{x:.775,y:.665,n:'피의 회랑',k:'d6'}];
// 던전 진행 순서 ①→⑤: 납골당(0) → 광산(2) → 항구(3) → 썩은 숲(1) → 검은 성(4)
const DSTEP=[1,4,2,3,7,5,6];
function worldMapOld(W,H,lock,won){const r=rng(4242);c.save();const g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.68);g.addColorStop(0,'#d6c49c');g.addColorStop(.65,'#b99f72');g.addColorStop(1,'#43281c');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let i=0;i<90;i++){c.fillStyle=`rgba(70,35,15,${r()*.09})`;c.beginPath();c.ellipse(r()*W,r()*H,r()*46,r()*28,r()*3,0,7);c.fill()}
 const X=x=>x*W,Y=y=>y*H,s=Math.min(1.5,Math.max(.8,Math.min(W/390,H/480)));
 // 바다
 c.beginPath();c.moveTo(W,Y(.28));c.bezierCurveTo(X(.86),Y(.32),X(.95),Y(.42),X(.87),Y(.47));c.bezierCurveTo(X(.8),Y(.53),X(.98),Y(.56),W,Y(.62));c.closePath();c.fillStyle='#5a4a3e';c.fill();c.lineWidth=3;c.strokeStyle='#2a1614';c.stroke();
 for(let i=1;i<5;i++){c.lineWidth=1;c.strokeStyle='rgba(225,205,165,.5)';c.beginPath();c.moveTo(W-i*4-20,Y(.34+i*.05));c.quadraticCurveTo(W-12,Y(.33+i*.05),W,Y(.34+i*.05));c.stroke()}
 // 강
 c.beginPath();c.moveTo(X(.45),Y(.2));c.bezierCurveTo(X(.35),Y(.36),X(.62),Y(.42),X(.5),Y(.54));c.bezierCurveTo(X(.42),Y(.64),X(.44),Y(.76),X(.36),H);c.lineWidth=9*s;c.strokeStyle='#2a1614';c.stroke();c.lineWidth=5*s;c.strokeStyle='#8d7a5e';c.stroke();
 const near=(x,y,d)=>DUN.some(q=>Math.hypot(X(q.x)-x,Y(q.y)-y)<d*s)||Math.hypot(X(.5)-x,Y(.88)-y)<46*s;
 const mt=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);F('M-26,10 L-9,-24 L-3,-16 L6,-36 L30,10Z','#a58c65',2.4);Sd('M6,-36 L30,10 L10,10 L12,-4 L4,-12Z','#3a221b');L('M-9,-24 L-12,-6 M-18,2 l3,-8 M-3,-16 l0,14','#3a221b',1.4);c.restore()};
 const tr=(x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);L('M0,8 L0,-14 M0,-3 L-8,-12 M0,-7 L7,-16 M-4,-8 L-9,-7 M4,-12 L9,-10','#2a1614',2.2);c.restore()};
 const M=[];for(let i=0;i<60;i++){const x=r()*W,y=Y(.05+r()*.36);if(!near(x,y,54)&&x<W*.86&&Math.abs(x-X(.46))>22)M.push([x,y])}M.sort((a,b)=>a[1]-b[1]).forEach(m=>mt(...m,s*(.55+r()*.4)));
 for(let i=0;i<110;i++){const x=X(.52+r()*.48),y=Y(.6+r()*.38);if(!near(x,y,46)&&x>X(.58))tr(x,y,s*(.6+r()*.5))}for(let i=0;i<22;i++){const x=X(r()*.42),y=Y(.72+r()*.26);if(!near(x,y,46))tr(x,y,s*(.5+r()*.5))}
 // 길
 // (v1.2.0) 점선 길 제거 — 지도 그림 자체의 돌길을 사용
 const ico={crypt(){F('M-26,14 L-26,-10 L0,-30 L26,-10 L26,14Z','#7d6a57',3);Sd('M-26,14 L-26,-10 L0,-30 L-6,-10 L-6,14Z');F('M-10,14 L-10,-2 Q0,-13 10,-2 L10,14Z','#0a0506',2);c.save();c.translate(0,-12);c.scale(.5,.5);skullF();c.restore();F('M-34,16 l0,-13 l5,-4 l5,4 l0,13Z','#8d7a66',2);F('M25,16 l0,-11 l5,-4 l5,4 l0,11Z','#8d7a66',2)},
 wood(){for(const[x,k]of[[-18,1],[16,.95],[0,1.35]]){c.save();c.translate(x,12);c.scale(k,k);L('M0,4 Q3,-12 0,-26 M1,-8 L-12,-20 M0,-14 L11,-26 M-6,-14 L-14,-13 M6,-20 L14,-19',INK,5);L('M0,4 Q3,-12 0,-26 M1,-8 L-12,-20 M0,-14 L11,-26','#5f4a38',2);c.restore()}},
 mine(){F('M-32,14 L-16,-20 L-4,-12 L10,-32 L34,14Z','#7a4034',3);Sd('M10,-32 L34,14 L16,14Z');F('M-13,14 L-11,-6 L11,-6 L13,14Z','#0a0506',2);L('M-13,14 L-11,-7 L12,-7 L14,14','#5a3a24',4)},
 port(){F('M-30,8 L26,2 L20,16 L-20,18Z','#5a3a24',3);L('M-4,6 L4,-30 M-10,-14 L16,-20',INK,4);F('M2,-26 Q20,-20 14,0 L0,-4Z','#a89573',2.4)},
 castle(){F('M-30,14 V-14 H-24 V-8 H-18 V-14 H-12 V-24 L-6,-40 L0,-24 V-14 H6 V-30 L13,-48 L20,-30 V-10 H30 V14Z','#30232a',3);F('M-6,14 V2 Q0,-6 6,2 V14Z','#0a0506',1.5);Sd('M12,-26 h3 v6 h-3Z M-7,-20 h3 v5 h-3Z','#c42a22')},
 d5(){F('M-14,14 L-12,-16 L-10,-34 L-4,-46 L2,-34 L4,-16 L8,14Z','#4a4e55',3);F('M-10,-6 Q0,-14 10,-6 L8,2 Q0,-4 -8,2Z','#8a6a3a',2.6);F('M-4,14 V4 Q0,-1 4,4 V14Z','#0a0506',1.5)},
 d6(){F('M-24,14 V-6 Q-24,-32 0,-36 Q24,-32 24,-6 V14Z','#3a2a2e',3);F('M-14,14 V-4 Q-14,-20 0,-22 Q14,-20 14,-4 V14Z','#7a1a1a',2);F('M-3,16 L3,16 L1,-10 L-10,-26 L-6,-30 L4,-16 L12,-28 L16,-24 L5,-8Z','#b9bfc7',2.2)}};
 DUN.forEach((d,i)=>{c.save();c.translate(X(d.x),Y(d.y)-10);c.scale(s,s);c.globalAlpha=lock(i)?.8:1;ico[d.k]();c.globalAlpha=1;if(lock(i)){c.translate(22,8);F('M-8,-6 H8 V8 H-8Z','#9a7a3a',2.4);L('M-4,-6 V-10 Q0,-15 4,-10 V-6',INK,3)}else if(won(i))F('M16,-34 L36,-30 L30,-23 L36,-16 L17,-18Z','#b3211c',2.4);c.restore()});
 c.save();c.translate(X(.5),Y(.88));c.scale(s,s);for(const[x,y]of[[-16,2],[14,4],[-1,-6]]){c.save();c.translate(x,y);F('M-9,8 V-3 L0,-12 L9,-3 V8Z','#9a8260',2.2);Sd('M0,-12 L9,-3 V8 H1Z');F('M-2,8 V1 H3 V8Z','#c4571f',1);c.restore()}c.font='800 15px Hahmlet,serif';c.textAlign='center';c.fillStyle='#2a1614';c.lineWidth=4;c.strokeStyle='#d0bc92';c.strokeText('마을',0,28);c.fillText('마을',0,28);c.restore();c.restore()}

// ---------- 월드맵 (12구역 고딕 양피지 판화 지도 + 봉인 인장 핀) ----------
const VIL_X=.128,VIL_Y=.815;
// 화면 비율에 맞춘 지도판 배치: 세로 화면은 좌측 6구역(마을+던전5)만 크게, 가로 화면은 12구역 전체 지도를 보여 준다.
function wmLayout(W,H){
 const img=IMG['map'],nw=(img&&img.naturalWidth)||1280,nh=(img&&img.naturalHeight)||720;
 const portrait=W/H<1.3;
 const cr=portrait?{x0:.006,y0:.02,x1:.994,y1:.995}:{x0:0,y0:0,x1:1,y1:1};
 const topPad=40,botPad=6,availW=W,availH=Math.max(80,H-topPad-botPad);
 const cw=(cr.x1-cr.x0)*nw,ch=(cr.y1-cr.y0)*nh;
 const s=Math.min(availW/cw,availH/ch),dw=cw*s,dh=ch*s;
 const visX=(W-dw)/2,visY=topPad+(availH-dh)*(portrait?.42:.5);
 return {s,ox:visX-cr.x0*nw*s,oy:visY-cr.y0*nh*s,nw,nh,visX,visY,dw,dh,portrait};
}
const wmPt=(x,y,ML)=>[ML.ox+x*ML.nw*ML.s,ML.oy+y*ML.nh*ML.s];
const wmPinR=ML=>Math.max(12,ML.dw*.035);
// 핀: 놋쇠 테두리 봉인 인장(번호·자물쇠·모닥불) — 지도 그림의 건물을 가리지 않고 그 위에 얹는다.
function wmSeal(cx,cy,r,o){
 c.save();
 if(o.on&&!o.lk){const g=c.createRadialGradient(cx,cy,r*.4,cx,cy,r*2.3);g.addColorStop(0,'rgba(214,72,50,.5)');g.addColorStop(1,'rgba(214,72,50,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r*2.3,0,7);c.fill()}
 c.beginPath();c.arc(cx,cy+r*.2,r,0,7);c.fillStyle='rgba(5,3,4,.62)';c.fill();
 c.beginPath();c.arc(cx,cy,r,0,7);c.fillStyle=o.lk?'#2a2224':o.vil?'#33261a':'#3b1b16';c.fill();
 c.lineWidth=Math.max(2.4,r*.24);c.strokeStyle='#0a0506';c.stroke();
 c.beginPath();c.arc(cx,cy,r*.72,0,7);c.lineWidth=Math.max(1.2,r*.11);c.strokeStyle=o.lk?'#7a6857':'#d9a23c';c.stroke();
 if(o.vil){
  c.beginPath();c.moveTo(cx,cy-r*.44);c.quadraticCurveTo(cx+r*.46,cy-r*.02,cx+r*.22,cy+r*.4);c.quadraticCurveTo(cx,cy+r*.52,cx-r*.26,cy+r*.36);c.quadraticCurveTo(cx-r*.46,cy-r*.02,cx,cy-r*.44);c.closePath();c.fillStyle='#e8842c';c.fill();c.lineWidth=Math.max(1.2,r*.1);c.strokeStyle='#0a0506';c.stroke();
  c.beginPath();c.moveTo(cx,cy-r*.08);c.quadraticCurveTo(cx+r*.2,cy+r*.12,cx,cy+r*.34);c.quadraticCurveTo(cx-r*.2,cy+r*.12,cx,cy-r*.08);c.closePath();c.fillStyle='#ffe08a';c.fill();
 }else if(o.lk){
  const k=r*.72;c.translate(cx,cy);c.scale(k,k);
  c.lineWidth=.3;c.strokeStyle='#b7a488';c.beginPath();c.arc(0,-.04,.4,Math.PI,0);c.stroke();
  c.fillStyle='#6a5c4e';c.strokeStyle='#0a0506';c.lineWidth=.16;c.beginPath();c.rect(-.58,-.04,1.16,1.0);c.fill();c.stroke();
  c.fillStyle='#0a0506';c.beginPath();c.arc(0,.34,.17,0,7);c.fill();c.fillRect(-.08,.36,.16,.42);
 }else{
  c.font=`800 ${Math.round(r*1.22)}px Hahmlet,serif`;c.textAlign='center';c.textBaseline='middle';
  c.lineWidth=Math.max(2,r*.26);c.lineJoin='round';c.strokeStyle='#0a0506';c.strokeText(String(o.num),cx,cy+r*.05);
  c.fillStyle=o.on?'#ffe2a6':'#ecd9b0';c.fillText(String(o.num),cx,cy+r*.05);
 }
 if(o.won&&!o.lk){const fk=Math.min(1.5,r/14);c.translate(cx+r*.72,cy-r*.95);c.scale(fk,fk);L('M0,-2 V24',INK,3.6);F('M0,0 L17,3 L12,7 L17,12 L0,11Z','#b3211c',2.2)}
 c.restore();
}
function worldMap(W,H,lock,won){
 const img=IMG['map'];
 if(!imgOk(img))return worldMapOld(W,H,lock,won);
 const ML=wmLayout(W,H);
 c.save();
 c.fillStyle='#0a0708';c.fillRect(0,0,W,H);
 c.drawImage(img,ML.ox,ML.oy,ML.nw*ML.s,ML.nh*ML.s);
 c.strokeStyle='rgba(140,104,62,.5)';c.lineWidth=1.5;c.strokeRect(ML.visX+.75,ML.visY+.75,ML.dw-3,ML.dh-3);
 const sg=Math.max(46,ML.visY+30);let g=c.createLinearGradient(0,0,0,sg);g.addColorStop(0,'rgba(7,4,6,.9)');g.addColorStop(1,'rgba(7,4,6,0)');c.fillStyle=g;c.fillRect(0,0,W,sg);
 const r=wmPinR(ML);
 const vp=wmPt(VIL_X,VIL_Y,ML);wmSeal(vp[0],vp[1],r,{vil:true});
 DUN.forEach((d,i)=>{const p=wmPt(d.x,d.y,ML);wmSeal(p[0],p[1],r,{num:DSTEP[i],lk:lock(i),won:won(i),on:i===sel})});
 c.font='800 15px Hahmlet,serif';c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';
 c.lineWidth=4.5;c.strokeStyle='rgba(10,5,6,.92)';c.strokeText('재의 마을',vp[0],vp[1]+r+19);c.fillStyle='#d9cbae';c.fillText('재의 마을',vp[0],vp[1]+r+19);
 c.restore();
}
// 선택 노드 문장(맥동) — mapCv 위에 매 프레임
function worldMapPulse(W,H){
 if(!imgOk(IMG['map'])||sel<0||locked(sel))return;
 const ML=wmLayout(W,H),d=DUN[sel],p=wmPt(d.x,d.y,ML),cx=p[0],cy=p[1],r=wmPinR(ML);
 const pr=r+6+Math.sin(GT*.005)*2.0;
 c.save();
 c.lineWidth=5.6;c.strokeStyle='rgba(8,4,5,.85)';c.beginPath();c.arc(cx,cy,pr,0,7);c.stroke();
 c.lineWidth=2.6;c.strokeStyle='#e2573f';c.beginPath();c.arc(cx,cy,pr,0,7);c.stroke();
 for(let k=0;k<12;k++){const a=k/12*PI*2+GT*.0007,r0=pr,r1=pr+(k%2?6:3.5)*Math.max(.85,r/14);
  c.beginPath();c.moveTo(cx+Math.cos(a-.1)*r0,cy+Math.sin(a-.1)*r0);c.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);c.lineTo(cx+Math.cos(a+.1)*r0,cy+Math.sin(a+.1)*r0);c.closePath();
  c.fillStyle=k%2?'#d0362c':'#e2d6bd';c.fill();c.lineWidth=1.8;c.strokeStyle='#0a0506';c.lineJoin='miter';c.stroke()}
 c.restore();
}
// ---------- 스토리 배경(에셋) ----------
function storyBg(k){const img=IMG['story_'+k];if(!imgOk(img))return false;
 const v=visRect();const iw=img.naturalWidth,ih=img.naturalHeight,ia=iw/ih,va=v.w/v.h;
 // 와이드 일러스트(엔딩·오프닝 판화): 커버 크롭으로 인물이 잘리지 않도록, 화면 비율과 어긋나면 전체 그림을 플레이트처럼 보여 주고 남는 영역은 같은 그림을 어둡게 깐 배경으로 채운다.
 if(ia>1.25&&(va<ia*.88||va>ia/.88)){
  const cs=Math.max(v.w/iw,v.h/ih),bw=iw*cs,bh=ih*cs;
  c.drawImage(img,185-bw/2,v.top+(v.h-bh)*.5,bw,bh);
  c.fillStyle='rgba(8,4,6,.9)';c.fillRect(v.l,v.top,v.w,v.h);
  const sc=Math.min(v.w/iw,v.h/ih),w=iw*sc,h=ih*sc,x0=185-w/2,y0=v.top+(v.h-h)*.5,fd=Math.min(h*.24,48);
  c.drawImage(img,x0,y0,w,h);
  // 그림 위아래 가장자리는 어둠으로 부드럽게 스며들고, 남는 여백도 같은 어둠으로 이어지게
  const grad=(ya,yb,ca,cb)=>{const g=c.createLinearGradient(0,ya,0,yb);g.addColorStop(0,ca);g.addColorStop(1,cb);return g};
  c.fillStyle=grad(y0,y0+fd,'rgba(8,4,6,.92)','rgba(8,4,6,0)');c.fillRect(x0,y0,w,fd);
  c.fillStyle=grad(y0+h-fd,y0+h,'rgba(8,4,6,0)','rgba(8,4,6,.92)');c.fillRect(x0,y0+h-fd,w,fd);
  if(y0>v.top+1){c.fillStyle=grad(y0,v.top,'rgba(8,4,6,.95)','rgba(8,4,6,.82)');c.fillRect(v.l,v.top,v.w,y0-v.top)}
  if(y0+h<v.bot-1){c.fillStyle=grad(y0+h,v.bot,'rgba(8,4,6,.95)','rgba(8,4,6,.82)');c.fillRect(v.l,y0+h,v.w,v.bot-y0-h)}
  c.fillStyle=grad(x0,x0+fd,'rgba(8,4,6,.8)','rgba(8,4,6,0)');if(x0>v.l+1)c.fillRect(x0,y0,fd,h);
  c.fillStyle=grad(x0+w-fd,x0+w,'rgba(8,4,6,0)','rgba(8,4,6,.8)');if(x0+w<v.r-1)c.fillRect(x0+w-fd,y0,fd,h);
  return true}
 const sc=Math.max(v.w/iw,v.h/ih);const w=iw*sc,h=ih*sc;const x0=185-w/2,y0=v.top;
 c.drawImage(img,x0,y0,w,h);
 let g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'rgba(8,4,6,.45)');g.addColorStop(.2,'rgba(8,4,6,.06)');g.addColorStop(.68,'rgba(6,3,5,0)');g.addColorStop(1,'rgba(6,3,5,.6)');c.fillStyle=g;c.fillRect(x0,y0,w,h);
 return true}
// ---------- 소품 이미지(에셋) ----------
const PROPDEF={chest:{h:56,im:d=>d?'chest_open':'chest'},camp:{h:66,im:()=> 'camp'},altar:{h:128,im:()=> 'altar'},cart:{h:88,im:()=> 'cart'},cage:{h:118,im:()=> 'cage'},vein:{h:118,im:()=> 'vein'}};
function drawPropImg(k,x,done){
 const d=PROPDEF[k];if(!d)return false;const img=IMG['prop_'+d.im(done)];if(!imgOk(img))return false;
 const dim=(k==='camp'&&done)||((k==='cart'||k==='cage'||k==='vein'||k==='altar')&&done);
 const h=d.h*(k==='camp'&&done?.8:1),w=h*img.naturalWidth/img.naturalHeight,y=6;
 if(!SIL){c.fillStyle='rgba(4,2,3,.55)';c.beginPath();c.ellipse(x,y-1,w*.4,5.5,0,0,7);c.fill()}
 c.save();if(dim)c.globalAlpha=.82;c.drawImage(img,x-w/2,y-h,w,h);c.restore();
 return true}
function setGear(g){GEAR=g;[steel,steelD,steelL]=[['#6b665f','#46413d','#857f76'],['#6a7686','#434c5b','#8b98a8'],['#3f4350','#282b36','#5d6373']][g.a]}
// ---------- 마을
const SHOPX=[44,138,232,326];let townCv=null;
function makeTown(){const X0=-500,WW=1370,t=document.createElement('canvas');t.width=WW*2;t.height=1200;const o=c;c=t.getContext('2d');c.scale(2,2);c.translate(-X0,440);const r=rng(991);
 const g=c.createLinearGradient(0,-440,0,-10);g.addColorStop(0,'#160d16');g.addColorStop(.6,'#3a1c26');g.addColorStop(1,'#7a3427');c.fillStyle=g;c.fillRect(X0,-440,WW,440);
 c.fillStyle='#e6d3ad';c.beginPath();c.arc(248,-268,25,0,7);c.fill();c.fillStyle='rgba(120,80,60,.35)';for(const[x,y,q]of[[240,-274,6],[257,-262,4],[250,-281,3]]){c.beginPath();c.arc(x,y,q,0,7);c.fill()}
 for(let i=0;i<9;i++){c.fillStyle='rgba(20,9,14,.5)';c.beginPath();c.ellipse(X0+r()*WW,-330+r()*170,70+r()*90,6+r()*9,0,0,7);c.fill()}
 // 먼 산과 검은 성
 let a=[X0,0];for(let x=X0;x<=X0+WW;x+=42)a.push(x,-95-r()*75);a.push(X0+WW,0);poly(a,'#26121a',0);
 F('M110,-130 V-196 L117,-214 L124,-196 V-172 H134 V-226 L143,-250 L152,-226 V-160 H164 V-120Z','#1a0b12',0);
 a=[X0,0];for(let x=X0;x<=X0+WW;x+=30)a.push(x,-52-r()*38);a.push(X0+WW,0);poly(a,'#190c11',0);
 const tree=(x,k)=>{c.save();c.translate(x,-14);c.scale(k,k);L('M0,0 Q6,-50 0,-100 M2,-40 L-26,-76 L-30,-96 M2,-60 L28,-92 M0,-84 L-12,-116 M0,-90 L14,-122 M-16,-62 L-34,-66',INK,7);L('M0,0 Q6,-50 0,-100 M2,-40 L-26,-76 M2,-60 L28,-92 M0,-84 L-12,-116','#33201f',3);c.restore()};
 for(const[x,k]of[[-90,1.3],[-190,1],[-300,1.5],[-420,1.1],[455,1.4],[560,1],[660,1.5],[790,1.2],[122,.9],[250,.8]])tree(x,k);
 c.fillStyle='#33211f';c.fillRect(X0,-18,WW,180);const g2=c.createLinearGradient(0,-18,0,130);g2.addColorStop(0,'rgba(120,70,45,.35)');g2.addColorStop(1,'rgba(8,3,5,.85)');c.fillStyle=g2;c.fillRect(X0,-18,WW,180);L(`M${X0},-18 H${X0+WW}`,INK,3.4);
 for(let i=0;i<240;i++){const x=X0+r()*WW,y=-10+r()*90;c.fillStyle=`rgba(${100+r()*50|0},80,64,.5)`;c.strokeStyle=INK;c.lineWidth=1.3;c.beginPath();c.ellipse(x,y,5+r()*8+y*.06,2+r()*2.4,0,0,7);c.fill();c.stroke()}
 const win=(x,y,w,h,col)=>{F(`M${x},${y} h${w} v${h} h${-w}Z`,col,2.6);L(`M${x+w/2},${y} v${h} M${x},${y+h/2} h${w}`,INK,1.8)};
 const stone=(x0,x1,y0,y1)=>{for(let i=0;i<16;i++){const x=x0+r()*(x1-x0-12),y=y0+r()*(y1-y0-8);L(`M${x},${y} h${7+r()*7} v5`,'rgba(10,5,6,.6)',1.6)}};
 const sign=(x,y,n)=>{L(`M${x-26},${y-9} v9 M${x+26},${y-9} v9`,INK,2.4);F(`M${x-33},${y} h66 v21 h-66Z`,'#5a3a24',2.8);c.font='800 14px Hahmlet,serif';c.textAlign='center';c.fillStyle='#f0dcae';c.fillText(n,x,y+15.5)};
 // 대장간
 c.save();c.translate(58,0);F('M22,-120 V-186 H42 V-110Z','#5e4a48',3);Sd('M22,-120 V-186 H31 V-110Z');F('M-54,-14 V-96 H54 V-14Z','#6a5553',3.2);Sd('M-54,-14 V-96 H-22 V-14Z');stone(-52,52,-92,-20);F('M-64,-92 L-40,-146 L44,-146 L64,-92Z','#4a2a28',3.2);Sd('M-64,-92 L-40,-146 L-8,-146 L-24,-92Z');for(let i=0;i<4;i++)L(`M${-58+i*3},${-103-i*11} H${58-i*3}`,'rgba(10,5,6,.7)',2);
 F('M-40,-14 V-52 Q-14,-74 12,-52 V-14Z','#1a0806',3);F('M-34,-15 Q-26,-46 -18,-30 Q-12,-54 -4,-32 Q2,-42 7,-15Z','#ff8a2c',0);F('M-26,-15 Q-18,-34 -12,-15Z M-10,-15 Q-4,-32 2,-15Z','#ffe08a',0);F('M20,-14 L23,-26 L18,-31 L18,-37 H50 L56,-33 L45,-29 L43,-26 L47,-14Z','#474b53',2.6);sign(0,-92,'공격');c.restore();
 // 약재상
 c.save();c.translate(186,0);F('M-40,-14 L-45,-122 L43,-116 L40,-14Z','#54504a',3.2);Sd('M-40,-14 L-45,-122 L-18,-120 L-16,-14Z');L('M-44,-108 L42,-74 M-42,-72 L42,-104','#2c1a14',5);F('M-58,-112 Q-22,-138 -8,-196 Q14,-134 58,-108Z','#3a3350',3.2);Sd('M-58,-112 Q-22,-138 -8,-196 Q-10,-140 -18,-114Z');win(-13,-138,20,18,'#9fd06a');F('M-28,-14 V-50 Q-16,-62 -4,-50 V-14Z','#3a2016',2.8);F('M5,-28 V-62 H35 V-28Z','#8fc05e',2.8);F('M9,-29 v-12 l2,-3 v-5 h4 v5 l2,3 v12Z','#8a2a2a',1.6);F('M20,-29 q-3,-14 3,-15 v-6 h4 v6 q7,1 4,15Z','#5b4a94',1.6);F('M2,-28 H38 V-23 H2Z','#5a3a24',2);sign(0,-103,'방어');c.restore();
 // 여관
 c.save();c.translate(314,0);F('M-56,-14 V-74 H56 V-14Z','#6e5a50',3.2);Sd('M-56,-14 V-74 H-26 V-14Z');stone(-54,54,-60,-20);F('M-62,-74 V-138 H62 V-74Z','#a98f6c',3.2);Sd('M-62,-74 V-138 H-34 V-74Z');L('M-60,-106 H60 M-34,-138 V-74 M34,-138 V-74 M-58,-78 L-36,-104 M58,-78 L36,-104','#3a2016',5);F('M-74,-132 L-6,-204 L8,-204 L74,-132Z','#5a2422',3.4);Sd('M-74,-132 L-6,-204 L0,-204 L-26,-132Z');for(let i=0;i<4;i++)L(`M${-62+i*14},${-146-i*14} H${62-i*14}`,'rgba(10,5,6,.7)',2);
 win(-26,-131,18,20,'#ffb94f');win(8,-131,18,20,'#ffb94f');win(-46,-56,24,24,'#ffa53a');win(26,-56,22,24,'#ffa53a');F('M-14,-14 V-54 Q2,-68 18,-54 V-14Z','#4a2a18',3);F('M-9,-14 V-50 Q2,-60 13,-50 V-14Z','#ffcf73',0);sign(0,-96,'스킬');c.restore();
 for(const x of[-40,-8,378,412,-120,-152,500]){F(`M${x},-6 L${x-2},-44 L${x+3},-52 L${x+8},-44 L${x+7},-6Z`,'#4a2f24',2.6)}L('M-154,-32 H2 M372,-32 H510',INK,7);L('M-154,-32 H2 M372,-32 H510','#4a2f24',3.4);
 c=o;return t}
function drawTownOld(sel){if(!townCv)townCv=makeTown();c.drawImage(townCv,-500,-440,1370,600);[[46,-34,'255,130,40',72],[200,-46,'150,220,90',56],[316,-42,'255,170,70',88]].forEach(([x,y,q,R],i)=>{const k=(i===sel?.2:.09)*(1+.1*Math.sin(GT*.008+i*2)),g=c.createRadialGradient(x,y,2,x,y,R);g.addColorStop(0,`rgba(${q},${k})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2)})}
function drawTown(sel){if(!bgOk('town'))return drawTownOld(sel);selShop=sel;drawTownBg()}

// ---------- 판화풍 이미지 에셋 (2번 저퀄 단색 판화풍 + C안 부리 투구 성벽 방패 기사) ----------
// 모든 PNG/JPG 는 assets/ 에서 미리 로드. 로드 전이거나 실패하면 기존 절차 드로잉으로 자동 폴백.
const ASSET_DIR='assets/';
const SPR_SRC={knight_t0:'knight_t0.png',knight_t1:'knight_t1.png',knight_t2:'knight_t2.png',knight_t3:'knight_t3.png',knight_t4:'knight_t4.png',knight_t5:'knight_t5.png',knight_atk:'knight_atk.png',knight_guard:'knight_guard.png',knight_exec:'knight_exec.png',knight_cry:'knight_cry.png',knight_t0_atk:'knight_t0_atk.png',knight_t0_guard:'knight_t0_guard.png',knight_t1_atk:'knight_t1_atk.png',knight_t1_guard:'knight_t1_guard.png',knight_t2_atk:'knight_t2_atk.png',knight_t2_guard:'knight_t2_guard.png',knight_t3_atk:'knight_t3_atk.png',knight_t3_guard:'knight_t3_guard.png',skel:'enemy_skel.png',cult:'enemy_cult.png',ghoul:'enemy_ghoul.png',keeper:'enemy_keeper.png',king:'enemy_king.png',miner:'enemy_miner.png',slime:'enemy_slime.png',sapper:'enemy_sapper.png',warden:'enemy_warden.png',bearer:'enemy_bearer.png',drowned:'enemy_drowned.png',angler:'enemy_angler.png',barnacle:'enemy_barnacle.png',siren:'enemy_siren.png',admiral:'enemy_admiral.png',hollow:'enemy_hollow.png',spore:'enemy_spore.png',hound:'enemy_hound.png',hag:'enemy_hag.png',treant:'enemy_treant.png',ashguard:'enemy_ashguard.png',bloodpriest:'enemy_bloodpriest.png',zealot:'enemy_zealot.png',inquisitor:'enemy_inquisitor.png',archbishop:'enemy_archbishop.png',d5a:'enemy_d5_a.png',d5b:'enemy_d5_b.png',boss5:'enemy_boss5.png',d6a:'enemy_d6_a.png',d6b:'enemy_d6_b.png',boss6:'enemy_boss6.png'};
const BG_SRC={title:'bg_title.jpg',town:'bg_town.jpg',crypt:'bg_crypt.jpg',mine:'bg_mine.jpg',port:'bg_port.jpg',wood:'bg_wood.jpg',castle:'bg_castle.jpg',d5:'bg_d5.jpg',d6:'bg_d6.jpg'};
// 항구 안개 환경광 (배경 오버레이 틴트)
const AMB_PORT={port:{c:'#4b6b82',a:.17},boss:{c:'#3a6474',a:.20}};
// 썩은 숲·검은 성 환경광 (배경 오버레이 틴트)
const AMB_WOOD={wood:{c:'#3f5a42',a:.17},boss:{c:'#2f4a38',a:.20}};
const AMB_CASTLE={castle:{c:'#4a3a56',a:.17},boss:{c:'#5a2632',a:.20}};
const AMB_D5={d5:{c:'#59616e',a:.17},boss:{c:'#7a5a32',a:.20}},AMB_D6={d6:{c:'#5e3038',a:.17},boss:{c:'#6a1f26',a:.20}};
const IMG={},TINT=new Map();
for(const k in SPR_SRC){const i=new Image();i.src=ASSET_DIR+SPR_SRC[k];IMG[k]=i}
for(const k in BG_SRC){const i=new Image();i.src=ASSET_DIR+BG_SRC[k];IMG['bg_'+k]=i}
const STORY_SRC={front:'bg_story_front.jpg',cup:'bg_story_cup.jpg',miracle:'bg_story_miracle.jpg',trial:'bg_story_trial.jpg',road:'bg_story_road.jpg',mine:'bg_story_mine.jpg',sea:'bg_story_sea.jpg',truth:'bg_end_crypt.jpg',fallen:'bg_end_mine.jpg',captain:'bg_end_port.jpg',woodEnd:'bg_end_wood.jpg',castleEnd:'bg_end_castle.jpg',d5End:'bg_end_d5.jpg',d6End:'bg_end_d6.jpg',whiteford:'bg_end_whiteford.jpg'};
const PROP_SRC={chest:'prop_chest.png',chest_open:'prop_chest_open.png',camp:'prop_camp.png',altar:'prop_altar.png',cart:'prop_cart.png',cage:'prop_cage.png',vein:'prop_vein.png'};
const ICON_SRC={crypt:'icon_crypt.png',mine:'icon_mine.png',port:'icon_port.png',wood:'icon_wood.png',castle:'icon_castle.png',village:'icon_village.png',d5:'icon_d5.png',d6:'icon_d6.png'};
const SIGN_ALC_SRC='data:image/webp;base64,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';
const SIGN_SRC={weapon:'sign_weapon.png',armor:'sign_armor.png',skill:'sign_skill.png'};
for(const k in STORY_SRC){const i=new Image();i.src=ASSET_DIR+STORY_SRC[k];IMG['story_'+k]=i}
for(const k in PROP_SRC){const i=new Image();i.src=ASSET_DIR+PROP_SRC[k];IMG['prop_'+k]=i}
for(const k in ICON_SRC){const i=new Image();i.src=ASSET_DIR+ICON_SRC[k];IMG['icon_'+k]=i}
for(const k in SIGN_SRC){const i=new Image();i.src=ASSET_DIR+SIGN_SRC[k];IMG['sign_'+k]=i}
{const i=new Image();i.src=SIGN_ALC_SRC;IMG['sign_alchemy']=i}
{const i=new Image();i.src=ASSET_DIR+'bg_worldmap.jpg';IMG['map']=i}
const imgOk=i=>!!(i&&i.complete&&i.naturalWidth>0);
const bgOk=k=>imgOk(IMG['bg_'+k]);
const TOWN_SKY='#131419';
function tintImg(img,col){const key=img.src+'|'+col;let t=TINT.get(key);if(t)return t;
 const S=img.naturalWidth||256;t=document.createElement('canvas');t.width=S;t.height=S;const x=t.getContext('2d');
 x.drawImage(img,0,0,S,S);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,S,S);TINT.set(key,t);return t}
// 현재 화면에 보이는 월드 영역 (draw() 의 카메라 변환과 동일한 식)
function visRect(){const s=cur()*cam.z*(typeof camZ!=='undefined'?camZ:1),gy=CH*(mode==='title'?.78:.82);
 return{l:cam.x-CW/(2*s),r:cam.x+CW/(2*s),top:cam.y-gy/s,bot:cam.y+(CH-gy)/s,w:CW/s,h:CH/s}}
// 배경을 '커버' 방식으로 그려 모바일(세로)·데스크톱(가로) 모두 빈틈없이 채움.
//  anchorU=0.5 를 월드 x=185 에, anchorV 를 월드 y=anchorY 에 고정(바닥선 유지).
function drawBgFit(k,o={}){const img=IMG['bg_'+k],W=img.naturalWidth,H=img.naturalHeight,v=visRect();
 let sc=Math.max((v.w+(o.pad||0)*2)/W,(v.h+8)/H);
 if(k==='town')sc=Math.max(sc,480/825); // 모바일에서 세 건물이 화면 안에 들어오는 최소 배율
 const w=W*sc,h=H*sc,dx=o.dx||0;
 let x0=185-w*.5+dx, y0=(o.anchorY||0)-(o.anchorV??.8)*h;
 if(x0>v.l)x0=v.l; if(x0+w<v.r)x0=v.r-w;
 if(y0>v.top)y0=v.top; if(y0+h<v.bot)y0=v.bot-h;
 if(k==='town'&&y0>v.top-2){c.fillStyle=TOWN_SKY;c.fillRect(x0,v.top-12,w,y0-v.top+14)}
 c.drawImage(img,x0,y0,w,h);
 return{x0,y0,w,h,sc}}
function drawTitleBg(){const r=drawBgFit('title',{anchorV:.775,anchorY:0,pad:8});pushBack('title',r);return r}
// 던전 배경: v<=1 납골당(bg_crypt) / v>=2 광산(bg_mine), 보스방은 붉은 톤 오버레이
// 이동(bgx)에 맞춰 좌우 반전 이음새 없는 무한 타일링으로 실제 복도를 걸어가는 패럴랙스 구현
function drawDungeonBg(v){const which=v>=12?'d6':v>=10?'d5':v>=8?'castle':v>=6?'wood':v>=4?'port':v>=2?'mine':'crypt';if(!bgOk(which))return false;
 const img=IMG['bg_'+which],W=img.naturalWidth,H=img.naturalHeight,vr=visRect();
 let sc=Math.max((vr.w+20)/W,(vr.h+8)/H);
 const w=W*sc,h=H*sc;
 const anchorV=which==='mine'?.72:which==='port'?.72:which==='wood'?.70:which==='castle'?.70:which==='d5'?.70:which==='d6'?.70:.70,anchorY=which==='mine'||which==='port'||which==='wood'||which==='castle'||which==='d5'||which==='d6'?0:-64;
 let y0=anchorY-anchorV*h;
 if(y0>vr.top)y0=vr.top;if(y0+h<vr.bot)y0=vr.bot-h;
 const bx=(typeof bgx==='number'?bgx:0)*.88;
 const base=(185-w*.5)-bx;
 const i0=Math.floor((vr.l-base)/w)-1,i1=Math.ceil((vr.r-base)/w)+1;
 const tint=v===1||v===3?(which==='mine'?'rgba(70,10,10,.34)':'rgba(120,20,16,.28)'):v===5?'rgba(24,64,86,.30)':v===7?'rgba(30,62,36,.28)':v===9?'rgba(70,14,26,.32)':v===11?'rgba(84,62,28,.30)':v===13?'rgba(96,18,26,.32)':null;
 for(let i=i0;i<=i1;i++){
  const tx=base+i*w,flip=(Math.abs(i)%2)===1;
  c.save();
  if(flip){c.translate(tx+w,0);c.scale(-1,1);c.drawImage(img,0,y0,w+.8,h)}
  else{c.drawImage(img,tx,y0,w+.8,h)}
  c.restore();
  pushBack(which,{x0:tx,y0,w,h,sc});
  if(tint){c.fillStyle=tint;c.fillRect(tx,y0,w+.8,h)}
  if(which==='crypt'){
   const f1=flip?(1-.296):.296,f2=flip?(1-.713):.713;
   flame(tx+f1*w,y0+.468*h,.5);flame(tx+f2*w,y0+.468*h,.5);
  }else if(which==='mine'){
   const f1=flip?(1-.605):.605;
   flame(tx+f1*w,y0+.435*h,.3);
  }else if(!SIL&&which==='port'){
   // 항구: 물안개가 천천히 흐르는 냉기 워시 (횃불 없음)
   const ph=Math.sin(GT*.0009+i*1.7)*.03;
   const fg=c.createLinearGradient(0,y0+h*.44,0,y0+h*.78);
   fg.addColorStop(0,'rgba(128,170,190,0)');fg.addColorStop(.45,`rgba(128,170,190,${.13+ph})`);fg.addColorStop(1,'rgba(128,170,190,0)');
   c.fillStyle=fg;c.fillRect(tx,y0+h*.44,w+.8,h*.34);
   const wg=c.createLinearGradient(0,y0+h*.86,0,y0+h);
   wg.addColorStop(0,'rgba(70,120,150,0)');wg.addColorStop(1,`rgba(70,120,150,${.16+ph*.8})`);c.fillStyle=wg;c.fillRect(tx,y0+h*.86,w+.8,h*.14);
  }else if(!SIL&&which==='wood'){
   // 썩은 숲: 초록빛 포자 안개가 천천히 흐르는 워시 (횃불 없음)
   const ph=Math.sin(GT*.0008+i*1.3)*.03;
   const fg=c.createLinearGradient(0,y0+h*.40,0,y0+h*.80);
   fg.addColorStop(0,'rgba(120,170,110,0)');fg.addColorStop(.5,`rgba(120,170,110,${.11+ph})`);fg.addColorStop(1,'rgba(120,170,110,0)');
   c.fillStyle=fg;c.fillRect(tx,y0+h*.40,w+.8,h*.40);
   const wg=c.createLinearGradient(0,y0+h*.84,0,y0+h);
   wg.addColorStop(0,'rgba(70,110,70,0)');wg.addColorStop(1,`rgba(60,90,60,${.18+ph*.8})`);c.fillStyle=wg;c.fillRect(tx,y0+h*.84,w+.8,h*.16);
  }else if(!SIL&&which==='castle'){
   // 검은 성: 잿빛 안개와 붉은 잔광이 감도는 워시 (횃불 없음)
   const ph=Math.sin(GT*.0007+i*1.5)*.03;
   const fg=c.createLinearGradient(0,y0+h*.42,0,y0+h*.80);
   fg.addColorStop(0,'rgba(160,140,180,0)');fg.addColorStop(.5,`rgba(150,130,170,${.10+ph})`);fg.addColorStop(1,'rgba(150,130,170,0)');
   c.fillStyle=fg;c.fillRect(tx,y0+h*.42,w+.8,h*.38);
   const wg=c.createLinearGradient(0,y0+h*.80,0,y0+h);
   wg.addColorStop(0,'rgba(120,40,50,0)');wg.addColorStop(1,`rgba(120,36,46,${.16+ph*.8})`);c.fillStyle=wg;c.fillRect(tx,y0+h*.80,w+.8,h*.20);
  }else if(!SIL&&which==='d5'){
   // 재의 종탑: 재가 천천히 내려앉는 회백 안개 워시 (횃불 없음)
   const ph=Math.sin(GT*.0008+i*1.4)*.03;
   const fg=c.createLinearGradient(0,y0+h*.36,0,y0+h*.82);
   fg.addColorStop(0,'rgba(150,164,178,0)');fg.addColorStop(.5,`rgba(142,158,172,${.12+ph})`);fg.addColorStop(1,'rgba(142,158,172,0)');
   c.fillStyle=fg;c.fillRect(tx,y0+h*.36,w+.8,h*.46);
   const wg=c.createLinearGradient(0,y0+h*.84,0,y0+h);
   wg.addColorStop(0,'rgba(120,140,160,0)');wg.addColorStop(1,`rgba(110,130,150,${.16+ph*.8})`);c.fillStyle=wg;c.fillRect(tx,y0+h*.84,w+.8,h*.16);
  }else if(!SIL&&which==='d6'){
   // 피의 회랑: 핏빛 안개와 붉은 잔광 워시 (횃불 없음)
   const ph=Math.sin(GT*.0007+i*1.6)*.03;
   const fg=c.createLinearGradient(0,y0+h*.40,0,y0+h*.82);
   fg.addColorStop(0,'rgba(170,70,70,0)');fg.addColorStop(.5,`rgba(160,58,58,${.12+ph})`);fg.addColorStop(1,'rgba(160,58,58,0)');
   c.fillStyle=fg;c.fillRect(tx,y0+h*.40,w+.8,h*.42);
   const wg=c.createLinearGradient(0,y0+h*.82,0,y0+h);
   wg.addColorStop(0,'rgba(130,24,26,0)');wg.addColorStop(1,`rgba(126,22,24,${.18+ph*.8})`);c.fillStyle=wg;c.fillRect(tx,y0+h*.82,w+.8,h*.18);
  }
 }
 return true}
// 마을 배경: 건물 간판 텍스트는 매 프레임 캔버스로 그려 폰트 로드 후에도 선명하게 유지
function drawTownBg(){const r=drawBgFit('town',{anchorV:.81,anchorY:12,pad:20});pushBack('town',r);
 const sKeys=['weapon','armor','skill','alchemy'],names=['무기 상점','방어구 상점','스킬 훈련소','연금술소'];
 c.textBaseline='middle';c.textAlign='center';
 for(let i=0;i<4;i++){const x=SHOPX[i],y=-112,on=i===selShop,img=IMG['sign_'+sKeys[i]];
  const pw=88,ph=imgOk(img)?Math.round(pw*img.naturalHeight/img.naturalWidth):34;
  // 쇠사슬
  L(`M${x-30},${y-11} v13 M${x+30},${y-11} v13`,'#0c090a',3.4);
  L(`M${x-30},${y-11} v13 M${x+30},${y-11} v13`,'#5e5954',1.4);
  if(imgOk(img)){
   c.save();
   if(on){c.shadowColor='rgba(242,202,110,.72)';c.shadowBlur=12}
   else{c.filter='brightness(0.84) saturate(0.9)'}
   c.drawImage(img,x-pw/2,y,pw,ph);
   c.restore();
  }else{
   F(`M${x-pw/2},${y} h${pw} v${ph} h-${pw}Z`,on?'#6b4526':'#4e3320',2.8);
   c.font='800 10px Hahmlet,serif';c.fillStyle=on?'#fff2cf':'#e4d2ac';c.fillText(names[i],x,y+ph/2);
  }
  if(on)F(`M${x-5},${y+ph+2} l5,7 l5,-7Z`,'#e2d6bd',2);
 }
 c.textBaseline='alphabetic';
 return r}
let selShop=0;
// 영웅 단련 배지: 발밑에 공격(검)·방어(방패)·스킬(불꽃) 단계 표식 (컷신에서는 숨김)
// ---------- 기사 10단계 무장: 무기·방어구 이름 / 시각 단계(t0..t5) ----------
const WTN=['나무 막대','붕대 목검','청동 단검','청동 장검','무쇠 철검','단조 철검','강철 장검','정련 강철검','흑철 대검','심연의 처형 대검'];
const ATN=['낡은 천옷 · 나무판','기운 천갑 · 보강 나무판','가죽 흉갑 · 붕대 방패','징박은 가죽갑 · 떡갈 방패','사슬갑옷 · 철테 방패','판금 견갑 · 강화 철테 방패','풀 플레이트 · 강철 방패','정예 플레이트 · 십자 강철 방패','흑철 판금 · 성벽 방패','피빛 고딕 갑옷 · 근위 문장 방패'];
const WTINT=['#9a7a4a','#c98a4a','#c98a4a','#d9a05a','#9fa8b4','#b9c4d2','#c9d4e2','#e6eef8','#8b7fb0','#f04a3a'];
const ATINT=['#8a7a66','#9a8a70','#a8743c','#b08048','#9fb4cc','#b4c4d8','#c8d4e2','#e2ecf6','#8a84a8','#e8392f'];
const TIERN=['','청동 무장!','철제 무장!','강철 무장!','흑철 무장!','심연 무장!'];
function _gu(){try{return SV.up||{atk:0,def:0,hp:0}}catch(e){return{atk:0,def:0,hp:0}}}
function wIdx(){return Math.min(9,Math.max(0,_gu().atk|0))}
function aLv(){const u=_gu();return Math.min(10,Math.max(0,Math.round(((Math.min(10,u.def|0)/8)+(Math.min(10,u.hp|0)/10))*5)))}
function aIdx(){return Math.min(9,aLv())}
function knightTier(){const u=_gu();const avg=Math.floor((Math.min(10,u.atk|0)+Math.min(10,u.def|0))/2);return avg<=1?0:avg<=3?1:avg<=5?2:avg<=7?3:avg===8?4:5}
function heroIdleKey(){return 'knight_t'+knightTier()}
const wNameOf=i=>WTN[Math.max(0,Math.min(9,i))],aNameOf=i=>ATN[Math.max(0,Math.min(9,i))];
function drawGearMarks(a){if(!a||a.dead||SIL||mode==='story'||mode==='title')return;const s=a.s,x=a.x+a.dx,y=(a.y||0)+16*s;
 const it=[[SV.up.atk,'#e2b25a'],[SV.up.def,'#9fb4cc'],[SV.up.sk0+SV.up.sk1+SV.up.sk2+SV.up.sk3,'#e0704a']];
 const w=30*s,h=17*s,gp=4*s,x0=x-(w*3+gp*2)/2;
 const rr=(bx,by,w2,h2,r)=>{c.beginPath();c.moveTo(bx+r,by);c.lineTo(bx+w2-r,by);c.quadraticCurveTo(bx+w2,by,bx+w2,by+r);c.lineTo(bx+w2,by+h2-r);c.quadraticCurveTo(bx+w2,by+h2,bx+w2-r,by+h2);c.lineTo(bx+r,by+h2);c.quadraticCurveTo(bx,by+h2,bx,by+h2-r);c.lineTo(bx,by+r);c.quadraticCurveTo(bx,by,bx+r,by);c.closePath()};
 c.save();c.textBaseline='middle';c.textAlign='left';
 for(let i=0;i<3;i++){const bx=x0+i*(w+gp);
  c.fillStyle='rgba(10,5,7,.8)';c.strokeStyle='#5a3a36';c.lineWidth=1.2;rr(bx,y,w,h,3*s);c.fill();c.stroke();
  if(i<2){const tcol=i===0?WTINT[wIdx()]:ATINT[aIdx()],lv=it[i][0],even=lv>=2&&lv%2===0;
   c.save();c.strokeStyle=tcol;c.globalAlpha=even?1:.82;c.lineWidth=even?1.55:.95;rr(bx+1.2*s,y+1.2*s,w-2.4*s,h-2.4*s,2.2*s);c.stroke();
   if(even){const gx=bx+w-2.4*s,gy=y+2.4*s,r=2.5*s,sh=.62+.38*Math.sin(GT*.006+i*1.7);c.globalAlpha=.55+.45*sh;c.fillStyle=tcol;c.shadowColor=tcol;c.shadowBlur=4*s;
    c.beginPath();c.moveTo(gx,gy-r);c.lineTo(gx+r*.32,gy-r*.32);c.lineTo(gx+r,gy);c.lineTo(gx+r*.32,gy+r*.32);c.lineTo(gx,gy+r);c.lineTo(gx-r*.32,gy+r*.32);c.lineTo(gx-r,gy);c.lineTo(gx-r*.32,gy-r*.32);c.closePath();c.fill()}
   c.restore();}
  c.save();c.translate(bx+8.5*s,y+h*.5);c.scale(s*.9,s*.9);
  if(i===0){L('M-4,4 L3,-5',INK,2.8);L('M-4,4 L3,-5','#f2e6c8',1.2);L('M-5.4,1.6 L-1.4,5.6',INK,2.4);L('M-5.4,1.6 L-1.4,5.6','#e2b25a',1)}
  else if(i===1){F('M0,-5 Q5,-4 5,-1 Q5,3 0,5.6 Q-5,3 -5,-1 Q-5,-4 0,-5Z','#9fb4cc',1.2);L('M0,-3.4 V4 M-3.2,0 H3.2',INK,.9)}
  else{F('M0,-6 Q3.4,-2.4 2,-.2 Q1,1.6 0,1.8 Q-1,1.6 -2,-.2 Q-3.4,-2.4 0,-6Z','#e0704a',1.1)}
  c.restore();
  c.font=`800 ${Math.round(11*s)}px Hahmlet,serif`;c.fillStyle=it[i][1];c.fillText(it[i][0],bx+15.5*s,y+h*.5+.6);}
 c.restore()}

function drawSpriteActor(a,img){
 const k=SKIN[a.k],p=a.p,S=img.naturalWidth||256,H=k.h,act=!!a.spr;
 const br=Math.sin(GT*.0024+a.seed)*(a.dead?0:1);
 const baseP=POSE[a.k==='hero'?'idle':(k.idle||'eidle')],baseLean=baseP?baseP.lean:0;
 const imgH=H*S/(S-8),imgW=imgH,pad=imgH*4/S;
 c.save();c.translate(a.x+a.dx,a.y||0);
 if(!SIL){const sw=Math.min(46,H*.27)*a.s,D0=a.dead?.5:1;
  c.fillStyle='rgba(5,3,4,.30)';c.beginPath();c.ellipse(0,5,sw*1.14,9.5*a.s,0,0,7);c.fill();
  c.fillStyle='rgba(3,2,3,.58)';c.beginPath();c.ellipse(0,3,sw*.8,5.6*a.s,0,0,7);c.fill();
  c.fillStyle='rgba(2,1,2,.78)';c.beginPath();c.ellipse(0,2,sw*.48,2.8*a.s,0,0,7);c.fill();
  if(AMB.a){c.globalAlpha=AMB.a*.5*D0;c.fillStyle=AMB.c;c.beginPath();c.ellipse(0,8,sw*1.3,11*a.s,0,0,7);c.fill()}}
 c.globalAlpha=a.al??1;
 // 원본 스프라이트의 고유 방향: 영웅·붉은 기수(bearer)·쇠사슬 간수(warden)=오른쪽(+1), 나머지 모든 적(항구 5종 포함)=왼쪽(-1).
 // 게임 로직의 a.face(+1=오른쪽, -1=왼쪽)를 스프라이트에 맞게 뒤집어 적용한다.
 const nat=(a.k==='hero'||a.k==='bearer'||a.k==='warden')?1:-1;
 const sqx=1+((a.sq||1)-1)*.45;
 c.scale(a.face*nat*a.s*sqx,a.s/sqx);
 const leanRot=Math.max(-.10,Math.min(.10,(p.lean-baseLean)*(act?.10:.18)));
 const rot=a.dead?(p.rot||0):leanRot+(p.rot||0)*.7;
 c.translate(0,(p.ly||0)*.9+br*.8);
 if(rot){c.translate(0,-H*.08);c.rotate(rot);c.translate(0,H*.08)}
 if(SIL){c.drawImage(tintImg(img,SIL),-imgW/2,pad-imgH,imgW,imgH)}
 else{
  c.drawImage(img,-imgW/2,pad-imgH,imgW,imgH);
  if(AMB.a){c.globalAlpha=(a.al??1)*AMB.a;c.drawImage(tintImg(img,AMB.c),-imgW/2,pad-imgH,imgW,imgH);c.globalAlpha=a.al??1}
  if(a.sq<.997&&!a.dead){const fa=Math.min(.5,(1-a.sq)*3);if(fa>.02){c.globalAlpha=(a.al??1)*fa;c.drawImage(tintImg(img,'#fff4e0'),-imgW/2,pad-imgH,imgW,imgH)}}
  if(a.gl>0){c.globalAlpha=(a.al??1)*Math.min(1,a.gl);c.drawImage(tintImg(img,'#fff3d0'),-imgW/2,pad-imgH,imgW,imgH);c.globalAlpha=a.al??1}
 }
 c.restore();
 if(a.k==='hero'&&!SIL)drawGearMarks(a)}
