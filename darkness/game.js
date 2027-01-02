// ===== 조절하기 쉬운 숫자 =====
const RULE={hp:80,stressMax:40,perTurn:.5,clearHeal:20,despairCut:.5,
 cut:[3,5],bleed:4,bleedTurns:3,exec:[8,12],execMul:2,counter:[6,8],counterCount:1,winHeal:6,relief:8,reliefCd:3,crit:.12};
// 던전을 정복할 때마다 적이 강해지는 정도 (한 번당, 최대 횟수)
const GROW=.12,GROWMAX=6;const LV=()=>1+GROW*Math.min(SV.cl[dunId]||0,GROWMAX);
const FOE={skel:{n:'뼈 병사',g:9,hp:29,atk:[8,10],s:1},cult:{n:'속삭이는 자',g:10,hp:25,atk:[5,8],st:[8,12],s:1},ghoul:{n:'굶주린 구울',g:14,hp:45,atk:[10,14],s:1.05},keeper:{n:'묘지기',g:45,lg:78,fg:84,w:70,hp:106,atk:[13,18],hv:[27,33],s:1.12},king:{n:'납골당의 왕',g:130,hp:194,atk:[13,17],hv:[29,36],st:[12,16],s:1.2,sum:'skel',sumT:'왕의 부름에 뼈가 일어선다.',lg:88,fg:96,w:92,hx:26},
 // 붉은 광산. bl=맞으면 출혈할 확률, drain=흡혈, bomb=자폭 피해
 miner:{n:'붉은 광부',g:13,hp:56,atk:[14,20],bl:.4,s:1},slime:{n:'핏물 덩어리',g:14,hp:64,atk:[13,18],drain:1,s:1,hx:20},sapper:{n:'화약꾼',g:15,hp:42,atk:[9,13],bomb:[34,42],s:1},warden:{n:'교단 감독관',g:90,hp:209,atk:[26,33],hv:[46,55],st:[14,20],s:1.12,lg:78,fg:104,w:70,hx:24},bearer:{n:'붉은 기수',g:200,hp:386,atk:[25,33],hv:[53,63],st:[12,18],bl:.5,s:1.16,sum:'slime',sumT:'떨어진 피가 꿈틀거리며 일어선다.',lg:84,fg:104,w:92,hx:26},
 // 가라앉은 항구. ar=갑각 피해 감소(처형으로 파괴), ai=행동 패턴
 drowned:{n:'익사한 수부',g:20,hp:102,atk:[22,29],bl:.45,s:1.02},
 angler:{n:'심해 초롱꾼',g:24,hp:90,atk:[19,25],st:[14,20],ai:'ang',s:1.02,hx:20},
 barnacle:{n:'따개비 파수병',g:30,hp:157,atk:[26,33],ar:.3,s:1.06,hx:24},
 siren:{n:'안개 울음꾼',g:28,hp:99,atk:[17,23],st:[18,26],ai:'sir',s:1.04,hx:24},
 admiral:{n:'가라앉은 제독',g:320,hp:677,atk:[31,38],hv:[62,76],st:[16,24],s:1.2,sum:'angler',sumT:'안개 속에서 심해 초롱꾼이 기어 나온다.',lg:86,fg:108,w:92,hx:28},
 // 썩은 숲. bl=맞으면 출혈, ar=갑각/판금 피해 감소(처형으로 파괴)
 hollow:{n:'빈 껍질 망령',g:26,hp:129,atk:[25,33],bl:.35,s:1.02,hx:20},
 spore:{n:'독포자 버섯',g:28,hp:116,atk:[22,28],st:[18,24],ai:'ang',s:1,hx:22},
 hound:{n:'이끼 사냥개',g:30,hp:122,atk:[26,36],bl:.5,s:1.04,hx:20},
 hag:{n:'숲의 노파',g:110,hp:330,atk:[33,42],hv:[59,71],st:[16,22],s:1.12,lg:78,fg:100,w:70,hx:24},
 treant:{n:'고목의 왕',g:380,hp:950,atk:[35,42],hv:[67,81],st:[20,28],bl:.45,s:1.22,sum:'spore',sumT:'뿌리 밑에서 독포자 버섯이 터져 나온다.',lg:88,fg:108,w:92,hx:28},
 // 검은 성. ar=판금 피해 감소(처형으로 파괴), drain=흡혈
 ashguard:{n:'잿더미 근위병',g:34,hp:224,atk:[40,53],ar:.45,s:1.06,hx:24},
 bloodpriest:{n:'피의 사제',g:36,hp:206,atk:[38,48],st:[20,28],ar:.2,ai:'ang',drain:1,s:1.02,hx:22},
 zealot:{n:'맹세의 광신도',g:34,hp:215,atk:[42,55],ar:.2,bl:.45,s:1.04,hx:20},
 inquisitor:{n:'교단 심문관',g:150,hp:702,atk:[55,67],hv:[92,114],st:[24,32],ar:.2,s:1.14,lg:78,fg:104,w:74,hx:26},
 archbishop:{n:'대주교 · 성녀의 재',g:520,hp:1997,atk:[53,65],hv:[100,124],st:[24,36],ar:.35,bl:.4,s:1.24,sum:'zealot',sumT:'성좌 뒤에서 맹세의 광신도가 기어 나온다.',lg:90,fg:112,w:96,hx:30},
 // 재의 종탑 (5번째 던전). bl=맞으면 출혈, ai:'ang'=정신 공격 주기, sum=원령 소환
 d5a:{n:'잿빛 망꾼',g:32,hp:154,atk:[29,37],bl:.35,s:1.03,hx:22},
 d5b:{n:'종의 원령',g:34,hp:144,atk:[26,34],st:[20,26],ai:'ang',s:1.02,hx:22},
 boss5:{n:'종지기',g:430,hp:1122,atk:[38,47],hv:[72,87],st:[22,30],bl:.4,s:1.22,sum:'d5b',sumT:'종소리와 함께 원령이 울면서 일어선다.',lg:90,fg:110,w:92,hx:28},
 // 피의 회랑 (6번째 던전). ar=판금 피해 감소(처형으로 파괴), drain=흡혈
 d6a:{n:'핏빛 순례자',g:35,hp:174,atk:[32,43],drain:1,s:1.03,hx:22},
 d6b:{n:'쇠사슬 참회자',g:35,hp:181,atk:[34,44],ar:.22,s:1.05,hx:24},
 boss6:{n:'부러진 검의 성기사',g:470,hp:1198,atk:[39,48],hv:[73,90],st:[24,32],bl:.45,s:1.24,sum:'d6a',sumT:'흘린 피가 순례자를 불러 일으킨다.',lg:90,fg:112,w:96,hx:30}};
const HB=4,BOOM=22;
// 물약(영혼으로 구매). g=영혼 가격
// 연금술소 정제 수치(실시간 반영): SV.up.alchHp/alchSt/alchRg
const potHp=()=>30+(((SV&&SV.up&&SV.up.alchHp)|0))*15;
const potSt=()=>10+(((SV&&SV.up&&SV.up.alchSt)|0))*3;
const potVision=()=>2+(((SV&&SV.up&&SV.up.alchRg)|0));
const PT={h:{n:'체력 물약',d:()=>`체력 +${potHp()}`,g:30,c:'#c92a22'},s:{n:'진정제',d:()=>`공황수치 −${potSt()}`,g:30,c:'#8d7fb8'},r:{n:'예지의 물약',d:()=>`앞 ${potVision()}칸 지도 투시`,g:30,c:'#4ca8d8'}};
// ===== 영혼 성장(마을 3탭: 공격·방어·스킬) =====
const REST=30,START_SOULS=180;
const UPK=['atk','crit','pierce','hp','def','mind','sk0','sk1','sk2','sk3','alchHp','alchSt','alchRg','alchBag'];
const UMAX={atk:10,crit:7,pierce:7,hp:10,def:8,mind:7,sk0:7,sk1:7,sk2:7,sk3:7,alchHp:8,alchSt:8,alchRg:6,alchBag:6};
const UPD={
 atk:{n:'공격력',max:10,cost:[26,38,55,77,102,132,166,208,255,310],line:l=>`모든 피해 +${l*3} → +${(l+1)*3}`},
 crit:{n:'치명타',max:7,cost:[34,55,81,111,145,187,238],line:l=>`확률 ${Math.round((RULE.crit+l*.05)*100)}% → ${Math.round((RULE.crit+(l+1)*.05)*100)}% · 배율 ${(1.5+l*.05).toFixed(2)} → ${(1.55+l*.05).toFixed(2)}`},
 pierce:{n:'관통력',max:7,cost:[30,47,68,94,123,162,208],line:l=>`거대한 적(최대 체력 60+)에게 +${l*6}% → +${(l+1)*6}%`},
 hp:{n:'최대 체력',max:10,cost:[26,38,55,77,102,132,166,208,255,310],line:l=>`최대 체력 ${RULE.hp+l*12} → ${RULE.hp+(l+1)*12}`},
 def:{n:'방어력',max:8,cost:[34,55,81,111,145,183,225,272],line:l=>`받는 피해 −${l*5}% → −${(l+1)*5}%`},
 mind:{n:'정신력',max:7,cost:[30,51,77,106,140,179,225],line:l=>`공황수치 한도 ${RULE.stressMax+l*4} → ${RULE.stressMax+(l+1)*4} · 공황수치 피해 −${l*8}% → −${(l+1)*8}%`},
 sk0:{n:'살점 가르기 · 출혈 강화',max:7,cost:[30,47,68,94,123,162,208],line:l=>`출혈 ${Math.round((RULE.bleed+l*2)*.85*1.5)}×${RULE.bleedTurns+(l>>1)}턴 → ${Math.round((RULE.bleed+(l+1)*2)*.85*1.5)}×${RULE.bleedTurns+((l+1)>>1)}턴`},
 sk1:{n:'처형 · 마무리 강화',max:7,cost:[34,55,81,111,145,187,238],line:l=>`처형 피해 ${RULE.exec[0]+l}~${RULE.exec[1]+l} → ${RULE.exec[0]+l+1}~${RULE.exec[1]+l+1} · 출혈 배율 ${Math.min(2.2,Math.round((1.4+l*.12)*10)/10).toFixed(1)} → ${Math.min(2.2,Math.round((1.4+(l+1)*.12)*10)/10).toFixed(1)} · 처형 회복 ${5+l}% → ${6+l}%`},
 sk2:{n:'반격 태세 · 반격 강화',max:7,cost:[34,55,81,111,145,187,238],line:l=>`반격 확률 ${Math.min(100,70+l*6)}% → ${Math.min(100,76+l*6)}% · 피해 +${Math.round(l*1.4)} → +${Math.round((l+1)*1.4)} · 막기 ${RULE.counterCount+(l>>1)}회 ${Math.round((.5-l*.02)*100)}% → ${Math.round((.5-(l+1)*.02)*100)}%${((l+1)>>1)>(l>>1)?' · 막기 +1회':''}`},
 sk3:{n:'전장의 함성 · 위기 탈출',max:7,cost:[30,47,68,94,123,162,208],line:l=>`체력·공황수치 ${Math.min(30,12+l*3)}% → ${Math.min(30,12+(l+1)*3)}% 회복 · 1턴 받는 피해 −${Math.min(60,25+l*5)}% → −${Math.min(60,25+(l+1)*5)}%`},
 alchHp:{n:'체력 물약 정제',max:8,cost:[30,47,68,94,123,162,204,255],line:l=>`체력 물약 회복 +${30+l*15} → +${30+(l+1)*15}`},
 alchSt:{n:'진정제 정제',max:8,cost:[30,47,68,94,123,162,204,255],line:l=>`공황수치 회복 −${10+l*3} → −${10+(l+1)*3}`},
 alchRg:{n:'예지의 물약 정제',max:6,cost:[34,55,81,111,145,187],line:l=>`던전 앞 ${2+l}칸 투시 → ${2+l+1}칸 투시`},
 alchBag:{n:'물약 주머니 확장',max:6,cost:[30,51,77,106,140,179],line:l=>`종류별 소지 한도 ${bagCap(l)} → ${bagCap(l+1)}개`}
};
const TABS=[{n:'무기',keys:['atk','crit','pierce']},{n:'방어구',keys:['hp','def','mind']},{n:'스킬',keys:['sk0','sk1','sk2','sk3']},{n:'연금',keys:['alchHp','alchSt','alchRg','alchBag']}];
// ===== 마을 상점 증축 (Lv.1~Lv.4): 건물 등급이 단련 상한과 연금술소 정제·물약 소지 한도를 연다 =====
const SHOP_TIERS=[
 {key:'atk',n:'무기 상점',short:'무기 상점',tiers:['초라한 천막','무쇠 공방','강철 본관','심연의 대장간']},
 {key:'def',n:'방어구 상점',short:'방어구 상점',tiers:['낡은 막사','단단한 수호소','철벽 요새','심연의 성채']},
 {key:'skl',n:'스킬 훈련소',short:'스킬 훈련소',tiers:['작은 천막 서고','새겨진 전술당','비전 전술원','심연의 지성소']},
 {key:'alc',n:'연금술소',short:'연금술소',tiers:['허름한 약방','정제 실험실','왕실 연금소','영원의 공방']}
];
const SHOP_COST=[104,230,437];
const GCAP={atk:{atk:[3,5,8,10],crit:[2,5,6,7],pierce:[2,5,6,7]},def:{hp:[3,5,8,10],def:[3,5,8,8],mind:[3,5,6,7]},skl:{sk0:[2,4,5,7],sk1:[2,4,5,7],sk2:[2,4,5,7],sk3:[2,4,5,7]},alc:{alchHp:[4,6,7,8],alchSt:[4,6,7,8],alchRg:[3,4,5,6],alchBag:[3,4,5,6]}};
const tabKeyOf=k=>k.startsWith('alch')?'alc':k.startsWith('sk')?'skl':(k==='hp'||k==='def'||k==='mind')?'def':'atk';
const needTierFor=(tab,up)=>{let n=1;for(const k in GCAP[tab]){const l=up[k]|0;let t=1;while(t<4&&GCAP[tab][k][t-1]<l)t++;n=Math.max(n,t)}return n};
const needTier1=(k,lv)=>{const arr=GCAP[tabKeyOf(k)][k];for(let i=0;i<4;i++)if(arr[i]>=lv)return i+1;return 4};
const capOf=k=>GCAP[tabKeyOf(k)][k][Math.max(0,Math.min(3,((SV&&SV.shops&&SV.shops[tabKeyOf(k)])||1)-1))];
// 물약 종류별 최대 소지 한도: 기본 3 + alchBag 레벨(0~6) + 연금술소 증축 보너스(왕실 연금소 Lv.3부터 +1), 최대 10개
const alcTier=()=>Math.max(1,Math.min(4,(((SV&&SV.shops&&SV.shops.alc)|0))||1));
const alcTierBonus=()=>alcTier()>=3?1:0;
const bagCap=l=>Math.min(10,3+Math.max(0,Math.min(6,l|0))+alcTierBonus());
const pmax=()=>bagCap(((SV&&SV.up&&SV.up.alchBag)|0));
// ===== 기본 =====
const $=i=>document.getElementById(i),cv=$('cv'),X=cv.getContext('2d');let SPEED=1,CW=0,CH=0,DPR=1,mode='title',busy=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=(a,b)=>a+Math.random()*(b-a),RI=([a,b])=>Math.round(R(a,b));
// ===== 세이브 슬롯(2개)·플레이 시간 =====
const slotKey=s=>'into-dark-slot-'+s;
let activeSlot=1;try{activeSlot=+localStorage.getItem('into-dark-active-slot')===2?2:1}catch(e){}
function normSave(o,fresh){const s={stress:0,clears:0,desp:false,run:null,playSec:0,...(o||{})};
 if(!s.cl)s.cl={0:s.clears||0};if(s.run&&!s.run.dun)s.run.dun=0;if(s.run&&!Array.isArray(s.run.seen))s.run.seen=[];
 const had=!fresh&&(s.gold!==undefined||s.up!==undefined||s.souls!==undefined);
 if(s.gold!==undefined){if(s.souls===undefined)s.souls=s.gold;delete s.gold}
 if(!s.up){const g=s.gear||{w:0,s:0,a:0};s.up={atk:Math.min(10,(g.w||0)*3),crit:0,pierce:0,hp:Math.min(10,(g.a||0)*2),def:Math.min(8,(g.s||0)*2),mind:0,sk0:0,sk1:0,sk2:0,sk3:0};delete s.gear}
 for(const k of UPK)s.up[k]=Math.max(0,Math.min(UMAX[k],s.up[k]|0));
 if(!had){s.souls=START_SOULS;s.hp=RULE.hp;s.pot={h:1,s:1,r:0}}
 if(!s.pot)s.pot={h:1,s:1,r:0};for(const k of ['h','s','r'])s.pot[k]=Math.max(0,s.pot[k]|0);
 if(!s.shops||typeof s.shops!=='object')s.shops={};
 for(const t of ['atk','def','skl','alc'])s.shops[t]=Math.max(1,Math.min(4,(s.shops[t]|0)||1));
 for(const t of ['atk','def','skl','alc'])s.shops[t]=Math.max(s.shops[t],needTierFor(t,s.up));
 const _overPots=Math.max(s.pot.h||0,s.pot.s||0,s.pot.r||0);
 while(s.shops.alc<4&&_overPots>Math.min(10,3+(s.up.alchBag|0)+(s.shops.alc>=3?1:0)))s.shops.alc++;
 while((s.up.alchBag|0)<6&&_overPots>Math.min(10,3+(s.up.alchBag|0)+(s.shops.alc>=3?1:0)))s.up.alchBag++;
 if(typeof s.souls!=='number'||!(s.souls>=0))s.souls=0;if(typeof s.playSec!=='number'||!(s.playSec>=0))s.playSec=0;
 if(typeof s.stress!=='number')s.stress=0;
 const mh=RULE.hp+s.up.hp*12;if(s.hp===undefined||s.hp>mh)s.hp=mh;s.v=2;return s}
// 옛 단일 세이브(into-dark-1) → 슬롯 1 자동 이전 (원본 키는 지우지 않음, gold→souls 포함)
try{if(localStorage.getItem(slotKey(1))===null){const leg=localStorage.getItem('into-dark-1');if(leg!==null){const n=normSave(JSON.parse(leg),false);n.savedAt=Date.now();localStorage.setItem(slotKey(1),JSON.stringify(n))}}}catch(e){}
const rawSlot=s=>{try{const t=localStorage.getItem(slotKey(s));return t?JSON.parse(t):null}catch(e){return null}};
const slotData=s=>{const r=rawSlot(s);return r?{raw:r,sv:normSave(r,false)}:null};
if(!rawSlot(activeSlot)&&rawSlot(1))activeSlot=1;
let SV=normSave(rawSlot(activeSlot),!rawSlot(activeSlot));
const U=()=>SV.up;
const ATK=()=>U().atk*3,CRIT=()=>RULE.crit+U().crit*.05,CRITM=()=>1.5+U().crit*.05;
const MH=()=>RULE.hp+U().hp*12,DR=()=>U().def*.05,SM=()=>RULE.stressMax+U().mind*4,SRED=()=>U().mind*.08;
const BLEED=()=>Math.max(1,Math.round((RULE.bleed+U().sk0*2)*.85*1.5)),BLEEDT=()=>RULE.bleedTurns+(U().sk0>>1),EXECM=()=>Math.min(2.2,Math.round((1.4+U().sk1*.12)*10)/10),EXH=()=>5+U().sk1;
const CTRB=()=>Math.round(U().sk2*1.4),CTRC=()=>Math.min(1,.7+U().sk2*.06),GUARDT=()=>Math.max(.2,.5-U().sk2*.02),GUARDN=()=>RULE.counterCount+(U().sk2>>1);
const RELIEF=()=>Math.max(1,Math.round((RULE.relief+U().sk3*3)*.85)),ZEAL=()=>1+Math.round((10+U().sk3*10)*.85)/100,CRYH=()=>Math.min(30,12+U().sk3*3),CRYD=()=>Math.min(60,25+U().sk3*5);
// ===== v1.4.0: 3대 각성 (무기·방어·스킬 전부 만렙) =====
const awkW=()=>['atk','crit','pierce'].every(k=>U()[k]>=UMAX[k]);
const awkA=()=>['hp','def','mind'].every(k=>U()[k]>=UMAX[k]);
const awkS=()=>['sk0','sk1','sk2','sk3'].every(k=>U()[k]>=UMAX[k]);
const AWK_MAX_LV=16,AWK_EX_MAX_LV=14,AWK_MAX_OF=[16,6,16,14,16],awkLv=i=>((SV&&SV.awkLv&&SV.awkLv[i])|0),awkPct=i=>Math.min(i===1?50:100,20+awkLv(i)*5),awkExPct=()=>Math.min(100,30+awkLv(3)*5),awkCost=l=>150+l*60;
const AWK_NM=['무기','방어','스킬','처형 유지','추가 공격'],AWK_FX=[()=>`무기 각성 (전부 만렙) · ${awkPct(0)}% 확률 연쇄 동일 피해 · ${awkPct(4)}% 확률 추가 공격`,()=>`방어 각성 (전부 만렙) · ${awkPct(1)}% 확률 완전방어 (최대 50%) · 내 턴마다 20% 확률 체력 +10% · 공황수치 −10`,()=>`스킬 각성 (전부 만렙) · 반격 시 ${awkPct(2)}% 확률 출혈 · 처형 시 ${awkExPct()}% 확률 출혈 유지`],AWK_KEYS=[['atk','crit','pierce'],['hp','def','mind'],['sk0','sk1','sk2','sk3']],AWK_ON=[awkW,awkA,awkS,awkS,awkW];
const AWK_LOG=['★ [무기 각성 완료!] 연쇄 동일 피해(20%) + 같은 적 추가 1회 공격(20%)이 함께 해방되었습니다!','★ [방어 각성 완료!] 적 공격·폭발 시 20% 확률 완전방어(최대 50%) + 내 턴마다 20% 확률 체력 +10%·공황수치 −10이 함께 해방되었습니다!','★ [스킬 각성 완료!] 반격 성공 시 20% 확률 깊은 출혈 + 처형 시 30% 확률 출혈 유지가 함께 해방되었습니다!'];
function awkCall(x,y,v,col,s,d){let m=0;try{const mc=document.createElement('canvas').getContext('2d');mc.font=`900 ${s}px Hahmlet,serif`;m=mc.measureText(v).width}catch(e){m=v.length*s}const vw=CW/(cur()*(cam.z||1)*(camZ||1));if(m>vw*.86){s=Math.max(12,Math.floor(s*vw*.86/m));m=s*[...v].length}const hw=m/2+6;x=Math.max(cam.x-vw/2+hw,Math.min(cam.x+vw/2-hw,x));callout(x,y,v,col,s,d)}
function tryChain(t,dmg){if(!awkW()||Math.random()>=awkPct(0)/100)return false;const others=alive().filter(e=>e!==t&&e.hp>0&&!e.dead);if(!others.length)return false;const o=others[Math.random()*others.length|0];strike(hero,o,dmg,{big:false,tag:'각성! 연쇄'});flashC='#d9a23c';flash=.25;sparks(o.x+o.dx,mid(o),18);awkCall(o.x+o.dx,mid(o)-95,'무기 각성! 연쇄!!','#ffd98a',34,1200);hurt(o,dmg);log(`무기 각성! ${FOE[o.k].n}에게 동일한 ${dmg} 피해가 연쇄됐다.`);return true}
async function tryExtraHit(t,dmg){if(!awkW()||t.dead||t.hp<=0||Math.random()>=awkPct(4)/100)return false;await wait(240);sfx.swing(1.15);pose(hero,'cutS',75,'i');await wait(45);cleaveFx(hero.x+hero.dx+20,-66,72);sfx.slice();await wait(25);strike(hero,t,dmg,{big:false,tag:'각성! 추가타'});flashC='#ffd98a';flash=.25;sparks(t.x+t.dx,mid(t),18);awkCall(t.x+t.dx,mid(t)-102,'무기 각성! 추가 공격!!','#ffd98a',34,1200);hurt(t,dmg);log(`무기 각성! ${FOE[t.k].n}에게 한 번 더 ${dmg} 피해!`);await wait(300);return true}
function tryAwkGuard(){if(!awkA()||Math.random()>=awkPct(1)/100)return false;guardFx(hero.x+34,-74);rippleFx(hero.x+34,-72,82);sparks(hero.x+38,-70,26);sfx.clang(1.4);txt(hero.x+4,-148,'각성! 완전방어','#ffe680',24,1100);callout(hero.x+20,-190,'완전방어!!','#ffe680',38,1250);flashC='#ffe6a0';flash=.35;log('방어 각성! 완전방어로 피해를 완전히 흘려냈다.');return true}
function tryAwkBleed(f){if(!awkS()||f.dead||f.hp<=0||Math.random()>=awkPct(2)/100)return false;f.bleed=Math.max(f.bleed||0,BLEEDT());blood(f.x+f.dx,mid(f),1,20,'#b3211c');txt(f.x+f.dx,mid(f)-52,'각성! 반격 출혈','#ff6a5a',20,1050);awkCall(f.x+f.dx,mid(f)-95,'스킬 각성! 출혈!!','#ff6a5a',34,1200);flashC='#b3211c';flash=.22;log(`스킬 각성! 반격이 ${FOE[f.k].n}에게 깊은 출혈을 남겼다.`);return true}

