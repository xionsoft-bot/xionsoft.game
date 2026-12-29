// 지도, 기사, 몬스터, 퀘스트, 전투 규칙 (화면과 무관한 부분)
// wl, rl: 컴퓨터가 맡았을 때 고르는 무기, 갑옷 계열 (TREE의 번호). b: 타고난 능력 (hp는 배율, 나머지는 %)
const KNIGHTS=[
 {n:'로웰',plan:'용감',wl:1,rl:1,role:'균형 검사',tip:'무엇이든 잘 어울려요',b:{hp:1,crit:13,ctr:13}},
 {n:'세이라',plan:'신중',wl:2,rl:3,role:'치명타 특화',tip:'한 방에 두 배를 노려요',b:{hp:1,crit:18,dodge:13}},
 {n:'보르그',plan:'욕심',wl:1,rl:2,role:'탱커 · 반격 특화',tip:'버티고 막으며 되받아쳐요',b:{hp:1.1,ctr:20}},
 {n:'미르',plan:'신중',wl:3,rl:3,role:'속도 · 연격 특화',tip:'한 번 더 찌르고 피해요',b:{hp:1,combo:18,dodge:13}}];
const REG={
 meadow:{n:'새벽 들판',t:0,m:['slime','rabbit']},coast:{n:'소금 해안',t:1,m:['crab','sea']},
 forest:{n:'속삭임 숲',t:2,m:['shroom','wolf']},swamp:{n:'안개 늪',t:2,m:['lizard','moth']},
 mount:{n:'붉은 산맥',t:3,m:['golem','bat']},dark:{n:'검은 성터',t:4,m:['skel','ghost']}};
// 밸런스 조절: 적 체력과 공격 ×1.10 (공격은 정수라 최소 1은 오른다), 얻는 금화 ×0.80. 아래 표에는 조절 전 기본값을 둔다
const FOE=1.10,GOLD=.80,hard=v=>Math.round(v*FOE),fierce=a=>Math.max(a+1,Math.round(a*FOE)),coins=g=>Math.round(g*GOLD);
// 피해 = 주사위 2개 + 무기(공격) - 방어
// 길 구간(마을과 마을 사이) 0~8마다 괴물이 조금씩 강해진다
const TIER=[{hp:15,a:0,d:1,x:9,g:35},{hp:18,a:3,d:3,x:20,g:78},{hp:23,a:5,d:4,x:26,g:99},{hp:29,a:7,d:6,x:33,g:122},{hp:35,a:10,d:8,x:40,g:150},{hp:43,a:13,d:11,x:51,g:180},{hp:51,a:17,d:14,x:62,g:214},{hp:61,a:20,d:17,x:74,g:252},{hp:71,a:23,d:20,x:87,g:289}];
const MON={slime:'썩은 점액',rabbit:'고블린',crab:'거대 집게게',sea:'익사한 병사',shroom:'숲거미',wolf:'회색 늑대',lizard:'도마뱀 전사',moth:'늪두꺼비',golem:'바위 골렘',bat:'가고일',skel:'해골 병사',ghost:'낫을 든 망령'};
const BOSS={
 treant:{n:'고목왕',hp:58,a:10,d:7,x:60,g:240},serpent:{n:'늪의 큰뱀',hp:74,a:13,d:9,x:75,g:290},
 ogre:{n:'고갯길 오우거',hp:106,a:20,d:15,x:100,g:380},captain:{n:'검은 근위대장',hp:132,a:25,d:20,x:130,g:440},
 final:{n:'배신자 재상 카르벤',hp:178,a:28,d:23,x:0,g:0}};
