// 진행과 화면
{const $=i=>document.getElementById(i),SAVE='runemaster-re-1';let S=null,FAST=false,speed=1,sound=true,options=null,cam={x:240,y:800,z:2},want={x:240,y:800,z:2},drag=0,overview=false,pos=[];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>FAST?0:new Promise(r=>setTimeout(r,ms/speed));
const AI_SPD=.7; // 컴퓨터 기사 3명의 차례 대기(차례 알림·이동·점프·도착 뒤 대기)를 전부 ×0.7 — 30% 빠르게
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const K=p=>KNIGHTS[p.k],cur=()=>S.ord[S.turn];
// ── 소리
let AC,FX;const fx=(n,o,at)=>{if(FX&&sound&&!FAST)try{FX(n,o,at)}catch(e){}};
// 음악: 앞뒤 0.25초를 겹쳐 둔 음원을 정확한 길이로 반복해 끊김이 없다
// [반복 시작, 반복 길이(초)]: 도입부는 처음 한 번만 나오고 마디 단위로 반복한다
const SONG={world:[5.22,34.90993],battle:[7.84,32.43238],boss:[4.58,30],},HEAD={clear:2.78},VOL={clear:.72,world:.75,battle:.7,boss:.7,win:.72},BUF={};let bus,duck,tune='',now=null,resume=0;
const getSong=n=>BUF[n]||(BUF[n]=fetch(n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((y,n)=>AC.decodeAudioData(a,y,n))).catch(()=>{BUF[n]=null;return null}));
function hush(o,t){if(!o)return;const c=AC.currentTime;o.g.gain.cancelScheduledValues(c);o.g.gain.setValueAtTime(o.g.gain.value,c);o.g.gain.linearRampToValueAtTime(0,c+t);o.s.stop(c+t+.05)}
// 곡을 바꾼다. 앞 곡이 작아지는 동안 새 곡이 커지고, 지도 음악은 멈췄던 곳부터 이어진다
const FADE={world:1.3,battle:.7,boss:.7,clear:.03,win:.4};
async function song(n){if(!AC||FAST||tune===n)return;tune=n;const b=await getSong(n);if(tune!==n||!b)return;const s=AC.createBufferSource(),g=AC.createGain(),c=AC.currentTime,L=SONG[n],T=FADE[n];
  if(now&&now.n==='world'){const[a,l]=SONG.world;resume=now.o+c-now.t;if(resume>a+l)resume=a+(resume-a)%l}
  hush(now,n==='clear'?.3:T);s.buffer=b;if(L){s.loop=true;s.loopStart=L[0];s.loopEnd=L[0]+L[1]}const o=n==='world'?resume:HEAD[n]||0;g.gain.setValueAtTime(0,c);g.gain.linearRampToValueAtTime(VOL[n],c+T);s.connect(g).connect(duck);s.start(c,o);now={s,g,n,o,t:c}}
function music(){if(!AC){try{AC=new(window.AudioContext||webkitAudioContext)()}catch(e){return}bus=AC.createGain();bus.gain.value=sound?1:0;bus.connect(AC.destination);duck=AC.createGain();duck.connect(bus);FX=makeSfx(AC,bus);const wake=()=>{if(!document.hidden)AC.resume();else AC.suspend()};document.addEventListener('visibilitychange',wake);document.addEventListener('pointerdown',()=>{if(AC.state!=='running')AC.resume()})}
  AC.resume();song('world');getSong('battle').then(()=>getSong('clear')).then(()=>getSong('boss')).then(()=>getSong('win'))}
// ── 창
// ✕: x를 붙인 단추(안전한 선택)와 똑같이 움직인다. 단추가 하나뿐이면 그 단추. x:0이면 ✕를 띄우지 않는다
function ask(t,html,btns,art){if(FAST)return Promise.resolve(btns[btns.length-1].v);return new Promise(r=>{$('mt').textContent=t;$('mx').innerHTML=html;if(art)$('mx').prepend(art);$('mb').innerHTML='';let row;for(const b of btns){const e=document.createElement('button');e.innerHTML=b.card||(b.ic||'')+'<span>'+esc(b.t)+'</span>'+(b.s?'<small>'+esc(b.s)+'</small>':'');e.disabled=!!b.off;if(b.go)e.className='go';e.onclick=()=>{$('modal').hidden=true;fx('tap');r(b.v)};if(b.card){if(!row){row=document.createElement('div');row.className='cards';$('mb').append(row)}e.className='card l'+b.v;row.append(e)}else $('mb').append(e)}const sb=btns.length===1?(btns[0].x===0?null:btns[0]):btns.find(b=>b.x),X=$('bx');X.hidden=!sb;$('box').classList.toggle('hasx',!!sb);X.onclick=sb?()=>{$('modal').hidden=true;fx('tap');r(sb.v)}:null;$('modal').hidden=false;$('box').scrollTop=0;$('mb').querySelector('button:not(:disabled)')?.focus({preventScroll:true})})}
function say(t){if(FAST)return;const p=document.createElement('p');p.textContent=t;$('toast').append(p);while($('toast').children.length>3)$('toast').firstChild.remove();setTimeout(()=>p.remove(),4200/speed)}
const pic=(list,r,z=1)=>{const c=document.createElement('canvas');c.width=360*Q;c.height=168*Q;const x=c.getContext('2d');x.scale(Q,Q);x.imageSmoothingEnabled=false;scene(x,r,-86);list=Array.isArray(list)?list:[list];list.forEach((s,i)=>put(x,s,list.length===2?118+i*124:list.length>1?52+i*83:180,161,list.length>1?.84:z));return c};
// ── 상태
const mk=(k,me)=>({k,me,at:KEY.A,home:'A',lv:1,x:0,hp:st({k,lv:1,w:0,r:0}).hp,w:0,r:0,wl:0,rl:0,wm:0,rm:0,g:100,pot:1,beat:[],qs:{},done:[],charm:0,kills:0,died:0});
function fresh(k,diff){const o=KNIGHTS.map((_,i)=>i).filter(i=>i!==k).sort(()=>Math.random()-.5).slice(0,3);return{v:3,round:1,turn:0,ord:[0,1,2,3],diff,open:{},p:[mk(k,true),...o.map(i=>mk(i,false))],over:0}}
const save=()=>{if(!FAST)try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}},load=()=>{try{const s=JSON.parse(localStorage.getItem(SAVE));if(!s||s.over||!(s.v>=1&&s.v<=3))return null;s.ord=s.ord||[0,1,2,3];
  const free=KNIGHTS.map((_,i)=>i).filter(i=>!s.p.some(p=>p.k===i));for(const p of s.p)if(!KNIGHTS[p.k])p.k=free.shift();
  for(const p of s.p)for(const q of['wl','rl','wm','rm'])p[q]=p[q]||0;
  if(s.v<3)widen(s);for(const p of s.p)p.hp=Math.min(p.hp,st(p).hp);return s}catch(e){return null}};
// 예전(마을 6곳) 저장 판을 넓어진 지도로 옮긴다: 같은 구간의 비슷한 칸에 세우고, 넘은 관문과 끝낸 퀘스트는 인정한다
function widen(s){const old=[['A',7],['B',7],['C',8],['D',8],['E',7],['F',7]],home=[];let c=0;for(const[k,n]of old){home.push([k,c,n]);c+=n+1}
  for(const p of s.p){if(s.v===1&&p.beat.some(b=>b in{treant:1,serpent:1,ogre:1}))p.beat=[...new Set([...p.beat,'treant','serpent','ogre'])];
    let at=KEY[p.home]??KEY.A;if(s.v===2){const h=home.find(h=>p.at>=h[1]&&p.at<=h[1]+h[2]);if(h){const k=h[0]==='F'&&p.beat.includes('captain')?'I':h[0];at=KEY[k]+Math.min(p.at-h[1],4)}else if(p.at===c)at=KEY.I+4}
    p.at=at;p.qs={};if(p.q&&p.q.k&&!p.done.includes(p.q.k))p.qs[p.q.k]={n:0};delete p.q;for(const b of p.beat)for(const k of GATE[b]||[])if(!p.done.includes(k)){p.done.push(k);delete p.qs[k]}grant(p)}
  s.v=3;s.open={};s.duel=s.duel||{};s.moved=1}
// 금화 -20%는 내 수입에만 건다. 경쟁 기사까지 줄이면 경주가 느려져 오히려 쉬워진다 (난이도는 경쟁 기사의 수입 배율)
// 주사위 두 개로 빨라진 만큼 전투 보상을 줄여 성장 속도를 맞춘다
const PACE=.8;
const gain=(p,x,g,raw)=>{const m=raw&&p.me?1:raw?[.75,.9,1.05][S.diff]:PACE*(p.me?1.3:[.8,1.2,1.55][S.diff]);p.g+=Math.round(g*m*(p.me?1:1/GOLD));p.x+=Math.round(x*m);let up=0;while(p.x>=need(p.lv)){p.x-=need(p.lv);p.lv++;if(!p.wd)p.hp+=8;up++}if(up){say(K(p).n+' 레벨 '+p.lv+' 달성!');if(p.me)fx('level')};return up};
// 진행 중인 퀘스트 한 줄
function qText(p){const a=Object.keys(p.qs);return a.length?a.slice(0,2).map(k=>QUEST[k].n+' '+p.qs[k].n+'/'+QUEST[k].k).join(' · ')+(a.length>2?' 외 '+(a.length-2)+'개':''):p.done.length===Object.keys(QUEST).length?'모두 완료':'다음 마을에서 받아요'}
// 강적 퀘스트가 있으면 가장 가까운 강적을 지도에 표시한다
const qNode=p=>{if(!p.qs.H)return-1;const D=dist(p,p.at);return NODES.filter(n=>n.t==='elite'&&D[n.i]<900).sort((a,b)=>D[a.i]-D[b.i])[0]?.i??-1};
// 이동 선택지 표시: 이 칸에 닿으면 진행되거나 끝나는 내 퀘스트를 찾는다 (없으면 null)
const townBuy=(p,k)=>{const T=TOWNS[k];return(p.w<T.cap&&p.g>=COST[p.w])||(p.r<T.cap&&p.g>=COST[p.r])};
const townSpend=(p,k)=>{const s=st(p);return townBuy(p,k)||(p.g>=40&&p.pot<5)||(p.hp<s.hp&&p.g>=inn(p))};
function mvQuest(p,at){const n=NODES[at];if(!n)return null;const names=[];let done=false;
  for(const k in p.qs){const q=QUEST[k],a=p.qs[k];if(!a||a.n>=q.k)continue;let ok=false;
    if(q.t==='kill'||q.t==='dbl')ok=n.t==='battle';
    else if(q.t==='reg')ok=n.t==='battle'&&n.r===q.r;
    else if(q.t==='elite')ok=n.t==='elite'||(n.t==='boss'&&!p.beat.includes(n.boss)&&!missing(p,n.boss).length);
    else if(q.t==='buy')ok=n.t==='town'&&townBuy(p,n.k);
    else if(q.t==='spend')ok=n.t==='town'&&townSpend(p,n.k);
    if(!ok)continue;const nx=q.t==='spend'?Math.min(q.k,a.n+p.g):a.n+1;
    names.push(q.n+' '+nx+'/'+q.k);if(nx>=q.k)done=true}
  return names.length?{done,names}:null}
// 마을별 퀘스트 확인표: 미수락, 진행 중 n/k, 완료를 배지로 보여 준다
const qRow=(p,k)=>{const q=QUEST[k],d=p.done.includes(k),a=p.qs[k],n=a?a.n:0;return`<li class="${d?'ok':a?'on':'no'}"><p><b>${TOWNS[k].n}</b><i>${d?'완료':a?'진행 중 '+n+'/'+q.k:'미수락'}</i></p><p>${q.n}${a||d?'':' <small>'+q.d+'</small>'}</p>${a?`<small>${q.d} · ${q.w}</small>`:''}${a?`<span class="bar"><i style="width:${n/q.k*100}%"></i></span>`:''}</li>`};
const qTable=(p,ks)=>'<ul class="ql">'+ks.map(k=>qRow(p,k)).join('')+'</ul>';
// 다음에 막힐 관문과 남은 퀘스트
const nextGate=p=>NODES.filter(n=>n.boss&&!p.beat.includes(n.boss)).sort((a,b)=>LEFT[b.i]-LEFT[a.i])[0];
const nameOf=b=>b==='final'?'왕좌':BOSS[b].n+' 관문';
function qBoard(){const p=S.p[0],g=nextGate(p),gb=g?g.boss:'final',all=Object.keys(QUEST),left=missing(p,'final'),must=missing(p,gb),rest=left.filter(k=>!must.includes(k)),ok=all.filter(k=>!left.includes(k));
  return ask('남은 퀘스트 '+left.length+'개',(must.length?`<h3>${nameOf(gb)} 전에 꼭</h3>${qTable(p,must)}`:`<p class="tip">${left.length?nameOf(gb)+'에 바로 도전할 수 있어요.':'모두 끝냈어요. 관문만 넘으면 왕좌에 갈 수 있어요!'}</p>`)+(rest.length?`<h3>그다음 <small>마을에 닿거나 지나가면 받아요</small></h3>${qTable(p,rest)}`:'')+(ok.length?`<h3>완료 ${ok.length}/${all.length}</h3><p class="tip">${ok.map(k=>TOWNS[k].n).join(', ')}</p>`:''),[{t:'닫기',go:1,x:1}])}