const WT=()=>U().atk>=6?2:U().atk>=3?1:0;
function syncGear(){GEAR.w=WT();GEAR.s=U().def>=5?2:U().def>=2?1:0;GEAR.a=U().hp>=5?2:U().hp>=2?1:0;setGear(GEAR);if(typeof sfx!=='undefined'&&sfx.setWeaponLv)sfx.setWeaponLv(U().atk)}
syncGear();
const save=()=>{try{SV.savedAt=Date.now();localStorage.setItem(slotKey(activeSlot),JSON.stringify(SV));localStorage.setItem('into-dark-active-slot',String(activeSlot))}catch(e){}};
let run=null,foes=[],hero=null,target=null,bgx=0,cam={x:185,y:0,z:1},foc=0,focus=[],shake=0,flash=0,vig=0,flashC='#fff',impact=0,stop=0,camZ=1,critVig=0,hstop=0,fx=[],parts=[],splats=[],texts=[],TW_=[],waits=[],mapCv=null,room=null;
const E={o:t=>1-(1-t)**3,i:t=>t**3,io:t=>t<.5?4*t**3:1-(-2*t+2)**3/2,l:t=>t,b:t=>1+2.7*(t-1)**3+1.7*(t-1)**2};
const wait=ms=>new Promise(r=>waits.push({t:GT+ms,r}));
function tw(o,to,ms,e='o'){for(const q of TW_)if(q.o===o)for(const k in to)delete q.to[k];return new Promise(r=>{const fr={};for(const k in to)fr[k]=o[k];TW_.push({o,to:{...to},fr,t0:GT,ms,e:E[e],r})})}
const pose=(a,n,ms,e)=>tw(a.p,POSE[n],ms,e);
function actor(k,x,face,s){return{k,x,dx:0,y:0,face,s,p:{...POSE[k==='hero'?'idle':SKIN[k].idle||'eidle']},seed:Math.random()*9,sq:1,wind:0,al:1,gl:0}}
const idleOf=a=>a.k==='hero'?(run&&run.guard>0?'guard':'idle'):SKIN[a.k].idle||'eidle';
function heroSpr(k){if(!hero)return;if(!k){hero.spr=null;return}const t=knightTier();if(t>=4){hero.spr=k;return}hero.spr=(k==='knight_atk'||k==='knight_exec')?'knight_t'+t+'_atk':k==='knight_guard'?'knight_t'+t+'_guard':null}
function resize(){const r=$('stage').getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);CW=r.width;CH=r.height;const w=CW*DPR|0,h=CH*DPR|0;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;mapCv=null}if(mode==='map'&&typeof pinsPos==='function')pinsPos()}
new ResizeObserver(()=>{resize();draw()}).observe($('stage'));
// ===== 화면 =====
let last=0,shx=0,shy=0;
function frame(now){requestAnimationFrame(frame);const rd=last?Math.min(50,Math.max(0,now-last)):16;last=now;if(rd<=0)return;
 camZ=1+(camZ-1)*Math.pow(.0009,rd/1000);critVig=Math.max(0,critVig-rd/450);if(hstop>0){hstop-=rd;draw();return}
 let left=rd*SPEED;
 while(left>0){const st=Math.min(left,40);left-=st;if(stop>0){stop-=st;continue}update(st)}
 shake*=Math.pow(.0035,rd/1000);shx=(Math.random()-.5)*shake*2;shy=(Math.random()-.5)*shake*2;flash=Math.max(0,flash-rd/130);vig=Math.max(0,vig-rd/560);if(stop<=0)impact=0;draw()}
function update(dt){GT+=dt;if(hero&&hero.gl>0)hero.gl=Math.max(0,hero.gl-dt/620);const D=[];for(const q of TW_){const t=Math.min(1,(GT-q.t0)/q.ms),e=q.e(t);for(const k in q.to)q.o[k]=q.fr[k]+(q.to[k]-q.fr[k])*e;if(t>=1)D.push(q)}if(D.length){TW_=TW_.filter(q=>!D.includes(q));D.forEach(q=>q.r())}
 const w=waits.filter(q=>GT>=q.t);if(w.length){waits=waits.filter(q=>GT<q.t);w.forEach(q=>q.r())}
 const s=dt/1000;for(const p of parts){p.x+=p.vx*s;p.y+=p.vy*s;p.vy+=p.g*s;p.l-=s;if(p.g>0&&p.y>p.f){if(p.bl&&splats.length<70)splats.push({x:p.x+bgx,y:p.f,r:p.r*R(1,2.4),c:p.c});p.l=0}}parts=parts.filter(p=>p.l>0);
 for(const f of fx)f.a+=dt;fx=fx.filter(f=>f.a<f.d);for(const t of texts){t.a+=dt}texts=texts.filter(t=>t.a<t.d);
 if((mode==='title'||mode==='dun'||mode==='town')&&Math.random()<dt*.004)parts.push({x:cam.x+R(-220,220),y:R(-40,20),vx:R(-6,12),vy:R(-34,-14),g:0,l:R(1.6,3.2),r:R(1,1.9),c:Math.random()<.3?'#ffcf6a':'#ff8a3c',f:999,sh:'mote',rot:R(0,6.3),sr:R(-2.4,2.4)})}
function cur(){return Math.min(CW/372,CH/285)}
function hitstop(ms){hstop=Math.max(hstop,ms)}
function draw(){c=X;c.setTransform(DPR,0,0,DPR,0,0);if(!CW)return;if(mode==='map'){if(!mapCv){mapCv=document.createElement('canvas');mapCv.width=cv.width;mapCv.height=cv.height;c=mapCv.getContext('2d');c.scale(DPR,DPR);worldMap(CW,CH,locked,i=>SV.cl[i]>0);c=X}c.drawImage(mapCv,0,0,CW,CH);worldMapPulse(CW,CH);return}
 const s=cur()*cam.z*camZ,gy=CH*(mode==='title'?.78:.82);SIL=impact?'#0a0506':null;
 if(mode==='town')AMB={c:'#3b4c62',a:.16};
 else if(mode==='story')AMB={c:'#3c3148',a:.10};
 else if(mode==='title')AMB={c:'#343a4c',a:.15};
 else if(mode==='dun'){const vv=(DG[dunId]?DG[dunId].tile:0)+(room&&room.t==='boss'?1:0);AMB=vv>=12?(vv===13?AMB_D6.boss:AMB_D6.d6):vv>=10?(vv===11?AMB_D5.boss:AMB_D5.d5):vv>=8?(vv===9?AMB_CASTLE.boss:AMB_CASTLE.castle):vv>=6?(vv===7?AMB_WOOD.boss:AMB_WOOD.wood):vv>=4?(vv===5?AMB_PORT.boss:AMB_PORT.port):vv===3?{c:'#80331f',a:.17}:vv===2?{c:'#7a4229',a:.15}:vv===1?{c:'#7a3527',a:.16}:{c:'#44586e',a:.15}}
 else AMB={c:'#000000',a:0};
 c.fillStyle=impact?'#c01d17':'#120a0c';c.fillRect(0,0,CW,CH);c.save();c.translate(CW/2+shx,gy+shy);c.scale(s,s);c.translate(-cam.x,-cam.y);
 const l=cam.x-CW/2/s-20,r=cam.x+CW/2/s+20;
 if(mode==='story'&&tale)drawStory(l,r);else if(mode==='town')drawTown(shop);else if(!impact){const v=(mode==='title'?0:DG[dunId].tile)+(room&&room.t==='boss'?1:0);if(mode==='title'&&bgOk('title'))drawTitleBg();else if(mode!=='title'&&drawDungeonBg(v)){}else{const T=tiles[v]||(tiles[v]=makeTile(v));const i0=Math.floor((l+bgx)/TW),i1=Math.floor((r+bgx)/TW);for(let i=i0;i<=i1;i++)c.drawImage(T,i*TW-bgx,-440,TW+.6,600);for(let i=i0;i<=i1;i++)flame(i*TW+160-bgx,-148,1)}
  for(const q of splats){c.fillStyle=q.c;c.globalAlpha=.75;c.beginPath();c.ellipse(q.x-bgx,q.y,q.r*1.7,q.r*.6,0,0,7);c.fill()}c.globalAlpha=1;
  if(room&&!room.e&&room.t!=='gate')props(room.t,250+roomX,run&&run.done.includes(run.at))}
 const all=[...foes].sort((a,b)=>b.x-a.x);if(hero&&mode!=='story')all.push(hero);const inF=a=>focus.includes(a);
 if(foc>0&&!impact)for(const a of all)if(!inF(a))drawActor(a);
 if(foc>0&&!impact){c.fillStyle=`rgba(8,2,4,${foc*.62})`;c.fillRect(l,-500,r-l,800)}
 for(const a of all)if(foc<=0||inF(a)||impact){if(impact&&!inF(a))continue;drawActor(a);}
 SIL=null;
 for(const f of fx)drawFx(f);
 for(const p of parts){const al=Math.min(1,p.l*3);if(al<=0)continue;c.globalAlpha=al;
  if(p.bl){const sp=Math.hypot(p.vx,p.vy),a=Math.atan2(p.vy,p.vx),r=p.r*1.05,L=Math.min(r*7,r*2+r*(sp||0)*.008);c.save();c.translate(p.x,p.y);c.rotate(a);
   const g=c.createLinearGradient(-r,L,0,0);g.addColorStop(0,'rgba(10,5,6,0)');g.addColorStop(.25,'rgba(10,5,6,.55)');g.addColorStop(1,p.c);
   c.beginPath();c.moveTo(L,0);c.bezierCurveTo(L*.45,-r*1.05,-r*.2,-r*.95,-r,0);c.bezierCurveTo(-r*.2,r*.95,L*.45,r*1.05,L,0);c.closePath();c.fillStyle=g;c.fill();
   c.beginPath();c.moveTo(L*.72,0);c.quadraticCurveTo(L*.2,-r*.34,-r*.5,0);c.quadraticCurveTo(L*.2,r*.34,L*.72,0);c.closePath();c.fillStyle='rgba(255,190,160,.36)';c.fill();c.restore()}
  else if(p.sh==='shard'){const r=p.r;c.save();c.translate(p.x,p.y);c.rotate(p.rot+(2-p.l)*p.sr);
   const g=c.createLinearGradient(-r*1.8,0,r*3.4,0);g.addColorStop(0,'rgba(255,246,225,0)');g.addColorStop(.55,p.c);g.addColorStop(1,'#fffaf0');
   c.beginPath();c.moveTo(r*3.4,0);c.quadraticCurveTo(r*.8,-r*.5,-r*1.1,-r*.16);c.quadraticCurveTo(-r*2,0,-r*1.1,r*.16);c.quadraticCurveTo(r*.8,r*.5,r*3.4,0);c.closePath();c.fillStyle=g;c.fill();c.restore()}
  else if(p.sh==='ember'){const r=p.r;c.save();c.translate(p.x,p.y);c.rotate(p.rot+(2-p.l)*p.sr);
   const g=c.createLinearGradient(0,-r*2.8,0,r*1.7);g.addColorStop(0,'rgba(255,246,220,.95)');g.addColorStop(.45,p.c);g.addColorStop(1,'rgba(180,60,20,0)');
   c.beginPath();c.moveTo(0,-r*2.8);c.bezierCurveTo(r*1.35,-r*.7,r*1.05,r*.95,0,r*1.7);c.bezierCurveTo(-r*1.05,r*.95,-r*1.35,-r*.7,0,-r*2.8);c.closePath();c.fillStyle=g;c.fill();c.restore()}
  else if(p.sh==='mote'){const r=p.r;c.save();c.translate(p.x,p.y);c.rotate(p.rot+(2-p.l)*p.sr);
   const g=c.createRadialGradient(0,0,0,0,0,r*2.6);g.addColorStop(0,'rgba(255,240,200,.95)');g.addColorStop(.35,p.c);g.addColorStop(1,'rgba(255,120,40,0)');
   c.beginPath();c.moveTo(0,-r*2.6);c.bezierCurveTo(r*1.35,-r*.55,r*1.05,r*.95,0,r*1.7);c.bezierCurveTo(-r*1.05,r*.95,-r*1.35,-r*.55,0,-r*2.6);c.closePath();c.fillStyle=g;c.fill();c.restore()}
  else{c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fillStyle=p.c;c.fill()}}c.globalAlpha=1;
 if(mode==='dun'&&foes.length&&!impact&&foc<.2)foes.forEach(foeHud);if(mode==='dun'&&run&&run.guard>0&&!impact&&hero)if(mode==='dun'&&run&&hero&&!impact&&foc<.2)heroStatus();
 if(mode==='dun'&&run&&run.guard>0&&!impact&&hero)for(let i=0;i<run.guard;i++)at(hero.x+hero.dx-18+i*18,19,0,()=>{F('M-8.6,-9.6 Q0,-12.8 8.6,-9.6 Q9.8,3.4 0,10.8 Q-9.8,3.4 -8.6,-9.6Z','#0a0506',0);F('M-6.4,-7.6 Q0,-10.2 6.4,-7.6 Q7.3,2.6 0,8 Q-7.3,2.6 -6.4,-7.6Z','#e2d6bd',1.6);L('M0,-6.4 V6 M-4.6,-1.8 H4.6','#8f1410',1.8)});
 const minVisY=cam.y-(gy-58)/s;
 for(const t of texts){
  if(t.st==='call'){const k=t.a/t.d,pop=Math.min(1,t.a/130),z=1+.7*(1-E.o(pop)),tilt=-.115+.05*Math.sin(Math.min(1,k*2.4)*PI*1.5);
   const ty=Math.max(minVisY,t.y-Math.max(0,k-.72)*20);
   c.save();c.translate(t.x,ty);c.rotate(tilt);c.scale(z,z);c.globalAlpha=k>.8?(1-k)*5:Math.min(1,t.a/55);
   c.font=`900 ${t.s}px Hahmlet,serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';
   c.save();c.shadowColor='rgba(178,150,255,.95)';c.shadowBlur=24;c.strokeStyle='rgba(72,44,140,.88)';c.lineWidth=Math.max(9,t.s*.36);c.strokeText(t.v,2.6,3.4);c.restore();
   c.strokeStyle='#0a0506';c.lineWidth=Math.max(7.5,t.s*.31);c.strokeText(t.v,2.2,3);c.strokeText(t.v,0,0);
   const tg=c.createLinearGradient(0,-t.s*.56,0,t.s*.54);tg.addColorStop(0,'#fff9ff');tg.addColorStop(.4,'#f3e8ff');tg.addColorStop(.78,'#d2c0ff');tg.addColorStop(1,'#a78ce6');
   c.fillStyle=tg;c.fillText(t.v,0,0);
   c.globalAlpha*=.6;c.fillStyle='rgba(255,255,255,.7)';c.fillText(t.v,-1.1,-1.5);
   c.restore();continue}
  if(t.st==='stress'){const k=t.a/t.d,pop=Math.min(1,t.a/150),z=1+.5*(1-E.o(pop));
   c.save();c.translate(t.x,t.y-Math.max(0,k-.15)*30);c.scale(z,z);c.globalAlpha=k>.78?(1-k)*4.55:Math.min(1,t.a/70);
   c.font=`900 ${t.s}px Hahmlet,serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';
   c.save();c.shadowColor='rgba(150,100,255,.95)';c.shadowBlur=16;c.strokeStyle='rgba(46,22,92,.92)';c.lineWidth=Math.max(9,t.s*.42);c.strokeText(t.v,0,0);c.restore();
   c.strokeStyle='#0a0506';c.lineWidth=Math.max(7,t.s*.32);c.strokeText(t.v,2.2,2.8);c.strokeText(t.v,0,0);
   const sg=c.createLinearGradient(0,-t.s*.6,0,t.s*.55);sg.addColorStop(0,'#ffffff');sg.addColorStop(.42,'#f3e8ff');sg.addColorStop(1,'#c7b0ff');
   c.fillStyle=sg;c.fillText(t.v,0,0);c.restore();continue}
  const k=t.a/t.d,p=Math.min(1,t.a/170),z=1+.62*(1-E.o(p));const ty=Math.max(minVisY+t.s*.45,t.y-Math.max(0,k-.12)*42);c.save();c.translate(t.x,ty);c.scale(z,z);c.globalAlpha=k>.78?(1-k)*4.55:Math.min(1,t.a/60);c.font=`900 ${t.s}px Hahmlet,serif`;c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';c.lineCap='round';
  c.fillStyle='rgba(10,5,6,.72)';c.strokeStyle='rgba(10,5,6,.72)';c.lineWidth=Math.max(4,t.s*.26);c.strokeText(t.v,1.6,2.4);
  c.strokeStyle=INKC;c.lineWidth=Math.max(3.4,t.s*.22);c.strokeText(t.v,0,0);c.fillStyle=t.c;c.fillText(t.v,0,0);c.restore()}
 c.restore();
 // 공황수치가 쌓일수록 어둠이 조여온다
 if(!impact){const q=Math.min(1,SV.stress/SM()),g=c.createRadialGradient(CW/2,CH*.6,Math.min(CW,CH)*(.42-.2*q),CW/2,CH*.55,Math.max(CW,CH)*(.72-.16*q));g.addColorStop(0,'rgba(8,2,5,0)');g.addColorStop(1,SV.desp?'rgba(70,0,4,.94)':'rgba(6,2,4,.92)');c.fillStyle=g;c.fillRect(0,0,CW,CH)}
 if(mode==='title'){const g=c.createLinearGradient(0,0,0,CH);g.addColorStop(0,'rgba(8,2,5,.75)');g.addColorStop(.4,'rgba(8,2,5,0)');c.fillStyle=g;c.fillRect(0,0,CW,CH)}
 if(vig>0){const vg=c.createRadialGradient(CW/2,CH*.5,Math.min(CW,CH)*.26,CW/2,CH*.5,Math.max(CW,CH)*.72);vg.addColorStop(0,'rgba(91,63,154,0)');vg.addColorStop(.58,`rgba(70,40,135,${.44*vig})`);vg.addColorStop(1,`rgba(32,10,70,${.88*vig})`);c.fillStyle=vg;c.fillRect(0,0,CW,CH);const eg=c.createRadialGradient(CW/2,CH*.5,Math.max(CW,CH)*.44,CW/2,CH*.5,Math.max(CW,CH)*.84);eg.addColorStop(0,'rgba(150,120,235,0)');eg.addColorStop(.68,`rgba(150,120,235,${.22*vig})`);eg.addColorStop(1,`rgba(190,170,245,${.38*vig})`);c.fillStyle=eg;c.fillRect(0,0,CW,CH)}if(critVig>0){const k=Math.min(1,critVig);const cg=c.createRadialGradient(CW/2,CH*.5,Math.min(CW,CH)*.30,CW/2,CH*.5,Math.max(CW,CH)*.72);cg.addColorStop(0,'rgba(120,0,8,0)');cg.addColorStop(.55,`rgba(150,10,14,${.34*k})`);cg.addColorStop(.86,`rgba(210,20,18,${.62*k})`);cg.addColorStop(1,`rgba(255,40,26,${.82*k})`);c.fillStyle=cg;c.fillRect(0,0,CW,CH)}
 if(flash>0){c.globalAlpha=Math.min(1,flash*(calm?.2:.75));c.fillStyle=flashC;c.fillRect(0,0,CW,CH);c.globalAlpha=1}}