const WEAPON=['낡은 무기','철제 무기','강철 무기','기사단 무기','은빛 무기','룬 무기','왕가의 룬 무기','용사냥꾼 무기','태양의 신화 무기'],WD=[2,6,11,16,21,26,31,37,43];
const ARMOR=['누비옷','가죽 갑옷','사슬 갑옷','비늘 갑옷','기사 판금','룬 판금','왕가의 판금','용비늘 판금','태양의 성갑'],AD=[0,3,6,9,12,15,18,22,26];
const MAXL=8;
// 장비 0~8단계를 그림과 이펙트 1~4단계로 묶는다 (이름과 어울리게)
const WT=[1,2,2,2,3,3,4,4,4],AT=[1,1,2,2,3,3,4,4,4];
// 장비 계열. v: 1~8단계 기본 수치, x: 특수 확률(%), b: 같은 계열을 연달아 샀을 때 붙는 숙련 [기본 수치, 특수 확률]
// 계열 0은 시작 장비와 예전 저장 판의 장비로, 특수 능력이 없다
const TREE={
 w:[null,{n:'파괴',t:'가장 센 한 방',v:[6,11,16,21,26,31,37,43],b:[1,0]},
  {n:'치명',t:'피해 2배',s:'crit',sn:'치명',v:[5,9,14,19,23,28,33,39],x:[18,21,24,28,32,36,40,44],b:[0,3]},
  {n:'질풍',t:'한 번 더 공격',s:'combo',sn:'연격',v:[5,9,14,19,23,28,33,39],x:[18,21,24,28,32,36,40,44],b:[0,3]}],
 a:[null,{n:'철벽',t:'가장 단단함',v:[3,6,9,12,15,18,22,26],b:[1,0]},
  {n:'수호',t:'막고 되받아침',s:'ctr',sn:'반격',v:[2,5,8,11,13,16,20,23],x:[28,33,38,43,48,53,58,63],b:[0,5]},
  {n:'그림자',t:'공격을 피함',s:'dodge',sn:'회피',v:[2,4,7,10,12,15,18,22],x:[17,20,23,26,29,32,35,38],b:[0,2]}]};
// 반격 위력: 갑옷 단계가 오를수록 내 공격의 55%에서 95%까지
const CPOW=l=>.55+.05*l;
// 한 부위의 수치: 기본 v와 특수 x(%)
const part=(k,l,ln,m)=>{const T=TREE[k][ln||0];return!T||!l?{v:(k==='w'?WD:AD)[l],x:0}:{v:T.v[l-1]+(m?T.b[0]:0),x:T.x?T.x[l-1]+(m?T.b[1]:0):0,T}};
// 다음 단계를 ln 계열로 사면: 직전과 같은 계열이면 숙련이 붙는다
const nextPart=(p,k,ln)=>{const w=k==='w',l=(w?p.w:p.r)+1,m=(w?p.wl:p.rl)===ln;return{...part(k,l,ln,m),m}};
const buy=(p,k,ln)=>{const w=k==='w',m=(w?p.wl:p.rl)===ln?1:0;pay(p,COST[w?p.w:p.r]);prog(p,'buy');if(w){p.w++;p.wl=ln;p.wm=m}else{p.r++;p.rl=ln;p.rm=m}};
const COST=[80,140,230,340,480,650,860,1100];
// 마을은 길 순서대로 둔다. 열쇠(A~I)는 저장 판에 남으므로 바꾸지 않는다
const TOWNS={A:{n:'새벽마을',cap:1},B:{n:'방앗간마을',cap:2},G:{n:'갈매기마을',cap:3},C:{n:'등대마을',cap:4},D:{n:'숲속마을',cap:5},E:{n:'늪가마을',cap:6},H:{n:'구름고개마을',cap:7},F:{n:'광산마을',cap:8},I:{n:'망루마을',cap:8}};
// 퀘스트: 마을에 닿거나 지나가면 저절로 받고, 조건을 채우면 어디서든 바로 끝난다. 정해진 칸에 갈 필요는 없다
// t: kill 괴물 처치, spend 금화 쓰기, reg 지역 전투 승리, buy 장비 사기, pot 물약 마시기, dbl 같은 눈, elite 강적이나 관문 보스 처치. k: 목표
const QUEST={
 A:{n:'들판의 소란',t:'kill',k:3,w:'아무 전투 칸',d:'괴물 3마리 처치',txt:'길목이 어수선하오. 아무 괴물이나 셋만 쫓아 주시오.',g:110,p:1},
 B:{n:'장터 살리기',t:'spend',k:150,w:'아무 마을',d:'금화 150 쓰기',txt:'장사가 영 안 되네. 어느 마을에서든 금화를 좀 써 주게.',g:140,p:1},
 G:{n:'해안 순찰',t:'reg',r:'coast',k:3,w:'소금 해안의 전투 칸',d:'소금 해안에서 전투 3번 승리',txt:'바닷가 괴물 때문에 배를 못 띄워요. 세 번만 이겨 주세요.',g:180,p:1},
 C:{n:'든든한 채비',t:'buy',k:1,w:'아무 마을 상점',d:'무기나 갑옷 새로 사기',txt:'숲은 위험해요. 무기든 갑옷이든 하나 새로 장만하세요.',g:210,p:2},
 D:{n:'약초꾼의 시험',t:'pot',k:1,w:'어디서나 (체력이 줄었을 때)',d:'물약 1개 마시기',txt:'새로 달인 물약일세. 한 병 마셔 보고 효과를 알려 주게.',g:250,p:3},
 E:{n:'행운의 주사위',t:'dbl',k:2,w:'아무 전투 칸',d:'전투에서 같은 눈 2번 내기',txt:'늪의 점괘가 그러더군. 같은 눈이 두 번 나오면 길이 열린다고.',g:300,p:1},
 H:{n:'산맥의 우두머리',t:'elite',k:2,w:'보랏빛 칼 표시 칸',d:'강적 2마리 처치',txt:'우두머리 두 놈만 꺾어 주시오. 보랏빛 칼 표시가 그놈들이오.',g:360,p:2},
 F:{n:'룬 부적',t:'kill',k:3,w:'아무 전투 칸',d:'괴물 3마리 처치',txt:'괴물 셋을 베면 룬 부적을 주겠네. 무기 피해가 3 오르지.',g:240,p:1,charm:1},
 I:{n:'성터 정찰',t:'reg',r:'dark',k:3,w:'검은 성터의 전투 칸',d:'검은 성터에서 전투 3번 승리',txt:'성으로 가는 길을 뚫어 주시오. 세 번이면 충분하오.',g:420,p:2}};
