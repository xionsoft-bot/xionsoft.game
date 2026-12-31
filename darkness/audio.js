// 소리: 코드 합성 + 실제 녹음 Mixkit MP3 효과음 (hit_punch.mp3, shield_metal.mp3)
let AC=null,MG,FX,MU,RV,muted=false,mood='',nextT=0,step=0,NB,WS;
const SFX_BUF={};
// ── 배경음 4트랙: story(타이틀·스토리·엔딩 .38) / town(마을·지도 .34) / dungeon(던전 .44·전투 .30) / boss(보스 .40) — 크로스페이드 ──
const BGM_TRACKS={story:'assets/bgm_story.mp3',town:'assets/bgm_town.mp3',dungeon:'assets/bgm_dungeon.mp3',boss:'assets/bgm_boss.mp3'};
const BGM_BOSS_KEYS={king:1,bearer:1,admiral:1,treant:1,archbishop:1};
const BGM_EL={};
function bgmTarget(){
 if(muted)return '';
 if(mood==='boss')return 'boss';
 if(mood==='dungeon'||mood==='battle'){
  try{if(typeof foes!=='undefined'&&foes&&foes.some(f=>f&&!f.dead&&BGM_BOSS_KEYS[f.k]))return 'boss'}catch(e){}
  return 'dungeon';
 }
 try{
  if(typeof mode!=='undefined'){
   if(mode==='title'||mode==='story')return 'story'; // 타이틀·스토리 컷신·엔딩 컷신
   if(mode==='town'||mode==='map')return 'town';     // 마을·월드맵
   if(mode==='dun')return 'story';                   // 엔딩/정복 패널(mood=='') 또는 스토리 중
  }
 }catch(e){}
 return 'town';
}
function syncBgm(){
 try{
  const tgt=bgmTarget();
  for(const k in BGM_TRACKS){
   let a=BGM_EL[k];
   if(!a){if(k!==tgt)continue;a=BGM_EL[k]=new Audio(BGM_TRACKS[k]);a.loop=true;a.preload='auto';a.volume=0}
   const want=k===tgt,tv=k==='story'?.38:k==='town'?.34:k==='dungeon'?(mood==='dungeon'?.44:.30):.40;
   if(want){
    if(a.paused){a.volume=0;a.play().catch(()=>{})}
    if(a.volume<tv)a.volume=Math.min(tv,a.volume+.05);
    else if(a.volume>tv)a.volume=Math.max(tv,a.volume-.03);
   }else if(!a.paused){
    a.volume=Math.max(0,a.volume-.055);
    if(a.volume<=.001){a.pause()}
   }
  }
 }catch(e){}
}
function b64ToBuf(b64){const bin=atob(b64),len=bin.length,u=new Uint8Array(len);for(let i=0;i<len;i++)u[i]=bin.charCodeAt(i);return u.buffer}
// 모든 효과음 MP3 6종은 sfx_data.js 에 base64 인라인 — 네트워크 fetch 없음.
function loadSfxMp3(k){if(!AC||SFX_BUF[k])return;SFX_BUF[k]='loading';
 if(typeof SFX_B64!=='undefined'&&SFX_B64[k]){
  try{const ab=b64ToBuf(SFX_B64[k]);AC.decodeAudioData(ab).then(buf=>{SFX_BUF[k]=buf}).catch(()=>{SFX_BUF[k]=null});return}catch(e){}}
 SFX_BUF[k]=null}
function playSfxBuf(k,vol=1,rate=1,delay=0,off=0){const b=SFX_BUF[k];if(!AC||!b||b==='loading')return false;
 const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate;
 g.gain.value=vol;s.connect(g);g.connect(FX);s.start(AC.currentTime+delay,Math.max(0,Math.min(off,(b.duration||0)-.05)));return true}