function drawFx(f){if(f.a<0)return;const k=Math.min(1,f.a/f.d);c.save();c.translate(f.x,f.y);c.lineJoin='round';c.lineCap='round';
 if(f.t==='soul'){
  const g=E.o(k),al=k>.6?Math.max(0,1-(k-.6)/.4):1,rr=f.r||24;
  c.globalAlpha=al;
  const cy=-30*g,gr=c.createRadialGradient(0,cy,0,0,cy,rr*(1.1+.3*Math.sin(PI*k)));gr.addColorStop(0,'rgba(255,246,214,.95)');gr.addColorStop(.4,'rgba(255,208,110,.5)');gr.addColorStop(1,'rgba(255,170,60,0)');
  c.fillStyle=gr;c.beginPath();c.arc(0,cy,rr*(1.1+.3*Math.sin(PI*k)),0,7);c.fill();
  c.beginPath();c.ellipse(0,4,rr*(.7+1.1*g),rr*(.26+.34*g),0,0,7);c.strokeStyle=`rgba(255,214,130,${.6*(1-k)})`;c.lineWidth=Math.max(.8,2.8*(1-k));c.stroke();
  const fy=-12-42*g,sw=Math.sin(k*PI*2+(f.x||0)*.1)*4,fg=c.createLinearGradient(0,fy-26,0,fy+11);fg.addColorStop(0,'rgba(255,250,230,.98)');fg.addColorStop(.5,'#ffd27a');fg.addColorStop(1,'rgba(255,150,50,0)');
  c.beginPath();c.moveTo(sw,fy-28);c.bezierCurveTo(sw+12,fy-8,sw+9,fy+6,sw,fy+11);c.bezierCurveTo(sw-9,fy+6,sw-12,fy-8,sw,fy-28);c.closePath();c.fillStyle=fg;c.fill();
  for(let i=0;i<3;i++){const a=-PI/2+(i-1)*.75,px=Math.cos(a)*rr*g,py=-8+Math.sin(a)*rr*g;c.beginPath();c.arc(px,py,2.2*(1-k*.5),0,7);c.fillStyle='rgba(255,240,200,.9)';c.fill()}
 }
 else if(f.t==='arc'){
  const kk=Math.min(1,k*2.6),g=1-Math.pow(1-kk,3),a0=f.a0,a1=f.a0+(f.a1-f.a0)*g,R0=f.r,w=f.w||1,fade=k<.55?1:Math.max(0,1-(k-.55)/.45);
  c.scale(f.fl||1,1);
  // 1) 넓은 먹 스미어
  c.save();c.globalAlpha=fade*.95;c.shadowColor='rgba(8,3,5,.9)';c.shadowBlur=R0*.26;_cres(a0,a1,R0*1.025,R0*.27*w);c.fillStyle='rgba(10,4,6,.9)';c.fill();c.restore();
  // 2) 핏빛 궤적
  const gr=c.createRadialGradient(0,0,R0*.6,0,0,R0*1.02);gr.addColorStop(0,'rgba(120,12,16,0)');gr.addColorStop(.5,'rgba(150,16,18,.6)');gr.addColorStop(.82,'rgba(214,38,32,.96)');gr.addColorStop(1,'rgba(246,92,56,.98)');
  c.globalAlpha=fade;_cres(a0,a1,R0,R0*.2*w);c.fillStyle=gr;c.fill();
  // 3) 깃털 잔상
  for(let j=1;j<=3;j++){const lag=(a1-a0)*.04*j,s0=a0+(a1-a0)*.08*j;c.globalAlpha=fade*(.44-j*.11);_cres(s0,a1-lag,R0*(1.012+.008*j),R0*(.09-.018*j)*w,28);c.fillStyle=j===1?'#f7b79d':'#e8392f';c.fill()}
  // 4) 뼈빛 칼날 경계
  c.save();c.globalAlpha=fade;c.shadowColor='rgba(255,226,170,.95)';c.shadowBlur=R0*.18;
  c.beginPath();c.arc(0,0,R0*(1-.012*w),a0,a1,a1<a0);c.strokeStyle='rgba(255,247,226,.98)';c.lineWidth=Math.max(1.2,R0*.034*(1-k*.45));c.stroke();
  c.shadowBlur=0;c.beginPath();c.arc(0,0,R0*.982,a0+(a1-a0)*.04,a1-(a1-a0)*.03,a1<a0);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(.8,R0*.014*(1-k*.4));c.stroke();c.restore();
  // 5) 방향성 스피드 라인
  c.save();c.globalAlpha=fade*.8;const dr=Math.sign(a1-a0)||1;
  for(let i=0;i<6;i++){const q=.16+.66*(i/5),t=a0+(a1-a0)*q,rr=R0*(1.1+.17*((i*37%10)/10)),t2=t+dr*.11;c.beginPath();c.moveTo(Math.cos(t)*rr,Math.sin(t)*rr);c.quadraticCurveTo(Math.cos((t+t2)/2)*rr*1.035,Math.sin((t+t2)/2)*rr*1.035,Math.cos(t2)*rr,Math.sin(t2)*rr);c.strokeStyle='rgba(255,236,205,.62)';c.lineWidth=Math.max(1,R0*.032*(1-k*.5));c.stroke()}
  c.restore();
  // 6) 피 리본
  if(f.splat){for(let i=0;i<5;i++){const tt=a0+(a1-a0)*(.22+.58*((i+.5)/5)),rr=R0*(1.07+.26*((i*37%10)/10)),bx=Math.cos(tt)*rr,by=Math.sin(tt)*rr,L2=R0*(.2+.15*((i*53%10)/10)),bend=(i%2?1:-1)*R0*.09;
   c.save();c.translate(bx,by);c.rotate(tt+dr*.5);
   const g2=c.createLinearGradient(0,0,L2,0);g2.addColorStop(0,'#e2382c');g2.addColorStop(.6,'#a0151a');g2.addColorStop(1,'rgba(90,10,12,0)');
   c.beginPath();c.moveTo(0,-R0*.032);c.quadraticCurveTo(L2*.5,-R0*.05+bend,L2,bend*.4);c.quadraticCurveTo(L2*.5,R0*.035+bend,0,R0*.032);c.closePath();c.fillStyle=g2;c.fill();
   c.beginPath();c.moveTo(L2*.2,0);c.quadraticCurveTo(L2*.6,bend*.5,L2*1.15,bend*.35);c.strokeStyle='rgba(176,24,22,.85)';c.lineWidth=Math.max(1,R0*.02);c.stroke();c.restore()}}
 }
 else if(f.t==='burst'){
  const g=E.o(k),fade=k>.6?Math.max(0,1-(k-.6)/0.4):1,rr=f.r*(.34+.78*g);
  c.save();c.globalAlpha=fade;
  const gr=c.createRadialGradient(0,0,0,0,0,rr);gr.addColorStop(0,`rgba(255,250,236,${.95*(1-k*.75)})`);gr.addColorStop(.28,_rgba(f.c,.85));gr.addColorStop(.62,_rgba(f.c,.4));gr.addColorStop(1,_rgba(f.c,0));
  c.fillStyle=gr;c.beginPath();c.arc(0,0,rr,0,7);c.fill();
  c.beginPath();c.ellipse(0,0,rr*.92,rr*.86,0,0,7);c.strokeStyle=`rgba(255,240,210,${.55*(1-k)})`;c.lineWidth=Math.max(.8,f.r*.05*(1-k));c.stroke();
  const n=f.n||11;c.rotate(f.rt||0);
  for(let i=0;i<n;i++){const a=i/n*PI*2+(f.j?f.j[i%f.j.length]*2.2:0),len=f.r*(.48+.5*((i*29%10)/10))*(.35+.65*g),w0=f.r*.055*(1-k*.55),r0=rr*.32,r1=r0+len,ca=Math.cos(a),sa=Math.sin(a),nx=-sa,ny=ca;
   c.beginPath();c.moveTo(ca*r0+nx*w0,sa*r0+ny*w0);c.quadraticCurveTo(ca*(r0+len*.45)+nx*w0*.9,sa*(r0+len*.45)+ny*w0*.9,ca*r1,sa*r1);c.quadraticCurveTo(ca*(r0+len*.45)-nx*w0*.9,sa*(r0+len*.45)-ny*w0*.9,ca*r0-nx*w0,sa*r0-ny*w0);c.closePath();
   c.fillStyle=i%3===0?'rgba(250,236,210,.92)':_rgba(f.c,.85);c.fill()}
  c.restore();
 }
 else if(f.t==='ring'){
  const e=E.o(k),R0=f.r*(.24+.76*e),al=k>.5?Math.max(0,1-(k-.5)/.5):1;
  c.save();c.globalAlpha=al;c.scale(1,f.fy||1);
  c.shadowColor=_rgba(f.c,.8);c.shadowBlur=R0*.22;
  c.beginPath();c.arc(0,0,R0,0,7);c.strokeStyle=_rgba(f.c,.95);c.lineWidth=Math.max(1.4,f.r*.075*(1-k));c.stroke();
  c.shadowBlur=0;c.beginPath();c.arc(0,0,R0*.86,0,7);c.strokeStyle='rgba(255,246,224,.6)';c.lineWidth=Math.max(.8,f.r*.025*(1-k));c.stroke();
  c.beginPath();c.arc(0,0,R0*.62,0,7);c.strokeStyle=_rgba(f.c,.35);c.lineWidth=Math.max(.6,f.r*.018*(1-k));c.stroke();
  c.restore();
 }
 else if(f.t==='wave'){
  const ex=(f.tx??(f.x-96))-f.x,ey=(f.ty??f.y)-f.y,RW=118,dir=Math.sign(ex)||-1;
  // 1) 적에게서 퍼지는 어둠의 보랏빛 맥동
  for(let i=0;i<2;i++){const q=k*1.22-i*.15;if(q<=0||q>=1)continue;const e=E.o(q),rr=RW*(.24+.9*e),al=Math.sin(Math.min(1,q*1.1)*PI)*(1-q*.3);
   c.save();c.translate(ex*e*.3,ey*e*.3);c.scale(1.1,.95);
   const pg=c.createRadialGradient(0,0,0,0,0,rr);
   pg.addColorStop(0,`rgba(54,22,96,${.66*al})`);pg.addColorStop(.36,`rgba(96,56,172,${.46*al})`);pg.addColorStop(.72,`rgba(150,112,226,${.22*al})`);pg.addColorStop(1,'rgba(185,165,240,0)');
   c.fillStyle=pg;c.beginPath();c.arc(0,0,rr,0,7);c.fill();c.restore()}
  // 2) 출렁이며 날아가는 곡선 소닉 리본 4겹
  for(let i=0;i<4;i++){
   const q=(k-i*.075)/.62;if(q<=0||q>=1)continue;
   const e=E.o(Math.min(1,q)),al=q<.7?Math.min(1,q*4):Math.max(0,1-(q-.7)/.3),cx=ex*e,cy=ey*e,H=(64-i*6)*(.82+.24*e),arch=26-i*3.4,pts=[],N=30;
   for(let j=0;j<=N;j++){const sv=j/N*2-1,sw=1-Math.abs(sv)*.32,und=Math.sin(sv*5.4+e*8.5+i*1.9+k*10)*6.2*sw;
    pts.push([cx+dir*(arch*(1-sv*sv)+und),cy+sv*H+Math.cos(sv*4.2-e*6+i*1.3)*3.4*sw])}
   const wm=8.6-i*1.15;
   c.save();c.globalAlpha=al*(.86-i*.13);c.shadowColor='rgba(150,115,235,.9)';c.shadowBlur=13;
   c.fillStyle='rgba(112,74,196,.42)';c.fill(_ribbonPts(pts,u=>wm*2.1*Math.pow(Math.cos(u*PI/2),1.15)));
   const vg=c.createLinearGradient(0,cy-H,0,cy+H);vg.addColorStop(0,'rgba(168,140,240,.72)');vg.addColorStop(.5,'rgba(243,232,255,.96)');vg.addColorStop(1,'rgba(168,140,240,.72)');
   c.fillStyle=vg;c.fill(_ribbonPts(pts,u=>wm*Math.pow(Math.cos(u*PI/2),1.2)));
   c.shadowBlur=0;c.fillStyle='rgba(255,250,255,.85)';c.fill(_ribbonPts(pts,u=>wm*.32*Math.pow(Math.cos(u*PI/2),1.5)));
   c.restore()
  }
  // 3) 가느다란 소닉 스트리크
  for(let i=0;i<6;i++){
   const q=(k-i*.05)/.46;if(q<=0||q>=1)continue;const e=E.o(Math.min(1,q)),al=Math.sin(PI*Math.min(1,q))*.8;
   const yy=ey+(i-2.5)*15+Math.sin(i*2.1)*6,len=34*(1-q*.35),x0=ex*e,hx=x0+dir*len*.55,tx0=x0-dir*len*.45;
   const p=[tx0,yy+Math.sin(i)*4,tx0+dir*len*.3,yy-6,hx-dir*len*.12,yy+2,hx,yy];
   c.save();c.globalAlpha=al;
   const lg=c.createLinearGradient(tx0,yy,hx,yy);lg.addColorStop(0,'rgba(185,165,240,0)');lg.addColorStop(.6,'rgba(214,196,255,.7)');lg.addColorStop(1,'rgba(250,244,255,.95)');
   c.fillStyle=lg;const sp=_taperCubic(p,1,2.3,.5);if(sp)c.fill(sp);c.restore()
  }
 }
 else if(f.t==='exec'){
  const R=f.r,fade=k>.5?Math.max(0,1-(k-.5)/.5):1,gA=E.o(Math.min(1,k/.44)),gB=E.o(Math.min(1,Math.max(0,(k-.12)/.44))),boom=E.o(Math.min(1,k*1.75)),zz=1-k*.16;
  // 두 곡선 참격(대칭으로 아래로 처지는 초승달 호) — 교차점을 원점으로 맞춘다
  const A=[-1.08*R,-1.0*R,-0.51*R,-0.197*R,0.21*R,0.437*R,1.08*R,0.9*R],B=[1.08*R,-1.0*R,0.51*R,-0.197*R,-0.21*R,0.437*R,-1.08*R,0.9*R];
  const qa=_cubPts(A,40);let yc=0;
  for(let i=0;i<qa.length-1;i++){if(qa[i][0]<=0&&qa[i+1][0]>=0){const t0=(0-qa[i][0])/((qa[i+1][0]-qa[i][0])||1);yc=qa[i][1]+t0*(qa[i+1][1]-qa[i][1]);break}}
  c.translate(0,-yc);
  // 1) 부드러운 충격파 고리 + 안쪽 잔향 고리
  if(boom>0){const rr=R*(.5+.82*boom),al=Math.max(0,1-k*.96),qe=Math.max(1,rr*.78);
   c.save();c.scale(1,.86);
   const rg=c.createRadialGradient(0,0,qe,0,0,rr*1.14);
   rg.addColorStop(0,'rgba(255,236,214,0)');rg.addColorStop(.42,`rgba(255,242,222,${.55*al})`);rg.addColorStop(.7,`rgba(255,170,128,${.32*al})`);rg.addColorStop(1,'rgba(210,50,36,0)');
   c.fillStyle=rg;c.beginPath();c.arc(0,0,rr*1.14,0,7);c.arc(0,0,qe,0,7,true);c.fill();
   const rr3=rr*.62,q3=Math.max(.5,rr3*.9);
   const rg3=c.createRadialGradient(0,0,q3,0,0,rr3*1.08);
   rg3.addColorStop(0,'rgba(255,220,190,0)');rg3.addColorStop(.5,`rgba(255,232,206,${.3*al})`);rg3.addColorStop(1,'rgba(255,180,140,0)');
   c.fillStyle=rg3;c.beginPath();c.arc(0,0,rr3*1.08,0,7);c.arc(0,0,q3,0,7,true);c.fill();
   c.restore()}
  // 2) 곡선 브러시 X 참격: 붉은 안개 → 깊은 핏빛 몸통 → 마른 붓 결 → 뼈빛 심선
  const drawSlash=(p,g)=>{if(g<=.02)return;const wide=R*.155*zz,head=_cubAt(p,g),nrm=_cubNrm(p);
   c.save();c.globalAlpha=fade*.55;c.shadowColor='rgba(205,32,30,.9)';c.shadowBlur=R*.36;c.fillStyle='rgba(112,13,20,.6)';const mp=_taperCubic(p,g,wide*1.95,.86);if(mp)c.fill(mp);c.restore();
   const gr=c.createLinearGradient(p[0],p[1],head[0],head[1]);
   gr.addColorStop(0,'rgba(44,4,9,0)');gr.addColorStop(.16,'rgba(86,8,14,.97)');gr.addColorStop(.46,'rgba(134,15,22,1)');gr.addColorStop(.76,'rgba(214,40,34,1)');gr.addColorStop(.92,'rgba(255,120,84,1)');gr.addColorStop(1,'rgba(255,198,152,.92)');
   c.save();c.globalAlpha=fade;c.fillStyle=gr;const bp=_taperCubic(p,g,wide,1.18);if(bp)c.fill(bp);c.restore();
   c.save();c.globalAlpha=fade;
   c.fillStyle='rgba(255,146,106,.42)';const s1=_taperCubic(_cubOff(p,nrm[0]*wide*.52,nrm[1]*wide*.52),Math.min(1,g*.93),wide*.34,.8);if(s1)c.fill(s1);
   c.fillStyle='rgba(70,6,12,.5)';const s2=_taperCubic(_cubOff(p,-nrm[0]*wide*.56,-nrm[1]*wide*.56),Math.min(1,g*.9),wide*.28,.75);if(s2)c.fill(s2);
   c.restore();
   const cg=c.createLinearGradient(p[0],p[1],head[0],head[1]);
   cg.addColorStop(0,'rgba(255,244,226,0)');cg.addColorStop(.28,'rgba(255,246,230,.5)');cg.addColorStop(.68,'rgba(255,252,244,.96)');cg.addColorStop(1,'rgba(255,255,255,1)');
   c.save();c.globalAlpha=fade;c.shadowColor='rgba(255,226,186,.95)';c.shadowBlur=R*.15;c.fillStyle=cg;const cp=_taperCubic(p,g,wide*.26,.9);if(cp)c.fill(cp);c.restore();
  };
  drawSlash(A,gA);drawSlash(B,gB);
  // 3) 밖으로 말려 나가는 먹·피 리본
  const wk=Math.max(0,(k-.15)/.62),wa=k>.52?Math.max(0,1-(k-.52)/.48):1;
  if(wk>0&&wa>0){const we=E.o(Math.min(1,wk));
   for(let i=0;i<7;i++){const ang=-2.65+i*.86+(i%2?.16:-.13),r0=R*(.30+.065*(i%3)),len=R*(.78+.55*((i*37%10)/10))*we,bend=(i%2?1:-1)*R*.24;
    const cs=Math.cos(ang),sn=Math.sin(ang),nx=-sn,ny=cs,sx=cs*r0,sy=sn*r0*.9,ex2=cs*(r0+len),ey2=sn*(r0+len)*.9;
    const p=[sx,sy,sx+cs*len*.34+nx*bend,sy+sn*len*.34+ny*bend,sx+cs*len*.68+nx*bend*.85,sy+sn*len*.68+ny*bend*.85,ex2,ey2];
    c.save();c.globalAlpha=wa*(.78-i*.055);
    const lg=c.createLinearGradient(sx,sy,ex2,ey2);lg.addColorStop(0,'rgba(48,4,9,.96)');lg.addColorStop(.45,'rgba(170,22,26,.95)');lg.addColorStop(.8,'rgba(255,120,84,.92)');lg.addColorStop(1,'rgba(255,190,150,0)');
    c.fillStyle=lg;const wp=_taperCubic(p,1,R*(.066-.0045*i),.58);if(wp)c.fill(wp);c.restore()}
  }
  // 4) 교차점의 부드러운 섬광(가산)
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=fade;
  const fl=R*(.46+.5*boom),fg=c.createRadialGradient(0,0,0,0,0,fl);
  fg.addColorStop(0,`rgba(255,250,236,${.95*(1-k*.82)})`);fg.addColorStop(.2,`rgba(255,188,148,${.6*(1-k*.68)})`);fg.addColorStop(.52,`rgba(224,52,40,${.26*(1-k*.55)})`);fg.addColorStop(1,'rgba(150,10,20,0)');
  c.fillStyle=fg;c.beginPath();c.arc(0,0,fl,0,7);c.fill();c.restore();
 }
 else if(f.t==='dread'){
  const R=f.r||34,g=E.o(Math.min(1,k*1.75)),al=k>.55?Math.max(0,1-(k-.55)/.45):1;
  // 머리 위로 번지는 보랏빛 어둠 안개
  c.save();c.globalAlpha=al*.85;c.scale(1,.62);
  const hg=c.createRadialGradient(0,-14,2,0,-14,R*(1.5+.75*g));
  hg.addColorStop(0,'rgba(60,30,110,.5)');hg.addColorStop(.5,'rgba(96,64,170,.26)');hg.addColorStop(1,'rgba(150,120,230,0)');
  c.fillStyle=hg;c.beginPath();c.arc(0,-14,R*(1.5+.75*g),0,7);c.fill();c.restore();
  // 왕관처럼 불길하게 솟는 보랏빛 먹 덩굴 5가닥
  for(let i=0;i<5;i++){const side=(i-2)/2,a0=-PI/2+side*.52,curl=(i-2)*.2+(i%2?-.3:.3);
   const bx=side*R*.74,by=5+Math.abs(side)*3,L=(30+7*(i%2))*g*(1-Math.abs(side)*.14);
   const p=[bx,by,bx+Math.cos(a0)*L*.4,by+Math.sin(a0)*L*.4,bx+Math.cos(a0+curl)*L*.78,by+Math.sin(a0+curl)*L*.78,bx+Math.cos(a0+curl*1.7)*L,by+Math.sin(a0+curl*1.7)*L];
   c.save();c.globalAlpha=al*(.94-Math.abs(side)*.2);c.shadowColor='rgba(130,95,225,.9)';c.shadowBlur=9;
   const wg=c.createLinearGradient(bx,by,p[6],p[7]);wg.addColorStop(0,'rgba(36,16,68,.97)');wg.addColorStop(.45,'rgba(86,56,166,.93)');wg.addColorStop(.82,'rgba(185,165,240,.82)');wg.addColorStop(1,'rgba(243,232,255,0)');
   c.fillStyle=wg;const tp=_taperCubic(p,1,R*.155,.5);if(tp)c.fill(tp);c.restore()}
  // 머리 위를 감싸는 얇은 초승달 고리 두 줄
  for(let i=0;i<2;i++){const q=Math.min(1,Math.max(0,(k-i*.1)/.64));if(q<=0||q>=1)continue;const e=E.o(q),rr=R*(1.05+.8*e),sw=PI*(.52+.2*e);
   c.save();c.globalAlpha=al*(1-q)*.85;c.shadowColor='rgba(185,165,240,.9)';c.shadowBlur=8;
   c.beginPath();c.ellipse(0,2,rr,rr*.42,0,-PI/2-sw,-PI/2+sw);c.strokeStyle=i?'rgba(243,232,255,.85)':'rgba(185,165,240,.9)';c.lineWidth=Math.max(.9,R*.07*(1-q));c.stroke();c.restore()}
 }
 else if(f.t==='guard'){
  const g=E.o(Math.min(1,k*2.0)),fade=k>.55?Math.max(0,1-(k-.55)/.45):1,R0=f.r;
  c.save();c.globalAlpha=fade;
  const ag=c.createRadialGradient(0,0,R0*.3,0,0,R0*1.6);ag.addColorStop(0,'rgba(150,180,220,.22)');ag.addColorStop(.6,'rgba(120,150,195,.09)');ag.addColorStop(1,'rgba(120,150,195,0)');
  c.fillStyle=ag;c.beginPath();c.arc(0,0,R0*1.6,0,7);c.fill();
  for(let i=0;i<2;i++){const q=Math.min(1,Math.max(0,(k-i*.12)/.8));if(q<=0||q>=1)continue;const rr=R0*(.85+.75*E.o(q));c.save();c.globalAlpha=fade*(1-q)*.8;c.beginPath();c.ellipse(0,0,rr,rr*.94,0,0,7);c.strokeStyle=i?'rgba(190,210,235,.8)':'rgba(242,230,200,.85)';c.lineWidth=Math.max(1,R0*.05*(1-q));c.shadowColor='rgba(170,200,240,.8)';c.shadowBlur=10;c.stroke();c.restore()}
  for(let i=0;i<12;i++){const a=i/12*PI*2+.26,q=E.o(Math.min(1,k*1.5)),r0=R0*(1.02+.2*q);_spike(Math.cos(a)*r0,Math.sin(a)*r0,a,R0*(.22+.3*((i*53%10)/10))*(.4+.6*q),R0*.022*(1-k*.5),(i%2?1:-1)*.14);c.fillStyle=i%3===0?'#fff6e2':i%3===1?'#cdd8e6':'#8fa4bd';c.fill()}
  const s=R0*.66*(1+(1-g)*.55);c.save();c.scale(s/100,s/100);
  c.save();c.shadowColor='rgba(8,3,5,.9)';c.shadowBlur=26;F('M0,-96 Q48,-84 54,-42 L54,28 Q48,70 0,98 Q-48,70 -54,28 L-54,-42 Q-48,-84 0,-96Z','rgba(14,10,14,.92)',0);c.restore();
  let sg=c.createLinearGradient(-54,-96,54,98);sg.addColorStop(0,'#9aa7b8');sg.addColorStop(.45,'#5c6572');sg.addColorStop(1,'#2e343d');
  F('M0,-96 Q48,-84 54,-42 L54,28 Q48,70 0,98 Q-48,70 -54,28 L-54,-42 Q-48,-84 0,-96Z',sg,4.5);
  let ig=c.createLinearGradient(0,-90,0,94);ig.addColorStop(0,'#8b96a6');ig.addColorStop(.5,'#5a6b82');ig.addColorStop(1,'#333c4a');
  F('M0,-82 Q38,-72 43,-40 L43,24 Q38,58 0,82 Q-38,58 -43,24 L-43,-40 Q-38,-72 0,-82Z',ig,3);
  Sd('M0,-82 Q-38,-72 -43,-40 L-43,24 Q-38,58 0,82Z','rgba(6,8,14,.42)');
  L('M-16,-78 L-16,82 M16,-78 L16,82 M-42,-22 H42 M-42,34 H42','#1c222b',5.5);
  L('M-14.8,-76 L-14.8,80 M17.2,-76 L17.2,80','rgba(200,214,230,.5)',1.2);
  F('M0,-24 L15,0 L0,24 L-15,0Z','#2a1a1e',3.2);F('M-9,-12 L0,-2 L9,-12 L9,-2 L0,-12 L-9,-2Z','#fff3df',0);
  F('M-5,-58 L0,-70 L5,-58 L0,-50Z','#fff3df',2.2);
  const sh=(k*1.6)%1;c.save();c.globalAlpha=fade*.85;c.beginPath();c.arc(0,0,52,-PI*.8+sh*PI*1.6,-PI*.8+sh*PI*1.6+.9);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=4;c.shadowColor='rgba(190,220,255,.95)';c.shadowBlur=12;c.stroke();c.restore();
  c.restore();c.restore();
 }
 else if(f.t==='cry'){
  const R0=f.r,g=E.o(Math.min(1,k*1.5));
  const ag=c.createRadialGradient(0,0,0,0,0,R0*(.5+.7*g));ag.addColorStop(0,`rgba(255,225,160,${.5*(1-k)})`);ag.addColorStop(.4,`rgba(217,162,60,${.28*(1-k)})`);ag.addColorStop(1,'rgba(217,162,60,0)');
  c.save();c.fillStyle=ag;c.beginPath();c.arc(0,0,R0*(.5+.7*g),0,7);c.fill();c.restore();
  for(let i=0;i<5;i++){const q=(k-i*.12)/.55;if(q<=0||q>=1)continue;const e=E.o(q),rr=18+e*R0*(1-.06*i),al=(1-q)*(.9-i*.1),th=Math.max(1.2,R0*.075*(1-q)*(1-i*.08));
   c.save();c.globalAlpha=Math.min(1,al);c.scale(1,.9+.02*i);
   c.shadowColor='rgba(217,162,60,.85)';c.shadowBlur=14;
   c.beginPath();c.arc(0,0,rr,0,7);c.strokeStyle=i===1?'#e9b04a':i===0?'#f6dfa6':'#d9c7a1';c.lineWidth=th;c.stroke();
   c.shadowBlur=0;c.beginPath();c.arc(0,0,rr+th*.5+1.5,0,7);c.strokeStyle='rgba(255,250,235,.45)';c.lineWidth=Math.max(.6,th*.22);c.stroke();
   c.beginPath();c.arc(0,0,Math.max(1,rr-th*.6-1.5),0,7);c.strokeStyle='rgba(120,60,20,.35)';c.lineWidth=Math.max(.6,th*.18);c.stroke();
   c.restore()}
 }
 else if(f.t==='ripple'){
  const R0=f.r||64,g=E.o(k),al=k>.55?Math.max(0,1-(k-.55)/.45):1;
  c.save();c.globalAlpha=al;
  const fg=c.createRadialGradient(0,0,0,0,0,R0*(.5+.6*g));fg.addColorStop(0,'rgba(255,250,235,.42)');fg.addColorStop(.35,'rgba(255,230,170,.22)');fg.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=fg;c.beginPath();c.arc(0,0,R0*(.5+.6*g),0,7);c.fill();
  for(let i=0;i<2;i++){const q=Math.min(1,Math.max(0,(k-i*.14)/.86));if(q<=0||q>=1)continue;const rr=R0*(.4+.9*E.o(q));c.save();c.globalAlpha=al*(1-q);c.beginPath();c.ellipse(0,0,rr,rr*.88,0,0,7);c.strokeStyle=i?'rgba(210,224,240,.85)':'rgba(255,240,205,.9)';c.lineWidth=Math.max(1,R0*.055*(1-q));c.shadowColor='rgba(200,220,255,.85)';c.shadowBlur=10;c.stroke();c.restore()}
  for(let i=0;i<16;i++){const a=-PI*.75+(i/15)*PI*1.5+(i%2?.05:-.05),len=R0*(.5+.6*((i*29%10)/10))*g,r0=R0*(.25+.2*g);
   _spike(Math.cos(a)*r0,Math.sin(a)*r0,a,len,R0*.03*(1-k*.55),(i%2?1:-1)*.18);c.fillStyle=['#fff6e2','#ffd98a','#cdd8e6'][i%3];c.fill()}
  c.restore();
 }
 c.restore();}