const rank=p=>1+S.p.filter(o=>LEFT[o.at]<LEFT[p.at]).length;
const SERIF='"Noto Serif KR","Nanum Myeongjo",AppleMyungjo,Batang,serif';
// 그림판에 쓰는 글자를 미리 불러온다
try{document.fonts.load('900 29px '+SERIF,'0123456789-막힘음회복')}catch(e){}
// 계열 이름표: 파괴 / 치명 16% / 질풍 · 연격 16%
const tag=(k,l,ln,m)=>{const q=part(k,l,ln,m);return q.T?`<i class="ln l${ln}">${q.T.n}${q.x?(q.T.n===q.T.sn?' ':' · '+q.T.sn+' ')+q.x+'%':''}</i>`:''};
// 계열 이름만, 그리고 타고난 능력과 장비를 합친 특수 능력
const ln=(k,p)=>{const T=TREE[k][k==='w'?p.wl:p.rl];return T?`<i class="ln l${k==='w'?p.wl:p.rl}">${T.n}</i>`:''};
// k: 연속으로 피한 횟수. 회피율이 줄어든 동안은 줄어든 값과 ↓를 보여 준다
const chips=(p,k=0)=>perks(st(p)).map(q=>q[2]==='dodge'&&k?`<i class="pk low">${q[0]} <b>${+dodgeNow(q[1],k).toFixed(1)}% ↓</b></i>`:`<i class="pk">${q[0]} <b>${q[1]}%</b></i>`).join('');
const tagW=p=>tag('w',p.w,p.wl,p.wm),tagA=p=>tag('a',p.r,p.rl,p.rm);
let geared={};
function hud(){if(FAST)return;$('chips').innerHTML=S.p.map((p,i)=>`<button class="chip ${i===cur()?'on':''}" data-i="${i}" aria-label="${K(p).n} 정보"><img src="${FACE[p.k]}" alt=""><span><b>${K(p).n}</b>${rank(p)}위 Lv${p.lv}<div class="bar"><i style="width:${p.hp/st(p).hp*100}%"></i></div></span></button>`).join('');
  const p=S.p[0],s=st(p);$('me').innerHTML=`<span>체력 <b>${p.hp}/${s.hp}</b></span><span class="gr">${gear('w',p.w,p.k,geared.w!==p.w&&geared.w!=null?'new':'')}무기 <b>+${s.a}</b>${ln('w',p)}</span><span class="gr">${gear('a',p.r,0,geared.r!==p.r&&geared.r!=null?'new':'')}방어 <b>+${s.d}</b>${ln('a',p)}</span><span>금화 <b>${p.g}</b></span><span>물약 <b>${p.pot}</b></span><span class="pks">${chips(p)}</span><span class="qs">퀘스트 · ${qText(p)}</span>`;
  // 2단 배치에서만 보이는 진행 중 퀘스트
  {const a=Object.keys(p.qs);$('side').innerHTML=a.length?'<h3>진행 중인 퀘스트</h3>'+qTable(p,a):''}
  $('race').innerHTML='<i class="rail"></i>'+NODES.filter(n=>n.t==='town'||n.boss).map(n=>`<i class="${n.boss?'gt':'tw'}" style="left:${PROG(n.i)*100}%"></i>`).join('')+S.p.map((p,i)=>{const k=S.p.filter((o,j)=>j>i&&LEFT[o.at]===LEFT[p.at]).length;return`<img src="${FACE[p.k]}" alt="${K(p).n} ${rank(p)}위" class="${p.me?'me':''}" style="left:${PROG(p.at)*100}%;margin-top:${-k*4}px;margin-left:${k*9}px;z-index:${p.me?9:5-k};border-color:${TEAM[p.k]}">`}).join('');
  if(p.w!==geared.w||p.r!==geared.r)setTimeout(()=>geared={w:p.w,r:p.r},700);
  {const g=nextGate(p),b=$('gate');if(g){const d=dist(p,p.at)[g.i],n=missing(p,g.boss).length;b.hidden=!(n&&d<=9);b.innerHTML=d?`${nameOf(g.boss)}까지 ${d}칸 · <b>퀘스트 ${n}개 남음</b>`:`${nameOf(g.boss)} · <b>퀘스트 ${n}개 남음</b>`}else{b.hidden=true;b.innerHTML=''}const a=missing(p,'final').length;$('bq').innerHTML='퀘스트'+(a?`<b>${a}</b>`:'')}
  $('where').textContent=S.round+'일째 · '+REG[NODES[S.p[cur()].at].r].n}
function acts(h){$('act').innerHTML='';for(const b of h){const e=document.createElement(b.p?'p':'button');if(b.p)e.textContent=b.t;else{e.className=b.c||'';if(b.q){e.className+=' mq';e.setAttribute('aria-label',b.t+' · 퀘스트: '+b.q.names.join(', ')+(b.q.done?' 완료':''));e.innerHTML='<span class="mv-q'+(b.q.done?' done':'')+'"><i aria-hidden="true">★</i>'+(b.q.done?'퀘스트 완료':'퀘스트')+'</span><span class="mv-t">'+esc(b.t)+'</span>'}else e.textContent=b.t;e.disabled=!!b.off;e.onclick=b.f}$('act').append(e)}}
$('chips').onclick=e=>{const b=e.target.closest('.chip');if(!b||!$('modal').hidden)return;const p=S.p[b.dataset.i],s=st(p);ask(K(p).n+(p.me?'':' (컴퓨터)'),`<table class="info"><tr><td>특성<td><b>${K(p).role}</b><tr><td>레벨<td>${p.lv} · 다음까지 ${need(p.lv)-p.x}<tr><td>체력<td>${p.hp}/${s.hp}<tr><td>무기<td>${gear('w',p.w,p.k)}${WEAPON[p.w]} · 피해 +${s.a} ${tagW(p)}<tr><td>갑옷<td>${gear('a',p.r)}${ARMOR[p.r]} · 방어 ${s.d} ${tagA(p)}<tr><td>특수 능력<td>${perks(s).map(q=>{const b=K(p).b[q[2]]||0;return'<b>'+q[0]+' '+q[1]+'%</b>'+(b&&q[1]>b?' <small>기본 '+b+' + 장비 '+(q[1]-b)+'</small>':b?' <small>기본</small>':'')}).join('<br>')}<tr><td>금화, 물약<td>${p.g}, ${p.pot}개<tr><td>퀘스트<td>완료 ${p.done.length}/${Object.keys(QUEST).length}${p.me?'':Object.keys(p.qs).length?' · '+qText(p):''}<tr><td>넘은 관문<td>${p.beat.map(b=>BOSS[b].n).join(', ')||'없음'}<tr><td>쓰러진 횟수<td>${p.died}</table>`,[...(p.me?[{t:'남은 퀘스트 '+missing(p,'final').length,v:'q'}]:[]),{t:'닫기',go:1,x:1}],pic(BIG[p.k][0],NODES[p.at].r)).then(v=>v==='q'&&qBoard())};
// ── 지도 그리기
const mc=$('mc'),mx=mc.getContext('2d');let vw=0,vh=0,dpr=1;
const size=()=>{const r=$('map').getBoundingClientRect();dpr=Math.min(3,devicePixelRatio||1);vw=r.width;vh=r.height;mc.width=Math.round(vw*dpr);mc.height=Math.round(vh*dpr)};const ro=new ResizeObserver(()=>{size();if(S&&!overview)want.z=BZ()});ro.observe($('map'));
TWO.addEventListener('change',()=>{if(!$('title').hidden&&$('load').hidden)title()});
const BZ=()=>Math.max(2,Math.min(TWO.matches?4:3,vw/(TW*TS)));
function focus(i,z=BZ()){if(drag)return;want={x:NODES[i].x*TS,y:NODES[i].y*TS-8,z}}
function frame(t){requestAnimationFrame(frame);if(!S||$('app').hidden||!$('battle').hidden||!vw)return;
  const w=overview?{x:TW*TS/2,y:TH*TS/2,z:Math.min(vw/(TW*TS),vh/(TH*TS))}:want,k=still?1:.14;for(const a of['x','y','z'])cam[a]+=(w[a]-cam[a])*k;
  const z=cam.z*dpr,hw=mc.width/2/z,hh=mc.height/2/z,cl=(v,h,M)=>h*2>=M?M/2:Math.max(h,Math.min(M-h,v)),cx=cl(cam.x,hw,TW*TS),cy=cl(cam.y,hh,TH*TS);cam.ox=cx-hw;cam.oy=cy-hh;
  mx.setTransform(1,0,0,1,0,0);mx.fillStyle='#1c100c';mx.fillRect(0,0,mc.width,mc.height);mx.imageSmoothingEnabled=true;mx.imageSmoothingQuality='high';mx.setTransform(z,0,0,z,-Math.round(cam.ox*z),-Math.round(cam.oy*z));mx.drawImage(WORLD,0,0,TW*TS,TH*TS);
  const me=S.p[0],qn=qNode(me);
  for(const n of NODES){if(n.boss==='final'||n.t==='town')continue;const c=n.t==='boss'?(me.beat.includes(n.boss)?'gate':'boss'):(n.t==='chest'||n.t==='treasure')&&S.open[n.i]>S.round?'open':n.t;{const s=ICON[c];mx.drawImage(s,n.x*TS-s.ax*s.k,n.y*TS-s.ay*s.k,s.width*s.k,s.height*s.k)}}
  for(const n of NODES)if(n.to!=null){const o=NODES[n.to],x0=n.x*TS,y0=n.y*TS,x1=o.x*TS,y1=o.y*TS,s=n.t==='warp'?1:-1,cx=(x0+x1)/2+s*44,cy=(y0+y1)/2;mx.lineCap='round';for(const[w,c]of[[4,'#1a0f0acc'],[2.2,n.t==='warp'?'#7fe08a':'#ff8a5c']]){mx.strokeStyle=c;mx.lineWidth=w;mx.setLineDash([5,5]);mx.lineDashOffset=still?0:-t/60;mx.beginPath();mx.moveTo(x0,y0);mx.quadraticCurveTo(cx,cy,x1,y1);mx.stroke()}mx.setLineDash([])}
  if(options){const b=Math.sin(t/180);for(const i of options.keys()){const n=NODES[i],x=n.x*TS,y=n.y*TS;mx.strokeStyle='#fff';mx.lineWidth=2.5;mx.beginPath();mx.ellipse(x,y,15+b,11+b,0,0,7);mx.stroke();mx.strokeStyle='#d8382f';mx.lineWidth=1.2;mx.beginPath();mx.ellipse(x,y,17+b,13+b,0,0,7);mx.stroke()}}
  // 마을: 큰 금빛 칸, 은은한 빛, 바로 아래 이름표
  mx.textAlign='center';for(const k in TOWNS){const o=TOWNS[k],x=o.x*TS,y=o.y*TS,z=overview?3.5:1,s=ICON.town,r=30*z,gl=mx.createRadialGradient(x,y,4,x,y,r),pu=still?.6:.5+.2*Math.sin(t/420);gl.addColorStop(0,'rgba(255,214,110,'+pu+')');gl.addColorStop(1,'rgba(255,214,110,0)');mx.save();mx.translate(x,y);mx.scale(1,.72);mx.translate(-x,-y);mx.fillStyle=gl;mx.fillRect(x-r,y-r,r*2,r*2);mx.restore();
    mx.drawImage(s,x-s.ax*s.k*z,y-s.ay*s.k*z,s.width*s.k*z,s.height*s.k*z);
    mx.font='900 '+11*z+'px '+SERIF;const wd=mx.measureText(o.n).width+12*z,ty=overview?y+15*z:y-7,nx=overview?x:(x+23+wd-cam.ox)*cam.z>vw-78?Math.max(cam.ox+wd/2+3,x-23-wd/2):x+23+wd/2;{const pl=(d,c)=>{mx.fillStyle=c;mx.beginPath();mx.roundRect(nx-wd/2-d*z,ty-d*z,wd+2*d*z,(16+2*d)*z,(3+d)*z);mx.fill()},g=mx.createLinearGradient(0,ty,0,ty+16*z);g.addColorStop(0,'#fff3bd');g.addColorStop(.5,'#f3c556');g.addColorStop(1,'#cf922c');pl(2,'#2a160d');pl(1.2,'#f6dd95');pl(.4,'#5b3410');pl(0,g)}mx.fillStyle=INK;mx.fillText(o.n,nx,ty+12*z);
    // 끝내지 않은 퀘스트 배지: 받은 것은 빨간 !, 아직 못 받은 것은 회색 ?
    if(!me.done.includes(k)){const got=me.qs[k],bx=nx+wd/2+(overview?1:-1)*z,by=ty-1*z+(got&&!still?Math.sin(t/220)*1.2*z:0),R=6.2*z;for(const[r,c]of[[R+1.8*z,'#2a160d'],[R+.9*z,'#ffe08a'],[R,got?'#c4261c':'#6f6458']]){mx.fillStyle=c;mx.beginPath();mx.arc(bx,by,r,0,7);mx.fill()}mx.font='900 '+10*z+'px '+SERIF;mx.fillStyle='#fff6df';mx.fillText(got?'!':'?',bx,by+3.7*z)}}
  // 해안가 사냥 퀘스트(해안 순찰)가 진행 중이면 해안가 지역에 이름표를 띄운다 (마을 이름표와 같은 모양, 바다빛)
  if(coastOn(me)){const z=overview?3.5:1,x=COAST.x*TS,y=COAST.y*TS;mx.font='900 '+11*z+'px '+SERIF;const wd=mx.measureText(COAST.n).width+16*z,ty=y+(overview?8:-8)*z;{const pl=(d,c)=>{mx.fillStyle=c;mx.beginPath();mx.roundRect(x-wd/2-d*z,ty-d*z,wd+2*d*z,(16+2*d)*z,(4+d)*z);mx.fill()},g=mx.createLinearGradient(0,ty,0,ty+16*z);g.addColorStop(0,'#d9f7ff');g.addColorStop(.5,'#56bddc');g.addColorStop(1,'#22759c');pl(2,'#082030');pl(1.2,'#b9e8f5');pl(.4,'#0d3c55');pl(0,g)}mx.fillStyle='#06202f';mx.fillText(COAST.n,x,ty+12*z);}
  if(qn>=0){const n=NODES[qn],x=n.x*TS,y=n.y*TS-(n.t==='town'?44:28)+Math.sin(t/200)*3;mx.lineCap='round';for(const[w,c]of[[7.5,INK],[4.6,'#ffd84a']]){mx.strokeStyle=c;mx.lineWidth=w;mx.beginPath();mx.moveTo(x,y+2);mx.lineTo(x,y+8);mx.moveTo(x,y+14.5);mx.lineTo(x,y+14.6);mx.stroke()}mx.lineCap='butt'}
  // 말: 칸 위에 꽂힌 얼굴 메달
  const ord=[0,1,2,3].sort((a,b)=>(a===cur())-(b===cur())||pos[a].y-pos[b].y||b-a);for(const i of ord){const p=S.p[i],q=pos[i],on=i===cur(),grp=q.mv?[i]:[0,1,2,3].filter(j=>S.p[j].at===p.at&&!pos[j].mv),off=(grp.indexOf(i)-(grp.length-1)/2)*24,z=overview?1.45:on?.48:.42,x=q.x*TS+off*(overview?2:1),y=q.y*TS-1-(q.h||0)-(on&&!q.mv&&!still?Math.abs(Math.sin(t/300))*3:0);
    mx.fillStyle='#0006';mx.beginPath();mx.ellipse(x,q.y*TS,6,2.5,0,0,7);mx.fill();mx.drawImage(PIN[p.k],x-32*z,y-76*z,64*z,76*z);if(on||p.me){mx.strokeStyle=p.me?'#ffd35a':'#f4ead0';mx.lineWidth=on?2.2:1.4;mx.beginPath();mx.arc(x,y-44*z,31*z,0,7);mx.stroke()}}
}
let choose=null;{let sx,sy,mv,wx,wy;const m=$('mc');m.onpointerdown=e=>{sx=e.clientX;sy=e.clientY;mv=0;wx=cam.x;wy=cam.y;m.setPointerCapture(e.pointerId)};
 m.onpointermove=e=>{if(sx==null||overview)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!mv&&Math.hypot(dx,dy)<8)return;mv=1;drag=1;const hw=vw/2/cam.z,hh=vh/2/cam.z;want.x=cam.x=Math.max(hw,Math.min(TW*TS-hw,wx-dx/cam.z));want.y=cam.y=Math.max(hh,Math.min(TH*TS-hh,wy-dy/cam.z))};
 m.onpointercancel=()=>sx=null;m.onpointerup=e=>{sx=null;if(mv||!options||!choose)return;const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/cam.z+cam.ox,y=(e.clientY-r.top)/cam.z+cam.oy;let b=-1,bd=26/Math.min(1.4,cam.z)+4;for(const i of options.keys()){const n=NODES[i],d=Math.min(Math.hypot(n.x*TS-x,n.y*TS-y),n.boss==='final'?Math.hypot(n.x*TS-x,n.y*TS-24-y):99);if(d<bd){bd=d;b=i}}if(b>=0)choose(b)}}
