// 그림 불러오기와 잘라 쓰기. atlas는 지도 칸과 마을, hero와 mon은 받은 그림으로 만든 3배 크기 영웅과 괴물
const INK='#120c12';let WORLD,SCN,BIG=[],PIN=[],FACE=[],ICON={},HOUSE={};const CUT={};
const loadImg=(src)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const Q=3;let ATLIMG;const HIMG={};function cut(n){if(CUT[n])return CUT[n];const hi=Object.keys(HEROES).find(i=>HEROES[i][n]),[x,y,w,h,ax,ay]=(hi?HEROES[hi]:ATLAS)[n],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(hi?HIMG[hi]:ATLIMG,x,y,w,h,0,0,w,h);c.ax=ax;c.ay=ay;c.k=hi||n[0]==='h'?1/Q:1/6;return CUT[n]=c}
async function loadArt(){await Promise.all(Object.keys(HEROES).map(async i=>HIMG[i]=await loadImg((/^\d/.test(i)?'hero':'mon_')+i+'.webp')));[ATLIMG,WORLD,...SCN]=await Promise.all(['atlas.webp','world.webp','bg_field.jpg','bg_forest.jpg','bg_castle.jpg','bg_coast.jpg','bg_mount.jpg','bg_swamp.jpg','dice.webp','equip.webp'].map(loadImg));
  KNIGHTS.forEach((_,i)=>{BIG[i]=[0,1,2,3].map(p=>cut('k'+i+'_'+p));PIN[i]=pin(i);FACE[i]=big(cut('f'+i),56).toDataURL()});
  for(const k of ['battle','chest','open','event','spring','boss','gate','treasure','town','elite','warp','slide'])ICON[k]=cut('i_'+k);for(const k in TOWNS)HOUSE[k]=cut('h'+k)}
const TEAM=['#a3261d','#2a5fb0','#8a5a26','#237a42','#5e2c94','#b03a78','#a87a1c','#6fa3c0'];
// 어떤 크기의 그림이든 화면용 3배 크기로 맞춘다
function big(s,n){if(s.width===n*Q)return s;const c=document.createElement('canvas');c.width=c.height=n*Q;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,n*Q,n*Q);return c}
function pin(i){const c=document.createElement('canvas');c.width=64*Q;c.height=76*Q;const x=c.getContext('2d');x.scale(Q,Q);const f=cut('f'+i),disc=(r,k)=>{x.fillStyle=k;x.beginPath();x.arc(32,32,r,0,7);x.fill()};x.fillStyle=INK;x.beginPath();x.moveTo(18,54);x.lineTo(32,76);x.lineTo(46,54);x.fill();disc(32,INK);disc(30,TEAM[i]);disc(26,INK);disc(25,'#4a4038');
  x.save();x.beginPath();x.arc(32,32,25,0,7);x.clip();x.imageSmoothingEnabled=false;x.drawImage(f,4,5,56,56);x.restore();return c}
const monster=(k,p)=>k==='shroom'?lit('m_'+k+'_'+p):cut('m_'+k+'_'+p);
// 숲거미: 어두운 숲에 묻히지 않게 둘레에만 옅은 달빛을 두른다 (몸 색은 그대로)
const LIT={};function lit(n){if(LIT[n])return LIT[n];const s=cut(n),r=rim(s,'#c4d6e2'),c=document.createElement('canvas');c.width=r.width;c.height=r.height;const x=c.getContext('2d');x.globalAlpha=.34;x.drawImage(r,0,0);x.globalAlpha=1;x.drawImage(s,r.ax-s.ax,r.ay-s.ay);c.ax=r.ax;c.ay=r.ay;c.k=s.k;return LIT[n]=c}
// 발 위치를 기준으로 그린다
const put=(x,s,px,py,z=1)=>{z*=s.k||1;x.drawImage(s,Math.round(px-s.ax*z),Math.round(py-s.ay*z),s.width*z,s.height*z)};
// 좌우로 뒤집은 그림 (결투 상대로 선 기사)
const mirror=c=>{if(c.mi)return c.mi;const o=document.createElement('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);o.ax=c.width-c.ax;o.ay=c.ay;o.k=c.k;return c.mi=o};
const BGF=['bg_field.jpg','bg_forest.jpg','bg_castle.jpg','bg_coast.jpg','bg_mount.jpg','bg_swamp.jpg'];
const flash=c=>{if(c.fl)return c.fl;const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.ax=c.ax;o.ay=c.ay;o.k=c.k;const x=o.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#ffe9d8cc';x.fillRect(0,0,o.width,o.height);return c.fl=o};
// 지역별 전투 배경: 0 새벽 들판, 1 숲 유적, 2 검은 성, 3 아침 해안, 4 붉은 협곡, 5 안개 늪. 그림은 16:9이고 화면 가운데 360칸을 기준으로 그린다
const SCENE={meadow:0,coast:3,forest:1,swamp:5,mount:4,dark:2};
// 가로로 넓은 화면(PC, 태블릿 가로)은 2단 배치. index.html의 맨 끝 @media와 같은 조건이어야 한다
const TWO=matchMedia('(min-width:700px) and (min-aspect-ratio:1/1)');
const isWide=()=>!TWO.matches&&innerWidth/innerHeight>=.75;
function scene(x,r,dy=0,h=270,wide=false){const i=SCENE[r],w=h*16/9,m=(w-360)/2,q=x.imageSmoothingEnabled;x.imageSmoothingEnabled=true;x.drawImage(SCN[i],-m-(!wide&&i===2?m*.75:0),dy,w,h);x.imageSmoothingEnabled=q}

// 무기, 갑옷 아이콘
// equip.webp는 8칸 두 줄: 윗줄 검 1~4와 갑옷 1~4, 아랫줄 도끼 1~4(보르그)와 창 1~4(미르)
const gear=(k,l,kn=0,c='')=>{const w=k==='w',axe=w&&kn===2,spear=w&&kn===3;return`<i class="gear ${c}" style="background-position:${(((w?WT[l]-1:AT[l]+3)+(spear?4:0))/7*100).toFixed(3)}% ${axe||spear?100:0}%"></i>`};
// 갑옷 빛: 그림 둘레에 색 테두리를 두른 판 (그림 뒤에 깔아 쓴다)
const rim=(s,col)=>{s.rm=s.rm||{};if(s.rm[col])return s.rm[col];const k=1/(s.k||1),r=3*k,P=Math.ceil(r*2.4),o=document.createElement('canvas'),m=document.createElement('canvas');o.width=m.width=s.width+P*2;o.height=m.height=s.height+P*2;const a=m.getContext('2d');a.drawImage(s,P,P);a.globalCompositeOperation='source-in';a.fillStyle=col;a.fillRect(0,0,m.width,m.height);
  const x=o.getContext('2d');for(const[q,al]of[[2.2,.10],[1.5,.18],[.8,.55]]){x.globalAlpha=al;for(let i=0;i<16;i++)x.drawImage(m,Math.cos(i*Math.PI/8)*r*q,Math.sin(i*Math.PI/8)*r*q)}o.ax=s.ax+P;o.ay=s.ay+P;o.k=s.k;return s.rm[col]=o};