function heroStatus(){const a=hero,it=[];if(run.bleed>0)it.push(['출혈 '+run.bleed+'턴','#c42a22','#ffe6dc']);if(run.guard>0)it.push(['반격 '+run.guard,'#c9a23f','#fff3df']);if(run.weak>0)it.push(['약화 '+run.weak+'턴','#7a6aa8','#efe8ff']);if(!it.length)return;
 c.save();c.font='700 11px "IBM Plex Sans KR",sans-serif';c.textBaseline='middle';c.textAlign='left';let x0=a.x+a.dx-30,y0=-SKIN.hero.h*a.s-10;
 for(const[t,bd,fg]of it){const w=c.measureText(t).width+12;c.fillStyle='rgba(8,4,5,.92)';c.strokeStyle=bd;c.lineWidth=1.5;c.beginPath();c.roundRect(x0,y0,w,17,4);c.fill();c.stroke();c.fillStyle=fg;c.fillText(t,x0+6,y0+9);x0+=w+4}
 c.restore()}
function foeHud(a){if(a.dead)return;const w=FOE[a.k].w||50,x=a.x-w/2,y=15;
 // 적 체력바: 검은 테두리 + 핏빛 채움 + 판화 빗금
 const f=Math.max(0,Math.min(1,a.hp/a.max));
 c.fillStyle='#0a0506';c.beginPath();c.moveTo(x-4.5,y-3.2);c.lineTo(x+w+4.5,y-3.2);c.lineTo(x+w+1.2,y+10.2);c.lineTo(x-1.2,y+10.2);c.closePath();c.fill();
 c.fillStyle='#251418';c.beginPath();c.moveTo(x-1.8,y-.5);c.lineTo(x+w+1.8,y-.5);c.lineTo(x+w-.4,y+7.6);c.lineTo(x+.4,y+7.6);c.closePath();c.fill();
 if(f>0){c.fillStyle='#7f1512';c.beginPath();c.moveTo(x,y);c.lineTo(x+w*f,y);c.lineTo(x+w*f-2.4,y+7.2);c.lineTo(x-1.4,y+7.2);c.closePath();c.fill();
  c.fillStyle='#cc2c23';c.beginPath();c.moveTo(x,y);c.lineTo(x+w*f-.8,y);c.lineTo(x+w*f-2.8,y+3.4);c.lineTo(x-.9,y+3.4);c.closePath();c.fill();
  c.strokeStyle='rgba(10,5,6,.55)';c.lineWidth=1;c.beginPath();for(let hx=x+4.4;hx<x+w*f-2;hx+=5.6){c.moveTo(hx,y+7.2);c.lineTo(hx+2.3,y);}c.stroke()}
 c.fillStyle='#d9cbae';c.fillRect(x-5,y-.6,1.4,8.6);c.fillRect(x+w+3.6,y-.6,1.4,8.6);
 c.font='600 12px "IBM Plex Sans KR",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#0a0506';c.lineJoin='round';c.fillStyle='#e2d6bd';c.strokeText(a.hp,a.x,y+22);c.fillText(a.hp,a.x,y+22);
 if(a.bleed>0||(FOE[a.k].ar&&!a.broken)){let py=y+27;c.save();c.font='700 10px "IBM Plex Sans KR",sans-serif';c.textBaseline='middle';c.textAlign='left';
  const pill=(t,ic,fg,bd)=>{const tw=c.measureText(t).width+18,px=a.x-tw/2;c.fillStyle='rgba(8,4,5,.92)';c.strokeStyle=bd;c.lineWidth=1.4;c.beginPath();c.roundRect(px,py,tw,15,3);c.fill();c.stroke();ic(px+7,py+7.4);c.fillStyle=fg;c.fillText(t,px+13,py+8);py+=17};
  if(a.bleed>0)pill('출혈 '+a.bleed,(dx,dy)=>F(`M${dx},${dy-3.4} q3.2,4.4 0,6.6 q-3.2,-2.2 0,-6.6Z`,'#ff5a3d',1),'#ffe6dc','#c42a22');
  if(FOE[a.k].ar&&!a.broken)pill('갑각',(dx,dy)=>F(`M${dx-3},${dy-3} Q${dx},${dy-5.4} ${dx+3},${dy-3} Q${dx+3},${dy+2} ${dx},${dy+3.6} Q${dx-3},${dy+2} ${dx-3},${dy-3}Z`,'#9fb4cc',1),'#dbe6f4','#5a7a96');
  c.restore()}
 if(a===target){ // 발밑 붉은 표적 문장(조각난 이중 고리 + 안쪽 이빨 + 네 방위 쐐기)
  const b=Math.sin(GT*.006)*1.6,s=a.s;c.save();c.translate(a.x,3);c.scale(1,.42);
  const R0=31*s+b;
  c.lineWidth=7.5;c.strokeStyle='rgba(8,4,5,.9)';c.beginPath();c.arc(0,0,R0,0,7);c.stroke();
  c.lineWidth=2.7;c.strokeStyle='#d0362c';c.beginPath();c.arc(0,0,R0,0,7);c.stroke();
  c.lineWidth=1.1;c.strokeStyle='#8a1c16';c.beginPath();c.arc(0,0,R0-6.2,0,7);c.stroke();
  for(let i=0;i<10;i++){const t=i/10*PI*2+GT*.0007,r1=R0+.4,r2=R0-(i%2?9.6:5.4),c1=Math.cos(t-.115),s1=Math.sin(t-.115),c2=Math.cos(t+.115),s2=Math.sin(t+.115);
   c.beginPath();c.moveTo(c1*r1,s1*r1);c.lineTo(Math.cos(t)*r2,Math.sin(t)*r2);c.lineTo(c2*r1,s2*r1);c.closePath();
   c.fillStyle=i%2?'#e8392f':'#c42a22';c.fill();c.lineWidth=1.6;c.strokeStyle='#0a0506';c.lineJoin='miter';c.stroke()}
  for(let i=0;i<4;i++){const t=i/4*PI*2+PI/4,rA=R0+3.5,rB=R0+11.5;
   c.beginPath();c.moveTo(Math.cos(t-.06)*rA,Math.sin(t-.06)*rA);c.lineTo(Math.cos(t)*rB,Math.sin(t)*rB);c.lineTo(Math.cos(t+.06)*rA,Math.sin(t+.06)*rA);c.closePath();c.fillStyle='#e2d6bd';c.fill();c.lineWidth=1.4;c.strokeStyle='#0a0506';c.stroke()}
  c.restore()}
 // 다음 행동 말풍선: 각진 판화 테두리
 const hy=-SKIN[a.k].h*a.s-(FOE[a.k].hx||14)+Math.sin(GT*.003+a.seed)*2;if(!a.it||!a.show)return;const q=a.it;c.save();c.translate(a.x-4,hy);
 F('M-21.5,-13.5 L24.5,-13.5 L24.5,11.5 L7.5,11.5 L2,17.5 L-2,11.5 L-21.5,11.5Z',q.k==='hv'||q.k==='bomb'?'#8f1410':'#1d1215',2.8);
 L('M-17,-10.2 H20.5','rgba(226,214,189,.2)',1.2);c.translate(-9,-1);
 if(q.k==='bomb'||q.k==='fuse'){F('M-6,2 a6,6 0 1 0 12,0 a6,6 0 1 0 -12,0Z','#e2d6bd',1.8);L('M2,-4 Q4,-9 8,-8','#ffb14d',2.2)}else
 if(q.k==='atk'||q.k==='hv'){L('M-5.5,5.5 L5.5,-7.5',INK,4.6);L('M-5.5,5.5 L5.5,-7.5',q.k==='hv'?'#fff3df':'#e2d6bd',2.2);L('M-7.8,1 L-.8,6.8',INK,4);L('M-7.8,1 L-.8,6.8',q.k==='hv'?'#e8392f':'#b3211c',1.8)}else if(q.k==='st'){
  F('M-7.6,0 Q0,-7.6 7.6,0 Q0,7.6 -7.6,0Z','#b9a5f0',1.8);if(!SIL){c.fillStyle=INK;c.beginPath();c.arc(0,0,2.3,0,7);c.fill()}}else{
  L('M0,-8 V7',INK,4.4);L('M0,-8 V7','#ffb14d',2);L('M-5.5,-2 L0,-8 L5.5,-2',INK,4.4);L('M-5.5,-2 L0,-8 L5.5,-2','#ffb14d',2)}
 c.font='600 12px "IBM Plex Sans KR",sans-serif';c.fillStyle='#e2d6bd';c.textAlign='left';c.fillText(q.k==='chg'||q.k==='fuse'?'!':q.v,q.v>9?9:12,4.5);c.restore()}
// ===== 효과 =====
function _spreadTxt(x,y,s,st){const gap=st==='call'?s*1.12:s*1.08;for(let k=0;k<8;k++){let hit=false;for(const o of texts){if(o.a>o.d*.78)continue;const minX=Math.max(46,(String(o.v).length+String(s>0?st==='call'?3:1:1).length)*8);if(Math.abs(o.x-x)<Math.max(minX,s*2.6)&&Math.abs(o.y-y)<gap){hit=true;break}}if(!hit)break;y-=gap}return y}
function txt(x,y,v,col='#fff',s=26,d=1000){y=_spreadTxt(x,y,s);texts.push({x,y,v,c:col,s,d,a:0})}
function callout(x,y,v,col='#f3e8ff',s=40,d=1150){y=_spreadTxt(x,y,s,'call');texts.push({x,y,v,c:col,s,d,a:0,st:'call'})}
function stressLabel(x,y,v){y=_spreadTxt(x,y,28,'stress');texts.push({x,y,v:'공황수치 +'+v,c:'#f3e8ff',s:28,d:1300,a:0,st:'stress'})}
// ===== 효과 (고해상도 벡터) =====
const INKC='#0a0506',BONEC='#f2e6c8',AMBERC='#d9a23c';
function _rgba(h,a){const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
function _cres(A,B,R,th,n=36){c.beginPath();for(let i=0;i<=n;i++){const s=i/n,t=A+(B-A)*s;i?c.lineTo(Math.cos(t)*R,Math.sin(t)*R):c.moveTo(Math.cos(t)*R,Math.sin(t)*R)}for(let i=n;i>=0;i--){const s=i/n,t=A+(B-A)*s,rr=R-th*Math.pow(Math.sin(PI*s),.75);c.lineTo(Math.cos(t)*rr,Math.sin(t)*rr)}c.closePath()}
function _spike(bx,by,ang,len,w0,bend){const cx=Math.cos(ang),sx=Math.sin(ang),nx=-sx,ny=cx,tx=bx+cx*len+nx*bend,ty=by+sx*len+ny*bend,m1x=bx+cx*len*.5+nx*(bend*.5-w0*1.25),m1y=by+sx*len*.5+ny*(bend*.5-w0*1.25),m2x=bx+cx*len*.5+nx*(bend*.5+w0*1.25),m2y=by+sx*len*.5+ny*(bend*.5+w0*1.25);c.beginPath();c.moveTo(bx+nx*w0,by+ny*w0);c.quadraticCurveTo(m1x,m1y,tx,ty);c.quadraticCurveTo(m2x,m2y,bx-nx*w0,by-ny*w0);c.closePath()}
function _cubAt(p,s){const v=1-s;return [v*v*v*p[0]+3*v*v*s*p[2]+3*v*s*s*p[4]+s*s*s*p[6],v*v*v*p[1]+3*v*v*s*p[3]+3*v*s*s*p[5]+s*s*s*p[7]]}
function _cubPts(p,N){const o=[];for(let i=0;i<=N;i++)o.push(_cubAt(p,i/N));return o}
function _cubOff(p,ox,oy){return [p[0]+ox,p[1]+oy,p[2]+ox,p[3]+oy,p[4]+ox,p[5]+oy,p[6]+ox,p[7]+oy]}
function _cubNrm(p){const dx=p[6]-p[0],dy=p[7]-p[1],l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l]}
function _taperCubic(p,g,wMax,skew=1,N=46){if(g<=.004||wMax<=0)return null;const n=Math.max(5,Math.round(N*g)),L=[],Rt=[];
 for(let i=0;i<=n;i++){const u=i/n,s=u*g,q=_cubAt(p,s),v=1-s;
  const tx=3*v*v*(p[2]-p[0])+6*v*s*(p[4]-p[2])+3*s*s*(p[6]-p[4]),ty=3*v*v*(p[3]-p[1])+6*v*s*(p[5]-p[3])+3*s*s*(p[7]-p[5]);
  const tl=Math.hypot(tx,ty)||1,nx=-ty/tl,ny=tx/tl,e=wMax*Math.pow(Math.sin(PI*u),1.22)*(skew+(1-skew)*u);
  L.push([q[0]+nx*e,q[1]+ny*e]);Rt.push([q[0]-nx*e,q[1]-ny*e])}
 const path=new Path2D();path.moveTo(L[0][0],L[0][1]);for(let i=1;i<=n;i++)path.lineTo(L[i][0],L[i][1]);for(let i=n;i>=0;i--)path.lineTo(Rt[i][0],Rt[i][1]);path.closePath();return path}
function _ribbonPts(pts,wf){const n=pts.length,L=[],Rt=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],tx=b[0]-a[0],ty=b[1]-a[1],tl=Math.hypot(tx,ty)||1,nx=-ty/tl,ny=tx/tl,e=wf(i/(n-1));L.push([pts[i][0]+nx*e,pts[i][1]+ny*e]);Rt.push([pts[i][0]-nx*e,pts[i][1]-ny*e])}
 const p=new Path2D();p.moveTo(L[0][0],L[0][1]);for(let i=1;i<n;i++)p.lineTo(L[i][0],L[i][1]);for(let i=n-1;i>=0;i--)p.lineTo(Rt[i][0],Rt[i][1]);p.closePath();return p}
function blood(x,y,dir,n,col){for(let i=0;i<n;i++){const a=R(-1.15,.45),v=R(60,420);parts.push({x,y,vx:Math.cos(a)*v*dir,vy:Math.sin(a)*v,g:820,l:2,r:R(1.0,3.2),c:Math.random()<.25?'#5a0b0a':col,f:R(-14,26),bl:1})}}
function sparks(x,y,n=16){for(let i=0;i<n;i++){const a=R(0,6.3),v=R(90,340);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,g:520,l:R(.22,.55),r:R(1.1,2.2),c:['#fff3df','#e8b44e','#c3ccd6'][i%3],f:20,sh:'shard',rot:R(0,6.3),sr:R(-14,14)})}}
function burst(x,y,r,col='#c42a22',n=11){fx.push({t:'burst',x,y,r,c:col,n,j:Array.from({length:n},()=>R(0,.35)),rt:R(0,.5),a:0,d:340})}
function arcFx(x,y,r,a0,a1,col,fl=1,w=1){fx.push({t:'arc',x,y,r,a0,a1,c:col,fl,w,a:0,d:380,sd:Math.random()*9})}
function cleaveFx(x,y,r){fx.push({t:'arc',x,y,r,a0:1.55,a1:-1.45,c:'#c42a22',fl:1,w:1.15,a:0,d:470,sd:Math.random()*9,splat:1})}
function execFx(x,y,r,dbl){fx.push({t:'exec',x,y,r,c:dbl?'#ff5a44':'#e8392f',a:0,d:640})}
function dreadFx(x,y,r=34){fx.push({t:'dread',x,y,r,c:'#b9a5f0',a:0,d:800})}
function guardFx(x,y){fx.push({t:'guard',x,y,r:56,a:0,d:620})}
function cryFx(x,y){fx.push({t:'cry',x,y,r:132,a:0,d:900})}
function rippleFx(x,y,r=64){fx.push({t:'ripple',x,y,r,a:0,d:420})}
function soulFx(x,y,r=26){fx.push({t:'soul',x,y,r,a:0,d:680})}

function banner(t,bad){const b=$('ban');b.textContent=t;b.className=bad?'bad':'';void b.offsetWidth;b.classList.add('on')}
const log=t=>$('log').textContent=t;
const mid=a=>-SKIN[a.k].h*a.s*.55;
function bars(){const gb=$('gbadge');if(gb){const bt=mode==='dun';gb.hidden=!bt;if(bt)gb.innerHTML=`<span class="gbi">검</span> Lv.${U().atk}<i>·</i><span class="gbi def">방</span> Lv.${aLv()}`}
 const h=run?run.hp:SV.hp;$('hpt').textContent=`${h} / ${MH()}`;$('hpb').style.transform=`scaleX(${h/MH()})`;$('souls').textContent=SV.souls;$('stt').textContent=`${SV.stress.toFixed(1)} / ${SM()}`;$('stb').style.transform=`scaleX(${SV.stress/SM()})`;$('stl').textContent=SV.desp?'절망 상태':'공황수치';$('bars').classList.toggle('desp',SV.desp);$('hpl').textContent=run&&run.bleed>0?`체력 · 출혈 ${run.bleed}턴`:'체력'}