$('bmap').onclick=()=>{overview=!overview;$('bmap').textContent=overview?'가까이':'지도'};
$('bq').onclick=$('gate').onclick=()=>{if($('modal').hidden&&S)qBoard()};
$('me').onclick=e=>{if(e.target.closest('.qs')&&$('modal').hidden&&S)qBoard()};
$('bspd').onclick=()=>{speed=speed===1?2.2:1;$('bspd').textContent=speed===1?'빠르게':'보통'};
const snd=v=>{sound=v;if(bus)bus.gain.setTargetAtTime(v?1:0,AC.currentTime,.05);for(const i of['bsnd','bsnd2','isnd']){const b=$(i);if(b)b.textContent=v?'소리':'음소거'}try{localStorage.setItem('runemaster-re-sound',v?'1':'0')}catch(e){}};$('bsnd').onclick=$('bsnd2').onclick=()=>snd(!sound);
try{if(localStorage.getItem('runemaster-re-sound')==='0')snd(false)}catch(e){}
// 브라우저는 첫 터치 전에는 소리를 막으므로, 첫 터치 때 첫 화면 음악을 켠다
for(const e of['pointerup','keydown'])document.addEventListener(e,()=>{if(!AC)music()});
const help=()=>ask('놀이 방법','<p>주사위 2개를 굴려 합만큼 앞이나 뒤로 이동해요. <b>같은 눈(더블)이면 한 번 더</b> 굴려요. 마을에서는 눈이 남아도 멈출 수 있고, 성까지 남은 칸으로 순위를 매겨요.</p><p>마을 사이마다 샛길이 하나씩 있어요. 짧은 샛길에는 보상이 큰 강적이, 긴 샛길에는 보물이 많아요. 초록 화살표 칸은 지름길, 바위 칸은 산사태예요.</p><p><b>피해 = 주사위 2개 + 무기 − 상대 방어.</b> 같은 눈이 나오면 1.5배이고 한 번 더 공격해요. 추가 굴림은 이동도 공격도 두 번까지예요.</p><p>마을에서 장비를 살 때 <b>계열</b>을 골라요. 무기는 파괴(공격력), 치명(피해 2배), 질풍(한 번 더 공격), 갑옷은 철벽(방어력), 수호(막으면 반격), 그림자(회피)예요. 회피율은 연달아 피할 때마다 절반이 되고, 한 번 맞으면 돌아와요. 같은 계열을 이어 사면 숙련 보너스가 붙고, 언제든 갈아탈 수 있어요.</p><p><b>퀘스트를 끝내야 관문 보스를 만날 수 있어요.</b> 마을에 닿거나 지나가면 저절로 받고, 조건을 채우면 어디서든 바로 완료돼요. 관문 넷을 넘고 재상을 먼저 쓰러뜨리면 승리합니다.</p><p>보스가 큰 공격을 준비하면 꼭 막으세요. 막은 다음 공격은 1.6배예요. 쓰러지면 금화 절반을 잃고 마지막 마을에서 깨어나요.</p>',[{t:'알겠어요',go:1,x:1},...(S&&S.round>1?[{t:'첫 화면으로',s:'자동 저장됨',v:'home'}]:[])]);
// 전체화면. 막힌 창이나 지원하지 않는 기기(아이폰 등)에서는 안내만 띄운다
const NOFS="이 브라우저/창에서는 전체화면을 지원하지 않아요. 브라우저 메뉴나 '홈 화면에 추가'로 크게 볼 수 있어요.";
let tipT=0;const tip=t=>{const e=$('tip');e.textContent=t;e.hidden=false;clearTimeout(tipT);tipT=setTimeout(()=>e.hidden=true,5200)};
const fsOn=()=>document.fullscreenElement||document.webkitFullscreenElement,fsSync=()=>{const on=!!fsOn();$('bfs').textContent=on?'나가기':'전체';for(const i of['bfs2','ifs']){const b=$(i);if(b)b.textContent=on?'나가기':'전체화면'}for(const i of['bfs','bfs2','ifs']){const b=$(i);if(b)b.setAttribute('aria-pressed',on)}if(on)$('tip').hidden=true};
const fsToggle=async()=>{const D=document,E=D.documentElement;try{if(fsOn())return void await(D.exitFullscreen||D.webkitExitFullscreen).call(D);const go=E.requestFullscreen||E.webkitRequestFullscreen;if(!go||!(D.fullscreenEnabled||D.webkitFullscreenEnabled))return tip(NOFS);await go.call(E);setTimeout(()=>fsOn()||tip(NOFS),900)}catch(e){tip(NOFS)}};
for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,fsSync);$('bfs').onclick=$('bfs2').onclick=$('ifs').onclick=fsToggle;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden&&!$('bx').hidden)$('bx').click()});
$('bhelp').onclick=async()=>{if($('modal').hidden&&await help()==='home')location.reload()};
// ── 주사위와 이동
// 입체 주사위: 여섯 면을 붙인 정육면체. TURN은 각 눈이 앞을 보게 하는 회전
const TURN=[,[0,0],[-90,0],[0,-90],[0,90],[90,0],[0,180]];
const cube=n=>'<span class="d3"><i class="sh"></i><span class="bob"><span class="cube" style="transform:rotateX('+TURN[n][0]+'deg) rotateY('+TURN[n][1]+'deg)">'+[1,2,3,4,5,6].map(k=>'<i class="f f'+k+'"></i>').join('')+'</span></span></span>';
const flat=n=>'<span class="d3"><i class="f flat f'+n+'"></i></span>';
// 나무 탁자에 부딪히는 짧은 소리
let NB;function knock(at,f,v,d=.045){if(!AC||!sound||FAST)return;if(!NB){NB=AC.createBuffer(1,AC.sampleRate*.3,AC.sampleRate);const q=NB.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1}
  const t=AC.currentTime+at,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),o=AC.createOscillator(),h=AC.createGain();s.buffer=NB;b.type='bandpass';b.frequency.value=f;b.Q.value=1.6;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0004,t+d);s.connect(b).connect(g).connect(bus);s.start(t,Math.random()*.1,d+.02);
  o.type='triangle';o.frequency.setValueAtTime(f*.34,t);o.frequency.exponentialRampToValueAtTime(f*.2,t+d);h.gain.setValueAtTime(v*.55,t);h.gain.exponentialRampToValueAtTime(.0004,t+d*1.3);o.connect(h).connect(bus);o.start(t);o.stop(t+d*1.4)}
// 튀는 높이(위쪽이 음수)와 바닥에 닿는 순간. 전체 0.74초
const HOP=[[0,-1],[.30,0],[.46,-.46],[.62,0],[.72,-.16],[.82,0],[1,0]],HIT=[.30,.62,.82];
async function tumble(el,nums,drop,side){el.innerHTML=nums.map(cube).join('');const T=740/speed,ds=[...el.querySelectorAll('.d3')];if(still){await wait(260);return}
  ds.forEach((d,i)=>{const n=nums[i],[rx,ry]=TURN[n],dl=i*55/speed,sg=i%2?-1:1,o={duration:T,delay:dl,fill:'backwards'};
    d.querySelector('.cube').animate([{transform:`rotateX(${rx+(540+Math.random()*180)}deg) rotateY(${ry-sg*(620+Math.random()*200)}deg) rotateZ(${sg*200}deg)`},{transform:`rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(0deg)`}],{...o,duration:T*.84,easing:'cubic-bezier(.16,.62,.32,1)'});
    d.querySelector('.bob').animate([...HOP.map(([t,y],k)=>({offset:t,transform:`translate(${side*(1-Math.min(1,t/.82))**1.4}px,${y*drop}px) scale(1)`,easing:k%2?'cubic-bezier(.2,.6,.4,1)':'cubic-bezier(.6,0,.8,.4)'})).slice(0,-1),{offset:.90,transform:'translate(0,0) scale(1.16)',easing:'ease-out'},{offset:.96,transform:'translate(0,0) scale(.96)'},{offset:1,transform:'translate(0,0) scale(1)'}],o);
    d.querySelector('.sh').animate(HOP.map(([t,y])=>({offset:t,transform:`translateX(${side*(1-Math.min(1,t/.82))**1.4}px) scale(${1+y*.5})`,opacity:1+y*.75})),o);
    HIT.forEach((h,k)=>knock((dl+h*T)/1000,[1500,1900,900][k]*(1+Math.random()*.15),[.30,.20,.42][k],[.04,.035,.075][k]))});
  await new Promise(r=>setTimeout(r,T+(nums.length-1)*55/speed));
  ds.forEach((d,i)=>{if(nums[i]!==6)return;d.insertAdjacentHTML('beforeend','<i class="glow"></i>'+Array.from({length:10},(_,k)=>'<i class="sp" style="--a:'+k*36+'deg;--r:'+(k%2?1.05:.8)+'"></i>').join(''));fx('six')})}
// 이동 주사위 두 개. 같은 눈이면 이번 이동을 마친 뒤 한 번 더 굴린다(more: 추가 굴림이 남았는지)
async function roll(p,more){const d=[d6(),d6()],dbl=d[0]===d[1];if(FAST)return d;if(!p.me){if(dbl&&more){fx('dbl',{v:.4});say(K(p).n+', 더블! 한 번 더!')}return d}
  $('die').hidden=false;await tumble($('die'),d,120,150);if(dbl){$('die').insertAdjacentHTML('beforeend','<b class="dbl">'+(more?'더블! 한 번 더!':'더블!')+'</b>');if(more)fx('dbl');else say(CAPMSG);await wait(more?1100:900)}else await wait(420);$('die').hidden=true;return d}
async function walk(i,path){const p=S.p[i],q=pos[i];if(!FAST)q.mv=1;for(const n of path){const a=NODES[p.at],b=NODES[n];if(!FAST){focus(n);if(Math.abs(b.x-a.x)>.2)q.left=b.x<a.x;const T=(p.me?190:130*AI_SPD)/speed,t0=performance.now();fx('step',{v:p.me?1:.45});await new Promise(r=>{const f=()=>{const k=Math.min(1,(performance.now()-t0)/T);q.x=a.x+(b.x-a.x)*k;q.y=a.y+(b.y-a.y)*k;q.h=Math.sin(k*Math.PI)*9;k<1?setTimeout(f,16):r()};f()})}p.at=n}q.mv=0;q.x=NODES[p.at].x;q.y=NODES[p.at].y;q.h=0;hud()}
async function hop(i,to,up){const p=S.p[i],q=pos[i],a={x:q.x,y:q.y},b=NODES[to];p.at=to;if(!FAST){q.mv=1;focus(to);const T=(p.me?900:900*AI_SPD)/speed,t0=performance.now();await new Promise(r=>{const f=()=>{const k=Math.min(1,(performance.now()-t0)/T);q.x=a.x+(b.x-a.x)*k;q.y=a.y+(b.y-a.y)*k;q.h=up?Math.sin(k*Math.PI)*46:Math.abs(Math.sin(k*18))*4;k<1?setTimeout(f,16):r()};f()});q.mv=0}q.x=b.x;q.y=b.y;q.h=0;hud()}
const jump=i=>{const p=S.p[i];pos[i]={x:NODES[p.at].x,y:NODES[p.at].y,h:0,mv:0}};
// ── 전투
async function battle(i,m){const p=S.p[i];let b;if(!p.me||FAST){b=auto(p,m)}else b=await stage(p,m);p.hp=Math.max(0,b.p.hp);p.pot=b.p.pot;prog(p,'dbl',b.nd);prog(p,'pot',b.np);
  if(b.end==='win'){p.kills++;prog(p,'kill');prog(p,'reg',1,NODES[p.at].r);if(m.el||m.boss)prog(p,'elite');gain(p,m.x,m.g);if(!p.me)say(K(p).n+', '+m.n+' 격파')}
  else if(b.end==='flee'){if(!p.me)say(K(p).n+', '+m.n+'에게서 후퇴')}
  else{const lost=p.g>>1;p.g-=lost;p.died++;if(p.wd)p.hp=Math.max(1,p.hp);else p.hp=st(p).hp;p.at=KEY[p.home];jump(i);say(K(p).n+' 쓰러짐! '+TOWNS[p.home].n+(p.wd?'로 후퇴 (결투의 상처 그대로)':'에서 회복'));if(p.me){focus(p.at);await ask('쓰러졌다…',`<p>${esc(m.n)}에게 졌어요. 금화 ${lost}을 잃고 ${TOWNS[p.home].n}에서 깨어났습니다.</p><p>더 좋은 무기와 갑옷을 갖춘 뒤 다시 도전해 보세요.</p>`,[{t:'다시 일어선다',go:1}])}}
  hud();return b.end}
async function throwDice(e){const el=$('calc'),foe=e.w==='m';if(e.how===1||e.how===2){el.innerHTML='<span class="rolls">'+e.d.map(v=>flat(v)).join('')+'</span>';knock(0,1500,.25,.04);await wait(140)}else await tumble(el,e.d,46,foe?90:-90);if(e.f){await wait(e.how?0:90);el.insertAdjacentHTML('beforeend',`<span class="eq">+ ${e.f[0]} − ${e.f[1]}${e.f[2]?`<em>${e.f[2]}</em>`:''}</span><b class="${foe?'foe':''}">${e.g}</b>`);await wait(e.how?170:380)}else await wait(280)}
// 무기 단계별 베기: 색, 번짐, 굵기, 불꽃
const SLASH=[,{c:'255,250,235',g:'255,255,255',w:5,sp:['#fff6e0','#d8c8a8']},{c:'235,244,255',g:'190,205,225',w:7,sp:['#ffffff','#c9d6e8','#9fb2cc']},{c:'190,240,255',g:'60,170,255',w:9,sp:['#d8f8ff','#5cc8ff','#2f7dff']},{c:'255,240,170',g:'255,90,30',w:11,sp:['#fff2b0','#ffc53a','#ff5a2a']}];
// 갑옷 단계별 빛
const AURA=[,'#fff4dd','#dfe9f5','#58bcff','#ffc83d'];
const RUNE=[[[0,-5],[0,5]],[[0,-3],[4,0]],[[0,-5],[4,-2]],[[-3,-5],[3,5]],[[3,-5],[-3,5]],[[-3,-1],[3,-1]]];
// 타격 세기 0~1: 나올 수 있는 피해 범위에서 얼마나 높게 나왔는지(60%)와 상대 최대 체력을 얼마나 깎았는지(40%). 더블과 강공격은 늘 '강'
const power=(g,base,max,share,top)=>{const lo=Math.max(0,base+2),hi=Math.max(lo+1,base+12),v=.6*Math.max(0,Math.min(1,(g-lo)/(hi-lo)))+.4*Math.min(1,g/max/share);return top?Math.max(.82,Math.min(1,v+.15)):v};
// 흔들림: 약 5~6px 120ms, 중 12~16px 200ms, 강 24~32px 320ms와 40~60ms 멈칫
const LV=p=>{const q=p<.35?[5+p/.35,120,0,'약']:p<.7?[12+(p-.35)/.35*4,200,0,'중']:[24+(p-.7)/.3*8,320,40+(p-.7)/.3*20,'강'],k=speed>1?.7:1;return{px:q[0],ms:q[1]*k,stop:q[2]*k,n:q[3]}};
let lastHit=null;
// dir: 맞은 쪽으로 먼저 확 밀린 뒤 반대로 튕기며 잦아든다. 그림은 액자 안에서 80%, 액자가 20%를 함께 움직여 합이 px가 되고, 글과 버튼은 4분의 1만
// 살짝 확대하고 액자 뒤에 같은 배경을 깔아 두어 크게 밀려도 빈 곳이 보이지 않는다
function shake(p,dir,f,red){const L=LV(p),n=Math.max(4,Math.round(L.ms/28)),c=$('bc'),z=Math.min(1.35,Math.max(1,c.clientWidth/390));lastHit={p:+p.toFixed(2),...L,red:!!red};
  if(!still){f.hold=L.stop;const big=1+Math.min(.09,L.px*z*1.6/Math.max(1,c.clientWidth)),kf=(m,zoom)=>{const sc=zoom?` scale(${big.toFixed(3)})`:'',a=[{transform:'none'}];for(let i=0;i<n;i++){const d=Math.pow(1-i/n,1.3)*L.px*z*m,s=i%2?-1:1;a.push({transform:`translate(${(dir*s*d).toFixed(1)}px,${((i%4<2?1:-1)*d*(.4+Math.random()*.25)).toFixed(1)}px) rotate(${(p>.35?s*dir*d*(p>.7?.05:.025):0).toFixed(2)}deg)${sc}`})}a.push({transform:'none'});return a};
    const o={duration:L.ms,delay:L.stop,easing:'linear'};c.animate(kf(.8,1),o);$('bf').animate(kf(.2),o);$('bi').animate(kf(.25),o)}
  if(red)$('hurt').animate([{opacity:0},{opacity:Math.min(1,.45+p*.55),offset:.12},{opacity:Math.min(1,.4+p*.45),offset:.35},{opacity:0}],{duration:still?260:Math.max(260,L.ms*1.5+L.stop),easing:'ease-out'});
  // 큰 타격 순간에는 음악을 잠깐 눌러 소리가 앞으로 나오게 한다
  if(AC&&duck&&p>.35){const t=AC.currentTime,d=duck.gain;d.cancelScheduledValues(t);d.setValueAtTime(1-.55*p,t);d.linearRampToValueAtTime(1,t+.18+.25*p)}
  return L.stop}