// 괴물 처치를 세는 퀘스트(처치·지역 전투 승리·강적 처치)는 최대 3번까지만 요구한다
const KILLCAP=3;
for(const k in QUEST){const q=QUEST[k];if(q.t==='kill'||q.t==='reg'||q.t==='elite')q.k=Math.min(q.k,KILLCAP);q.g=coins(q.g)}
// 관문마다 먼저 끝내야 하는 퀘스트. 재상에게는 모두 끝내야 갈 수 있다
const GATE={treant:['A','B','G','C'],serpent:['D'],ogre:['E','H'],captain:['F','I'],final:Object.keys(QUEST)};
const missing=(p,b)=>GATE[b].filter(k=>!p.done.includes(k));
const pay=(p,c)=>{p.g-=c;prog(p,'spend',c)};
// 받은 퀘스트의 진행을 올린다
const prog=(p,t,v=1,r)=>{for(const k in p.qs){const q=QUEST[k];if(q.t===t&&(!q.r||q.r===r))p.qs[k].n=Math.min(q.k,p.qs[k].n+v)}};
// 지나온 마을의 퀘스트를 받는다
const grant=p=>{const o=[];for(const k in TOWNS)if(!p.qs[k]&&!p.done.includes(k)&&LEFT[p.at]<=LEFT[KEY[k]]){p.qs[k]={n:0};o.push(k)}return o};
const qLine=(p,k)=>{const q=QUEST[k],n=p.qs[k]?p.qs[k].n:0;return q.d+' · '+n+'/'+q.k};
// 길: 마을 사이 큰길에 놓이는 칸 (b 전투 c 보물 e 사건 s 샘물 t 큰 보물 w 지름길 d 산사태 !보스 관문)
// br: 샛길 [갈라지는 칸, 만나는 칸, 놓이는 칸, 휘는 정도]. x는 강적. dir은 큰길이 휘는 쪽, w는 휘는 폭
// 2026-12-29 밸런스 패치: 적이 나오는 전투 칸(b) 30→33개(+10%). 큰길 A·C·D에 하나씩 추가
const LINE=[
 {k:'A',r:'meadow',s:'bcbebsbw',dir:1,br:[1,5,'cbcec',4.2]},
 {k:'B',r:'coast',s:'bcebbcs',dir:-1,br:[1,5,'xx',1]},
 {k:'G',r:'coast',s:'bebcbsw',dir:1,w:2.8,br:[1,5,'cbsec',4]},
 {k:'C',r:'forest',s:'bwcbsbeb',boss:'treant',dir:-1,br:[2,6,'cbcsc',4.2]},
 {k:'D',r:'swamp',s:'bcbtsbde',boss:'serpent',dir:1,br:[1,4,'xx',1.6]},
 {k:'E',r:'mount',s:'bcbsbtb',dir:-1,br:[1,5,'xx',-1.3]},
 {k:'H',r:'mount',s:'cbebsbc',boss:'ogre',dir:1,br:[1,5,'xx',-1.3]},
 {k:'F',r:'dark',s:'bcbsebw',dir:-1,br:[1,5,'cbsc',3.6]},
 {k:'I',r:'dark',s:'bebcs',boss:'captain',z:'dc',dir:1,br:[0,4,'cxxc',3.6]}];