// 공황수치: 최대치에 닿을 때마다 최대 체력 50% 피해 + 공황수치 절반 감소 (반복)
async function addStress(v,show=true){if(v>0)v=Math.round(v*(1-SRED())*10)/10;SV.stress=Math.max(0,Math.min(SM(),SV.stress+v));if(show&&hero&&v){if(v>0)stressLabel(hero.x+hero.dx,-174,v);else txt(hero.x+hero.dx,-150,'−'+Math.abs(v),'#ffe6a0',20)}
 if(SV.desp&&SV.stress<=SM()/2)SV.desp=false;bars();save();
 if(run&&SV.stress>=SM()){const cut=Math.round(MH()*0.5);run.hp=Math.max(0,run.hp-cut);SV.stress=Math.round((SM()*0.5)*10)/10;SV.desp=false;focus=[hero];tw(cam,{x:hero.x+20,z:1.7},260);foc=1;sfx.heart();pose(hero,'kneel',300);await wait(520);sfx.heart();sfx.shriek();flashC='#7a0008';flash=1;shake=calm?3:18;banner('공황!',true);txt(hero.x+62,-70,'−'+cut,'#e8392f',36,1300);txt(hero.x+42,-120,'공황수치 절반','#ffe6a0',20,1200);bars();log(`공황수치가 한계를 넘었다! 최대 체력 50%(−${cut}) 피해 · 공황수치 절반 감소.`);await wait(1300);foc=0;focus=[];tw(cam,{x:185,z:1},300);pose(hero,idleOf(hero),300);await wait(240);save();if(run.hp<=0&&!foes.length)await lose()}}
// 타격감: 정지, 붉은 화면, 흔들림, 피
function strike(a,b,n,o={}){if(o.exec){camZ=Math.max(camZ,1.095);critVig=Math.max(critVig,1);hitstop(95)}else if(o.crit){camZ=Math.max(camZ,1.05);critVig=Math.max(critVig,.72);hitstop(72)}
 const big=o.big,dir=a.x+a.dx<b.x+b.dx?1:-1,x=b.x+b.dx,y=mid(b);stop=big?190:95;if(big&&!calm){impact=1}flashC=big?'#fff':'#ffd9c0';flash=big?.45:.5;shake=calm?3:big?26:14;
 sfx.hit(big?1.35:.95,a===hero?'@p':a.k);SKIN[b.k].blood==='#cbbd9b'?sfx.bones():sfx.flesh();blood(x,y,dir,big?46:24,SKIN[b.k].blood);if(SKIN[b.k].blood==='#cbbd9b')blood(x,y,dir,8,'#7a1512');if(!o.clean){burst(x,y,big?60:40);sparks(x,y,big?20:9)}
 const dy=b.s>=1.15?Math.min(72,SKIN[b.k].h*b.s*.28):SKIN[b.k].h*b.s*.42;
 txt(x,y-dy,n,big?'#ff4a3a':'#fff3df',big?50:36,1150);if(o.tag)txt(x,y-dy-(big?44:32),o.tag,'#ffb14d',20,1150);
 b.sq=.86;tw(b,{sq:1},260,'b');pose(b,SKIN[b.k].hitP||(b.k==='ghoul'?'ghit':'hit'),50);tw(b,{dx:b.dx+dir*(big?34:20)/(b.s>1.1?1.6:1)},130)}
function boom(x,y){sfx.boom();stop=170;if(!calm)impact=1;flashC='#ffd28a';flash=.6;shake=calm?4:34;burst(x,y,120,'#e0a63c',15);sparks(x,y,60);fx.push({t:'ring',x,y:4,r:190,fy:.24,c:'#d9a23c',a:0,d:520})}
function die(f){if(f.dead)return;if(f.k==='archbishop'&&!f.revived){f.revived=1;f.hp=Math.max(1,Math.round(f.max*.7));f.bleed=0;tw(f,{s:1.48},520,'o');sfx.shriek();sfx.soul();flashC='#d9a23c';flash=.6;shake=calm?4:28;sparks(f.x+f.dx,mid(f),36);soulFx(f.x+f.dx,mid(f)-10,36);fx.push({t:'ring',x:f.x+f.dx,y:4,r:170,fy:.22,c:'#ffd98a',a:0,d:520});txt(f.x+f.dx,mid(f)-74,`부활! +${f.hp}`,'#ffd98a',30,1450);callout(f.x+f.dx,mid(f)-124,'성녀의 재 · 2페이즈!!','#ff6a4a',36,1550);log(`${FOE[f.k].n}이(가) 거대하게 붉게 타오르며 피 70%(${f.hp})로 부활했다! 이제 연타 확률 35%!`);bars();return}f.dead=true;if(f.it&&(f.it.k==='bomb')&&!f.used){f.used=1;boom(f.x+f.dx,-50);const o=alive();o.forEach(q=>{const n=Math.round(BOOM*LV());q.hp=Math.max(0,q.hp-n);txt(q.x,mid(q)-46,n,'#ff8a2c',34,1200);pose(q,SKIN[q.k].hitP||'hit',60);if(q.hp<=0)die(q);else setTimeout(()=>!q.dead&&pose(q,idleOf(q),300),420)});if(o.length)wait(520).then(()=>log(`화약이 터져 옆의 적까지 휩쓸었다! ${Math.round(BOOM*LV())} 피해.`))}f.show=false;sfx.hit(.7);SKIN[f.k].blood==='#cbbd9b'&&sfx.bones();blood(f.x+f.dx,mid(f),1,30,SKIN[f.k].blood);pose(f,'down',380,'i');tw(f,{al:0},900,'i').then(()=>foes=foes.filter(q=>q!==f));if(target===f)target=foes.find(q=>!q.dead)||null;
 const sg=scaleSoul(FOE[f.k].g);SV.souls+=sg;sfx.soul();txt(f.x+f.dx,mid(f)-84,`영혼 +${sg}`,'#ffd98a',22,1350);soulFx(f.x+f.dx,mid(f)-10,26);bars();save()}
async function back(...as){if(hero)hero.spr=null;for(const a of as)if(!a.dead){pose(a,idleOf(a),260,'io');tw(a,{dx:0,y:0,wind:0},260,'io')}tw(cam,{x:185,z:1},280,'io');const o={v:foc};tw(o,{v:0},200);foc=0;await wait(280);focus=[]}
const isBoss=f=>!!(f&&FOE[f.k]&&FOE[f.k].sum);
function hurt(f,n){if(f.dead||f.hp<=0)return;if(isBoss(f)&&Math.random()<.2){const hl=Math.max(1,Math.round(f.max*.1));f.hp=Math.min(f.max,f.hp+hl);sfx.clang(1.1);rippleFx(f.x+f.dx,mid(f),58);txt(f.x+f.dx,mid(f)-68,`막기! +${hl}`,'#ffd98a',26,1250);callout(f.x+f.dx,mid(f)-112,'보스 막기!!','#ffe680',34,1200);log(`${FOE[f.k].n}이(가) 공격을 막아냈다! 피해 0 · 체력 +${hl}(10%) 회복.`);return}f.hp=Math.max(0,f.hp-n);if(f.hp<=0)die(f)}
// ===== 전사 스킬 =====
const pow=(r,t,am=1)=>{let n=(RI(r)+Math.round(ATK()*am))*(run.buff||1)*(run.zeal||1)*(run.weak>0?.85:1),cr=Math.random()<CRIT()+(run.sharp?.1:0);if(t&&t.max>=60)n*=1+U().pierce*.06;if(t&&t.ar&&!t.broken)n=Math.max(1,Math.round(n*(1-t.ar)));if(cr)n*=CRITM();run.zeal=1;return[Math.round(n),cr]};
async function lunge(t,W,ms=230){focus=[hero,t];foc=1;const gap=FOE[t.k].lg||66;tw(cam,{x:t.x-gap*.45,z:1.42},ms+60,'o');pose(hero,W,ms,'o');hero.wind=0;tw(hero,{dx:t.x-gap-hero.x,wind:34},ms+40,'io');sfx.stepf()}
const SK=[
{n:'살점 가르기',d:()=>`${RULE.cut.map(v=>v+Math.round(ATK()*.3)).join('~')} 피해, 출혈 ${BLEED()}×${BLEEDT()}턴`,i:'<path d="M6 34 L27 10 L34 5 L33 12.4 L12.5 38Z" fill="#b9bfc7" stroke="#0a0506" stroke-width="2.2" stroke-linejoin="round"/><path d="M6 34 L27 10 L29.4 8.6 L9.4 33Z" fill="#e8ebee" opacity=".65"/><path d="M3.4 30.4 L13 39" stroke="#0a0506" stroke-width="5.8" stroke-linecap="round"/><path d="M3.4 30.4 L13 39" stroke="#c9a23f" stroke-width="2.8" stroke-linecap="round"/><path d="M12.6 30.6 q8 4.4 4.4 9.6" fill="none" stroke="#0a0506" stroke-width="4.8" stroke-linecap="round"/><path d="M12.6 30.6 q8 4.4 4.4 9.6" fill="none" stroke="#d0362c" stroke-width="2.2" stroke-linecap="round"/><path d="M31 20 q4.2 5 2.6 8 q1 3.2 -2.6 7.4 q-3.6 -4.2 -2.6 -7.4 q-1.6 -3 2.6 -8Z" fill="#b3211c" stroke="#0a0506" stroke-width="1.6" stroke-linejoin="round"/>',
 async go(){const t=target;await lunge(t,'cutW',240);await wait(330);sfx.swing(1.1);heroSpr('knight_atk');pose(hero,'cutS',75,'i');tw(hero,{dx:hero.dx+14},80);await wait(48);cleaveFx(hero.x+hero.dx+20,-66,68);sfx.slice();await wait(27);const[n,cr]=pow(RULE.cut,t,.3);strike(hero,t,n,{big:cr,crit:cr,tag:cr?'치명타':'출혈'});t.bleed=BLEEDT();await wait(430);hurt(t,n);log(`${t.k?FOE[t.k].n:''}에게 ${n} 피해. 피가 멎지 않는다.`);tryChain(t,n);await tryExtraHit(t,n);await back(hero,t)}},
{n:'처형',d:()=>`출혈 적 ${EXECM().toFixed(1)}배 · 비출혈 −50% · ${RULE.exec[0]+Math.round(ATK()*.7)+U().sk1}~${RULE.exec[1]+Math.round(ATK()*.7)+U().sk1} · 회복 ${EXH()}%`,i:'<path d="M20 3 V37" stroke="#0a0506" stroke-width="5.6" stroke-linecap="round"/><path d="M20 3 V37" stroke="#7a5a3a" stroke-width="2.6" stroke-linecap="round"/><path d="M12 7 H28 L30.4 15.4 Q20 21.6 9.6 15.4 Z" fill="#b9bfc7" stroke="#0a0506" stroke-width="2.2" stroke-linejoin="round"/><path d="M12.8 9 H27.2 L27.2 12 H12.8Z" fill="#e8ebee" opacity=".6"/><path d="M6 34.4 L14 27.4 M34 34.4 L26 27.4 M20 36.4 V28" stroke="#0a0506" stroke-width="5.4" stroke-linecap="round"/><path d="M6 34.4 L14 27.4 M34 34.4 L26 27.4 M20 36.4 V28" stroke="#d0362c" stroke-width="2.4" stroke-linecap="round"/>',
 async go(){const t=target,dbl=t.bleed>0;await lunge(t,'exW',270);if(dbl){log('약점이 드러났다!')}sfx.swing(.7);await wait(dbl?430:300);sfx.swing(.8);heroSpr('knight_exec');pose(hero,'exS',85,'i');await wait(50);execFx(hero.x+hero.dx+42,-76,106,dbl);sfx.exec();await wait(35);let[n,cr]=pow(RULE.exec.map(v=>v+U().sk1),t,.7);n=dbl?Math.round(n*EXECM()):Math.max(1,Math.round(n*.5));let keptBl=false;if(dbl){if(awkS()&&Math.random()<awkExPct()/100){keptBl=true}else{t.bleed=0}}strike(hero,t,n,{big:dbl||cr,crit:cr,exec:dbl,tag:dbl?(keptBl?'출혈 '+EXECM().toFixed(1)+'배 · 유지!':'출혈 '+EXECM().toFixed(1)+'배!'):cr?'치명타':'비출혈 −50%',clean:1});if(keptBl){txt(t.x+t.dx,mid(t)-78,'각성! 출혈 유지','#ff8a6a',22,1200);awkCall(t.x+t.dx,mid(t)-118,'스킬 각성! 출혈 유지!!','#ff8a6a',32,1250)}const hl=Math.max(1,Math.round(MH()*EXH()/100));if(run.hp<MH()){run.hp=Math.min(MH(),run.hp+hl);txt(hero.x+hero.dx,-138,'+'+hl,'#86e08a',24,1100);bars()}if(t.ar&&!t.broken){t.broken=1;txt(t.x,mid(t)-SKIN[t.k].h*t.s*.42-66,'갑각 파괴!','#ffd98a',22,1250)}fx.push({t:'ring',x:t.x+t.dx,y:4,r:110,fy:.22,c:'#e2d6bd',a:0,d:420});await wait(dbl?620:430);hurt(t,n);log(`${FOE[t.k].n}에게 ${n} 피해${dbl?` (출혈 ${EXECM().toFixed(1)}배 · ${keptBl?'출혈 유지!':'소모'})`:' (비출혈 −50%)'} · 체력 +${hl} 회복.`);tryChain(t,n);await tryExtraHit(t,n);await back(hero,t)}},
{n:'반격 태세',d:()=>run&&run.guard>0?`${run.guard}번 남음 · 확률 ${Math.round(CTRC()*100)}% · ${RULE.counter[0]+ATK()+CTRB()}~${RULE.counter[1]+ATK()+CTRB()}`:`${GUARDN()}번 막기 · 반격 ${Math.round(CTRC()*100)}%`,i:'<path d="M20 2.4 Q32.4 6.6 33.4 15 Q33.4 27.4 20 37.6 Q6.6 27.4 6.6 15 Q7.6 6.6 20 2.4Z" fill="#0a0506"/><path d="M20 5 Q30 8.2 30.8 15.2 Q30.8 25.4 20 34.4 Q9.2 25.4 9.2 15.2 Q10 8.2 20 5Z" fill="#8f1b18" stroke="#0a0506" stroke-width="1.6"/><path d="M20 5 V34.4 M10 17.4 H30" stroke="#0a0506" stroke-width="3.8"/><path d="M20 5.6 V33.4 M10.6 17.4 H29.4" stroke="#b9bfc7" stroke-width="1.5"/><path d="M13 23 H23 M19 18.4 L23.6 23 L19 27.6" fill="none" stroke="#e2d6bd" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
 async go(){run.guard=GUARDN();focus=[hero];foc=1;tw(cam,{x:hero.x+45,z:1.5},220);pose(hero,'cutW',160);await wait(200);heroSpr('knight_guard');pose(hero,'guard',90,'i');await wait(80);stop=70;sfx.guard();shake=calm?2:9;guardFx(hero.x+34,-74);sparks(hero.x+38,-70,14);txt(hero.x+10,-150,'반격 태세','#ffe6a0',24);log('팔이 떨린다. 그래도 방패는 내려가지 않는다.');await wait(520);await back(hero)}},
{n:'전장의 함성',d:()=>run&&run.cd>0?`${run.cd}턴 뒤 사용 가능`:`체력 · 공황수치 ${CRYH()}% 회복${run&&run.bleed>0?' · 지혈':''} · 1턴 받는 피해 −${CRYD()}%`,i:'<path d="M11.4 3 V37" stroke="#0a0506" stroke-width="5.6" stroke-linecap="round"/><path d="M11.4 3 V37" stroke="#8a6a48" stroke-width="2.6" stroke-linecap="round"/><path d="M11.4 6 L33.4 8 L28.4 14 L33.4 20 L11.4 19 Z" fill="#b3211c" stroke="#0a0506" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 10 L26 11 M15 15 L24 15.6" stroke="#e2d6bd" stroke-width="1.4" opacity=".75"/><path d="M34.6 23.4 q3 4.4 0 8.6 M37.6 20.6 q5.4 7.2 0 14.4" fill="none" stroke="#e0a63c" stroke-width="2.4" stroke-linecap="round"/>',
 async go(){run.cd=RULE.reliefCd+1;focus=[hero];foc=1;tw(cam,{x:hero.x+30,z:1.55},260);pose(hero,'kneel',220);await wait(320);heroSpr('knight_cry');pose(hero,'roar',130,'i');await wait(110);sfx.horn();shake=calm?2:12;flashC='#d9a23c';flash=.6;cryFx(hero.x,-74);for(let i=0;i<22;i++)parts.push({x:hero.x+R(-44,44),y:R(-26,0),vx:R(-14,14),vy:R(-200,-70),g:0,l:R(.5,1.2),r:R(1.4,2.8),c:i%2?'#d9a23c':'#f0c66a',f:999,sh:'ember',rot:R(0,6.3),sr:R(-6,6)});const hl=Math.max(1,Math.round(MH()*CRYH()/100)),healed=Math.min(hl,MH()-run.hp),hadB=run.bleed>0,sr=Math.max(1,Math.round(SM()*CRYH()/100));run.hp=Math.min(MH(),run.hp+hl);run.brace=1;run.bleed=0;if(healed>0)txt(hero.x+10,-176,'+'+healed,'#86e08a',30,1400);txt(hero.x+34,-118,`받는 피해 −${CRYD()}%`,'#ffe6a0',22,1300);await addStress(-sr);log(`전장의 함성! 체력 +${healed} · 공황수치 −${sr} · 이번 턴 받는 피해 −${CRYD()}%${hadB?' · 지혈':''}. 숨이 붙어 다음 일격을 견딘다.`);await wait(900);await back(hero)}}];
function ui(){queueMicrotask(pots);const v=k=>$(k);v('skills').hidden=!(mode==='dun'&&foes.length);v('dmap').hidden=v('choice').hidden=v('info').hidden=true;bars();if(!v('skills').hidden){v('skills').innerHTML=SK.map((s,i)=>`<button class="sk ${i===1&&target&&target.bleed>0?'hot':''}" data-i="${i}" ${busy||(i===3&&run.cd>0)||(i===2&&run.guard>=GUARDN())?'disabled':''}><svg viewBox="0 0 40 40" aria-hidden="true">${s.i}</svg><div><b>${s.n}</b><span>${s.d()}</span></div></button>`).join('')}}
$('skills').onclick=e=>{const b=e.target.closest('.sk');if(b&&!b.disabled)act(+b.dataset.i)};
// ===== 전투 =====
const alive=()=>foes.filter(f=>!f.dead);
function plan(f){const d=FOE[f.k];f.turn=(f.turn||0)+1;if(f.k==='cult')f.it=Math.random()<.68?{k:'st',v:RI(d.st)}:{k:'atk',v:RI(d.atk)};
 else if(d.ai==='ang'){const m=(f.turn-1)%3;f.it=m===2?{k:'st',v:RI(d.st)}:{k:'atk',v:RI(d.atk)}}
 else if(d.ai==='sir'){const m=(f.turn-1)%2;f.it=m===0?{k:'st',v:RI(d.st)}:{k:'atk',v:RI(d.atk)}}
 else if(d.bomb){const c=f.it?.k;f.it=c==='fuse'?{k:'bomb',v:RI(d.bomb)}:f.turn>1?{k:'fuse'}:{k:'atk',v:RI(d.atk)}}
 else if(d.hv){if(f.it&&f.it.k==='chg')f.it={k:'hv',v:RI(d.hv)};else{const m=f.turn%4;f.it=m===3?{k:'chg'}:d.st&&m===2?{k:'st',v:RI(d.st)}:{k:'atk',v:RI(d.atk)}}}
 else f.it={k:'atk',v:RI(d.atk)};if(['atk','hv','bomb'].includes(f.it.k))f.it.v=Math.max(1,Math.round(Math.round(f.it.v*LV())*(1-DR())))}