async function stage(p,m){const wt=WT[p.w],at=AT[p.r],SL=SLASH[wt],AU=AURA[at];const b=fight(p,m),c=$('bc'),x=c.getContext('2d'),A=BIG[p.k],B=m.kn?[0,1,2,3].map(i=>mirror(BIG[m.k][i])):[monster(m.k,0),monster(m.k,1)],GX=92,MX=262,GY=240;
  const f={ax:0,bx:0,ap:0,bp:0,af:0,bf:0,n:[],bits:[],cut:0,gh:0,hold:0,stop:0,arm:0,bolt:0,bl:[],dead:0,down:0,sh:0,pk:0,mk:0,fl:0,rev:0};const wide=isWide(),W=wide?480:360,ox=(W-360)/2;c.width=W*Q;c.height=270*Q;c.className=wide?'wd':'';const RGN=m.boss?'dark':m.r||NODES[p.at].r;$('bf').className=c.className;$('bf').style.backgroundImage='url('+BGF[SCENE[RGN]]+')';let run=true;x.imageSmoothingEnabled=false;
  const spark=(px,py,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,v=1.5+Math.random()*(2.5+wt);f.bits.push({x:px,y:py,u:Math.cos(a)*v,v:Math.sin(a)*v-1.2,l:16+Math.random()*14,c:SL.sp[i%SL.sp.length],k:wt>1?1:0})}if(wt===3)for(let i=0;i<7;i++)f.bits.push({x:px-34+Math.random()*70,y:py-46+Math.random()*80,u:0,v:-.7,l:34+Math.random()*16,c:'#8fe4ff',r:[i%2,2+i%4],fl:1})};
  const bolt=()=>{const L=[];for(let k=0;k<3;k++){let bx=f.cx-46+k*42+Math.random()*16,by=8;const P=[[bx,by]];while(by<176){by+=14+Math.random()*14;bx+=(f.cx-4-bx)*.18+(Math.random()-.5)*26;P.push([bx,by])}L.push(P)}return L};
  const burst=(px,py,col)=>{for(let i=0;i<16;i++)f.bits.push({x:px,y:py,u:(Math.random()-.5)*5,v:-Math.random()*4-1,l:24+Math.random()*12,c:col})};
  const draw=t=>{if(!run)return;requestAnimationFrame(draw);if(t<f.stop)return;const s=f.sh>0?(f.sh--,Math.random()*6-3):0;if(f.hold){f.stop=t+f.hold;f.hold=0}x.setTransform(Q,0,0,Q,ox*Q,0);scene(x,RGN,0,270,wide);x.setTransform(Q,0,0,Q,((s|0)+ox)*Q,0);
    x.fillStyle='#0007';x.beginPath();x.ellipse(GX+f.ax,GY,44,8,0,0,7);if(f.dead<.6)x.ellipse(MX+f.bx,GY,m.boss?72:50,m.boss?12:9,0,0,7);x.fill();
    const o=still?0:Math.round(Math.sin(t/420)),o2=still?0:Math.round(Math.sin(t/380+1));
    const ds=B[f.bp];x.globalAlpha=1-f.dead;put(x,f.bf-->0?flash(ds):ds,MX+f.bx,GY+o2+f.dead*26);x.globalAlpha=1;
    const as=A[f.ap],gu=f.ap===2&&!f.down;if((f.arm>0||gu)&&!f.down){if(f.arm>0)f.arm--;x.globalAlpha=Math.min(1,Math.max(f.arm/16,gu?(at===1?.28:.5+.22*Math.sin(t/160)):0));put(x,rim(as,AU),GX+f.ax,GY+o);x.globalAlpha=1}
    if(f.down){x.save();x.translate(GX+58*Math.min(1,f.down),GY-8);x.rotate(-1.45*Math.min(1,f.down));f.down<1&&(f.down+=.06);put(x,as,0,0);x.restore()}else{if(f.gh>0){f.gh--;for(const q of[.34,.67]){x.globalAlpha=.28*(1-q)*f.gh/5;put(x,as,GX+f.ax*q,GY+o)}x.globalAlpha=1}put(x,f.af-->0?flash(as):as,GX+f.ax,GY+(f.ap===3&&!still?-Math.round(Math.abs(Math.sin(t/260))*6):o))};
    if(f.cut>0){f.cut--;const q=f.cut/11,arc=(r,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.arc(f.cx-34,f.cy+10,r,-1.15+(1-q)*.5,.6+(1-q)*.45);x.stroke()};x.lineCap='round';if(wt>1){arc(62,SL.w*2.6*q+2,`rgba(${SL.g},${q*.28})`);arc(62,SL.w*1.5*q+2,`rgba(${SL.g},${q*.5})`)}arc(62,SL.w*q+1,`rgba(${SL.c},${q})`);if(wt>2)arc(48,SL.w*.5*q+1,`rgba(${SL.g},${q*.8})`);x.lineCap='butt'}
    if(f.bolt>0){if(f.bolt%3===0)f.bl=bolt();f.bolt--;const q=f.bolt/14;x.fillStyle=`rgba(255,190,70,${q*.16})`;x.fillRect(-60,0,480,270);x.lineJoin='round';for(const[w,c]of[[9,`rgba(255,70,20,${q*.35})`],[4.5,`rgba(255,170,40,${q*.9})`],[1.8,`rgba(255,252,220,${q+.2})`]]){x.strokeStyle=c;x.lineWidth=w;for(const P of f.bl){x.beginPath();P.forEach((z,i)=>i?x.lineTo(...z):x.moveTo(...z));x.stroke()}}x.lineJoin='miter'}
    for(const q of f.bits){q.x+=q.u;q.y+=q.v;if(!q.fl)q.v+=q.k?.12:.32;q.l--;if(q.r){x.globalAlpha=Math.min(1,q.l/14);for(const[w,c]of[[4,'#2f8dff88'],[1.6,'#dff8ff']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();for(const k of[0,...q.r]){const[a,z]=RUNE[k];x.moveTo(q.x+a[0]*1.4,q.y+a[1]*1.4);x.lineTo(q.x+z[0]*1.4,q.y+z[1]*1.4)}x.stroke()}x.globalAlpha=1}else if(q.k){x.strokeStyle=q.c;x.lineWidth=2.2;x.globalAlpha=Math.min(1,q.l/10);x.beginPath();x.moveTo(q.x,q.y);x.lineTo(q.x-q.u*2.6,q.y-q.v*2.6);x.stroke();x.globalAlpha=1}else{x.fillStyle=q.c;x.fillRect(q.x|0,q.y|0,3,3)}}f.bits=f.bits.filter(q=>q.l>0);
    if(b.tele){x.fillStyle=t%300<150?'#e0452c':'#ffd9a0';const ty=m.boss?4:34;x.strokeStyle=INK;x.lineWidth=3;for(const[a,h]of[[0,22],[26,8]]){x.strokeRect(MX-4,ty+a,9,h);x.fillRect(MX-4,ty+a,9,h)}}
    if(f.fl>0){f.fl--;x.fillStyle=f.fl>22?`rgba(230,20,30,${f.fl/110})`:`rgba(150,40,230,${f.fl/60})`;x.fillRect(-60,0,480,270)}
    x.font='900 29px '+SERIF;x.textAlign='center';x.lineJoin='round';for(const n of f.n){n.y-=n.v||.7;n.l--;const k=(still?1:1+Math.max(0,n.l-(n.v?59:46))/8*.55)*(n.s||1);x.save();x.translate(n.x,n.y);x.scale(k,k);x.globalAlpha=Math.min(1,n.l/10);const g=x.createLinearGradient(0,-24,0,3);g.addColorStop(0,'#fffdf0');g.addColorStop(.45,n.c);g.addColorStop(1,n.c2||n.c);x.strokeStyle='#0007';x.lineWidth=9;x.strokeText(n.t,0,2.5);x.strokeStyle='#2a0b06';x.lineWidth=6;x.strokeText(n.t,0,0);x.fillStyle=g;x.fillText(n.t,0,0);x.restore()}f.n=f.n.filter(n=>n.l>0)};
  const FOE=m.kn?S.p.find(q=>q.k===m.k):null;
  const pop=(t,x,y,c,c2,s=1)=>f.n.push({t,x,y,l:68,c,c2,s,v:.35});
  const bars=()=>{$('hn').innerHTML=K(p).n+'<small>'+b.p.hp+'/'+b.p.max+'</small><span class="hg">'+gear('w',p.w,p.k)+gear('a',p.r)+'</span>';$('perk').innerHTML=FOE?chips(p,f.pk)+'<span class="vsr">'+chips(FOE,f.mk)+'</span>':ln('w',p)+ln('a',p)+chips(p,f.pk);$('hb').style.width=b.p.hp/b.p.max*100+'%';$('mn').innerHTML=esc(f.rev?'재상 카르벤':m.n)+(f.rev?'<i class="ph2">2차전</i>':'')+(FOE?'<span class="hg" style="margin-left:2px">'+gear('w',FOE.w,FOE.k)+gear('a',FOE.r)+'</span>':'')+'<small>'+b.m.hp+'/'+b.m.max+'</small>';$('mbh').style.width=b.m.hp/b.m.max*100+'%'};
  const idle=()=>$('calc').innerHTML=`<span class="eq">주사위 2개 + 무기 ${b.p.a} − 방어 ${b.m.d} = 피해</span>`;
  song(m.boss||m.kn?'boss':'battle');$('battle').hidden=false;$('blog').textContent=m.kn?K(p).n+' 대 '+m.n+'! 기사의 결투가 시작된다.':m.boss?ga(m.n)+' 길을 막아섰다!':ga(m.n)+' 나타났다!';bars();idle();requestAnimationFrame(draw);if(m.kn){fx('clang');fx('start',{v:.8},.25)}else fx(m.boss?'boss':'cry',{k:m.k});if(m.boss)f.sh=20;
  while(!b.end){const a=await new Promise(r=>{$('bb').innerHTML='';for(const[t,v,off]of[['주사위 굴려 공격','attack'],['막기','guard'],[m.kn?'물약 금지':'물약 '+b.p.pot,'potion',!b.p.pot||b.p.hp>=b.p.max],[m.kn?'물러나기':'도망','flee',m.boss]]){const e=document.createElement('button');e.textContent=t;e.disabled=!!off;if(v==='attack')e.className='go';e.onclick=()=>r(v);$('bb').append(e)}});
    for(const e of $('bb').children)e.disabled=true;f.pk=b.p.dk||0;f.mk=b.m.dk||0;const hp0=b.p.hp,mh0=b.m.hp,tl0=b.tele,ev=act(b,a),fin=[b.p.hp,b.m.hp],tl=b.tele;b.p.hp=hp0;b.m.hp=mh0;b.tele=tl0;f.ap=0;
    for(const e of ev){const nx=ev[ev.indexOf(e)+1];if(e.w==='p'||e.w==='m'||e.w==='f'){if(e.how===3){pop('더블! 한 번 더!',150,40,'#ffe27a','#e8641a',.86);fx('dbl');$('blog').textContent='더블! 한 번 더! '+(e.w==='p'?K(p).n:m.n)+'의 추가 공격.';await wait(520)}else if(e.how){const y=e.how===1;pop(y?'연격!':'반격!',e.w==='m'?MX-6:GX+8,70,y?'#7fd4ff':'#ffd35a',y?'#2f7dff':'#e08a1a',.95);if(!y)fx('block',{v:.9})}if(e.how!==3)$('blog').textContent=e.how?e.how===1?(e.w==='m'?m.n+'의 연격!':'연격! 틈을 놓치지 않는다.'):e.w==='m'?m.n+'의 반격!':'막아 냈다. 그대로 반격!':e.w==='p'?K(p).n+', 공격 주사위를 굴린다.':e.w==='f'?'틈을 노린다. 3 이상이면 도망 성공.':m.n+'의 공격 주사위.';await throwDice(e);if(e.pk!=null){f.pk=e.pk;f.mk=e.mk}}
      if(e.w==='p'&&e.dodge){f.ap=1;f.ax=58;fx('swing');f.bx=34;fx('dodge');await wait(110);pop(e.mk>1?e.mk+'연속 회피!':'회피!',MX-10,84,'#c9f6ff','#4cb8e8',e.mk>1?.8:1.05);pop('회피율 ×½',MX-10,114,'#dbe6ee','#7f9db3',.58);$('blog').textContent=e.t;bars();await wait(280);f.ax=0;f.ap=0;f.bx=0}
      else if(e.w==='p'){f.ap=1;f.ax=58;fx('swing');await wait(e.how?70:120);f.cut=11;f.cx=MX;f.cy=150;b.m.hp=e.mh;spark(MX-8,150,e.g?[0,5,14,18,24][wt]:8);if(wt===4&&e.g)f.bolt=14;if(e.g){f.bf=7;let pw=power(e.g,b.p.a-b.m.d,b.m.max,.7,e.dbl||e.crit);if(e.crit)pw=Math.max(.95,pw);burst(MX-10,160,e.dbl?'#c9382a':'#8e2a22');if(pw>.7)burst(MX-4,140,'#ffd9a0');if(e.gd){pw=Math.min(.6,pw*.7);fx('block',{p:pw})}else fx('hit',{p:pw,tier:wt});shake(pw,1,f)}else{burst(MX-14,150,'#ffe2a0');fx('clang')}f.n.push({t:e.g?'-'+e.g:'막힘',x:e.crit?MX-22:MX,y:e.crit?106:96,l:55,c:e.crit?'#ffb52e':e.dbl?'#ff8a5a':'#ffd84a',s:e.crit?1.3:1});if(e.crit&&e.g){pop('치명타!',MX-34,52,'#ffd23a','#e3261a',1.3);for(let i=0;i<2;i++)burst(MX-6,130,i?'#ffd23a':'#ff4a2a')}$('blog').textContent=e.t;bars();await wait(300);f.ax=0;f.ap=0}
      else if(e.w==='m'&&e.dodge){b.tele=0;f.bp=1;f.bx=-58;fx(e.big?'cry':'swing',{k:m.k,v:.8});f.gh=9;f.ax=-30;fx('dodge');await wait(110);pop(e.pk>1?e.pk+'연속 회피!':'회피!',GX+4,84,'#c9f6ff','#4cb8e8',e.pk>1?.8:1.05);pop('회피율 ×½',GX+4,114,'#dbe6ee','#7f9db3',.58);$('blog').textContent=e.t;bars();await wait(260);f.bx=0;f.bp=0;f.ax=0}
      else if(e.w==='m'){const g=f.ap===2;f.bp=1;f.bx=-58;b.tele=0;fx(e.big?'cry':'swing',{k:m.k,v:.8});await wait(e.how?70:120);b.p.hp=e.ph;f.arm=at===1?(g||!e.g?12:0):26;if(e.g){f.af=7;let pw=power(e.g,b.m.a-b.p.d,b.p.max,.3,!g&&(e.big||e.crit||e.dbl));if(e.crit&&!g)pw=Math.max(.95,pw);if(g)pw=Math.min(.6,pw*.7);burst(GX+16,160,g?'#ffe2a0':'#8e2a22');fx(g?'block':'hurt',{big:e.big,p:pw});shake(pw,-1,f,!g&&pw>=.6)}else{burst(GX+30,150,'#ffe2a0');fx('clang')}f.n.push({t:e.g?'-'+e.g:'막음',x:GX,y:e.crit?104:92,l:55,c:'#ff9a86',s:e.crit?1.3:1});if(e.crit&&e.g)pop('치명타!',GX+18,50,'#ffb03a','#d4140f',1.2);$('blog').textContent=e.t;bars();await wait(300);f.bx=0;f.bp=0}
      else{$('blog').textContent=e.t;if(e.w==='g'){f.ap=2;f.arm=at===1?10:24;fx('guard')}if(e.w==='h'){b.p.hp=Math.min(b.p.max,hp0+Math.round(b.p.max*.5));f.n.push({t:'회복',x:GX,y:92,l:55,c:'#9ae08a'});fx('heal');bars()}if(e.w==='s'){f.bp=2;fx('guard')}if(e.w==='v'){f.bf=0;b.tele=0;for(let i=1;i<=8;i++){f.dead=i/11;await wait(55)}await wait(420);fx('rise');f.fl=46;f.rev=1;shake(1,-1,f,true);pop('부활!',MX-30,70,'#ffd0ff','#a01ee0',1.35);pop('능력 +15%',MX-30,106,'#ffe9ff','#b44aff',.9);if(e.b)$('blog').textContent=e.b;const top=b.m.max;for(let i=1;i<=16;i++){f.dead=Math.max(0,.72*(1-i/9));b.m.hp=Math.round(top*i/16);if(i===8){f.fl=30;shake(.8,1,f,true);burst(MX,150,'#b44aff');burst(MX,170,'#ff2a3a')}bars();await wait(60)}await wait(1300)}
        if(e.w==='t'){b.tele=1;f.bp=1}if(e.w==='t'||e.w==='r'){f.sh=10;fx(e.w==='r'?'rage':'cry',{k:m.k})}}
      if(e.cap){await wait(260);pop('두 번까지!',180,58,'#ffe9b0','#b5803a',.7);$('blog').textContent=CAPMSG;await wait(700)}
      await wait(nx&&nx.how?150:560)}
    b.p.hp=fin[0];b.m.hp=fin[1];b.tele=tl;if(!tl)f.bp=b.m.guard?2:0;if(!b.end){bars();idle();if(f.ap===2)f.ap=0}}
  if(b.end==='win'){song('clear');for(let i=0;i<12;i++){f.dead=Math.min(1,i/11);await wait(35)}f.ap=3;$('blog').textContent=(m.kn?eul(m.n)+' 꺾었다!':m.n+' 격파!')+(m.g?' 금화 '+Math.round(m.g*1.3)+', 경험치 '+Math.round(m.x*1.3)+' 획득.':'')}else if(b.end==='lose'){f.down=.05;fx('fall');$('blog').textContent='무릎이 꺾이고 눈앞이 캄캄해졌다…'}
  await new Promise(r=>{$('bb').innerHTML='<button class="go" style="grid-column:1/-1">계속</button>';$('bb').firstChild.onclick=r});run=false;$('battle').hidden=true;if(!(m.k==='final'&&b.end==='win'))song('world');return b}