const TW=20,TH=149,TS=16,YS={A:143.6,B:128.4,G:113.2,C:98,D:80.9,E:63.8,H:48.6,F:33.4,I:19.2,K:5.2};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const NODES=[],KEY={},ROADS=[];
{const T={b:'battle',c:'chest',e:'event',s:'spring',t:'treasure',w:'warp',d:'slide',x:'elite'};
  const add=(t,r,x,y,o)=>{NODES.push({i:NODES.length,x,y,t,r,e:[],...o});return NODES.length-1},link=(a,b)=>{NODES[a].e.push(b);NODES[b].e.push(a)};
  // 곡선 f(0~1)를 같은 간격 n칸으로 나눈다
  const even=(f,n)=>{const p=[];for(let i=0;i<=200;i++)p.push(f(i/200));ROADS.push(p);const L=[0];for(let i=1;i<=200;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const o=[];for(let k=1;k<n;k++){const i=L.findIndex(v=>v>=L[200]*k/n);o.push(p[i])}return o};
  const next=[...LINE.slice(1).map(q=>q.k),'K'],seg=[];let prev=-1;
  LINE.forEach((q,n)=>{const y0=YS[q.k],y1=YS[next[n]],id=add('town',q.r,10,y0,{k:q.k,tr:n});KEY[q.k]=id;if(prev>=0)link(prev,id);prev=id;
    const cs=[...q.s].map(c=>[T[c]]);if(q.boss)cs.push(['boss',{boss:q.boss}]);for(const c of q.z||'')cs.push([T[c]]);
    const f=t=>[10+q.dir*(q.k==='A'?4.2*Math.sin(Math.PI*t**1.35):q.r==='mount'?2.4*Math.sin(Math.PI*t)+2*Math.sin(3*Math.PI*t):(q.w||(q.r==='dark'?3.4:4.2))*Math.sin(Math.PI*t)),y0+(y1-y0)*t];
    seg.push(even(f,cs.length+1).map((p,i)=>{const j=add(cs[i][0],q.r,p[0],p[1],{...cs[i][1],tr:n});link(prev,j);return prev=j}))});
  KEY.K=add('boss','dark',10,YS.K,{boss:'final',tr:8});link(prev,KEY.K);
  LINE.forEach((q,n)=>{const[a,b,s,w]=q.br,A=NODES[seg[n][a]],B=NODES[seg[n][b]];let p=A.i;for(const[i,c]of even(t=>[A.x+(B.x-A.x)*t-q.dir*w*Math.sin(Math.PI*t),A.y+(B.y-A.y)*t],s.length+1).entries()){const j=add(T[s[i]],q.r,c[0],c[1],{br:1,tr:n});link(p,j);p=j}link(p,B.i)});
  for(const k in TOWNS){TOWNS[k].x=10;TOWNS[k].y=YS[k]}
  // 지름길은 큰길로 다섯 칸 앞, 산사태는 네 칸 뒤
  for(const n of NODES){if(n.t==='warp')n.to=n.i+5;if(n.t==='slide')n.to=n.i-4}}
// 성까지 남은 칸 수: 순위와 앞뒤 구분에 쓴다
const LEFT=(()=>{const D=NODES.map(()=>999),q=[KEY.K];D[KEY.K]=0;while(q.length){const a=q.shift();for(const e of NODES[a].e)if(D[e]===999){D[e]=D[a]+1;q.push(e)}}return D})(),PROG=i=>1-LEFT[i]/LEFT[0];
// 해안가 사냥 퀘스트(소금 해안)가 진행 중일 때 지도에 띄울 '해안가' 이름표 자리: 해안 칸 오른쪽 빈 틈, 방앗간마을·갈매기마을 이름표 사이
const COAST=(()=>{const c=NODES.filter(n=>n.r==='coast');return{n:'해안가',x:Math.max(...c.map(n=>n.x))+1.7,y:(YS.B+YS.G)/2-2.4}})(),coastOn=p=>Object.keys(p.qs).some(k=>QUEST[k].r==='coast');
const TN={battle:'전투',chest:'보물',event:'사건',spring:'샘물',town:'마을',boss:'관문',treasure:'큰 보물',elite:'강적',warp:'지름길',slide:'산사태'};
const eul=w=>w+((w.charCodeAt(w.length-1)-44032)%28?'을':'를');
const ga=w=>w+((w.charCodeAt(w.length-1)-44032)%28?'이':'가');
const d6=()=>1+(Math.random()*6|0),pick=a=>a[Math.random()*a.length|0];
const need=l=>14+l*12;
// 타고난 능력 + 장비. 확률에는 상한을 둔다(%)
const CAP={crit:75,combo:75,ctr:80,dodge:70};
const st=p=>{const B=KNIGHTS[p.k].b,W=part('w',p.w,p.wl,p.wm),A=part('a',p.r,p.rl,p.rm),o={hp:Math.round((32+(p.lv-1)*9)*B.hp),a:W.v+(p.charm?3:0),d:A.v,crit:B.crit||0,combo:B.combo||0,ctr:B.ctr||0,dodge:B.dodge||0,cpow:CPOW(p.r)};if(W.x)o[W.T.s]+=W.x;if(A.x)o[A.T.s]+=A.x;for(const k in CAP)o[k]=Math.min(CAP[k],o[k]);return o};
// 0이 아닌 특수 능력만 [이름, %, 열쇠]
const perks=s=>[['치명',s.crit,'crit'],['연격',s.combo,'combo'],['반격',s.ctr,'ctr'],['회피',s.dodge,'dodge']].filter(q=>q[1]);
function newMon(node,name){const T=TIER[node.tr],k=name||pick(REG[node.r].m);const v=.9+Math.random()*.25;return{k,n:MON[k],hp:hard(T.hp*v),max:hard(T.hp*v),a:fierce(T.a),d:T.d,x:T.x,g:coins(T.g*v),boss:0}}
// 강적: 한 단계 위 지역의 힘을 가진 우두머리
function newElite(n){const m=newMon(n),T=TIER[Math.min(8,n.tr+2)];return{...m,el:1,n:'우두머리 '+m.n,hp:hard(T.hp),max:hard(T.hp),a:fierce(T.a),d:T.d,x:Math.round(T.x*1.5),g:coins(T.g*1.7)}}
// 막보스(재상 카르벤)만 기본 능력(체력·공격·방어)을 ×1.10 더 올리고, 한 번 부활하면 그 능력에 ×1.15를 한 번 더 곱한다
const FINAL_UP=1.10,FINAL_REV=1.15;
function newBoss(k){const b=BOSS[k];let hp=hard(b.hp),a=fierce(b.a),d=b.d;if(k==='final'){hp=Math.round(hp*FINAL_UP);a=Math.round(a*FINAL_UP);d=Math.round(d*FINAL_UP)}return{k,n:b.n,hp,max:hp,a,d,x:b.x,g:coins(b.g),boss:1}}
const fight=(p,m)=>({p:{...st(p),max:st(p).hp,hp:p.hp,pot:m.kn?0:p.pot,wd:p.wd||0},m:{...m},turn:0,charge:0,tele:0,end:'',nd:0,np:0});
// 한 턴 진행. 화면과 컴퓨터 기사, 승산 계산이 모두 이 함수를 쓴다
const TOP=3; // 더블, 치명타, 막기 뒤 강타가 겹쳐도 한 방 배율은 3배까지
const luck=q=>q>0&&Math.random()*100<q;
// 결투 상대: 경쟁 기사를 괴물 자리에 세운다. kn이 있으면 더블, 치명, 연격, 반격, 회피, 방패 세우기를 모두 쓴다
const DUEL={back:[10,13],lose:.5,guard:35}; // 진 기사가 물러나는 칸(최소~최대), 잃는 금화 비율, 수호 기사가 방패를 세울 확률(%). 결투는 왕좌 앞에서만 열린다
const rival=q=>{const s=st(q);return{...s,k:q.k,n:KNIGHTS[q.k].n,kn:1,max:s.hp,hp:q.hp,x:0,g:0,boss:0}};
// 더블(같은 눈)이면 한 번 더: 공격 한 차례, 이동 한 차례마다 추가 굴림은 두 번까지
const MORE=2,CAPMSG='더블이지만 두 번까지! 이번 차례는 여기까지예요.';
// 연속으로 피할 때마다 회피율이 절반(E, E/2, E/4…). 피하지 못하고 공격을 받으면 원래대로
const dodgeNow=(e,k)=>e/2**(k||0);
const evade=D=>{if(luck(dodgeNow(D.dodge||0,D.dk))){D.dk=(D.dk||0)+1;return true}D.dk=0;return false};
function act(b,x){const ev=[],P=b.p,M=b.m,put=e=>{e.ph=P.hp;e.mh=M.hp;e.pk=P.dk||0;e.mk=M.dk||0;ev.push(e)};let guard=0;b.turn++;
  // 한 번의 공격 배율과 설명. how: 0 보통, 1 연격, 2 반격, 3 더블로 얻은 추가 공격
  const roll=(A,how,ch,big)=>{const d=[d6(),d6()],dbl=d[0]===d[1],crit=luck(A.crit);return{d,dbl,crit,how,k:Math.min(TOP,(dbl?1.5:1)*(crit?2:1)*(ch?1.6:1)*(big?2:1))*(how===2?A.cpow:1),f:[how===2&&'반격 위력 '+Math.round(A.cpow*100)+'%',dbl&&'더블 ×1.5',crit&&'치명타 ×2',ch&&'막기 뒤 ×1.6',big&&'강공격 ×2']}};
  const hit=how=>{const ch=!how&&b.charge,r=roll(P,how,ch),gd=M.guard&&how!==2,dodge=evade(M),g=dodge?0:Math.round(Math.max(0,r.d[0]+r.d[1]+P.a-M.d)*r.k*(gd?.4:1));M.hp=Math.max(0,M.hp-g);if(r.dbl)b.nd++;if(gd)r.f.push('방패 ×0.4');
    put({w:'p',d:r.d,g,dbl:r.dbl,crit:r.crit,how,dodge,gd,f:['무기 '+P.a,'방어 '+M.d,dodge?'상대 회피!':r.f.filter(Boolean).join(' ')],t:dodge?ga(M.n)+' 옆으로 비켜섰다!':!g?'갑옷에 막혔다!':(r.crit?'치명타! ':'')+(how===1?'연격! 한 번 더 벤다. ':how===2?'반격! 막아 낸 틈에 되받아쳤다. ':r.dbl?'같은 눈! 급소를 찔렀다. ':how===3?'더블의 기세로 몰아쳤다. ':ch?'모은 힘으로 내리쳤다. ':'')+g+' 피해'});if(!how)b.charge=0;return r.dbl};
  const foe=how=>{const ch=!how&&M.charge,big=!how&&b.tele,r=roll(M,how,ch,big),dodge=evade(P),gd=guard&&how!==2;let g=Math.max(0,r.d[0]+r.d[1]+M.a-P.d)*r.k;if(big)b.tele=0;if(gd)g*=.4;g=dodge?0:Math.round(g);if(!how)M.charge=0;P.hp=Math.max(0,P.hp-g);if(gd)r.f.push('막기 ×0.4');
    put({w:'m',d:r.d,g,big,dodge,dbl:r.dbl,crit:r.crit,how,f:['공격 '+M.a,'내 방어 '+P.d,dodge?'회피!':r.f.filter(Boolean).join(' ')],t:dodge?'회피! '+M.n+'의 공격을 가볍게 피했다.':g?(r.crit?'치명타! ':'')+M.n+(how===1?'의 연격! ':how===2?'의 반격! ':how===3?'의 더블 추가 공격! ':big?'의 강공격! ':'의 공격! ')+g+' 피해':M.n+'의 공격을 갑옷이 막아냈다!'});return r.dbl};
  // 공격 한 차례: 보통 공격과 연격. 어느 쪽이든 더블이면 이어서 굴리되, 합쳐서 두 번까지
  const chain=(go,A,D)=>{let n=0;const run=how=>{let d=go(how);while(d&&D.hp>0){if(n>=MORE){ev[ev.length-1].cap=1;return}n++;d=go(3)}};run(0);if(D.hp>0&&luck(A.combo))run(1)};
  // 재상은 전투마다 한 번, 쓰러지는 순간 가득 찬 체력으로 되살아난다
  // 부활하면 체력·공격·방어가 한 번 더 ×1.15 (FINAL_REV)
  const rise=()=>{if(M.k!=='final'||M.rev||M.hp>0)return false;M.rev=1;M.max=Math.round(M.max*FINAL_REV);M.hp=M.max;M.a=Math.round(M.a*FINAL_REV);M.d=Math.round(M.d*FINAL_REV);M.dk=0;b.tele=0;put({w:'v',t:'“아직 끝나지 않았다… 어둠의 힘으로 다시 일어서리라!”',b:'재상 카르벤이 부활했다! 모든 능력 +15% (공격 '+M.a+' · 방어 '+M.d+' · 체력 '+M.max+')'});return true};
  if(x==='attack'){chain(hit,P,M);if(rise())return ev;
    if(M.guard&&M.hp>0&&luck(M.ctr)){foe(2);if(P.hp<=0){b.end='lose';return ev}}}
  if(x==='guard'){guard=1;b.charge=1;put({w:'g',t:'무기를 세워 막으며 힘을 모은다.'})}
  if(x==='potion'){P.pot--;b.np++;const h=Math.round(P.max*.5);P.hp=Math.min(P.max,P.hp+h);put({w:'h',t:'물약으로 체력 '+h+' 회복'})}
  if(x==='flee'){if(M.kn){b.end='flee';put({w:'y',t:'검을 거두고 길을 내주었다.'});return ev}const d=d6();if(d>=3){b.end='flee';put({w:'f',d:[d],t:'무사히 달아났다!'});return ev}put({w:'f',d:[d],t:'달아나지 못했다!'})}
  if(M.hp<=0){b.end='win';return ev}
  if(M.guard){M.guard=0;M.charge=1}
  else if(M.kn&&M.ctr&&!M.charge&&luck(DUEL.guard)){M.guard=1;put({w:'s',t:ga(M.n)+' 방패를 세우고 반격을 노린다!'});return ev}
  if(M.k==='final'&&!M.rage&&M.hp<=M.max/2){M.rage=1;M.a+=2;put({w:'r',t:'재상이 금지된 룬을 삼켰다! 공격이 거세진다.'})}
  if(M.boss&&!b.tele&&b.turn%4===3){b.tele=1;put({w:'t',t:ga(M.n)+' 큰 공격을 준비한다!'});return ev}
  chain(foe,M,P);if(P.hp<=0){b.end='lose';return ev}
  if(guard&&luck(P.ctr)){hit(2);if(!rise()&&M.hp<=0)b.end='win'}
  return ev}
function brain(b){const P=b.p,M=b.m,hit=Math.max(1,M.a+7-P.d);if(b.tele)return'guard';if(M.hp<=P.a+5-M.d)return'attack';if(P.hp<=hit*1.5&&P.pot&&!P.wd)return'potion';if(!M.boss&&!M.kn&&P.hp<=hit&&M.hp>P.a+7-M.d)return'flee';if(P.ctr>=30&&!b.charge)return'guard';return'attack'}
function auto(p,m){const b=fight(p,m);let i=0;while(!b.end&&i++<200)act(b,brain(b));return b}
function odds(p,m,full){let w=0,l=0,q=full?{...p,hp:st(p).hp}:p;for(let i=0;i<40;i++){const b=auto(q,m);if(b.end==='win')w++;l+=q.hp-Math.max(0,b.p.hp)}return{w:w/40,l:l/40/st(p).hp}}
const shut=(p,n)=>NODES[n].boss&&NODES[n].boss!=='x'&&!p.beat.includes(NODES[n].boss);
// n칸 이동으로 갈 수 있는 곳. 마을과 못 깬 관문에서는 멈출 수 있다
function reach(p,n){const out=new Map(),go=(at,from,left,path)=>{if(path.length&&(left===0||NODES[at].t==='town'||shut(p,at)||at===KEY.K)){if(at!==p.at&&(!out.has(at)||out.get(at).length>path.length))out.set(at,path)}
  if(!left||(path.length&&(shut(p,at)||at===KEY.K)))return;let nx=NODES[at].e.filter(e=>e!==from);if(!nx.length)nx=NODES[at].e;for(const e of nx)go(e,at,left-1,[...path,e])};go(p.at,-1,n,[]);return out}
function dist(p,to){const D=Array(NODES.length).fill(999);D[to]=0;const q=[to];while(q.length){const a=q.shift();if(a!==to&&shut(p,a))continue;for(const e of NODES[a].e)if(D[e]===999){D[e]=D[a]+1;q.push(e)}}return D}