async function act(i){if(busy||!target)return;busy=true;audioInit();ui();await SK[i].go();ui();if(await over())return;await foeTurn();if(await over())return;await newRound()}
async function newRound(){if(hero)hero.spr=null;if(run.bleed>0){run.bleed--;run.hp=Math.max(0,run.hp-HB);txt(hero.x,-140,'출혈 '+HB,'#e8392f',22);blood(hero.x,-70,-1,14,'#8d1210');sfx.flesh();bars();await wait(380);if(run.hp<=0)return lose()}if(awkA()&&run.turns>0&&Math.random()<.2){const hl=Math.max(1,Math.round(MH()*.1));run.hp=Math.min(MH(),run.hp+hl);await addStress(-10);sfx.heal();txt(hero.x+6,-162,`각성! +${hl} · 공황수치 −10`,'#86e08a',22,1250);awkCall(hero.x+20,-198,'방어 각성! 회복!!','#ffe680',32,1200);log(`방어 각성! 내 턴에 숨을 골라 체력 +${hl}(10%) · 공황수치 −10 회복.`);bars();await wait(450)}if(run.cd>0)run.cd--;if(run.weak>0)run.weak--;await addStress(RULE.perTurn,false);run.turns++;run.drank=false;alive().forEach(f=>{plan(f);f.show=true});if(!target||target.dead)target=alive()[0];busy=false;ui()}
async function over(){if(run.hp<=0){await lose();return true}if(!alive().length){await winFight();return true}return false}
async function foeTurn(){for(const f of alive()){if(run.hp<=0)return;if(f.dead)continue;
  if(f.bleed>0){f.bleed--;const bd=BLEED();f.hp=Math.max(0,f.hp-bd);txt(f.x,mid(f)-30,'출혈 '+bd,'#e8392f',20);blood(f.x,mid(f),1,12,'#8d1210');sfx.flesh();shake=4;await wait(420);if(f.hp<=0){die(f);await wait(400);continue}}
  f.show=false;const q=f.it,nm=FOE[f.k].n;
  if(q.k==='chg'){focus=[f];foc=1;tw(cam,{x:f.x-40,z:1.25},250);pose(f,'eW',400);sfx.charge();log(`${nm}이(가) 힘을 모은다. 다음 공격이 위험하다!`);for(let i=0;i<20;i++)parts.push({x:f.x+R(-60,60),y:R(-20,0),vx:0,vy:R(-200,-60),g:0,l:R(.5,1),r:R(1.1,2.5),c:'#e8392f',f:999,sh:'mote',rot:R(0,6.3),sr:R(-4,4)});await wait(950);await back(f);if(FOE[f.k].sum&&f.hp<f.max/2&&!f.sum){f.sum=1;const s=spawn(FOE[f.k].sum,212);log(FOE[f.k].sumT);sfx.bones();s.al=0;tw(s,{al:1},400);await wait(500)}continue}
  if(q.k==='fuse'){focus=[f];foc=1;tw(cam,{x:f.x-30,z:1.45},240);pose(f,'cast',220);sfx.fuse();sparks(f.x-14,-90,26);log('화약꾼이 심지에 불을 붙였다! 다음 턴에 터진다.');await wait(900);await back(f);continue}
  if(q.k==='bomb'){focus=[f,hero];foc=1;tw(cam,{x:hero.x+36,z:1.35},300);sfx.fuse();pose(f,'saS',260);tw(f,{dx:hero.x+46-f.x},420,'i');await wait(520);f.used=1;boom(hero.x+34,-50);let n=q.v;const awk=tryAwkGuard();if(awk)n=0;else if(run.brace>0)n=Math.max(1,Math.round(n*(1-CRYD()/100)));if(awk){if(run.guard>0)run.guard--;heroSpr('knight_guard');pose(hero,'block',50);rippleFx(hero.x+34,-58,72)}else if(run.guard>0){n=Math.max(1,Math.round(n*GUARDT()));run.guard--;heroSpr('knight_guard');pose(hero,'block',50);sfx.clang(1.2);rippleFx(hero.x+34,-58,72);log(`방패로 폭발을 막았다. ${n} 피해.`)}else{pose(hero,'hit',50);log(`폭발에 휩쓸렸다. ${n} 피해.`)}run.hp=Math.max(0,run.hp-n);tw(hero,{dx:-26},140);if(!awk)txt(hero.x,-140,n,'#ff4a3a',46,1200);bars();f.hp=0;die(f);await wait(800);if(run.hp<=0){foc=0;focus=[];return}await back(hero);continue}
  if(q.k==='st'){focus=[f,hero];foc=1;tw(cam,{x:195,z:1.12},240);pose(f,'cast',240);await wait(330);sfx.howl();const sx=f.x-26,sy=-104,tx=Math.min(hero.x+hero.dx-8,f.x-116),ty=-80;fx.push({t:'wave',x:sx,y:sy,tx,ty,c:'#b9a5f0',a:0,d:1000});callout((f.x+hero.x)/2+8,-232,'도발!!','#f3e8ff',40,1150);await wait(380);pose(hero,'hit',90);shake=calm?2:9;flashC='#5b3f9a';flash=.2;vig=1;dreadFx(hero.x+hero.dx,-126);if(f.k==='siren'){run.weak=2;log(`${nm}의 울음이 뼛속을 갉아먹는다. 잠시 공격이 약해진다. 공황수치 +${q.v}`)}else{log(`${nm}의 속삭임이 머릿속을 긁는다. 공황수치 +${q.v}`)}await addStress(q.v);await wait(520);await back(f,hero);continue}
  const hv=q.k==='hv',g=f.k==='ghoul',gap=FOE[f.k].fg||64,ap=SKIN[f.k].ap||(g?['gW','gS']:['eW','eS']);focus=[f,hero];foc=1;tw(cam,{x:hero.x+gap*.5,z:1.4},260);pose(f,ap[0],240);g?sfx.growl():sfx.stepf();tw(f,{dx:hero.x+gap-f.x},270,'io');await wait(hv?620:360);sfx.eSwing(f.k,hv?.55:.85);pose(f,ap[1],80,'i');tw(f,{dx:hero.x+gap-12-f.x},80);await wait(50);arcFx(f.x+f.dx-10,-74*f.s,(hv?104:76)*f.s,-2.4,.7,hv?'#e8392f':'#b89',-1,hv?1.4:1);if(g)arcFx(f.x+f.dx-18,-60,60,-2.2,.9,'#e8392f',-1,.7);await wait(30);
  const dblRate=f.k==='archbishop'?(f.revived?.35:.3):.25;
  const dblHit=(isBoss(f)||dunId===4)&&Math.random()<dblRate;
  if(dblHit){const hadG=run.guard>0;if(hadG)run.guard=Math.max(0,run.guard-1);callout((f.x+hero.x)/2+8,-210,hadG?'연타!! 방패 -1 · 전체 회복':'연타!! 전체 회복','#ff6a5a',34,1200);for(const ef of alive()){const eh=Math.max(1,Math.round(ef.max*.1));if(ef.hp<ef.max){ef.hp=Math.min(ef.max,ef.hp+eh);txt(ef.x,mid(ef)-48,'+'+eh,'#8ce08a',22)}}bars();for(let hi=0;hi<2;hi++){if(run.hp<=0)break;let n=q.v;if(run.brace>0)n=Math.max(1,Math.round(n*(1-CRYD()/100)));run.hp=Math.max(0,run.hp-n);const bl=Math.random()<(FOE[f.k].bl||0);if(bl)run.bleed=3;strike(f,hero,n,{big:hv||hi===1,tag:`방패 무시 · ${hi+1}타${bl?' · 출혈':''}`});bars();log(`${nm}의 연타 (${hi+1}/2)! ${hi===0?'적 전체 10% 회복 · ':''}${hadG?'반격 -1 · ':''}방패 무시 · 반격 불가 · ${n} 피해${bl?', 피가 멎지 않는다':''}.`);if(FOE[f.k].drain){const h=Math.min(n,f.max-f.hp);if(h>0){f.hp+=h;txt(f.x,mid(f)-52,'+'+h,'#ff8a6a',26)}}if(hi===0&&run.hp>0){await wait(340);sfx.eSwing(f.k,.7);pose(f,ap[1],80,'i');await wait(55);arcFx(f.x+f.dx-10,-74*f.s,(hv?104:76)*f.s,-2.4,.7,'#ff4a3a',-1,1.3)}else await wait(hv?620:430)}}
  else if(run.guard>0){let n=Math.max(1,Math.round(q.v*GUARDT()));const awk=tryAwkGuard();if(awk)n=0;else if(run.brace>0)n=Math.max(1,Math.round(n*(1-CRYD()/100)));run.hp=Math.max(0,run.hp-n);stop=110;sfx.clang(1.2);sfx.hit(.6);shake=calm?3:hv?22:14;sparks(hero.x+38,-72,34);burst(hero.x+38,-72,54,'#ffe6a0',10);rippleFx(hero.x+38,-72,68);heroSpr('knight_guard');pose(hero,'block',50);tw(hero,{dx:-14},110);if(!awk)txt(hero.x-4,-130,n,'#c8ced4',28);bars();await wait(190);
   if(run.hp>0){run.guard--;if(Math.random()<CTRC()){sfx.swing(1.2);heroSpr('knight_atk');pose(hero,'bash',80,'i');tw(hero,{dx:12},80);await wait(85);sfx.slice();let[k,cr]=pow(RULE.counter.map(v=>v+CTRB()),f);strike(hero,f,k,{big:hv||cr,crit:cr,tag:'반격!'});arcFx(hero.x+30,-70,64,1.2,-1.2,'#c42a22');log(awk?'완전방어로 흘려내고 '+k+' 되갚았다.':`${n}만 받아내고 ${k} 되갚았다.`);await wait(hv?600:440);hurt(f,k);tryChain(f,k);tryAwkBleed(f)}else{txt(hero.x+10,-152,'반격 실패','#b8b0a8',20,900);log(awk?'완전방어로 흘려냈지만 반격에 실패했다.':`${n}만 받아냈지만 반격에 실패했다.`);await wait(320)}}}
  else if(tryAwkGuard()){heroSpr('knight_guard');pose(hero,'block',50);tw(hero,{dx:-14},110);sfx.hit(.6);shake=calm?3:hv?18:10;bars();await wait(190)}
  else{let n=q.v;if(run.brace>0)n=Math.max(1,Math.round(n*(1-CRYD()/100)));run.hp=Math.max(0,run.hp-n);const bl=Math.random()<(FOE[f.k].bl||0);if(bl)run.bleed=3;strike(f,hero,n,{big:hv,tag:bl?'출혈':''});bars();log(`${nm}의 공격. ${n} 피해${bl?', 피가 멎지 않는다':''}.`);if(FOE[f.k].drain){const h=Math.min(n,f.max-f.hp);if(h>0){f.hp+=h;txt(f.x,mid(f)-52,'+'+h,'#ff8a6a',26);log(`${nm}이(가) 피를 빨아 ${h} 회복했다.`)}}await wait(hv?620:430)}
  if(run.hp<=0){foc=0;focus=[];await wait(100);return}await back(f,hero)}
 if(run.brace>0)run.brace--;}
function spawn(k,x){const d=FOE[k],f=actor(k,x,-1,d.s);f.hp=f.max=Math.round(d.hp*LV());f.bleed=0;f.ar=d.ar||0;f.broken=0;foes.push(f);return f}
async function fight(){const repB=room.t==='boss'&&isRepeatDun(),en=roomEnemies();mood=room.t==='boss'&&!repB?'boss':'battle';busy=true;const n=en.length,xs=n===1?[room.t==='boss'&&!repB?292:275]:n===2?[222,308]:[200,262,328];en.forEach((k,i)=>{const f=spawn(k,xs[i]);f.dx=240;tw(f,{dx:0},650+i*120,'o')});target=foes[0];run.guard=0;run.cd=0;run.brace=0;run.zeal=1;run.weak=0;run.drank=false;ui();sfx.bell();banner(repB?'잔당 소탕':room.t==='fight'?'전투':FOE[room.e[0]].n,repB?false:room.t!=='fight');log(repB?'잔당이 아직 남아 있다. 몰려드는 적을 쓰러뜨리세요.':run.turns?(room.line||DG[dunId].line[run.at]):'적을 눌러 표적을 고르고, 스킬을 쓰세요.');if(room.t==='boss'&&!repB){await wait(500);(dunId===3?sfx.howl():sfx.shriek());shake=12}await wait(900);await newRound()}
async function winFight(){await wait(700);if(hero)hero.spr=null;foes=[];target=null;run.guard=0;run.bleed=0;run.brace=0;run.sharp=false;pose(hero,'idle',300);run.zeal=1;run.done.push(run.at);const ge=roomEnemies()||[];const gd=scaleSoul(Math.max(4,Math.round(ge.reduce((a,k)=>a+FOE[k].g,0)*.25)));SV.souls+=gd;sfx.soul();soulFx(hero.x+104,-96,24);txt(hero.x+100,-132,`영혼 +${gd}`,'#ffd98a',24,1400);bars();save();
 if(room&&room.t==='boss')return clearRun();sfx.heal();run.hp=Math.min(MH(),run.hp+RULE.winHeal);txt(hero.x,-150,'+'+RULE.winHeal,'#ff8a6a',26);const msg=`적을 모두 쓰러뜨렸다. 정리 보상 영혼 +${gd}, 체력 +${RULE.winHeal}.`;mood='dungeon';busy=false;SV.run=run;save();showMap();log(msg)}
async function lose(){if(hero)hero.spr=null;pose(hero,'down',600,'i');sfx.lose();tw(cam,{x:hero.x,z:1.5},800);SV.stress=Math.min(SV.stress,20);SV.desp=false;SV.run=null;SV.hp=Math.round(MH()*.3);save();banner('쓰러졌다',true);await wait(1700);mode='dun';endPanel('전사가 쓰러졌다',`${run.turns}턴을 버텼습니다. 그래도 팔은 방패를 놓지 않았습니다. 마을 사람들이 끌어냈고, 모은 영혼은 그대로입니다.`)}
async function clearRun(){mood='';sfx.win();pose(hero,'roar',300);tw(cam,{x:hero.x+40,z:1.4},600);const b=SV.stress;const prevCl=SV.cl[dunId]||0;const isRepeat=prevCl>0;const pct=Math.round(soulMul(prevCl)*100);SV.clears++;SV.cl[dunId]=prevCl+1;SV.run=null;SV.hp=run.hp;const bonus=isRepeat?scaleSoul(DG[dunId].bonus||100,prevCl):Math.round((DG[dunId].bonus||100)*1.3);SV.souls+=bonus;sfx.soul();txt(hero.x+96,-128,`${isRepeat?'잔당 보상':'정복 보상'} 영혼 +${bonus}`,'#ffd98a',26,1800);soulFx(hero.x+96,-80,30);bars();save();banner(isRepeat?'잔당 소탕':'던전 정복');await addStress(-RULE.clearHeal);await wait(1500);const ek='sawEnd'+(dunId||'');if(!SV[ek]&&!isRepeat){await new Promise(r=>tell('end'+(dunId||''),r));SV[ek]=true;save();mode='dun';$('top').hidden=false;mood=''}endPanel(isRepeat?'잔당을 소탕했다':DG[dunId].win,isRepeat?`${run.turns}턴 만에 잔당을 소탕했다. 공황수치 ${b.toFixed(1)} → ${SV.stress.toFixed(1)} · 재클리어 보상 영혼 +${bonus} (${pct}%)`:`${run.turns}턴 만에 ${DG[dunId].wt} 공황수치 ${b.toFixed(1)} → ${SV.stress.toFixed(1)} · 정복 보상 영혼 +${bonus}`)}
function endPanel(h,p){ui();$('skills').hidden=true;$('info').hidden=false;log('');$('info').innerHTML=`<h2>${h}</h2><p>${p}</p><button class="go" id="home">마을로 돌아가기</button>`;$('home').onclick=toTown}
// ===== 던전 이동 =====
// 정복한 던전(SV.cl[dunId]>0)을 다시 돌 때 보스 방에는 보스 대신 잔당(일반 몹)이 나온다.
const REPEAT_BOSS={0:['ghoul','skel'],1:['hollow','hound'],2:['miner','sapper'],3:['drowned','angler'],4:['ashguard','zealot'],5:['d5a','d5b'],6:['d6a','d6b']};
const isRepeatDun=()=>(SV.cl[dunId]||0)>0;
const soulMul=(cl=SV.cl[dunId]||0)=>cl>=5?.1:Math.max(.1,1-cl*.1);
const scaleSoul=(n,cl=SV.cl[dunId]||0)=>Math.max(1,Math.round(n*soulMul(cl)));
const roomEnemies=()=>room&&room.t==='boss'&&isRepeatDun()?(REPEAT_BOSS[dunId]||room.e):room.e;
const IC={
 gate:'<path d="M-9.5 8.5 H9.5 M-7.4 8.5 V-1.5 Q-7.4 -9.4 0 -9.4 Q7.4 -9.4 7.4 -1.5 V8.5 M-3.5 8.5 V-1 Q-3.5 -5.2 0 -5.2 Q3.5 -5.2 3.5 -1 V8.5"/>',
 fight:'<path d="M-7.4 8 L6.2 -8.2 M7.4 8 L-6.2 -8.2 M-8.8 2 L-2.4 8.4 M8.8 2 L2.4 8.4 M-4.2 9.4 H-8.8 M4.2 9.4 H8.8" stroke-width="2.2"/>',
 chest:'<path d="M-8.4 8.2 V-1.6 Q-8.4 -8 0 -8 Q8.4 -8 8.4 -1.6 V8.2 Z M-8.4 1.2 H8.4 M0 -1.4 V3.8 M-1.6 3.8 H1.6" stroke-width="2"/>',
 camp:'<path d="M0 -9.4 Q7.2 -2 4.6 4.4 Q2.8 8.8 0 8.8 Q-3.2 8.8 -4.8 4.6 Q-7 -1.6 0 -9.4Z" fill="currentColor" stroke-width="1.4"/><path d="M-7.6 8.8 H7.6" stroke-width="2.2"/>',
 altar:'<path d="M0 -9.4 L5.4 -2.6 L0 3.6 L-5.4 -2.6 Z M-8 5.4 H8 M-6.4 8.8 H6.4 M0 3.6 V5.4" stroke-width="2"/>',
 elite:'<path d="M-6.2 7.8 Q-8.4 1.2 -5.4 -3.8 L-8.6 -8.6 L-3.4 -6 Q0 -7.4 3.4 -6 L8.6 -8.6 L5.4 -3.8 Q8.4 1.2 6.2 7.8 Z M-1.8 4.4 V7 M1.8 4.4 V7" stroke-width="1.9"/><circle cx="-2.6" cy="0.4" r="1.5" fill="currentColor" stroke="none"/><circle cx="2.6" cy="0.4" r="1.5" fill="currentColor" stroke="none"/>',
 cart:'<path d="M-9.2 -5.6 H8.4 L5.8 2.8 H-6.4 Z M-5.6 6.6 a2.3 2.3 0 1 0 4.6 0 a2.3 2.3 0 1 0 -4.6 0 M1.4 6.6 a2.3 2.3 0 1 0 4.6 0 a2.3 2.3 0 1 0 -4.6 0 M-9.2 -5.6 L-10.6 -1.8" stroke-width="1.9"/>',
 cage:'<path d="M-7.4 -8.4 H7.4 M-7.4 8.4 H7.4 M-5.8 -8.4 V8.4 M-1.9 -8.4 V8.4 M1.9 -8.4 V8.4 M5.8 -8.4 V8.4 M-8.6 -8.4 V-10.8 M8.6 -8.4 V-10.8" stroke-width="2"/>',
 vein:'<path d="M-3.2 9 L-6.2 -1.2 L-1.2 -9.2 L1 -2.2 L5.2 -7.2 L6.6 2.2 L3 9 Z" fill="currentColor" stroke-width="1.3"/>',
 boss:'<path d="M-8.6 7.6 V-4.4 L-3.6 0 L0 -8.2 L3.6 0 L8.6 -4.4 V7.6 Z" fill="currentColor" stroke-width="1.4"/><path d="M-8.6 4.2 H8.6" stroke="#20141a" stroke-width="1.2"/>'
};
const adj=a=>LINK.flatMap(([p,q])=>p===a?[q]:q===a?[p]:[]);
// v1.3.3: 던전 진입 시 비전투 방(상자·제단·쉼터·우리·수레·광맥) 위치를 랜덤 배치 — 입구·보스·보스 직전 쉼터는 고정
const roomAt=i=>(run&&run.layout&&run.layout[i])||ROOM[i];
const freshLayout=()=>ROOM.map((r,i)=>({t:r.t,n:r.n,e:r.e?r.e.slice():undefined,line:DG[dunId].line[i],p:r.p.slice()}));
function makeLayout(){const base=freshLayout(),bossI=base.findIndex(r=>r.t==='boss');
 const isFixed=i=>base[i].t==='gate'||i===bossI||(base[i].t==='camp'&&LINK.some(([a,b])=>(a===bossI&&b===i)||(b===bossI&&a===i)));
 const free=base.map((r,i)=>i).filter(i=>!isFixed(i)),pool=free.map(i=>base[i]);
 for(let k=pool.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[pool[k],pool[j]]=[pool[j],pool[k]]}
 const out=base.map(r=>({t:r.t,n:r.n,e:r.e,line:r.line}));
 free.forEach((slot,k)=>{out[slot]=pool[k]});
 out.forEach((r,i)=>{r.p=ROOM[i].p.slice()});
 return out}