// ── 마을
const rt=n=>Math.round(n.tr/2); // 구간 0~8을 보상 단계 0~4로
const inn=p=>4+p.lv*4;
// 새 퀘스트를 받고, 다 채운 퀘스트의 보상을 준다. 마을에 돌아갈 필요가 없다
async function quests(i){const p=S.p[i],me=p.me&&!FAST,nw=grant(p);
  if(nw.length&&me){fx('quest',{v:.7});await ask(nw.length>1?'새 퀘스트들':'새 퀘스트',nw.map(k=>`<p><b>${QUEST[k].n}</b> <small>${TOWNS[k].n}</small><br>“${QUEST[k].txt}”<br>${QUEST[k].d} → 금화 ${QUEST[k].g}, 물약 ${QUEST[k].p}개${QUEST[k].charm?', 룬 부적':''}</p>`).join('')+'<p class="tip">조건을 채우면 어디서든 바로 완료돼요. 관문 보스는 퀘스트를 끝내야 만날 수 있어요.</p>',[{t:'맡겠습니다',go:1}])}
  for(const k in p.qs){const q=QUEST[k];if(p.qs[k].n<q.k)continue;delete p.qs[k];p.done.push(k);S.log&&S.log.push(['q'+k,S.round,p.lv,p.w,p.r]);p.pot+=q.p;if(q.charm)p.charm=1;gain(p,18+rt(NODES[KEY[k]])*14,q.g,1);hud();
    if(me){fx('quest');await ask('퀘스트 완료!',`<p><b>${q.n}</b></p><p>금화 ${q.g}, 물약 ${q.p}개${q.charm?', 룬 부적(무기 피해 +3)을':'를'} 받았어요.</p>`,[{t:'좋아!',go:1}])}else say(K(p).n+', 퀘스트 완료')}}
// 다음 단계를 어느 계열로 살지 세 장을 나란히 놓고 고른다
function pickLine(p,k){const w=k==='w',l=w?p.w:p.r,c=COST[l],now=part(k,l,w?p.wl:p.rl,w?p.wm:p.rm),poor=p.g<c,up=n=>n?`<u class="${n>0?'up':'dn'}">${n>0?'▲':'▼'}${Math.abs(n)}</u>`:'<u>=</u>';
  return ask((w?WEAPON:ARMOR)[l+1]+' 고르기',`<p class="own"><span>${gear(k,l+1,p.k)}${l+1}단계 · ${c} 금화</span><span>내 금화 ${p.g}${poor?` <u class="dn">${c-p.g} 모자라요</u>`:''}</span></p>`,
   [...[1,2,3].map(ln=>{const T=TREE[k][ln],q=nextPart(p,k,ln),same=now.T===T,lost=now.x&&!same;return{v:ln,off:poor,card:`<b>${T.n}</b><small>${T.t}</small><span class="st"><i>${w?'피해':'방어'}</i><em>+${q.v}</em>${up(q.v-now.v)}</span><span class="st">${q.x?`<i>${T.sn}</i><em>${q.x}%</em>${up(q.x-(same?now.x:0))}`:'<i>특수</i><em>−</em><u>없음</u>'}</span><span class="nt">${T.s==='ctr'?'반격 위력 '+Math.round(CPOW(l+1)*100)+'%':''}${q.m?`${T.s==='ctr'?'<br>':''}숙련 ${T.b[0]?(w?'피해':'방어')+' +'+T.b[0]:T.sn+' +'+T.b[1]+'%'} 포함`:lost?`${T.s==='ctr'?'<br>':''}<u class="dn">${now.T.sn} ${now.x}% 사라짐</u>`:''}</span>`}}),{t:'돌아가기',v:0,x:1}])}
async function town(i,k){const p=S.p[i],T=TOWNS[k];p.home=k;await quests(i);
  if(!p.me||FAST)return aiTown(p,k);const art=pic(HOUSE[k],NODES[p.at].r,1);
  while(true){hud();const s=st(p),cw=COST[p.w],cr=COST[p.r],left=Object.keys(p.qs).length;
    const v=await ask(T.n,`<p>금화 ${p.g} · 체력 ${p.hp}/${s.hp} · 물약 ${p.pot}개</p><p class="own"><span>${gear('w',p.w,p.k)}${WEAPON[p.w]} ${tagW(p)}</span><span>${gear('a',p.r)}${ARMOR[p.r]} ${tagA(p)}</span></p>`,[
      {t:'여관에서 쉬기',s:p.hp>=s.hp?'체력 가득':inn(p)+' 금화',v:'inn',off:p.hp>=s.hp||p.g<inn(p)},
      {ic:gear('w',Math.min(MAXL,p.w+1),p.k),t:p.w<MAXL?WEAPON[p.w+1]:'최고의 무기',s:p.w>=MAXL?'':p.w>=T.cap?'윗마을에서 가능':'계열 고르기 · '+cw+'금',v:'w',off:p.w>=T.cap||p.w>=MAXL},
      {ic:gear('a',Math.min(MAXL,p.r+1)),t:p.r<MAXL?ARMOR[p.r+1]:'최고의 갑옷',s:p.r>=MAXL?'':p.r>=T.cap?'윗마을에서 가능':'계열 고르기 · '+cr+'금',v:'r',off:p.r>=T.cap||p.r>=MAXL},
      {t:'물약 사기',s:'40 금화',v:'p',off:p.g<40||p.pot>=5},
      {t:'퀘스트 보기',s:left?'진행 중 '+left+'개':'진행 중인 것 없음',v:'q'},
      {t:'길을 떠난다',v:'x',go:1,x:1}],art);
    if(v==='x')return;if(v==='inn'){pay(p,inn(p));p.hp=s.hp;fx('coin');fx('heal',{},.25)}if(v==='w'||v==='r'){const k=v==='w'?'w':'a',ln=await pickLine(p,k);if(ln){buy(p,k,ln);fx('anvil')}}if(v==='p'){pay(p,40);p.pot++;fx('coin')}
    if(v==='q')await qBoard();else await quests(i)}}
function aiTown(p,k){const T=TOWNS[k],s=st(p);if(!p.wd&&p.hp<s.hp*.8&&p.g>=inn(p)){pay(p,inn(p));p.hp=s.hp}for(let n=0;n<9;n++){const w=p.w<T.cap&&(p.w<=p.r||p.r>=T.cap);const l=w?p.w:p.r;if(l>=T.cap||p.g<COST[l])break;buy(p,w?'w':'a',w?K(p).wl:K(p).rl);say(K(p).n+', '+(w?WEAPON[p.w]:ARMOR[p.r])+' 장만')}if(!p.wd){while(p.pot<2&&p.g>=70){pay(p,40);p.pot++}p.hp=Math.max(p.hp,Math.round(s.hp*.5))}}
// ── 사건
async function event(i){const p=S.p[i],t=rt(NODES[p.at]),s=st(p),me=p.me&&!FAST,tell=async(h,x)=>{if(me)await ask(h,'<p>'+x+'</p>',[{t:'계속',go:1}],pic(BIG[p.k][0],NODES[p.at].r));else say(K(p).n+': '+h)};
  switch(Math.random()*8|0){
  case 0:{const g=coins(30+t*20);gain(p,0,g,1);return tell('길가의 주머니','떨어진 주머니에서 금화 '+g+'을 주웠어요.')}
  case 1:{const h=Math.min(p.hp-1,5+t*4);p.hp-=h;return tell('함정이다!','구덩이에 빠져 체력 '+h+'을 잃었어요.')}
  case 2:p.pot++;return tell('떠돌이 약초꾼','약초꾼이 물약 하나를 나눠 줬어요.');
  case 3:{const x=10+t*8;gain(p,x,0,1);return tell('오래된 룬 비석','비석을 읽고 경험치 '+x+'을 얻었어요.')}
  case 4:p.extra=1;return tell('순풍','등 뒤에서 바람이 불어요. 한 번 더 굴립니다!');
  case 5:{const c=40+t*15,back=coins(c*2+20);const y=me?await ask('길 잃은 노인',`<p>“금화 ${c}만 빌려주겠나? 꼭 갚겠네.”</p>`,[{t:'건넨다',s:c+' 금화',v:1,off:p.g<c},{t:'지나친다',v:0,x:1}],pic(BIG[p.k][0],NODES[p.at].r)):p.g>=c;if(!y)return;p.g-=c;if(Math.random()<.7){gain(p,14+t*6,back,1);return tell('노인은 대장장이였다','감사의 뜻으로 금화 '+back+'과 경험치를 받았어요.')}return tell('노인은 사라졌다','금화 '+c+'과 함께 자취를 감췄어요.')}
  case 6:{const y=me?await ask('수상한 상자','<p>상자 안에서 무언가 달그락거려요.</p>',[{t:'열어 본다',v:1},{t:'그냥 간다',v:0,x:1}],pic(BIG[p.k][0],NODES[p.at].r)):p.hp>s.hp*.6;if(!y)return;if(Math.random()<.6){const g=coins(60+t*35);gain(p,0,g,1);return tell('횡재!','금화 '+g+'이 들어 있었어요.')}if(me)await ask('몬스터다!','<p>상자 뒤에서 몬스터가 튀어나왔어요!</p>',[{t:'싸운다',go:1,x:0}]);return battle(i,newMon(NODES[p.at]))}
  default:if(p.wd)return tell('모닥불','불가에 앉아 숨을 돌렸지만, 결투의 상처는 쉽게 낫지 않는다.');p.hp=Math.min(s.hp,p.hp+Math.round(s.hp*.35));return tell('모닥불','따뜻한 불가에서 체력을 회복했어요.')}}