function audioInit(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const cp=AC.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;cp.attack.value=.002;cp.connect(AC.destination);MG=AC.createGain();MG.gain.value=muted?0:1;MG.connect(cp);FX=AC.createGain();FX.gain.value=.95;MU=AC.createGain();MU.gain.value=.55;MU.connect(MG);
 const n=AC.sampleRate*2.4,ir=AC.createBuffer(2,n,AC.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}
 RV=AC.createConvolver();RV.buffer=ir;const rg=AC.createGain();rg.gain.value=.34;RV.connect(rg);rg.connect(MG);
 NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 WS=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/512-1;WS[i]=Math.tanh(x*4.5)}
 // FX 버스: 소프트 새추레이션(펀치·고밀도) — 뮤직 버스는 그대로
 const w2=new Float32Array(2048),t16=Math.tanh(1.6);for(let i=0;i<2048;i++){const x=i/1024-1;w2[i]=Math.tanh(x*1.6)/t16}
 const fsh=AC.createWaveShaper();fsh.curve=w2;fsh.oversample='2x';FX.connect(fsh);fsh.connect(MG);
 for(const k of ['punch','metal','horn','howl','boom','soul','el_slash1','el_slash2','el_slash3','el_slash4','el_howl'])loadSfxMp3(k);
 // 지하의 저음
 for(const f of[55,55.4,82.3]){const o=AC.createOscillator(),g=AC.createGain(),l=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;l.type='lowpass';l.frequency.value=230;g.gain.value=.09;o.connect(l);l.connect(g);g.connect(MU);o.start()}
 nextT=AC.currentTime+.1;setInterval(music,60);AC.resume()}
function env(g,t,a,p,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function osc(ty,f0,f1,d,v,t=0,o={}){if(!AC)return;t+=AC.currentTime;const s=AC.createOscillator(),g=AC.createGain();s.type=ty;s.frequency.setValueAtTime(f0,t);if(f1!==f0)s.frequency.exponentialRampToValueAtTime(Math.max(1,f1),t+(o.sweep||d));env(g,t,o.a||.002,v,d);let n=s;
 if(o.hp){const l=AC.createBiquadFilter();l.type='highpass';l.frequency.value=o.hp;l.Q.value=o.hq||.7;n.connect(l);n=l}
 if(o.lp){const l=AC.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(o.lp,t);l.Q.value=o.lq||.7;if(o.lp1)l.frequency.exponentialRampToValueAtTime(Math.max(20,o.lp1),t+d);n.connect(l);n=l}
 if(o.bp){const l=AC.createBiquadFilter();l.type='bandpass';l.frequency.value=o.bp;l.Q.value=o.bq||2;n.connect(l);n=l}
 if(o.dist){const w=AC.createWaveShaper();w.curve=WS;w.oversample='2x';n.connect(w);n=w}
 n.connect(g);let x=g;if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=o.pan;x.connect(p);x=p}
 if(o.rv)x.connect(RV);x.connect(o.to||FX);s.start(t);s.stop(t+d+.14)}