const RLBL={gate:'입구',fight:'전투',chest:'상자',camp:'쉼터',altar:'제단',elite:'정예',cart:'수레',cage:'철창',vein:'광맥',boss:'보스'};
function showMap(){ui();const m=$('dmap');m.hidden=false;const ok=adj(run.at),px=i=>[24+ROOM[i].p[0]*42.5,32+ROOM[i].p[1]*46];
 // v1.5.0: 넓은 지도(검은 성 27칸·신규 20칸)는 가로 스크롤 — viewBox 폭을 방 수에 맞춰 늘린다
 const vw=Math.max(390,Math.max(...ROOM.map(r=>r.p[0]))*42.5+48);
 // ★ 안개(Fog of War): 방문한 방+현재 방만 완전 공개, 인접 미탐험 방은 '?' 실루엣, 먼 방은 완전히 숨김.
 const visited=new Set([...(run.done||[]),run.at]);
 const adjSet=new Set();LINK.forEach(([a,b])=>{if(visited.has(a)&&!visited.has(b))adjSet.add(b);if(visited.has(b)&&!visited.has(a))adjSet.add(a)});
 // v1.5.3: 예지의 물약으로 미리 비춘 방(run.seen) — 방문 전에도 실제 방 종류를 청록 점선으로 보여 준다
 const seenF=new Set(Array.isArray(run.seen)?run.seen:[]);const hasRev=ROOM.some((_,i)=>!visited.has(i)&&seenF.has(i));
 // v1.6.7: 이미 방문한 방(visited)은 한 번에 지나쳐 갈 수 있도록 BFS로 도달 가능한 모든 방을 활성화
 const reach=new Set();{const q=[run.at],seenB=new Set([run.at]);while(q.length){const cur=q.shift();for(const nb of adj(cur)){if(seenB.has(nb))continue;seenB.add(nb);reach.add(nb);if(visited.has(nb))q.push(nb)}}}
 const oct=r=>`M${-r*.5} ${-r} L${r*.5} ${-r} L${r} ${-r*.5} L${r} ${r*.5} L${r*.5} ${r} L${-r*.5} ${r} L${-r} ${r*.5} L${-r} ${-r*.5}Z`;
 // 통로는 한쪽 끝이라도 방문한 방과 이어질 때만 표시 (미탐험↔미탐험 연결은 누설하지 않음)
 const edge=LINK.filter(([a,b])=>visited.has(a)||visited.has(b)||(seenF.has(a)&&seenF.has(b))).map(([a,b])=>{const[x1,y1]=px(a),[x2,y2]=px(b),d=`M${x1} ${y1} L${x2} ${y2}`,va=visited.has(a),vb=visited.has(b),dk=va&&vb,fv=!dk&&(va?seenF.has(b):seenF.has(a));
  return `<path d="${d}" stroke="#0a0506" stroke-width="7" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${dk?'#8f3a30':fv?'#4ca8d8':'#6b574b'}" stroke-width="${dk?2.8:fv?2.4:2.6}" stroke-linecap="round" stroke-dasharray="${dk?'none':fv?'3 4.4':'0.2 7.2'}" fill="none"${fv?' opacity=".85"':''}/>`}).join('');
 const nodes=ROOM.map((_,i)=>{const r=roomAt(i),here=i===run.at,vis=visited.has(i),adjc=!vis&&adjSet.has(i),rev=!vis&&seenF.has(i);if(!vis&&!adjc&&!rev)return '';
  const[x,y]=px(i),go=!here&&reach.has(i),unk=!vis&&!rev,dn=!here&&vis;
  const fill=here?'#d9c9a8':rev?'#12222c':unk?'#1a1116':dn?'#35282a':'#2b1b1c',stroke=here?'#e2d6bd':rev?(go?'#7dd3fc':'#4ca8d8'):unk?(go?'#8f4a3a':'#5a4038'):dn?(go?'#b8886e':'#7b6259'):go?'#c3302a':'#3f2d2d';
  const icol=here?'#20141a':rev?(go?'#d6f1ff':'#93cfe6'):unk?(go?'#d9b48a':'#8a7a6a'):dn?'#c2aa9c':go?'#ffdcab':'#bfae93';
  return `<g transform="translate(${x} ${y})" data-i="${i}"${rev?' data-rev="1"':''} ${go?`role="button" tabindex="0" data-r="${i}" aria-label="${unk?'알 수 없는 방':r.n}(으)로 이동"`:''}><rect x="-21" y="-23" width="42" height="46" fill="transparent"/>${go&&unk?`<path class="pul" d="${oct(19)}" fill="none" stroke="#e8392f" stroke-width="2.6" stroke-linejoin="miter"/>`:''}${rev?`<path d="${oct(18.8)}" fill="none" stroke="${go?'#7dd3fc':'rgba(76,168,216,.55)'}" stroke-width="1.8" stroke-linejoin="miter"${go?' class="pul"':''}/>`:''}<path d="${oct(16.6)}" fill="#0a0506" stroke="#0a0506" stroke-width="1.6"/><path d="${oct(14)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="miter"${rev?' stroke-dasharray="3.6 2.4"':''}/>${here?`<path d="${oct(9.6)}" fill="none" stroke="#0a0506" stroke-width="1.1" opacity=".5"/>`:''}${dn?`<path d="M4.2 -14.4 L10.8 -12.2 L8.2 -8.8 L10.8 -5.6 L4.2 -7Z" fill="#b3211c" stroke="#0a0506" stroke-width=".9"/>`:''}<g color="${icol}" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">${unk?`<text text-anchor="middle" y="5.8" font-size="16" font-weight="700" fill="currentColor" stroke="none">?</text>`:IC[r.t]}</g>${rev?`<text x="0" y="21.4" text-anchor="middle" font-size="8.6" font-weight="700" fill="${go?'#c6eeff':'#8fd0ea'}" stroke="#0a0506" stroke-width="2" paint-order="stroke" stroke-linejoin="round">${RLBL[r.t]||''}</text>`:''}</g>`}).join('');
 m.innerHTML=`<svg viewBox="0 0 ${vw} 156"${vw>390?` class="wide" style="width:${vw}px"`:''}>${edge}${nodes}</svg><div class="row"><span style="font-size:14px;color:var(--dim)">? 는 인접한 미탐험 방${hasRev?' · <b style="color:#7dd3fc;font-weight:600">청록 점선</b>은 예지로 미리 본 방':''}</span><button class="lnk" id="flee">퇴각</button></div>`;
 if(vw>390){const cx=px(run.at)[0],cw=m.clientWidth||390;m.scrollLeft=Math.max(0,Math.min(vw-cw,Math.round(cx-cw/2)))}
 m.querySelectorAll('[data-r]').forEach(g=>{g.onclick=()=>walk(+g.dataset.r);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')walk(+g.dataset.r)}});$('flee').onclick=()=>{if(busy)return;if($('flee').dataset.y){SV.run=null;SV.hp=run.hp;save();toTown()}else{$('flee').dataset.y=1;$('flee').textContent='정말 퇴각할까요?'}}
}
let roomX=0;
async function walk(i){if(busy)return;busy=true;audioInit();sfx.click();const rm=roomAt(i);log(run.done.includes(i)?'어둠 속을 걷는다…':(rm.line||DG[dunId].line[i]));$('dmap').style.opacity=.45;const o={b:bgx},b0=bgx,N=6;tw(hero,{wind:16},300);let done=false;const mv={v:0};const p=tw(mv,{v:1},1700,'io').then(()=>done=true);(async()=>{while(!done){bgx=b0+mv.v*430;roomX=-mv.v*430;hero.y=-Math.abs(Math.sin(mv.v*Math.PI*N))*5.5;await wait(10)}})();
 for(let s=0;s<N;s++){const q=s%2;tw(hero.p,{...POSE.idle,f1:q?.62:-.5,f2:q?.12:-.85,b1:q?-.45:.6,b2:q?-.8:.1,sa1:q?-.55:.0,lean:.2},260,'io');await wait(275);sfx.stepf()}await p;await wait(20);bgx=b0+430;roomX=0;hero.y=0;tw(hero,{wind:0},300);pose(hero,'idle',220);$('dmap').style.opacity=1;run.at=i;room=roomAt(i);splats=splats.filter(q=>q.x>bgx-200);SV.run=run;await addStress(RULE.perTurn,false);save();enter()}
async function enter(){const repB=room.t==='boss'&&isRepeatDun();$('place').textContent=repB?'잔당 소탕':room.n;$('sub').textContent=`${DUN[dunId].n} ${run.done.length}/${ROOM.length}칸`;const dn=run.done.includes(run.at);foes=[];
 const bk='sawBoss'+(dunId||'');if(!dn&&room.t==='boss'&&!repB&&!SV[bk])return tell('boss'+(dunId||''),()=>{SV[bk]=true;save();mode='dun';$('top').hidden=false;fight()});if(!dn&&(room.e||repB))return fight();mood='dungeon';busy=false;
 if(dn){log('이미 지나온 방이다.');return showMap()}
 const CH={chest:['낡은 상자가 놓여 있다. 열어 볼까?',[['상자를 연다',`70% 유물(피해 +8%)과 영혼 ${scaleSoul(40)}, 30% 함정`,async()=>{if(Math.random()<.7){const s=scaleSoul(40);run.buff=1.08;SV.souls+=s;sfx.heal();sfx.soul();soulFx(hero.x,-70,24);txt(hero.x,-150,`영혼 +${s}`,'#ffd98a',24);log(`녹슨 부적과 영혼 ${s}을 찾았다. 이번 던전 피해 +8%.`)}else{const n=Math.min(10,run.hp-1);run.hp-=n;sfx.clang();sfx.hit(1);shake=14;blood(hero.x,-70,-1,20,'#8d1210');txt(hero.x,-140,n,'#ff4a3a',36);pose(hero,'hit',60);await wait(400);pose(hero,'idle',250);log(`함정이었다! ${n} 피해.`)}}],['그냥 지나간다','아무 일도 일어나지 않는다',async()=>log('상자를 두고 돌아섰다.')]]],
 camp:['쉼터다. 두 가지를 할 수 있다.',[['상처를 돌본다','체력 +30',async()=>{const n=Math.min(30,MH()-run.hp);run.hp+=n;sfx.heal();txt(hero.x,-150,'+'+n,'#ff8a6a',30);log('상처를 지졌다.')}],['불을 바라본다','공황수치 −12',async()=>{sfx.heal();await addStress(-12);log('마음이 조금 가라앉았다.')}],['칼을 간다','다음 전투 치명타 확률 +10%',async()=>{run.sharp=true;sfx.clang(.5);sparks(hero.x+30,-60,24);txt(hero.x,-150,'치명타 +10%','#ffe6a0',24);log('칼날이 불빛을 머금었다.')}]]],
 cart:['수레 안에서 굳은 피가 반짝인다.',[['영혼을 뒤진다',`60% 영혼 ${scaleSoul(70)}, 40% 무너져 피해 15`,async()=>{if(Math.random()<.6){const s=scaleSoul(70);SV.souls+=s;sfx.soul();soulFx(hero.x,-70,26);txt(hero.x,-150,`영혼 +${s}`,'#ffd98a',26);log(`광부의 품삯 주머니에서 영혼이 쏟아졌다. 영혼 +${s}.`)}else{const n=Math.min(15,run.hp-1);run.hp-=n;sfx.hit(1.2);shake=20;sparks(hero.x+20,-60,30);txt(hero.x,-140,n,'#ff4a3a',36);pose(hero,'hit',60);await wait(400);log(`받침대가 부러졌다. ${n} 피해.`)}}],['붉은 광석을 챙긴다','이번 던전 피해 +10%, 공황수치 +4',async()=>{run.buff=(run.buff||1)*1.10;sfx.clang(.6);txt(hero.x+20,-120,'피해 +10%','#ffe6a0',24);await addStress(4);log('손바닥이 욱신거린다. 피가 피를 알아본다.')}]]],
 cage:['철창 안에 사람들이 있다. 아직 살아 있다.',[['자물쇠를 부순다',`체력 −12, 공황수치 −18, 영혼 +${scaleSoul(40)}`,async()=>{const n=Math.min(12,run.hp-1),s=scaleSoul(40);run.hp-=n;pose(hero,'exS',120);sfx.clang(1.3);sfx.hit(.9);shake=16;sparks(hero.x+60,-60,40);await wait(350);SV.souls+=s;sfx.soul();soulFx(hero.x+40,-70,24);txt(hero.x+20,-150,`영혼 +${s}`,'#ffd98a',24);await addStress(-18);sfx.heal();log(`“고맙소, 수호자님.” 오랜만에 듣는 이름이었다. 영혼 +${s}.`)}],['지나친다','공황수치 +8',async()=>{sfx.heart();await addStress(8);log('방패를 든 팔이 더 심하게 떨린다.')}]]],
 vein:['벽이 심장처럼 뛴다.',[['한 번 더 마신다','체력 +40, 이번 던전 피해 +10%, 공황수치 +10',async()=>{const n=Math.min(40,MH()-run.hp);run.hp+=n;run.buff=(run.buff||1)*1.10;sfx.heart();sfx.charge();flashC='#7a0008';flash=1;shake=14;txt(hero.x+30,-110,'피해 +10%','#ff4a3a',26);await addStress(10);log('익숙한 맛이다. 그것이 가장 두려웠다.')}],['광맥을 부순다',`공황수치 −10, 영혼 +${scaleSoul(30)}`,async()=>{const s=scaleSoul(30);pose(hero,'exS',120);sfx.hit(1.4);sfx.clang(.8);shake=20;blood(240,-50,1,40,'#a3140f');await wait(300);SV.souls+=s;sfx.soul();soulFx(240,-60,26);txt(240,-130,`영혼 +${s}`,'#ffd98a',24);await addStress(-10);bars();save();log(`산이 신음했다. 맥박이 멎었다. 핏빛 광맥에서 영혼 +${s}.`)}]]],
 altar:['제단이 그의 피를 알아본다.',[['피를 바친다','체력 −10, 이번 던전 피해 +10%',async()=>{const n=Math.min(10,run.hp-1);run.hp-=n;run.buff=(run.buff||1)*1.10;sfx.flesh();sfx.charge();flashC='#7a0008';flash=.8;blood(hero.x+20,-70,1,18,'#8d1210');txt(hero.x,-150,'피해 +10%','#ff4a3a',24);log('칼날이 뜨거워진다.')}],['기도한다',`공황수치 −8, 영혼 +${scaleSoul(10)}`,async()=>{const s=scaleSoul(10);sfx.bell();SV.souls+=s;soulFx(hero.x,-70,22);txt(hero.x,-150,`영혼 +${s}`,'#ffd98a',22);await addStress(-8);bars();save();log(`침묵 속에서 숨을 골랐다. 제단 아래 영혼 ${s}이 빛났다.`)}]]]}[room.t];
 if(!CH){run.done.push(run.at);return showMap()}
 ui();log(CH[0]);let acts=room.t==='camp'?2:1;const w=$('choice');w.hidden=false;w.innerHTML=CH[1].map((o,i)=>`<button class="ch" data-i="${i}"><div><b>${o[0]}</b><span>${o[1]}</span></div></button>`).join('');
 w.onclick=async e=>{const b=e.target.closest('.ch');if(!b||busy||b.disabled)return;busy=true;audioInit();const o=CH[1][+b.dataset.i];pose(hero,'kneel',250);await wait(380);await o[2]();bars();pose(hero,'idle',300);if(--acts>0){b.disabled=true;await wait(300);busy=false;return}run.done.push(run.at);SV.run=run;save();await wait(500);busy=false;const t=$('log').textContent;showMap();log(t)}}
// ===== 물약 =====
const potSvg=k=>`<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M9 1.5 H15 V8.5 L21 17.5 Q23.5 25.5 12 28.5 Q0.5 25.5 3 17.5 L9 8.5 Z" fill="#0a0506" stroke="#0a0506" stroke-width="3.6" stroke-linejoin="round"/><path d="M9.6 3 H14.4 V9 L20 17.8 Q21.8 24 12 27 Q2.2 24 4 17.8 L9.6 9 Z" fill="#3a3338" stroke="#cbbd9b" stroke-width="1.2" stroke-linejoin="round"/><path d="M5.1 19.2 H18.9 Q19.8 25.2 12 26.2 Q4.2 25.2 5.1 19.2Z" fill="${PT[k].c}"/><path d="M5.1 19.2 H18.9" stroke="#0a0506" stroke-width="1.2"/><path d="M8.2 3.8 H11" stroke="#e2d6bd" stroke-width="1.2" opacity=".7" stroke-linecap="round"/><path d="M7 12.6 L5.8 17.4 M9.8 10.6 L8.8 15" stroke="#e2d6bd" stroke-width="1" opacity=".5" stroke-linecap="round"/>${k==='r'?`<ellipse cx="10.4" cy="22.4" rx="1.7" ry="1" fill="#d8f4ff" opacity=".7" transform="rotate(-24 10.4 22.4)"/>`:''}</svg>`;
function pots(){const f=foes.length>0,v=$('pots');v.hidden=!(mode==='dun'&&run&&run.hp>0&&(f||!$('dmap').hidden||!$('choice').hidden));if(v.hidden)return;v.innerHTML=Object.keys(PT).map(k=>`<button class="pt" data-k="${k}" aria-label="${PT[k].n} ${SV.pot[k]}개, ${PT[k].d()}" ${busy||!SV.pot[k]||(f&&run.drank)||(k==='r'&&(f||($('dmap').hidden&&$('choice').hidden)))?'disabled':''}>${potSvg(k)}<span>${k==='h'?'체력':k==='s'?'진정':'예지'}</span><b>${SV.pot[k]}</b></button>`).join('')}
$('pots').onclick=async e=>{const b=e.target.closest('.pt');if(!b||b.disabled||busy)return;const k=b.dataset.k;if(k==='h'&&run.hp>=MH())return log('체력이 이미 가득하다.');if(k==='s'&&SV.stress<=0)return log('마음은 이미 고요하다.');let revealed=0;if(k==='r'){if(foes.length)return;if(!Array.isArray(run.seen))run.seen=[];const vis=potVision(),dist=new Map([[run.at,0]]),q=[run.at];while(q.length){const cur=q.shift(),dd=dist.get(cur);if(dd>=vis)continue;adj(cur).forEach(nb=>{if(!dist.has(nb)){dist.set(nb,dd+1);q.push(nb)}})}dist.forEach((dd,i)=>{if(dd>0&&i!==run.at&&!run.done.includes(i)&&!run.seen.includes(i)){run.seen.push(i);revealed++}});run.seen.sort((a,b)=>a-b);if(!revealed)return log('이미 앞을 꿰뚫어 보고 있다.')}busy=true;audioInit();SV.pot[k]--;if(k!=='r')run.drank=true;const keep=[$('dmap').hidden,$('choice').hidden];pots();sfx.drink();for(let i=0;i<18;i++)parts.push({x:hero.x+R(-26,26),y:R(-30,0),vx:0,vy:R(-150,-50),g:0,l:R(.5,1),r:R(1,2.3),c:PT[k].c,f:999,sh:'mote',rot:R(0,6.3),sr:R(-3,3)});
 if(k==='h'){run.bleed=0;const n=Math.min(potHp(),MH()-run.hp);run.hp+=n;txt(hero.x,-150,'+'+n,'#ff8a6a',30);log(`체력을 ${n} 회복했다.`)}if(k==='s'){await addStress(-potSt());log('떨리던 손이 멎었다.')}if(k==='r'){sfx.soul();txt(hero.x,-150,`앞 ${potVision()}칸 투시`,'#7dd3fc',24,1400);log(`예지의 물약을 마셨다. 던전 앞 ${revealed}개 방이 안개 너머로 드러났다.`);if(!$('dmap').hidden)showMap()}
 bars();save();await wait(450);busy=false;if(foes.length)ui();else pots()};
// ===== 마을 =====
let shop=0,wk=0;
const HI=['“칼보다 먼저 단단해져야 하는 건 팔뚝이지. 영혼을 쌓아 두게.”','“방패는 안쪽까지 지킨다오. 몸도, 마음도.”','“그 피가 알려 주는 문장이 있소. 영혼으로 새겨 보게나.”','“물약은 재료와 불의 배합이오. 영혼을 더 내놓으면 더 진한 약을 달여 주지.”'];
const fmtPlay=sec=>{sec=Math.max(0,Math.floor(sec||0));if(sec<60)return '<1분';const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return `${h}시간 ${String(m).padStart(2,'0')}분`};
const fmtDate=t=>{const d=new Date(t||Date.now()),p=n=>String(n).padStart(2,'0');return `${p(d.getMonth()+1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`};
let townView='hub',awkJust=-1;
function awkBadge(i){if(AWK_ON[i]()){if(i===0){const p1=awkPct(0),p2=awkPct(4);return `<i style="display:block;font-style:normal;font-size:12px;line-height:1.35;font-weight:800;color:#ffd98a">★ 연쇄 ${p1}%${p1>=100?' (극)':''} · 추가타 ${p2}%${p2>=100?' (극)':''}</i>`}if(i===2){const p1=awkPct(2),p2=awkExPct();return `<i style="display:block;font-style:normal;font-size:12px;line-height:1.35;font-weight:800;color:#ffd98a">★ 반격 ${p1}%${p1>=100?' (극)':''} · 처형 ${p2}%${p2>=100?' (극)':''}</i>`}const p=awkPct(i),cap=i===1?50:100;return `<i style="display:block;font-style:normal;font-size:12px;line-height:1.35;font-weight:800;color:#ffd98a">★ 각성 ${p}%${p>=cap?' (극)':''}</i>`}const n=AWK_KEYS[i].filter(k=>U()[k]>=UMAX[k]).length;return `<i style="display:block;font-style:normal;font-size:12px;line-height:1.35;color:#9c8b7c">각성 조건 ${n}/${AWK_KEYS[i].length}</i>`}
function awkBanner(){if(shop>2)return '';const fxText=AWK_FX[shop](),on=AWK_ON[shop](),lv=awkLv(shop),maxLv=AWK_MAX_OF[shop],maxPct=shop===1?50:100,mx=lv>=maxLv,cost=mx?0:awkCost(lv);let upBtn=on?`<button class="ch it" data-awk="${shop}" style="margin-top:6px;border-color:#d9a23c;background:#2d2010" ${mx||SV.souls<cost?'disabled':''}><div><b>★ ${AWK_NM[shop]} 각성 강화 <small>Lv.${lv}/${maxLv}</small></b><span>${mx?`최대 각성 ${maxPct}% 달성!`:`${shop===0?'연쇄 피해 확률':shop===2?'반격 출혈 확률':shop===1?'완전방어 확률':'발동 확률'} ${awkPct(shop)}% → ${awkPct(shop)+5}% (+5%p)`}</span></div><em>${mx?'최대':cost+' 영혼'}</em></button>`:'';if(on&&shop===0){const lv4=awkLv(4),mx4=lv4>=AWK_MAX_OF[4],c4=mx4?0:awkCost(lv4),p4=awkPct(4);upBtn+=`<button class="ch it" data-awk="4" style="margin-top:6px;border-color:#d9a23c;background:#2d2010" ${mx4||SV.souls<c4?'disabled':''}><div><b>★ 추가 공격 각성 강화 <small>Lv.${lv4}/${AWK_MAX_OF[4]}</small></b><span>${mx4?'최대 각성 100% 달성!':`추가 1회 공격 확률 ${p4}% → ${p4+5}% (+5%p)`}</span></div><em>${mx4?'최대':c4+' 영혼'}</em></button>`}if(on&&shop===2){const lv2=awkLv(3),mx2=lv2>=AWK_EX_MAX_LV,c2=mx2?0:awkCost(lv2),p2=awkExPct();upBtn+=`<button class="ch it" data-awk="3" style="margin-top:6px;border-color:#d9a23c;background:#2d2010" ${mx2||SV.souls<c2?'disabled':''}><div><b>★ 처형 유지 각성 강화 <small>Lv.${lv2}/${AWK_EX_MAX_LV}</small></b><span>${mx2?'최대 각성 100% 달성!':`처형 시 출혈 유지 ${p2}% → ${p2+5}% (+5%p)`}</span></div><em>${mx2?'최대':c2+' 영혼'}</em></button>`}const card=awkJust===shop?`<div id="awkcard" style="margin-top:6px;padding:8px 10px;background:#3a2a12;border:2px solid #d9a23c;box-shadow:0 0 0 1px #ffd98a"><div style="font:900 15px/1.3 Hahmlet,serif;color:#ffe680">★ 방금 각성이 해방되었습니다!</div><div style="margin-top:2px;font-size:12px;line-height:1.4;color:#f2e2b8">${fxText}</div></div>`:'';return card+`<div id="awkb" style="margin-top:6px;padding:6px 9px;background:#24161a;border:1px solid #59463b;font-size:12px;line-height:1.35;color:#e8cfa0">${fxText}</div>`+upBtn}
function townSub(){return `슬롯 ${activeSlot} · ${fmtPlay(SV.playSec)}`}
function updateTownSub(){if(mode==='town')$('sub').innerHTML=townSub()}
function toTown(){toMap();mode='town';townView='hub';awkJust=-1;$('pins').hidden=true;hero=actor('hero',SHOPX[shop]-4,1,.74);hero.y=28;$('place').textContent='재의 마을';$('sub').innerHTML=townSub();log(hi());townUI()}
const hi=()=>shop===2&&SV.cl[2]?'“아들이 사흘째 돌아오지 않소. 혹시… 보지 못했소?”':shop===0&&SV.cl[0]?'“납골당이 조용해졌다더군. 자네 짓인가?”':HI[shop];
async function setShop(i,openView){const changed=i!==shop;if(changed)awkJust=-1;shop=i;if(openView)townView='shop';sfx.click();log(hi());townUI();if(!changed)return;const my=++wk;const x=SHOPX[i]-4;hero.face=x>hero.x?1:-1;const ms=Math.abs(x-hero.x)*5;tw(hero,{x},ms,'l');let q=0;for(let t=0;t<ms;t+=190){q^=1;tw(hero.p,{...POSE.idle,f1:q?.55:-.4,f2:q?.1:-.75,b1:q?-.4:.55,b2:q?-.7:.1,lean:.18},180,'io');await wait(190);if(my!==wk||mode!=='town')return;sfx.stepf()}hero.face=1;pose(hero,'idle',200)}
function upItem(k){const u=UPD[k],l=SV.up[k],mx=l>=u.max,c=mx?0:u.cost[l],lk=!mx&&l>=capOf(k),t=SHOP_TIERS.find(q=>q.key===tabKeyOf(k)),needLk=lk?needTier1(k,l+1):0,off=mx||lk||SV.souls<c;
 return `<button class="ch it ${lk?'lock':''}" data-u="${k}" aria-label="${u.n} Lv.${l}/${u.max}${mx?', 최대':lk?', '+t.short+' Lv.'+needLk+' 필요':', '+c+' 영혼'}" ${off?'disabled':''}><div><b>${u.n} <small>Lv. ${l}/${u.max}</small></b><span>${mx?'최대 단계 달성':lk?`🔒 ${t.short} Lv.${needLk} 필요`:u.line(l)+(k==='atk'?` · 다음: ${wNameOf(Math.min(9,l+1))}`:'')}</span></div><em>${mx?'최대':lk?'잠김':c+' 영혼'}</em></button>`}
function shopCard(){const t=SHOP_TIERS[shop],lv=SV.shops[t.key]||1,nx=lv<4?t.tiers[lv]:'',cost=lv<4?SHOP_COST[lv-1]:0;
 return `<div id="shopc" style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between;gap:8px"><div style="min-width:0"><b style="font-size:13px">${t.n} Lv.${lv}</b><div style="font-size:11px;color:#b8a58e">${t.tiers[lv-1]}</div></div>${lv<4?`<button class="ch it shc-b" data-shop="1" aria-label="${t.n} Lv.${lv+1} 증축 ${cost} 영혼" style="margin:0;padding:7px 10px;flex:0 0 auto;width:auto" ${SV.souls<cost?'disabled':''}><em>증축 Lv.${lv+1} · ${cost}</em></button>`:`<span style="font-size:11px;color:#d9b86c">최고 등급</span>`}</div>`}
function townUI(){ui();const n=$('info');n.hidden=false;
 const sh=SV.shops||{atk:1,def:1,skl:1,alc:1};
 if(townView==='hub'){
  const need=SV.hp<MH()||SV.stress>0,restOff=!need||SV.souls<REST;
  const restBtn=need?`<button class="ch it" data-r="1" aria-label="모닥불 휴식 ${REST} 영혼" style="margin-bottom:6px" ${restOff?'disabled':''}><div><b>모닥불 휴식</b><span>체력 전부 회복 · 공황수치 −15</span></div><em>${REST} 영혼</em></button>`:'';
  const pots=Object.keys(PT).map(k=>`<button class="pt" data-p="${k}" aria-label="${PT[k].n} 보충 ${PT[k].g} 영혼, ${PT[k].d()}" ${SV.pot[k]>=pmax()||SV.souls<PT[k].g?'disabled':''}>${potSvg(k)}<span>${k==='h'?'체력':k==='s'?'진정':'예지'}</span><b>${SV.pot[k]}/${pmax()}</b><i>${PT[k].g}</i></button>`).join('');
  n.innerHTML=`<div class="ulist hub" style="margin-top:2px">
   <button class="ch it" data-open="0" style="gap:9px;justify-content:flex-start"><img src="assets/sign_weapon.png" alt="" style="width:46px;height:auto;flex:0 0 auto;border-radius:3px"><div style="flex:1;min-width:0"><b>무기 상점 <small>Lv.${sh.atk}</small></b><span>${wNameOf(wIdx())} (Lv.${U().atk}/10)</span>${awkBadge(0)}</div><em style="flex:0 0 auto">입장 ›</em></button>
   <button class="ch it" data-open="1" style="gap:9px;justify-content:flex-start"><img src="assets/sign_armor.png" alt="" style="width:46px;height:auto;flex:0 0 auto;border-radius:3px"><div style="flex:1;min-width:0"><b>방어구 상점 <small>Lv.${sh.def}</small></b><span>${aNameOf(aIdx())} (Lv.${aLv()}/10)</span>${awkBadge(1)}</div><em style="flex:0 0 auto">입장 ›</em></button>
   <button class="ch it" data-open="2" style="gap:9px;justify-content:flex-start"><img src="assets/sign_skill.png" alt="" style="width:46px;height:auto;flex:0 0 auto;border-radius:3px"><div style="flex:1;min-width:0"><b>스킬 훈련소 <small>Lv.${sh.skl}</small></b><span>스킬 강화 · 출혈·처형·반격·함성</span>${awkBadge(2)}</div><em style="flex:0 0 auto">입장 ›</em></button>
   <button class="ch it" data-open="3" style="gap:9px;justify-content:flex-start"><img src="${SIGN_ALC_SRC}" alt="" style="width:46px;height:auto;flex:0 0 auto;border-radius:3px"><div style="flex:1;min-width:0"><b>연금술소 <small>Lv.${sh.alc}</small></b><span>물약 정제 · 체력 +${potHp()} · 한도 ${pmax()}개</span></div><em style="flex:0 0 auto">입장 ›</em></button>
  </div>
  <div id="tfoot" style="margin-top:6px">${restBtn}<div id="tpots">${pots}</div></div>
  <button class="go" id="out" style="width:100%;margin-top:8px;padding:12px">던전 떠나기 ›</button>`;
  $('out').onclick=()=>{audioInit();sfx.bell();toMap()};
  return updateTownSub()}
 const T=TABS[shop];
 const items=T.keys.map(upItem).join('');
 const gearBan=shop===0?`<div id="gearb"><span class="gk">무기</span><b>${wNameOf(wIdx())}</b><small>(Lv.${U().atk}/10)</small></div>`:shop===1?`<div id="gearb"><span class="gk">방어구</span><b>${aNameOf(aIdx())}</b><small>(Lv.${aLv()}/10)</small></div>`:'';
 n.innerHTML=`<div id="tabs"><button data-back="1" style="flex:0 0 auto;padding:8px 12px">← 광장</button>${TABS.map((t,i)=>`<button data-t="${i}" aria-pressed="${i===shop}">${t.n}</button>`).join('')}<button class="go" id="out">떠나기</button></div>
 ${shopCard()}
 ${awkBanner()}
 ${gearBan}
 <div class="ulist">${items}</div>`;
 $('out').onclick=()=>{audioInit();sfx.bell();toMap()}
 updateTownSub()}
function buyFx(k){sfx.soul();sfx.clang(.65);sparks(hero.x+18,-62,24);shake=calm?1:5;const tab=k.startsWith('alch')?1:k.startsWith('sk')?2:(k==='hp'||k==='def'||k==='mind')?1:0;heroSpr(tab===0?'knight_atk':tab===1?'knight_guard':'knight_exec');pose(hero,tab===0?'roar':tab===1?'guard':'exS',160);setTimeout(()=>{if(mode==='town'&&hero){heroSpr(null);pose(hero,'idle',300)}},760)}
$('info').addEventListener('click',async e=>{if(mode!=='town')return;const bk=e.target.closest('[data-back]'),op=e.target.closest('[data-open]'),t=e.target.closest('[data-t]'),b=e.target.closest('[data-u]'),r=e.target.closest('[data-r]'),p=e.target.closest('[data-p]'),shb=e.target.closest('[data-shop]'),awkb=e.target.closest('[data-awk]');audioInit();
 if(bk){townView='hub';awkJust=-1;sfx.click();return townUI()}
 if(op){return setShop(+op.dataset.open,true)}
 if(t)return setShop(+t.dataset.t,true);
 if(awkb&&!awkb.disabled){const i=+awkb.dataset.awk;if(!AWK_ON[i]())return;SV.awkLv=SV.awkLv||[0,0,0,0];while(SV.awkLv.length<5)SV.awkLv.push(0);const lv=SV.awkLv[i]|0,mxLv=AWK_MAX_OF[i],cost=awkCost(lv);if(lv>=mxLv||SV.souls<cost)return;SV.souls-=cost;SV.awkLv[i]=lv+1;const pct=i===3?awkExPct():awkPct(i);sfx.soul();sfx.horn();flashC='#ffd98a';flash=calm?0:.45;sparks(hero.x+18,-72,30);shake=calm?1:5;awkCall(hero.x+20,-185,`${AWK_NM[i]} 각성 ${pct}%`,'#ffe680',34,1300);log(`★ ${AWK_NM[i]} 각성 강화! 발동 확률 ${pct}% (+5%p)`);bars();save();return townUI()}
 if(shb&&!shb.disabled){const tt=SHOP_TIERS[shop],lv=SV.shops[tt.key]||1,cost=SHOP_COST[lv-1];if(lv>=4||SV.souls<cost)return;SV.souls-=cost;SV.shops[tt.key]=lv+1;sfx.soul();sfx.clang(.8);flashC='#d9a23c';flash=calm?0:1.4;sparks(hero.x,-68,26);shake=calm?1:4;txt(hero.x+10,-140,`${tt.short} Lv.${lv+1}`,'#ffe8a8',24,1300);log(`${tt.n}을(를) Lv.${lv+1} ${tt.tiers[lv]}(으)로 증축했다.`);save();return townUI()}
 if(p&&!p.disabled){const k=p.dataset.p,q=PT[k];if(SV.souls<q.g||SV.pot[k]>=pmax())return;SV.souls-=q.g;SV.pot[k]++;sfx.coin();log(`${q.n}을(를) 챙겼다. (${SV.pot[k]}/${pmax()})`);save();return townUI()}
 if(r&&!r.disabled){if(SV.souls<REST)return;SV.souls-=REST;SV.hp=MH();sfx.heal();flashC='#0a0406';flash=calm?0:3;await addStress(-15);log('모닥불 곁에서 몸을 녹였다. 체력이 가득 찼다.');save();return townUI()}
 if(!b||b.disabled)return;const k=b.dataset.u,u=UPD[k],l=SV.up[k];if(l>=u.max||SV.souls<u.cost[l]||l>=capOf(k))return;const ti0=knightTier(),wi0=wIdx(),ai0=aIdx(),aW0=awkW(),aA0=awkA(),aS0=awkS();SV.souls-=u.cost[l];SV.up[k]++;if(k==='hp')SV.hp+=12;syncGear();buyFx(k);const ti1=knightTier(),wi1=wIdx(),ai1=aIdx();
 txt(hero.x+16,-128,`${u.n.split(' ')[0]} Lv.${SV.up[k]}`,'#ffd98a',22,1150);
 const chg=wi1!==wi0?` · 무기가 변했다: ${wNameOf(wi1)}`:ai1!==ai0?` · 방어구가 변했다: ${aNameOf(ai1)}`:'';
 if(ti1>ti0){callout(hero.x,-200,TIERN[ti1],'#ffe8a8',32,1300);txt(hero.x,-156,'무장 진화!','#ffd98a',22,1300);hero.gl=1;flashC='#f2d68a';flash=calm?0:2.2;sparks(hero.x,-68,26);tw(hero,{sq:1.16},130,'o').then(()=>{if(hero&&mode==='town')tw(hero,{sq:1},240,'o')});setTimeout(()=>{if(hero&&mode==='town'){hero.gl=.85;sparks(hero.x,-68,18)}},760)}
 log(`${u.n} Lv.${SV.up[k]} — ${u.line(l)}`+chg+(ti1>ti0?` · 무장 진화! ${TIERN[ti1]}`:''));bars();save();const aNew=!aW0&&awkW()?0:!aA0&&awkA()?1:!aS0&&awkS()?2:-1;if(aNew>=0){awkJust=aNew;flashC='#ffd98a';flash=calm?0:.45;sfx.horn();sparks(hero.x+18,-72,34);awkCall(hero.x+20,-185,`${AWK_NM[aNew]} 각성!`,'#ffe680',36,1500);log(AWK_LOG[aNew])}townUI()});
// ===== 월드맵 =====
let sel=0;const LORE0=['교단이 이름을 지운 자들을 묻은 곳. 왕관을 쓴 망자가 아직 잠들지 못했다.','나무가 살을 먹는다는 숲.','파낼수록 붉은 물이 솟는 갱도.','종소리가 물 밑에서 들리는 항구.','모든 길이 끝나는 곳.','재만 내려앉은 종탑. 종지기가 아직 녹슨 종을 울리고 있다.','피가 마르지 않는 회랑. 부러진 검의 성기사가 길을 막고 있다.'];
const LORE=LORE0.map((t,i)=>LORE2[i]||t),locked=i=>!DG[i]||(!SV.cl[i]&&DG[i].need!==null&&!SV.cl[DG[i].need]);
function toMap(){mode='map';mapCv=null;run=null;hero=null;room=null;foes=[];parts=[];splats=[];texts=[];fx=[];foc=0;focus=[];busy=false;mood='map';cam={x:185,y:0,z:1};$('title').hidden=true;$('panel').hidden=false;$('top').hidden=false;$('pins').hidden=false;$('place').textContent='';$('sub').textContent='';log('');pins()}
function pins(){if(!locked(sel))setDun(sel);mapCv=null;$('pins').innerHTML=DUN.map((d,i)=>`<button data-i="${i}" class="${i===sel?'sel':''}">${d.n}</button>`).join('')+'<button data-i="t" aria-label="재의 마을로 가기"></button>';ui();const n=$('info');n.hidden=false;n.innerHTML=`<h2>${DUN[sel].n}</h2><p>${LORE[sel]}${locked(sel)?'':` ${ROOM.length}칸.${SV.cl[sel]?` 정복 ${SV.cl[sel]}번, 적이 ${Math.round((LV()-1)*100)}% 강해졌다.`:''}`}</p>${locked(sel)?`<button class="go" disabled style="opacity:.45">${DG[sel]?DUN[DG[sel].need].n+' 정복 후 열림':'아직 봉인됨'}</button>`:'<button class="go" id="ent">들어가기</button>'}`;if(!locked(sel))$('ent').onclick=()=>enterDun();pinsPos()}
function pinsPos(){const el=$('pins');if(!el||el.hidden)return;const ML=wmLayout(CW,CH),r=wmPinR(ML);el.querySelectorAll('button').forEach(b=>{const i=b.dataset.i;if(i==='t'){const q=wmPt(VIL_X,VIL_Y,ML);b.style.left=q[0]+'px';b.style.top=q[1]+'px';b.style.transform='translate(-50%,-50%)';b.style.width=b.style.height=(r*2+18)+'px'}else{const d=DUN[+i],q=wmPt(d.x,d.y,ML);b.style.left=q[0]+'px';b.style.top=(q[1]+r+3)+'px'}})}
$('pins').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.i==='t')return toTown();if(b){sel=+b.dataset.i;audioInit();sfx.click();pins()}};
function enterDun(r){setDun(r?r.dun||0:sel);if(!r&&dunId&&!SV['sawIn'+dunId])return tell('in'+dunId,()=>{SV['sawIn'+dunId]=true;save();enterDun()});audioInit();sfx.bell();mode='dun';$('title').hidden=true;$('panel').hidden=false;$('top').hidden=false;$('pins').hidden=true;run=r||{dun:dunId,bleed:0,hp:SV.hp,at:0,done:[],seen:[],buff:1,turns:0,layout:makeLayout()};if(!run.layout)run.layout=freshLayout();if(!Array.isArray(run.seen))run.seen=[];run.guard=0;run.cd=0;hero=actor('hero',72,1,1);cam={x:185,y:0,z:1};foes=[];bgx=0;roomX=0;room=roomAt(run.at);SV.run=run;save();enter();if(!r){log('문이 등 뒤에서 닫혔다.');banner(DUN[dunId].n)}}
cv.onpointerdown=e=>{if(mode==='story')return nextTale();if(mode==='town'){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-CW/2)/cur()+cam.x;setShop(SHOPX.map((q,i)=>[Math.abs(q-x),i]).sort((a,b)=>a[0]-b[0])[0][1],true);return}if(mode!=='dun'||busy||!foes.length)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left-CW/2)/cur()+cam.x;const f=alive().sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(f&&Math.abs(f.x-x)<60){target=f;sfx.click();log(`${FOE[f.k].n} · ${{atk:'공격 준비',hv:'강한 일격 준비!',st:'정신 공격 준비',fuse:'심지에 불을 붙이려 한다',bomb:'곧 터진다! 먼저 죽이면 옆의 적이 휩쓸린다',chg:'힘을 모으려 한다'}[f.it?.k]||''}`);ui()}};
// ===== 세이브 슬롯 모달 =====
let modalCtx='title',smConfirm=null,smMsgT='';
function refreshTitle(){const el=$('start');if(!el)return;const has=!!rawSlot(activeSlot)||!!SV.sawPro;el.textContent=has?(SV.run?'이어하기':'계속하기'):'출격 시작';const re=$('re');if(re)re.hidden=!SV.sawPro}
function launchFromTitle(){audioInit();sfx.bell();$('title').hidden=true;$('panel').hidden=false;$('top').hidden=false;const go=()=>{SV.run?enterDun(SV.run):toTown()};SV.sawPro?go():tell('pro',()=>{SV.sawPro=true;save();go()})}
function resetRuntime(){waits=[];TW_=[];foes=[];texts=[];fx=[];parts=[];splats=[];foc=0;focus=[];busy=false;stop=0;impact=0;shake=0;tale=null;cast=[];afterTale=null;camZ=1;critVig=0;hstop=0;}
function slotCard(s){const d=slotData(s),act=s===activeSlot,emp=!d;let sl='';
 if(d){const sv=d.sv,up=sv.up,dc=Object.values(sv.cl||{}).filter(v=>v>0).length;
  const wa=Math.min(9,Math.max(0,up.atk|0)),aa=Math.min(9,Math.max(0,Math.round(((Math.min(10,up.def|0)/8)+(Math.min(10,up.hp|0)/10))*5)));
  sl=`<div class="sl"><span>플레이 <b>${fmtPlay(sv.playSec)}</b></span><span>영혼 <b>${sv.souls}</b></span><span>단련 <b>공 ${up.atk+up.crit+up.pierce} · 방 ${up.hp+up.def+up.mind} · 스 ${up.sk0+up.sk1+up.sk2+up.sk3}</b></span><span style='grid-column:1/-1'>정복 <b>${dc}곳</b> · 무기 <b>${wNameOf(wa)}</b></span><span style='grid-column:1/-1'>방어구 <b>${aNameOf(aa)}</b></span><span>마지막 저장 <b>${fmtDate(d.raw.savedAt)}</b></span><span style='grid-column:1/-1'>건물 <b>대장간 Lv.${sv.shops.atk} · 수호단 Lv.${sv.shops.def} · 전술소 Lv.${sv.shops.skl} · 연금술소 Lv.${sv.shops.alc}</b></span></div>`}
 else sl=`<div class="sl"><span>비어 있음</span></div>`;
 const cf=smConfirm&&smConfirm.slot===s?smConfirm.act:null,cbtn=(a,label,cls)=>`<button class="${cls||''}" data-a="${a}" data-s="${s}">${label}</button>`;let sb='';
 if(cf){sb=`<span style="align-self:center;font-size:13px;color:#f0a69c">${cf==='del'?'정말 삭제할까요? 되돌릴 수 없습니다.':cf==='new'?'정말 새로 시작할까요? 이 슬롯을 덮어씁니다.':'이 슬롯을 덮어쓸까요?'}</span>`+cbtn(cf,cf==='del'?'삭제':cf==='new'?'새로 시작':'덮어쓰기','dan')+cbtn('cancel','취소');}
 else if(modalCtx==='title'){if(emp)sb=cbtn('new','이 슬롯에서 새로 시작','pri');else sb=cbtn('load','이어하기','pri')+cbtn('new','새로 시작')+cbtn('del','삭제','dan');}
 else{if(act)sb=cbtn('save','현재 슬롯에 저장','pri');else sb=cbtn('save','이 슬롯에 저장');if(!emp)sb+=cbtn('load','불러오기')+cbtn('new','새로 시작')+cbtn('del','삭제','dan');}
 return `<div class="slot ${act&&!emp?'on':''}"><div class="sh"><b>슬롯 ${s}</b>${act&&!emp?'<span class="tag on">사용 중</span>':''}${emp?'<span class="tag e">비어 있음</span>':''}</div>${sl}<div class="sb">${sb}</div></div>`}