// 경쟁 기사가 나보다 먼저 왕좌에 닿으면(중간 관문에서는 묻지 않는다) 놔둘지, 결투로 끌어내릴지 고른다. 끌어내렸으면 true
let duelPolicy='smart';
async function challenge(i,n){const me=S.p[0],q=S.p[i],id=q.k+n.boss,D=S.duel=S.duel||{};if(n.boss!=='final'||D[id])return false;D[id]=S.round;
  const B=newBoss(n.boss),pass=odds(q,B).w,o=odds(me,rival(q)).w,pct=v=>Math.round(v*100)+'%';let go;
  if(FAST)go=duelPolicy==='always'||(duelPolicy==='smart'&&o>=.55&&pass>=.35);
  else{focus(q.at);fx('start',{v:.7});await wait(500);const s=st(q);go=await ask('왕좌 앞에 먼저 닿았다!',`<p><b>${ga(K(q).n)}</b> 나보다 먼저 <b>${B.n}</b> 앞에 섰어요. 이대로 두면 왕을 먼저 구할 수도 있어요!</p><p>결투에서 이기면 상대는 <b>${DUEL.back.join('~')}칸</b> 뒤로 물러나고 <b>금화 절반</b>을 잃습니다. 같은 기사와는 한 번만 겨룰 수 있고, 물약은 쓸 수 없어요. 결투에서 남은 체력은 회복 없이 그대로 막보스전으로 이어집니다.</p><table class="vs"><tr><th><th>나 (${K(me).n})<th>${K(q).n}<tr><td>체력<td>${me.hp}/${st(me).hp}<td>${q.hp}/${s.hp}<tr><td>무기<td>+${st(me).a} ${ln('w',me)}<td>+${s.a} ${ln('w',q)}<tr><td>갑옷<td>${st(me).d} ${ln('a',me)}<td>${s.d} ${ln('a',q)}<tr><td>특수<td>${chips(me)}<td>${chips(q)}</table>`,[{t:'결투해서 끌어내린다!',s:'내 승산 '+pct(o),v:1,go:1},{t:'그냥 놔둔다',x:1,s:K(q).n+'의 돌파 승산 '+pct(pass),v:0}],pic([BIG[me.k][0],mirror(BIG[q.k][0])],n.r))}
  if(!go){if(!FAST)say(ga(K(q).n)+' '+B.n+'에게 도전한다');return false}
  const b=FAST?auto(me,rival(q)):await stage(me,{...rival(q),r:n.r});me.hp=Math.max(0,b.p.hp);S.stat&&(S.stat.n++,b.end==='win'&&S.stat.w++);
  // 결투가 끝나면 상대 기사는 결투에서 남은 체력을 그대로 안고 간다(다 쓰러졌으면 1). 막보스전을 치를 때까지 여관·샘물·모닥불·물약·쓰러짐 회복이 모두 막힌다(q.wd)
  q.hp=Math.max(1,b.m.hp);q.wd=1;
  if(b.end==='win'){const g=coins(40+rt(n)*25),x=10+rt(n)*6,lost=Math.round(q.g*DUEL.lose),back=DUEL.back[0]+(Math.random()*(DUEL.back[1]-DUEL.back[0]+1)|0);q.g-=lost;q.drag=1;gain(me,x,g,1);hud();if(!FAST)await ask('결투 승리!',`<p>${eul(K(q).n)} 왕좌 앞에서 끌어내렸어요. <b>${back}칸</b> 뒤로 물러나고 금화 절반(<b>${lost}</b>)을 잃습니다.</p><p>${K(q).n}의 남은 체력은 <b>${q.hp}</b> — 회복 없이 그대로 막보스와 싸웁니다.</p><p>내 보상: 금화 ${g}, 경험치 ${x}</p>`,[{t:'좋아!',go:1}],pic(BIG[me.k][3],n.r));
    const path=[];let at=q.at;for(let z=0;z<back;z++){const nx=NODES[at].e.filter(e=>LEFT[e]>LEFT[at]).sort((a,b)=>(NODES[a].br||0)-(NODES[b].br||0))[0];if(nx==null)break;path.push(at=nx)}await walk(i,path);return true}
  // 내가 지거나 물러나면 상대는 그 남은 체력 그대로 곧바로 관문에 도전한다
  if(b.end==='lose'){me.died++;me.hp=Math.round(st(me).hp*.5);me.at=KEY[me.home];jump(0);hud();if(!FAST){focus(me.at);await ask('결투 패배…',`<p>${K(q).n}에게 졌어요. ${TOWNS[me.home].n}로 실려 와 체력 절반으로 깨어났습니다. 금화는 잃지 않았어요.</p><p>${ga(K(q).n)} 그대로 ${B.n}에게 도전합니다.</p>`,[{t:'다음엔 지지 않는다',go:1}]);focus(q.at)}}
  hud();return false}
async function land(i){const p=S.p[i],n=NODES[p.at],s=st(p);
  if(n.t==='town')return town(i,n.k);
  if(n.t==='boss'){if(p.beat.includes(n.boss))return;const ms=missing(p,n.boss);
    if(ms.length){if(p.me&&!FAST)await ask('아직 들어갈 수 없어요',`<p><b>${nameOf(n.boss)}</b>에 들어가려면 퀘스트 <b class="red">${ms.length}개</b>를 더 끝내야 해요.</p>${qTable(p,ms)}`,[{t:'알겠어요',go:1}],ms.length<4?pic(monster(n.boss,0),n.boss==='final'?'dark':n.r,.8):null);return}
    if(!p.me&&await challenge(i,n))return;const m=newBoss(n.boss);if(p.me&&!FAST&&n.boss==='final')await ask('왕좌의 방','<p>“기사여, 너무 늦었다. 왕국의 룬은 이미 내 것이다.”</p>',[{t:'왕을 돌려받겠다',go:1,x:0}],pic(monster('final',0),'dark'));
    const r=await battle(i,m);if(p.wd&&n.boss==='final')delete p.wd;if(r==='win'){p.beat.push(n.boss);S.log&&S.log.push([n.boss,S.round,p.lv,p.w,p.r]);if(n.boss==='final')S.over=i+1;else say(K(p).n+', '+m.n+'의 관문 돌파!')}return}
  if(n.t==='battle')return battle(i,newMon(n));
  if(n.t==='elite')return battle(i,newElite(n));
  if(n.t==='warp'||n.t==='slide'){const up=n.t==='warp';say(K(p).n+(up?', 지름길 발견! 앞으로 건너뛴다':', 산사태! 아래로 밀려난다'));fx(up?'warp':'slide',{v:p.me?1:.4});return hop(i,n.to,up)}
  if(n.t==='spring'){if(p.wd){say(K(p).n+', 결투의 상처를 안고 샘물을 그냥 지나친다');return}const h=Math.round(s.hp*.6);p.hp=Math.min(s.hp,p.hp+h);fx('heal',{v:p.me?1:.4});say(K(p).n+', 샘물로 회복');return}
  if(n.t==='chest'||n.t==='treasure'){if(S.open[n.i]>S.round){say('상자가 비어 있다');return}const big=n.t==='treasure',g=coins(big?320:(35+rt(n)*24)*(.8+Math.random()*.5));S.open[n.i]=S.round+(big?25:7);gain(p,big?40:0,g,1);fx('chest',{v:p.me?1:.4});say(K(p).n+', 금화 '+g+(big?'과 룬의 지식':'')+' 획득');return}
  return event(i)}
// ── 컴퓨터 기사의 판단
// alt: 목표와 값어치가 같은 칸들. 전투가 목적이면 알맞은 전투 칸 아무 데나 좋다
let alt=[];
function goal(p){alt=[];const s=st(p),bold={용감:.55,신중:.8,욕심:.68}[K(p).plan],D=dist(p,p.at),can=i=>D[i]<900,near=a=>a.filter(can).sort((x,y)=>D[x]-D[y])[0];
  // 막보스 앞 결투에서 진 기사는 회복이 막힌 상처를 안은 채 곧장 왕좌로 간다 (마을에서 쉬어도 낫지 않으니 마을로 돌지 않는다)
  if(p.wd){const b=NODES.find(n=>n.boss==='final'&&!p.beat.includes(n.boss));if(b)return b.i}
  const towns=Object.keys(TOWNS);if(p.hp<s.hp*.45)return near(towns.map(k=>KEY[k]).filter(i=>i!==p.at));
  const lv=Math.min(p.w,p.r);if(lv<MAXL&&p.g>=COST[lv]+20){const t=near(towns.filter(k=>TOWNS[k].cap>lv).map(k=>KEY[k]).filter(i=>i!==p.at));if(t!=null)return t}
  const gates=NODES.filter(n=>n.boss&&!p.beat.includes(n.boss)&&can(n.i)&&!missing(p,n.boss).length);const past=false;let best=null;for(const g of gates){if(past&&['treant','serpent','ogre'].includes(g.boss))continue;const o=odds(p,newBoss(g.boss),1);if(o.w>=bold&&(!best||o.w>best.w))best={w:o.w,i:g.i}}
  if(best){if(p.hp<s.hp*.85){return near(towns.map(k=>KEY[k]).filter(i=>i!==p.at))}return best.i}
  const safe=(m,w=.9,l=.42)=>{const o=odds(p,m,1);return o.w>w&&o.l<l},dum=T=>({k:'',n:'',hp:hard(T.hp),max:hard(T.hp),a:fierce(T.a),d:T.d});
  let tr=0;for(let t=1;t<9;t++)if(safe(dum(TIER[t])))tr=t;
  // 앞을 막은 퀘스트부터: 강적, 지역 순찰
  if(p.qs.H){const e=NODES.filter(n=>n.t==='elite'&&n.i!==p.at&&can(n.i)&&safe(dum(TIER[Math.min(8,n.tr+2)]),.8,.7));if(e.length){alt=e.map(n=>n.i);return near(alt)}}
  for(const k in p.qs)if(QUEST[k].t==='reg'){const c=NODES.filter(n=>n.t==='battle'&&n.r===QUEST[k].r&&n.tr<=tr+1&&can(n.i)&&n.i!==p.at);if(c.length){alt=c.map(n=>n.i);return near(alt)}}
  if(p.qs.B&&p.g>=130){const t=near(towns.map(k=>KEY[k]).filter(i=>i!==p.at));if(t!=null)return t}
  // 아직 못 받은 퀘스트가 있으면 다음 마을까지 나아간다
  const nt=towns.find(k=>!p.qs[k]&&!p.done.includes(k)&&can(KEY[k]));if(nt&&NODES[KEY[nt]].tr<=tr+2&&!Object.keys(p.qs).length)return KEY[nt];
  while(tr>=0){const c=NODES.filter(n=>n.t==='battle'&&(n.tr===tr||n.tr===tr-1)&&can(n.i)&&n.i!==p.at);if(c.length){alt=c.map(n=>n.i);return near(alt)}tr--}return near(towns.map(k=>KEY[k]))}
function decide(p,opt){const g=goal(p),D=dist(p,g??KEY.A);let b,bs=-1e9;for(const[i]of opt){const n=NODES[i];let s=alt.includes(i)?0:-D[n.to??i]*4;if(n.t==='elite'){const o=odds(p,newElite(n));s+=o.w>.85&&o.l<.5?7:-25}if(i===g||alt.includes(i))s+=20;if(n.t==='battle')s+=p.hp>st(p).hp*.5?4:-8;if((n.t==='chest'||n.t==='treasure')&&!(S.open[i]>S.round))s+=5;if(n.t==='spring'&&p.hp<st(p).hp*.7)s+=8;if(shut(p,i)&&i!==g)s-=60;s+=Math.random();if(s>bs){bs=s;b=i}}return b}
// ── 차례
// 관문이 14칸 안이면 한 번, 7칸 안으로 다가설 때마다 다시 알려 준다
async function heads(p){const g=nextGate(p);if(!g)return;const d=dist(p,p.at)[g.i],ms=missing(p,g.boss),H=S.hint=S.hint||{};if(d>7)H.near=0;if(!ms.length||d>14||d===0)return;const near=d<=7;if(near?H.near:H[g.boss])return;H[g.boss]=1;if(near)H.near=1;
  await ask(near?nameOf(g.boss)+' 바로 앞이에요':'관문이 가까워요',`<p>${d}칸 앞이 <b>${nameOf(g.boss)}</b>인데, 아직 끝내지 않은 퀘스트가 <b class="red">${ms.length}개</b> 있어요. ${near?'이대로 가면 들어갈 수 없어요.':''}</p>${qTable(p,ms)}<p class="tip">지도에서 <b class="mk">!</b> 표시가 뜬 마을의 퀘스트예요. 조건만 채우면 마을에 돌아가지 않아도 바로 완료돼요.</p>`,[{t:'알겠어요',go:1}])}
// 한 차례: 더블이면 도착한 칸의 일을 치른 뒤 한 번 더(최대 두 번). 쓰러지거나 결투로 밀려나면 남은 굴림은 사라진다
async function turn(i){const p=S.p[i];let owe=1,n=0,again=0;while(owe-->0&&!S.over){const died=p.died;p.drag=0;const dbl=await step(i,again,n<MORE);if(p.died>died||p.drag){if(p.me&&!FAST&&dbl&&n<MORE)say('쓰러져서 추가 굴림은 사라졌어요');break}again=0;if(dbl&&n<MORE){n++;owe++;again=1}if(p.extra)owe++}delete p.drag;p.extra=0}
async function step(i,again,more){const p=S.p[i];p.extra=0;hud();if(!FAST){drag=0;focus(p.at)}
  if(p.me&&!FAST&&S.moved){delete S.moved;await ask('지도가 넓어졌어요','<p>마을이 세 곳 늘어서, 네 기사를 같은 구간의 비슷한 칸으로 옮겼어요. 장비, 금화, 레벨, 넘은 관문은 그대로예요.</p><p>이제 관문 보스를 만나려면 그 앞 마을들의 퀘스트를 끝내야 해요. 이미 넘은 관문의 퀘스트는 끝낸 것으로 쳐요.</p>',[{t:'계속하기',go:1}])}
  await quests(i);if(p.me&&!FAST)await heads(p);if((!p.me||FAST)&&!p.wd&&p.qs.D&&p.pot&&p.hp<st(p).hp){p.pot--;p.hp=Math.min(st(p).hp,p.hp+Math.round(st(p).hp*.5));prog(p,'pot');await quests(i)}
  if(p.me&&!FAST){options=null;await new Promise(r=>{const show=()=>{hud();acts([{t:again?'더블! 한 번 더 굴리기':'주사위 굴리기',c:'go',f:()=>{drag=0;r()}},{t:'물약 쓰기',off:!p.pot||p.hp>=st(p).hp,f:async()=>{p.pot--;prog(p,'pot');p.hp=Math.min(st(p).hp,p.hp+Math.round(st(p).hp*.5));fx('heal');await quests(i);show()}}])};show()});acts([{p:'주사위가 구른다…'}])}
  else if(!FAST){acts([{p:K(p).n+(again?', 더블! 한 번 더':'의 차례')}]);await wait(260*AI_SPD)}
  const dc=await roll(p,more),n=dc[0]+dc[1],opt=reach(p,n);let to;
  if(p.me&&!FAST){options=opt;const a=NODES[p.at],xs=[a,...[...opt.keys()].map(k=>NODES[k])],x0=Math.min(...xs.map(q=>q.x))*TS-30,x1=Math.max(...xs.map(q=>q.x))*TS+30,y0=Math.min(...xs.map(q=>q.y))*TS-46,y1=Math.max(...xs.map(q=>q.y))*TS+30;const view=()=>{if(drag)return;const L=isWide()?0:34,z=Math.max(isWide()?1:vw/TW/TS,Math.min(BZ(),vw/(x1-x0+L*2),(vh-40)/(y1-y0)));want={x:(x0+x1)/2+L,y:(y0+y1)/2-20/z,z}};setTimeout(view,60);
    to=await new Promise(r=>{choose=k=>{choose=null;r(k)};acts([{p:dc[0]+' + '+dc[1]+' = '+n+'칸! 어디로 갈지 골라요.'},...[...opt.keys()].map(k=>{const q=NODES[k];return{c:'d',q:mvQuest(p,k),t:(LEFT[k]<=LEFT[p.at]?'↑ ':'↓ ')+(opt.get(k).some(i=>NODES[i].br)?'샛길 ':LEFT[k]<=LEFT[p.at]?'앞으로 ':'뒤로 ')+opt.get(k).length+'칸 · '+(q.t==='town'?TOWNS[q.k].n:q.boss?(p.beat.includes(q.boss)?'지나온 관문':BOSS[q.boss].n+(missing(p,q.boss).length?' · 퀘스트 '+missing(p,q.boss).length+'개 남음':' 승산 '+Math.round(odds(p,newBoss(q.boss)).w*100)+'%')):(q.t==='chest'||q.t==='treasure')&&S.open[k]>S.round?'빈 상자':TN[q.t]),f:()=>choose&&choose(k)}})])});options=null;drag=0;acts([{p:'이동 중…'}])}
  else to=decide(p,opt);
  await walk(i,opt.get(to));await land(i);if(S.over)return dc[0]===dc[1];await quests(i);hud();if(!FAST&&!p.me)await wait(380*AI_SPD);return dc[0]===dc[1]}