function noi(ty,f0,f1,d,v,t=0,o={}){if(!AC)return;t+=AC.currentTime;const s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter();s.buffer=NB;s.loop=true;b.type=ty;b.Q.value=o.q||.8;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);env(g,t,o.a||.002,v,d);s.connect(b);b.connect(g);let x=g;if(o.pan&&AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=o.pan;x.connect(p);x=p}if(o.rv)x.connect(RV);x.connect(o.to||FX);s.start(t,Math.random());s.stop(t+d+.14)}
// ── ElevenLabs 내장 효과음(el_slash1~4, el_howl) ──
// 무기 단계(0..10)별 기사 타격음: [키, 재생속도(낮을수록 묵직), 게인] — 올라갈수록 다른 파일 + 더 낮은 피치 + 더 큰 음량
const WVOICE=[
 ['el_slash2',1.14,.86], // 0 나무 막대
 ['el_slash2',1.10,.90], // 1 붕대 목검
 ['el_slash4',1.06,.96], // 2 청동 단검
 ['el_slash4',1.02,.98], // 3 청동 장검
 ['el_slash3',.99,1.02], // 4 무쇠 철검
 ['el_slash3',.97,1.05], // 5 단조 철검
 ['el_slash3',.94,1.08], // 6 강철 장검
 ['el_slash1',.91,1.14], // 7 정련 강철검
 ['el_slash1',.88,1.18], // 8 흑철 대검
 ['el_slash1',.86,1.22], // 9 심연의 처형 대검
 ['el_slash1',.83,1.25]  // 10 심연 최종(Lv.10)
];
// 파일별 앞머리 무음 보정(초) — 피크가 적중 순간(휘두름 80ms 후)에 오도록
const EL_OFF={el_slash1:.05,el_slash2:.045,el_slash3:0,el_slash4:.015};
let WEAPON_LV=0;
function weaponLv(){try{if(typeof SV!=='undefined'&&SV&&SV.up)return Math.max(0,Math.min(10,SV.up.atk|0))}catch(e){}return WEAPON_LV}
function weaponVoice(lv){return WVOICE[Math.max(0,Math.min(10,lv|0))]||WVOICE[0]}
// 적 분류: 무기 있는 적(17종) — 강철 병기 타격음 [el_slash 키, 재생속도]
const FOE_ARMED={skel:['el_slash4',1.10],cult:['el_slash2',1.06],keeper:['el_slash3',.97],king:['el_slash1',.88],miner:['el_slash4',1.05],sapper:['el_slash2',1.00],warden:['el_slash3',.95],bearer:['el_slash1',.86],drowned:['el_slash4',1.04],angler:['el_slash2',1.05],barnacle:['el_slash3',.94],admiral:['el_slash1',.85],hag:['el_slash2',.98],ashguard:['el_slash3',1.00],zealot:['el_slash2',1.02],inquisitor:['el_slash1',.90],archbishop:['el_slash1',.89],d5a:['el_slash3',.99],boss5:['el_slash1',.90],d6a:['el_slash2',1.03],d6b:['el_slash3',.96],boss6:['el_slash1',.88]};
// 무기 없는 적(8종) — 둔탁한 육체 타격음 [punch 저피치 속도] (금속음 없음)
const FOE_UNARMED={ghoul:['punch',.86],slime:['punch',.80],siren:['punch',.92],hollow:['punch',.82],spore:['punch',.90],hound:['punch',.95],treant:['punch',.72],bloodpriest:['punch',.88]};
const sfx={
 // 칼바람: 날카로운 강철 공기 가름 (퉁퉁거리는 저음 제거)
 swing(h=1){const p=(Math.random()-.5)*.5;
  noi('bandpass',1300*h,6800*h,.085,.62*h,0,{q:3.4,a:.018,pan:p});
  noi('highpass',2600*h,6400*h,.11,.42*h,.015,{q:.8,a:.012,pan:-p});
  noi('bandpass',5400*h,1200*h,.14,.46*h,.045,{q:2.2,a:.008,pan:-p});
  osc('triangle',4200*h,2850*h,.095,.055,0,{rv:1,pan:-p*.6})},
 // 무기 단계 설정(게임 syncGear에서 호출; SV가 있으면 weaponLv()가 SV.up.atk를 직접 읽는다)
 setWeaponLv(lv){WEAPON_LV=Math.max(0,Math.min(10,lv|0))},
 // 적의 휘두름: 무기 있는 적은 강철 병기 소리(el_slash), 무기 없는 적은 둔탁한 바람 소리
 eSwing(k,b=.85){
  const av=FOE_ARMED[k];
  if(av){if(playSfxBuf(av[0],Math.min(1.1,b*1.05),av[1]*(.985+Math.random()*.03),0,EL_OFF[av[0]]||0))return;sfx.swing(b);return}
  noi('bandpass',560,1700,.12,.5*b,0,{q:1.9,a:.02});
  noi('bandpass',1900,620,.13,.3*b,.025,{q:1.5,a:.012});
 },
 // 강철이 살을 가르는 순간: 무기 단계별 ElevenLabs 강철 타격음 + 날카로운 칼날 여운
 slice(p=1){
  const wv=weaponVoice(weaponLv()),wr=wv[1]*(.985+Math.random()*.03);
  if(playSfxBuf(wv[0],Math.min(1.5,wv[2]*p),wr,0,EL_OFF[wv[0]]||0)){
   noi('highpass',5600,9000,.05,.5*p,0,{q:.7,a:.002});
   osc('triangle',3680*wr,2750*wr,.15,.06*p,.004,{rv:1,sweep:.1});
   return}
  if(playSfxBuf('punch',Math.min(1.45,1.15*p),.96+Math.random()*.12)){
   noi('highpass',5600,9000,.05,.55*p,0,{q:.7,a:.002});
   osc('triangle',3680,2750,.15,.06*p,.004,{rv:1,sweep:.1});
   return}
  noi('highpass',5200,8800,.065,1.05*p,0,{q:.7,a:.002});
  noi('bandpass',3400,1350,.095,.95*p,.003,{q:1.9,a:.003});
  noi('bandpass',1650,780,.13,.62*p,.016,{q:1.5,a:.006});
  for(let i=0;i<6;i++)noi('bandpass',2200+Math.random()*3600,900,.026,.48*p,.012+i*.014,{q:4.5,pan:(Math.random()-.5)*.7});
  osc('triangle',3680,2750,.18,.085*p,.004,{rv:1,sweep:.12});
  osc('sine',195,95,.085,.38*p,.005,{sweep:.06})},
 // 타격: 실제 묵직한 강타 임팩트 MP3 (치명타/강타 시 피치 다운 + 볼륨 부스트)
 hit(p=1,ek=null){const pk=Math.min(1.6,p);
  if(ek==='@p'){ // 기사(플레이어) 타격: 무기 단계가 오를수록 피치가 낮아지고 묵직해진다
   const wl=weaponLv(),hr=Math.max(.78,1.04-wl*.022);
   if(playSfxBuf('punch',Math.min(1.7,1.25*pk),p>1?hr-.1:hr)){
    if(p>1)playSfxBuf('metal',.48,hr*.9,.015);
    if(wl>=7)playSfxBuf('metal',Math.min(.55,.30+wl*.02),hr*.85,.02);
    if(wl>=4)osc('sine',Math.max(48,118-wl*5),36,.13,.35*pk,0,{sweep:.07});
    return}
  }
  if(ek){ // 적의 공격: 무기 유무로 타격음 분기
   const av=FOE_ARMED[ek];
   if(av){ // 무기 있는 적 — 강철 병기 타격: 금속 강타음 + 묵직한 저역
    const okM=playSfxBuf('metal',Math.min(1.5,.92*pk),av[1]*(.96+Math.random()*.08));
    const okP=playSfxBuf('punch',Math.min(1.45,.82*pk),.86);
    if(okM||okP){
     osc('sine',Math.max(44,112*av[1]),38,.16,.5*pk,0,{sweep:.08,rv:1});
     noi('highpass',3600,7200,.06,.45*pk,0,{q:.7,a:.002});
     if(pk>1.2)playSfxBuf('punch',.9*pk,.66,.055);
     return}
   }else{ // 무기 없는 적 — 둔탁한 육체 타격: 저피치 펀치 + 저역 둔음 (쇠소리 없음)
    const uv=FOE_UNARMED[ek]||['punch',.88],ur=uv[1]*(.97+Math.random()*.05);
    if(playSfxBuf('punch',Math.min(1.55,1.15*pk),ur)){
     osc('sine',Math.max(44,96*ur),32,.15,.55*pk,0,{sweep:.08,rv:1});
     noi('lowpass',520,140,.12,.5*pk,0,{q:.7,a:.006});
     if(pk>1.2)playSfxBuf('punch',.85*pk,ur*.8,.05);
     return}
   }
  }
  if(playSfxBuf('punch',Math.min(1.7,1.25*pk),p>1?.84:(.95+Math.random()*.12))){
   if(p>1){playSfxBuf('metal',.48,.78,.015)}
   return}
  const pan=(Math.random()-.5)*.3;
  noi('highpass',4600,7200,.055,1.1*pk,0,{q:.7,a:.002,rv:1});
  noi('bandpass',2800,950,.11,1.05*pk,.004,{q:1.7,pan:-pan,rv:1});
  noi('bandpass',980,380,.14,.72*pk,.012,{q:1.3,a:.005});
  osc('triangle',2900,1850,.11,.09*pk,0,{rv:1,pan});
  osc('sine',160,68,.11,.55*pk,0,{sweep:.07});
  for(let i=0;i<6;i++)noi('bandpass',1700+Math.random()*3400,750,.028,.55*pk,.018+i*.016,{q:4.2,pan:(Math.random()-.5)*.8});
  if(p>1){noi('highpass',3600,6200,.14,.95,.01,{rv:1});noi('bandpass',1600,520,.26,.75,.025,{q:1.5,rv:1});osc('triangle',3320,2100,.24,.11,.01,{rv:1})}},
 // 살점: 젖은 찢김 + 날카로운 파열
 flesh(){noi('highpass',3400,5600,.05,.65,0,{a:.002});noi('bandpass',2100,680,.13,.9,0,{a:.004,q:1.5});noi('bandpass',950,2400,.11,.55,.045,{q:2.8})},
 bones(){for(let i=0;i<8;i++)osc('triangle',850+Math.random()*1700,480,.055,.32,.025+i*.03*(1+Math.random()),{rv:1,pan:(Math.random()-.5)*.6});noi('highpass',2600,4200,.04,.35,.02,{q:.6})},
 // 철제 방패로 강철을 막는 소리: 실제 대검·금속 강타 MP3 + 얇은 쇠 여운
 clang(v=1){
  if(playSfxBuf('metal',Math.min(1.6,1.25*v),.96+Math.random()*.1)){return}
  const base=268+Math.random()*46;
  noi('highpass',5600,3600,.045,1.1*v,0,{q:.6});
  noi('bandpass',2500,1500,.07,.75*v,.003,{q:7});
  for(const[k,a,d]of[[1,1,1.0],[2.31,.72,.78],[3.86,.55,.56],[5.72,.4,.4],[8.24,.28,.27],[11.4,.18,.17]])osc('triangle',base*k*(1+(Math.random()-.5)*.01),base*k*.992,d,.23*a*v,0,{rv:1,sweep:d*.85,pan:(k>3?(Math.random()-.5)*.5:0)});
  osc('sawtooth',base*.5,base*.28,.32,.4*v,0,{dist:1,lp:2400,rv:1});
  osc('sine',165,52,.24,.95*v,0,{sweep:.1});
  noi('bandpass',3200,2500,.42,.14*v,.025,{q:10,rv:1,a:.03})},
 // 처형: 실제 대검·금속 강타 + 묵직한 강타 임팩트 더블 레이어
 exec(v=1){
  const wv=weaponVoice(weaponLv()),wr=Math.max(.74,wv[1]-.07);
  const ok0=playSfxBuf('el_slash1',Math.min(1.55,wv[2]*v),wr,0,.02),ok1=playSfxBuf('punch',1.55*v,.78,0),ok2=playSfxBuf('metal',1.2*v,.86,.03);
  if(ok0||ok1||ok2){
   noi('highpass',4200,9200,.14,.85*v,0,{q:.8,a:.004,rv:1});
   osc('sine',Math.max(34,120*wr),40,.3,.85*v,.01,{sweep:.14,rv:1});
   if(ok0)playSfxBuf('el_slash1',.75*v,Math.max(.7,wr-.15),.09,.02);
   if(ok1)playSfxBuf('punch',.95*v,.66,.08);
   return}
  noi('highpass',4200,9200,.16,1.2*v,0,{q:.8,a:.004,rv:1});
  noi('bandpass',3800,820,.26,1.25*v,.01,{q:1.4,rv:1});
  noi('bandpass',1900,540,.32,.85*v,.04,{q:1.2,rv:1});
  noi('bandpass',2600,6800,.18,.7*v,.06,{q:3.2,a:.01,rv:1});
  for(let i=0;i<9;i++)noi('bandpass',1500+Math.random()*3600,620,.04,.55*v,.03+i*.035,{q:3.8,rv:1,pan:(Math.random()-.5)*.8});
  for(let i=0;i<6;i++)osc('triangle',950+Math.random()*1900,480,.05,.32*v,.07+i*.04,{rv:1,pan:(Math.random()-.5)*.7});
  sfx.clang(.45);
  osc('triangle',3280,2450,.52,.11*v,.01,{rv:1,sweep:.45});
  osc('sine',135,55,.22,.62*v,.01,{sweep:.14,rv:1})},
 // 반격 태세: 방패를 단단히 세우는 둔탁한 철 + 낮은 울림
 guard(){sfx.clang(.85);osc('sine',92,44,.45,.95,0,{sweep:.2,rv:1});noi('lowpass',600,130,.3,.6,.01);osc('triangle',147,146,.9,.32,.07,{rv:1,dist:1,lp:900});osc('triangle',221,220,.8,.22,.15,{rv:1})},
 // 전장의 함성: 실제 전장의 뿔나팔 MP3 + 숨결 레이어(합성 폴백 유지)
 horn(){const ok=playSfxBuf('horn',1.0,1);
  if(ok){noi('bandpass',520,880,.7,.22,0,{q:1.4,a:.12,rv:1});osc('triangle',440,440,1.1,.12,.4,{rv:1,a:.05});return true}
  osc('sawtooth',70,98,.95,.55,0,{dist:1,bp:420,bq:1.4,a:.14,rv:1,lp:2400});
  osc('sawtooth',140,196,.8,.22,.06,{lp:1800,a:.16,rv:1,sweep:.3,pan:.2});
  noi('bandpass',520,980,.75,.5,0,{q:1.4,a:.16,rv:1,pan:.1});
  for(const[i,f]of[293,440,587].entries())osc('triangle',f,f,1.3,.16,.42+i*.08,{rv:1,a:.05});return false},
 // 적의 공포 울음(도발!!/스트레스 공격): 실제 괴물 비명 MP3 + 심저음
 howl(){if(playSfxBuf('el_howl',1.0,1)){osc('sine',92,40,.5,.5,0,{sweep:.3});return true}
  if(playSfxBuf('howl',1.0,.97)){osc('sine',92,40,.5,.5,0,{sweep:.3});return true}
  osc('sawtooth',1150,380,.95,.24,0,{rv:1,a:.05,lp:3800,dist:1});osc('sawtooth',1223,331,.95,.2,0,{rv:1,a:.07,lp:3600});noi('bandpass',2600,900,.9,.38,0,{q:3,a:.05,rv:1});osc('sine',90,40,.5,.6,0,{sweep:.3});return false},
 // 전장의 함성: 거친 뿔나팔 스웰 + 숨결/울부짖음
 roar(){
  osc('sawtooth',70,98,.95,.55,0,{dist:1,bp:420,bq:1.4,a:.14,rv:1,lp:2400});
  osc('sawtooth',70,98,.95,.3,0,{lp:1200,a:.18,rv:1,sweep:.35});
  osc('sawtooth',140,196,.8,.22,.06,{lp:1800,a:.16,rv:1,sweep:.3,pan:.2});
  osc('sawtooth',62,84,1.0,.32,0,{lp:700,a:.2,rv:1,pan:-.2});
  noi('bandpass',520,980,.75,.5,0,{q:1.4,a:.16,rv:1,pan:.1});
  noi('bandpass',1500,900,.5,.22,.06,{q:2.2,a:.2,rv:1,pan:-.15});
  for(const[i,f]of[293,440,587].entries())osc('triangle',f,f,1.3,.16,.42+i*.08,{rv:1,a:.05})},
 shriek(){osc('sawtooth',1150,380,.95,.24,0,{rv:1,a:.05,lp:3800,dist:1});osc('sawtooth',1223,331,.95,.2,0,{rv:1,a:.07,lp:3600});noi('bandpass',2600,900,.9,.38,0,{q:3,a:.05,rv:1});osc('sine',90,40,.5,.6,0,{sweep:.3})},
 growl(){osc('sawtooth',88,48,.55,.6,0,{dist:1,lp:620,a:.05,rv:1,pan:-.1});osc('sawtooth',132,52,.5,.3,.02,{dist:1,lp:700,a:.04,rv:1,pan:.15});noi('bandpass',420,200,.48,.45,0,{q:2,a:.04})},
 stepf(){noi('lowpass',750,150,.08,.42,0,{rv:1});osc('sine',118,56,.08,.4);noi('highpass',5200,4000,.03,.07,.02)},
 bell(){for(const[k,a]of[[1,1],[2.01,.5],[2.76,.5],[5.4,.2]])osc('sine',146*k,146*k,3/k**.5,.4*a,0,{rv:1})},
 heart(){osc('sine',118,40,.18,1.25,0,{dist:1,lp:400});osc('sine',103,36,.22,1.05,.26,{dist:1,lp:400})},
 heal(){[293,349,440,587].forEach((f,i)=>osc('triangle',f,f,.7,.2,i*.09,{rv:1,a:.02}))},
 boom(){if(playSfxBuf('boom',1.25,.95)){osc('sine',120,26,.8,.8,0,{sweep:.3,rv:1});noi('lowpass',4000,200,.5,.5,.02,{rv:1});return}
  osc('sine',150,22,1.15,1.6,0,{sweep:.35,rv:1});osc('sawtooth',110,28,.65,.85,0,{dist:1,lp:900,rv:1});noi('lowpass',7000,80,1.15,1.55,0,{rv:1});noi('bandpass',1800,300,.35,1,.02,{q:.7});for(let i=0;i<10;i++)noi('bandpass',500+Math.random()*1500,300,.06,.5,.2+i*.07*Math.random()*2,{q:3,rv:1,pan:(Math.random()-.5)*.8})},
 fuse(){noi('highpass',5200,7800,.8,.35,0,{a:.05});for(let i=0;i<9;i++)noi('bandpass',3500+Math.random()*3000,2500,.03,.35,i*.08,{q:3})},
 coin(){for(const[i,f]of[1850,2480,2090].entries())osc('triangle',f,f*.98,.22,.24,i*.06,{rv:1,pan:(i-1)*.2});noi('highpass',6000,4000,.03,.3,0,{q:.6})},
 // 영혼: 공중에 떠오르는 유리 같은 화음
 soul(){if(playSfxBuf('soul',.95,1))return;
  for(const[i,f]of[880,1174.7,1318.5].entries())osc('sine',f,f*1.02,.55,.15,i*.035,{rv:1,a:.008,pan:(i-1)*.22});osc('triangle',1760,2349,.35,.09,.02,{rv:1});noi('bandpass',5200,7200,.3,.08,.02,{q:2,rv:1})},
 drink(){for(let i=0;i<4;i++){osc('sine',250+i*48,470+i*40,.1,.5,i*.11,{sweep:.08});noi('bandpass',420+i*80,260,.07,.3,i*.11,{q:1.6})}[440,587].forEach((f,i)=>osc('triangle',f,f,.6,.16,.45+i*.09,{rv:1}))},
 click(){osc('triangle',340,180,.05,.3)},
 charge(){osc('sawtooth',55,220,.9,.4,0,{dist:1,lp:800,a:.3,rv:1});noi('bandpass',200,1800,.9,.38,0,{a:.5,q:2})},
 win(){[146,220,293,349,440].forEach((f,i)=>{osc('sawtooth',f,f,1.9-i*.1,.15,i*.16,{lp:1300,a:.05,rv:1});osc('triangle',f*2,f*2,1.6,.1,i*.16,{rv:1})})},
 lose(){[220,207,174,146].forEach((f,i)=>osc('sawtooth',f,f*.97,1.4,.24,i*.42,{lp:800,a:.06,rv:1}));sfx.bell()}
};
const OST=[73.4,73.4,87.3,73.4,110,73.4,103.8,98],BELL=[293.7,349.2,277.2,440,293.7,233.1];
function music(){syncBgm();if(!AC||AC.state!=='running')return;if(nextT<AC.currentTime-.5)nextT=AC.currentTime;const B=mood==='boss'?.2:.235;while(nextT<AC.currentTime+.18){const t=nextT-AC.currentTime,s=step%16;
 // 던전/전투에서는 실제 처절한 배경음 MP3 재생 — 구형 신스 멜로디와 겹치지 않도록 음소거
 // 모든 분위기에서 배경음 MP3(town/dungeon/boss)가 재생되므로 신스 멜로디는 겹치지 않게 휴지
 {step++;nextT+=B;continue}
 {if(s===0||(s===10&&step%32>16)){const f=BELL[(step/8|0)%6]*(mood==='map'?.5:1);osc('sine',f,f,2.8,.2,t,{to:MU,rv:1});osc('sine',f*2.76,f*2.76,1.2,.05,t,{to:MU,rv:1})}if(mood==='map'&&s%8===0)osc('triangle',s?110:73.4,s?110:73.4,1.7,.2,t,{to:MU,a:.06,rv:1})}
 step++;nextT+=B}}