function renderSlots(){$('smHint').textContent=modalCtx==='title'?'이어서 할 슬롯을 고르거나 새로 시작하세요.':'지금 플레이 중인 세이브를 저장하거나 다른 슬롯을 불러옵니다.';$('smList').innerHTML=slotCard(1)+slotCard(2);$('smMsg').textContent=smMsgT;}
function openSlots(ctx){modalCtx=ctx;smConfirm=null;smMsgT='';$('slotModal').hidden=false;renderSlots()}
function closeSlots(){$('slotModal').hidden=true;smConfirm=null;refreshTitle();if(mode==='town')updateTownSub()}
function deleteSlot(s){try{localStorage.removeItem(slotKey(s))}catch(e){}smConfirm=null;smMsgT=`슬롯 ${s}을(를) 삭제했다.`;sfx.hit(.6);if(modalCtx==='title'&&s===activeSlot){SV=normSave(null,true);syncGear()}renderSlots();refreshTitle();if(mode==='town')updateTownSub()}
function loadSlot(s){if(!slotData(s))return;activeSlot=s;SV=normSave(rawSlot(s),false);syncGear();resetRuntime();save();smConfirm=null;smMsgT='';
 if(modalCtx==='title'){closeSlots();launchFromTitle();return}
 closeSlots();$('tale').hidden=true;$('panel').classList.remove('st');$('title').hidden=true;$('top').hidden=false;$('pins').hidden=true;if(SV.run){enterDun(SV.run)}else{toTown()}ui();log(`슬롯 ${s}을(를) 불러왔다.`)}
function newGameInSlot(s){activeSlot=s;SV=normSave(null,true);syncGear();resetRuntime();save();smConfirm=null;smMsgT='';
 if(modalCtx==='title'){closeSlots();launchFromTitle();return}
 closeSlots();$('tale').hidden=true;$('panel').classList.remove('st');$('title').hidden=true;$('top').hidden=false;$('pins').hidden=true;toTown();log('새로운 여정을 시작했다.')}
$('smList').addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a,s=+b.dataset.s;audioInit();sfx.click();smMsgT='';
 if(a==='cancel'){smConfirm=null;return renderSlots()}
 if(a==='del'){if(!smConfirm){smConfirm={slot:s,act:'del'};return renderSlots()}return deleteSlot(s)}
 if(a==='new'){if(slotData(s)&&!smConfirm){smConfirm={slot:s,act:'new'};return renderSlots()}return newGameInSlot(s)}
 if(a==='save'){if(slotData(s)&&!smConfirm){smConfirm={slot:s,act:'save'};return renderSlots()}smConfirm=null;activeSlot=s;save();smMsgT=`슬롯 ${s}에 저장했다.`;sfx.soul();renderSlots();if(mode==='town')updateTownSub();return}
 if(a==='load')return loadSlot(s)});
$('smClose').onclick=()=>closeSlots();$('slotModal').addEventListener('click',e=>{if(e.target.id==='slotModal')closeSlots()});
// ===== 플레이 시간 =====
let lastTick=Date.now(),ptAcc=0;
function tickPlay(){const now=Date.now();if(document.hidden||mode==='title'){lastTick=now;return}const dt=Math.min(5000,Math.max(0,now-lastTick));lastTick=now;if(!(dt>0))return;SV.playSec=(SV.playSec||0)+dt/1000;ptAcc+=dt;if(mode==='town')updateTownSub();if(ptAcc>=15000){ptAcc=0;save()}}
setInterval(tickPlay,1000);
$('svb').onclick=()=>{audioInit();sfx.click();openSlots(mode==='title'?'title':'game')};
$('slotsBtn').onclick=()=>{audioInit();sfx.click();openSlots('title')};
const sndUI=()=>$('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#e2d6bd" stroke-width="2.2"><path d="M3 9v6h4l6 5V4L7 9z" fill="#e2d6bd"/>${muted?'<path d="M16 9l6 6m0-6-6 6"/>':'<path d="M16 8q4 4 0 8m3-11q6 7 0 14"/>'}</svg>`;
$('snd').onclick=()=>{muted=!muted;audioInit();if(MG)MG.gain.value=muted?0:1;sndUI()};sndUI();
$('start').onclick=()=>{audioInit();sfx.bell();launchFromTitle()};$('re').onclick=()=>{audioInit();tell('pro',()=>location.reload())};
refreshTitle();
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume();if(document.hidden){if(mode!=='title')save()}else{lastTick=Date.now()}});
window.addEventListener('pagehide',()=>{if(mode!=='title')save()});
hero=actor('hero',185,1,1);hero.p={...POSE.guard};cam={x:192,y:0,z:1.05};resize();requestAnimationFrame(frame);