let gen=0;
async function play(){const g=++gen;try{while(!S.over){await turn(cur());if(g!==gen)return;S.turn=(S.turn+1)%4;if(!S.turn)S.round++;if(S.round>400)break;save()}}catch(e){console.error(e);if(!(S&&S.over))throw e}if(g===gen&&!FAST)await ending()}
// ── 엔딩: 대관식 · 최종 결산 ────────────────────────────────────────────
// 기사별 대관식 한 줄 (로웰·세이라·보르그·미르)
const END_EPI={
 0:'균형 잡힌 검과 굳센 마음으로 재상을 쓰러뜨리고, 오르딘의 왕관을 되찾았다.',
 1:'숨을 죽이고 기다린 단 한 번의 치명타가 재상의 어둠을 갈랐다.',
 2:'산처럼 버티고 우레처럼 되받아친 반격이 왕좌를 지켜 냈다.',
 3:'바람처럼 스치고 연달아 꽂히는 창끝이 재상의 야망을 꿰뚫었다.'};
// 우승 기사의 초상: 검은 성 대연회장에 금빛 빛줄기와 함께 선 모습 (16비트 픽셀 그대로)
function endPortrait(w){const c=$('endpic'),W=360,H=184,x=c.getContext('2d');c.width=W*Q;c.height=H*Q;x.setTransform(Q,0,0,Q,0,0);x.imageSmoothingEnabled=false;
  scene(x,'dark',-54);
  let g=x.createRadialGradient(180,118,8,180,118,196);g.addColorStop(0,'rgba(255,224,146,.5)');g.addColorStop(.42,'rgba(255,172,62,.18)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.globalCompositeOperation='lighter';
  for(let i=0;i<15;i++){const a=-Math.PI/2+(i-7)*.155;x.beginPath();x.moveTo(180,106);x.lineTo(180+Math.cos(a-.02)*470,106+Math.sin(a-.02)*470);x.lineTo(180+Math.cos(a+.02)*470,106+Math.sin(a+.02)*470);x.closePath();x.fillStyle=i%2?'rgba(255,206,110,.07)':'rgba(255,228,154,.13)';x.fill()}
  x.restore();
  g=x.createLinearGradient(0,H-78,0,H);g.addColorStop(0,'rgba(8,4,5,0)');g.addColorStop(1,'rgba(8,4,5,.88)');x.fillStyle=g;x.fillRect(0,H-78,W,78);
  const s=BIG[w.k][0],z=1.16;x.fillStyle='#000b';x.beginPath();x.ellipse(180,H-11,58,9,0,0,7);x.fill();
  x.globalAlpha=.55;put(x,rim(s,'#ffd27a'),180,H-10,z);x.globalAlpha=1;put(x,s,180,H-10,z);
  c.setAttribute('aria-label',K(w).n+'의 초상');}
// 엔딩 화면을 채우고, 플레이어가 「새 모험 시작」이나 「XIONSOFT 로비」를 고를 때까지 기다린다
function showEnding(w){
  const order=[...S.p].sort((a,b)=>(b===w)-(a===w)||b.beat.length-a.beat.length||b.lv-a.lv||b.kills-a.kills);
  $('endtitle').textContent='👑 왕관의 주인 · '+K(w).n;
  $('endtag').textContent=w.me?'룬의 기사 · 나의 승리':'컴퓨터 기사의 승리';
  $('endtag').classList.toggle('foe',!w.me);
  $('endepi').textContent=END_EPI[w.k]||'';
  const nt=$('endnote');
  if(w.me){nt.hidden=true;nt.textContent=''}
  else{nt.hidden=false;nt.textContent='한 발 늦었다… '+ga(K(w).n)+' 먼저 왕을 구해 룬의 기사가 되었다. 다음 모험에서는 먼저 왕좌에 닿아 보자!'}
  endPortrait(w);
  $('endtb').innerHTML=order.map((p,i)=>{const s=st(p);return`<tr class="${p===w?'win':''}"><td><span class="rk r${i+1}">${i+1}</span></td><td><span class="nm"><img src="${FACE[p.k]}" alt=""><b>${K(p).n}</b>${p.me?'<i class="mechip">나</i>':''}</span></td><td class="num">${p.lv}</td><td><span class="gt">${gear('w',p.w,p.k)}<b>${p.w}</b><span class="gn">${WEAPON[p.w]}</span></span></td><td><span class="gt">${gear('a',p.r)}<b>${p.r}</b><span class="gn">${ARMOR[p.r]}</span></span></td><td class="num">${p.hp}/${s.hp}</td><td class="num">${(+p.g).toLocaleString('ko-KR')}</td></tr>`}).join('');
  // 달린 턴 수: 마을 차례가 네 번 돌 때마다 하루(S.round)가 늘어난다
  const turns=Math.max(0,(S.round-1)*4+S.turn),kills=S.p.reduce((a,p)=>a+p.kills,0),beats=S.p.reduce((a,p)=>a+p.beat.length,0),fell=S.p.reduce((a,p)=>a+p.died,0);
  $('endstats').innerHTML=`<li><i aria-hidden="true">📅</i>여정 <b>${S.round}일</b> · 총 <b>${turns}턴</b></li><li><i aria-hidden="true">⚔️</i>전투 승리 <b>${kills}회</b></li><li><i aria-hidden="true">👑</i>쓰러뜨린 관문 <b>${beats}곳</b></li><li><i aria-hidden="true">💀</i>쓰러진 횟수 <b>${fell}회</b></li>`;
  const el=$('ending');el.hidden=false;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');el.scrollTop=0;
  return new Promise(res=>{$('endagain').onclick=()=>res('again');$('endhome').onclick=()=>res('home')});}
function hideEnding(){const el=$('ending');el.hidden=true;el.classList.remove('on');$('endagain').onclick=null;$('endhome').onclick=null}
// 「⭐ 별점 남기기」: 기존 별점 위젯(#end-rate · source:'ending')을 모달로 띄운다
function openEndRating(){const p=ask('⭐ 별점 남기기','<div id="end-rate"></div>',[{t:'닫기',go:1,x:1}]);mountEndRate();return p}
$('endratebtn').onclick=openEndRating;
async function ending(){
  try{localStorage.removeItem(SAVE)}catch(e){}
  const w=S&&S.p?S.p[S.over-1]:null;
  if(!w){S=null;$('app').hidden=true;title();return}
  song('win');$('app').hidden=true;
  const choice=await showEnding(w);hideEnding();
  if(choice==='again'){S=null;enter(fresh(sel,diff));await help();await lineup();play();return}
  location.href='../';
}
// ── 엔딩 화면 별점 평가 (로비와 같은 Apps Script 웹앱 · source:'ending')
const RATING_API='https://script.google.com/macros/s/AKfycbxVvrCckPQASTJ-NVpy0K4yxTOk7m33nAknMD9Fo3pMPjgaJnk9ystYXt2OwBa27pVM/exec';
function mountEndRate(){const host=$('end-rate');if(!host)return;const LS='xionsoft_rating_four-knights-ending';let chosen=0,sending=false,baseCount=-1;
  const ANON='익명';
  function erMaskIp(raw){const s=String(raw==null?'':raw).trim();const m4=s.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);if(m4&&+m4[1]<=255&&+m4[2]<=255&&+m4[3]<=255&&+m4[4]<=255)return Number(m4[1])+'.'+Number(m4[2])+'.*.*';if(s.indexOf(':')!==-1&&/^[0-9a-fA-F:]+$/.test(s)){let parts=null;if(s.indexOf('::')!==-1){const h=s.split('::');if(h.length===2){const L=h[0]?h[0].split(':'):[],R=h[1]?h[1].split(':'):[],z=8-L.length-R.length;if(z>=1){parts=L.slice();for(let i=0;i<z;i++)parts.push('0');parts=parts.concat(R)}}}else parts=s.split(':');if(parts&&parts.length===8&&parts.every(p=>/^[0-9a-fA-F]{1,4}$/.test(p)))return parts[0].toLowerCase()+':'+parts[1].toLowerCase()+':*:*'}return ANON}
  let ipPromise=null;
  function erGetMaskedIp(){if(ipPromise)return ipPromise;ipPromise=new Promise(resolve=>{let done=false;const timer=setTimeout(()=>{if(!done){done=true;resolve(ANON)}},2800);try{fetch('https://api.ipify.org?format=json',{cache:'no-store'}).then(r=>r.json()).then(d=>{if(done)return;done=true;clearTimeout(timer);resolve(erMaskIp(d&&d.ip))}).catch(()=>{if(done)return;done=true;clearTimeout(timer);resolve(ANON)})}catch(e){clearTimeout(timer);done=true;resolve(ANON)}});ipPromise.then(ip=>{if(ip===ANON)ipPromise=null});return ipPromise}
  const KO_RE=/(?:시+이*발+(?!점|역)|씨+이*발+|시+팔+|씨+팔+|씹+발+|씹+팔+|좆+|존+나+|지+랄+|병+신+|개+새+끼+|개+색+끼+|개+색+기+|개+쉐+이+|씹+새+끼+|니+애+미+|느+금+마+|창+녀+|걸+레+년+|틀+딱+|김+치+녀+|한+남+충+|맘+충+|급+식+충+|ㅅㅂ+|ㅆㅂ+|ㅈㄴ+|ㅂㅅ+)/;
  const EN_WORDS=['fuck','motherfuck','shit','bitch','asshole','cunt','slut','whore','nigger','nigga','faggot','retard','dick','pussy','bastard'];
  const EN_RE=(()=>{const sep='[\\s._\\-*·~^|]*';return new RegExp('(^|[^a-z])(?:'+EN_WORDS.map(w=>w.split('').map(c=>c+'+'+sep).join('')).join('|')+')')})();
  const EN_COMPACT_RE=new RegExp('(?:'+EN_WORDS.join('|')+')');
  function erProfanityVariant(s){const compact=s.replace(/[\s._\-*·~^|]+/g,'');const squeezed=compact.replace(/(.)\1+/g,'$1');if(KO_RE.test(compact)||KO_RE.test(squeezed))return true;if(EN_RE.test(s))return true;if(EN_COMPACT_RE.test(compact)||EN_COMPACT_RE.test(squeezed))return true;return false}
  function erHasProfanity(text){const raw=String(text==null?'':text).replace(/[\u0000-\u001f\u007f\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g,'').toLowerCase();if(erProfanityVariant(raw))return true;try{const nf=raw.normalize('NFKC');if(nf!==raw&&erProfanityVariant(nf))return true}catch(e){}return false}
  host.innerHTML='<p class="er-title">이 게임은 어땠나요?</p><div class="er-stars" role="radiogroup" aria-label="별점 선택 (1~5점)"></div><div class="er-row"><input class="er-comment" type="text" maxlength="300" placeholder="한 줄 의견 (선택)" autocomplete="off" aria-label="한 줄 의견 (선택)"><button type="button" class="er-send">보내기</button></div><p class="er-notice">폭언 방지를 위해 IP 앞 2자리만 마스킹되어 함께 표시됩니다.</p><p class="er-msg" role="status" aria-live="polite"></p>';
  const stars=host.querySelector('.er-stars'),input=host.querySelector('.er-comment'),send=host.querySelector('.er-send'),msg=host.querySelector('.er-msg');
  const getUrl=()=>RATING_API+'?game=four-knights&t='+Date.now();
  fetch(getUrl(),{cache:'no-store'}).then(r=>r.json()).then(d=>{if(d&&d.ok)baseCount=d.count|0}).catch(()=>{});
  erGetMaskedIp();
  for(let v=1;v<=5;v++){const b=document.createElement('button');b.type='button';b.className='er-star';b.dataset.value=v;b.textContent='★';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.setAttribute('aria-label',v+'점');b.onclick=()=>{chosen=v;paint()};b.onmouseenter=()=>paint(v);b.onmouseleave=()=>paint();stars.append(b)}
  function paint(hover){const up=hover||chosen;stars.querySelectorAll('.er-star').forEach(b=>{const v=+b.dataset.value;b.classList.toggle('on',v<=up);b.setAttribute('aria-checked',v===chosen?'true':'false')})}
  function say(t,err){msg.textContent=t;msg.className='er-msg'+(err?' err':'')}
  let seen=false;try{seen=!!localStorage.getItem(LS)}catch(e){}
  if(seen)say('이미 평가를 남겨 주셨어요 — 다시 보내면 새 평가가 등록됩니다.');
  send.onclick=async()=>{if(sending)return;if(!(chosen>=1&&chosen<=5)){say('별점을 먼저 선택해 주세요.',true);return}
    const comment=(input.value||'').replace(/\s+/g,' ').trim().slice(0,300);
    if(erHasProfanity(comment)){say('욕설·비속어가 포함된 의견은 남길 수 없어요. 표현을 다듬어 다시 작성해 주세요.',true);return}
    sending=true;send.disabled=true;const old=send.textContent;send.textContent='보내는 중…';let updated=null,ok=false;
    try{const maskedIp=await erGetMaskedIp();const r=await fetch(RATING_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({game:'four-knights',rating:chosen,comment:comment,source:'ending',masked_ip:maskedIp})});updated=await r.json()}catch(e){updated=null}
    if(updated&&updated.ok)ok=true;
    else if(updated&&(updated.error==='profanity'||updated.error==='invalid_rating')){say(updated.message||'의견을 다시 확인해 주세요.',true);sending=false;send.disabled=false;send.textContent=old;return}
    else if(baseCount>=0){for(let i=0;i<4&&!ok;i++){await new Promise(r=>setTimeout(r,700));try{const d=await (await fetch(getUrl(),{cache:'no-store'})).json();if(d&&d.ok&&d.count>baseCount)ok=true}catch(e){}}}
    if(ok){try{localStorage.setItem(LS,'1')}catch(e){}say('✅ 감사합니다! 반영되었어요.');input.value='';send.textContent='보냈어요';setTimeout(()=>{send.disabled=false;send.textContent=old},1400)}
    else{say('전송에 실패했어요. 잠시 후 다시 시도해 주세요.',true);send.disabled=false;send.textContent=old}
    sending=false};
  paint()}
// ── 첫 화면
let sel=0,diff=1;
function title(){$('title').hidden=false;const c=$('tc'),wide=isWide(),W=wide?532:360;c.width=W*Q;c.height=300*Q;const x=c.getContext('2d');x.setTransform(Q,0,0,Q,(W-360)/2*Q,0);x.imageSmoothingEnabled=false;scene(x,'meadow',0,300,wide);const o=[(sel+1)%KNIGHTS.length,sel,(sel+2)%KNIGHTS.length,(sel+3)%KNIGHTS.length];[3,0,2,1].forEach(i=>{const s=BIG[o[i]][0],px=[58,140,222,300][i];x.fillStyle='#0008';x.beginPath();x.ellipse(px,291,38,6,0,0,7);x.fill();put(x,s,px,290,i===1?1:.86)});
  $('pick').innerHTML=KNIGHTS.map((k,i)=>`<button aria-pressed="${i===sel}" data-i="${i}"><img src="${FACE[i]}" alt="">${k.n}</button>`).join('');{const k=KNIGHTS[sel],s=st({k:sel,lv:1,w:0,r:0});$('hero').innerHTML=`<b>${k.n}</b><span>${k.role}</span><small>${k.tip}</small><div>${[['체력',s.hp,'',s.hp>32],['치명',s.crit,'%'],['연격',s.combo,'%'],['반격',s.ctr,'%'],['회피',s.dodge,'%']].map(q=>`<i class="${q[1]&&(q[3]??1)?'hi':''}${q[1]?'':' no'}"><u>${q[0]}</u><em>${q[1]?q[1]+q[2]:'−'}</em></i>`).join('')}</div>`}$('diff').innerHTML=['쉬움','보통','어려움'].map((t,i)=>`<button aria-pressed="${i===diff}" data-i="${i}">${t}</button>`).join('');$('cont').hidden=!load()}
$('pick').onclick=e=>{const b=e.target.closest('button');if(b){sel=+b.dataset.i;title()}};$('diff').onclick=e=>{const b=e.target.closest('button');if(b){diff=+b.dataset.i;title()}};
function enter(s){S=s;geared={w:s.p[0].w,r:s.p[0].r};S.p.forEach((_,i)=>jump(i));const n=NODES[S.p[cur()].at];cam={x:n.x*TS,y:n.y*TS,z:BZ()};want={...cam};$('title').hidden=true;$('app').hidden=false;size();cam.z=want.z=BZ();music();hud();acts([])}
async function lineup(){await ask('출발선','<p>왕의 깃발 아래 네 기사가 나란히 섰다. 가진 것은 낡은 무기와 누비옷, 금화 100, 물약 하나. 믿을 것은 타고난 재주뿐이다.</p><p>“먼저 왕을 구하는 자가 룬의 기사다!”</p>',[{t:'순서 주사위 굴리기',go:1}],pic(S.p.map(p=>BIG[p.k][0]),'meadow'));
  const r=S.p.map((_,i)=>({i,d:[d6(),d6()],z:Math.random()})).sort((a,b)=>b.d[0]+b.d[1]-a.d[0]-a.d[1]||b.z-a.z);S.ord=r.map(q=>q.i);hud();
  await ask('출발 순서',`<table>${r.map((q,n)=>`<tr><td>${n+1}번째<td>${K(S.p[q.i]).n}${S.p[q.i].me?' (나)':''}<td>${S.p[q.i].me?'<span class="rolls">'+q.d.map(v=>flat(v)).join('')+'</span>':''}`).join('')}</table>`,[{t:'일제히 출발!',go:1}]);fx('start');want.z=BZ();await wait(1500)}
$('start').onclick=async()=>{enter(fresh(sel,diff));await help();await lineup();play()};$('cont').onclick=()=>{const s=load();if(s){enter(s);play()}};
addEventListener('resize',()=>{if(!$('title').hidden&&PIN.length)title()});
const ready=loadArt().then(()=>{$('load').hidden=true;$('start').disabled=false;title();requestAnimationFrame(frame);return true},()=>{$('load').textContent='그림을 불러오지 못했어요. 새로고침해 주세요.';return false});
// ── 제작사 스플래시: 펜촉이 초승달을 그리고(0~1.28초) → 들려서 꽂히고(~1.85초) → 완성된 로고와 XIONSOFT가 떠오른다. 약 3.5초 뒤 end()
function xionsoft(sp,end){const q=s=>sp.querySelector(s),line=q('#xsCrescentStroke'),fill=q('#xsCrescentFill'),nib=q('#xsNibMover'),fin=q('#xsNibFinal'),grp=q('#xsLogoGroup'),ring=q('#xsShockRing'),star=q('#xsStarFlash'),word=q('.xs-word'),logo=q('#xslogo'),dust=q('#xsdust'),x=dust.getContext('2d'),im=q('.xs-wm img');
  const set=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])},len=line.getTotalLength(),PX=166,PY=204,ANG=213;let raf=0,timer=0,t0=0,last=0,hit=false,named=false,bits=[],W=0,H=0;
  const alt=()=>{if(im.isConnected){const s=document.createElement('span');s.className='alt';s.textContent='XIONSOFT';im.replaceWith(s)}};if(im.complete&&!im.naturalWidth)alt();else im.onerror=alt;
  const stop=()=>{cancelAnimationFrame(raf);clearTimeout(timer);bits=[];removeEventListener('resize',fit)};
  function fit(){const d=Math.min(devicePixelRatio||1,2);W=sp.clientWidth;H=sp.clientHeight;dust.width=Math.floor(W*d);dust.height=Math.floor(H*d);x.setTransform(d,0,0,d,0,0)}
  const full=()=>{line.style.strokeDasharray='';line.style.strokeDashoffset='';set(line,{opacity:.08});set(fill,{opacity:1});set(fin,{opacity:1});set(nib,{opacity:0})};
  if(still){full();word.classList.add('done');timer=setTimeout(end,1200);return{stop}}
  const clamp=v=>Math.max(0,Math.min(1,v)),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3),inn=t=>t*t*t;
  const spark=(sx,sy,n,burst)=>{const r=logo.getBoundingClientRect(),R=Math.random;for(let i=0;i<n;i++){const a=R()*Math.PI*2,s=burst?1.1+R()*4.2:.2+R()*1.1;bits.push({x:r.left+sx/320*r.width,y:r.top+sy/320*r.height,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(burst?.2:.45),life:0,max:burst?460+R()*460:260+R()*340,z:burst?1.4+R()*2.4:.9+R()*1.7,c:R()>.3?'#f4d998':'#fff9e0'})}};
  const specks=dt=>{x.clearRect(0,0,W,H);const f=Math.min(3,dt/16.7),drag=Math.pow(.96,f);bits=bits.filter(p=>(p.life+=dt)<p.max);for(const p of bits){p.x+=p.vx*f;p.y+=p.vy*f;p.vx*=drag;p.vy*=drag;const a=1-p.life/p.max;x.globalAlpha=a*a;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.z*(.4+.6*a),0,Math.PI*2);x.fill()}x.globalAlpha=1};
  const pose=(X,Y,a,z)=>set(nib,{transform:`translate(${X.toFixed(1)} ${Y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${z.toFixed(3)})`});
  function run(now){const dt=now-last,e=now-t0,chance=p=>Math.random()<1-Math.pow(1-p,Math.min(3,dt/16.7));last=now;
    if(e<1280){const p=io(clamp(e/1280)),c=line.getPointAtLength(len*p);line.style.strokeDashoffset=len*(1-p);set(nib,{opacity:clamp(e/160)});pose(c.x,c.y,36-p*12,.9);if(e>60&&chance(.72))spark(c.x,c.y,1)}
    else if(e<1640){const t=io((e-1280)/360),c=line.getPointAtLength(len);line.style.strokeDashoffset=0;set(nib,{opacity:1});pose(c.x+(256-c.x)*t,c.y+(34-c.y)*t-48*Math.sin(t*Math.PI),24+(ANG-24)*t,.94)}
    else if(e<1850){const t=inn((e-1640)/210),X=256+(PX-256)*t,Y=34+(PY-34)*t;line.style.strokeDashoffset=0;set(nib,{opacity:1});pose(X,Y,ANG,.94+.08*t);if(chance(.85))spark(X,Y,1)}
    else{line.style.strokeDashoffset=0;if(!hit){hit=true;pose(PX,PY,ANG,1.02);spark(PX,PY,30,true)}const a=e-1850,r=clamp(a/540),f=clamp(a/420),m=out(clamp(a/300));
      set(grp,{transform:`translate(0 ${a<210?(Math.sin(a/210*Math.PI)*5.6).toFixed(2):0})`});set(ring,{r:(10+out(r)*102).toFixed(1),opacity:(1-r)*.82});set(star,{opacity:1-f,transform:`translate(${PX} ${PY}) scale(${(.5+out(f)*.85).toFixed(2)})`});
      set(fill,{opacity:m});set(fin,{opacity:m});set(nib,{opacity:1-m});set(line,{opacity:1-m*.92});if(!named&&a>=160){named=true;word.classList.add('show')}}
    specks(dt);if(e<3700||bits.length)raf=requestAnimationFrame(run)}
  fit();addEventListener('resize',fit);line.style.strokeDasharray=len;line.style.strokeDashoffset=len;
  // 첫 프레임이 그려질 때부터 잰다. 화면이 가려져 있어 프레임이 오지 않아도 8초 뒤에는 넘어간다
  timer=setTimeout(end,8000);raf=requestAnimationFrame(n=>{t0=last=n;clearTimeout(timer);timer=setTimeout(end,3500);run(n)});return{stop}}
// ── 제작사 화면 → 인트로 → 영웅 선택. 그림을 읽는 동안 위에 덮여 있다가 차례로 걷힌다
{const sp=$('splash'),it=$('intro'),ti=$('title');let up=false,left=false;ti.inert=true;ti.hidden=false;$('icont').hidden=!load();
  // 소리는 첫 터치 때 켜진다. 그 첫 터치가 소리 단추라면 끄지 않고 켜기만 한다
  const wake=()=>{if(!AC)music()};
  let film;const reveal=()=>{if(up)return;up=true;film&&film.stop();it.classList.add('on');sp.classList.add('out');setTimeout(()=>sp.remove(),still?0:750);if(!left)setTimeout(()=>$('istart').focus({preventScroll:true}),60);embers()};
  sp.onclick=()=>{wake();reveal()};addEventListener('keydown',e=>{if(!up&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();sp.onclick()}});
  film=xionsoft(sp,reveal);
  const leave=f=>{if(left)return;left=true;ti.inert=false;f&&f();it.classList.add('out');setTimeout(()=>it.remove(),still?0:750)};
  let quiet=false;it.addEventListener('pointerdown',()=>quiet=!AC);it.addEventListener('click',e=>{const first=quiet||!AC;quiet=false;wake();if(e.target.closest('#isnd')&&!(first&&sound))snd(!sound)});
  $('istart').onclick=()=>leave(()=>$('start').focus({preventScroll:true}));
  $('icont').onclick=async()=>{const b=$('icont');b.disabled=true;b.textContent='불러오는 중…';if(!await ready)return leave();leave(()=>$('cont').onclick())};
  // 떠오르는 불씨와 제목 둘레의 반짝임
  function embers(){const c=$('iem'),x=c.getContext('2d'),R=Math.random,E=[...Array(46)].map(()=>({a:R(),y:R(),v:.035+R()*.06,r:.7+R()*1.7,s:R()*6.3,w:.4+R()*1.1})),G=[...Array(9)].map((_,i)=>({t:-i*.42,x:R(),y:R()}));let w=0,h=0,L=null,t0=performance.now(),ot=0;
    const fit=()=>{const d=Math.min(2,devicePixelRatio||1);w=it.clientWidth;h=it.clientHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);const a=it.getBoundingClientRect(),b=$('ilogo').getBoundingClientRect();L={x:b.left-a.left,y:b.top-a.top,w:b.width,h:b.height}};fit();const onR=()=>{fit();if(still)draw(t0+1500)};addEventListener('resize',onR);
    const draw=n=>{const t=(n-t0)/1e3,dt=Math.min(.05,t-ot);ot=t;x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';
      for(const p of E){p.y-=p.v*dt;if(p.y<0){p.y=1;p.a=R()}const X=(p.a+Math.sin(t*p.w+p.s)*.018)*w,Y=h*(.24+p.y*.76),k=Math.min(1,p.y*2.4)*Math.min(1,(1-p.y)*7)*(.6+.4*Math.sin(t*5*p.w+p.s));const g=x.createRadialGradient(X,Y,0,X,Y,p.r*4);g.addColorStop(0,`rgba(255,214,130,${.95*k})`);g.addColorStop(.28,`rgba(255,140,50,${.55*k})`);g.addColorStop(1,'rgba(255,90,20,0)');x.fillStyle=g;x.fillRect(X-p.r*4,Y-p.r*4,p.r*8,p.r*8)}
      for(const s of G){s.t+=dt;if(s.t>3.6){s.t=0;s.x=R();s.y=R()}if(s.t<0||s.t>1.1)continue;const k=Math.sin(s.t/1.1*Math.PI),X=L.x+s.x*L.w,Y=L.y+s.y*L.h,l=9*k;x.fillStyle=`rgba(255,240,190,${.9*k})`;x.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,z=i%2?l*.16:l;x.lineTo(X+Math.cos(q)*z,Y+Math.sin(q)*z)}x.fill()}
      x.globalCompositeOperation='source-over'};
    if(still)draw(t0+1500);else requestAnimationFrame(function run(n){if(!it.isConnected){removeEventListener('resize',onR);return}draw(n);requestAnimationFrame(run)})}}
window.claude?.hot?.snapshot?.(()=>({save:S&&!S.over?1:0}));
// 균형 확인용: 화면 없이 네 기사를 모두 컴퓨터로 돌린다
window.RM={mvQuest:(p,at)=>mvQuest(p,at),quests:()=>quests(0),heads:()=>heads(S.p[0]),land:(at)=>{S.p[0].at=at;jump(0);focus(at);return land(0)},duel:(i,k)=>{const n=NODES.find(n=>n.boss===k);S.p[i].at=n.i;jump(i);return challenge(i,n)},get hit(){return lastHit},get power(){return[power,LV]},town:k=>{town(0,k)},fightMon:k=>{const r=Object.keys(REG).find(r=>REG[r].m.includes(k)),n=NODES.find(n=>n.r===r&&n.t==='battle');S.p[0].at=n.i;battle(0,newMon(n,k))},fight:k=>{battle(0,newBoss(k))},get song(){return[tune,now&&now.n,AC&&AC.state]},get mix(){return{n:now&&now.n,vol:now&&+now.g.gain.value.toFixed(2),bus:bus&&+bus.gain.value.toFixed(2),at:now&&+(now.o+AC.currentTime-now.t).toFixed(1),loop:now&&[now.s.loopStart,now.s.loopEnd],len:now&&+now.s.buffer.duration.toFixed(2)}},probe(){const a=AC.createAnalyser();a.fftSize=2048;bus.connect(a);const d=new Float32Array(2048);return()=>{a.getFloatTimeDomainData(d);return Math.sqrt(d.reduce((q,v)=>q+v*v,0)/2048)}},sim:async(n,d=1,pol='smart')=>{const o=[],keep=S;FAST=true;duelPolicy=pol;for(let i=0;i<n;i++){S=fresh(i%KNIGHTS.length,d);S.stat={n:0,w:0};S.log=[];S.p.forEach((_,j)=>jump(j));gen++;while(!S.over&&S.round<400){await turn(cur());S.turn=(S.turn+1)%4;if(!S.turn)S.round++}const w=S.p[(S.over||1)-1];o.push({log:S.log,qd:w.done.length,dieall:S.p.reduce((a,p)=>a+p.died,0),du:S.stat.n,dw:S.stat.w,k:w.k,r:S.round,me:S.over===1,plan:K(w).plan,lv:w.lv,w:w.w,a:w.r,d:w.died,q:w.done.length,cap:S.round>=400})}FAST=false;S=keep;return o},jumpTo:(k,lv,w)=>{const p=S.p[0];p.at=KEY[k];p.lv=lv;p.w=p.r=w;p.hp=st(p).hp;p.pot=3;jump(0);focus(p.at);hud()},get S(){return S}};
}
