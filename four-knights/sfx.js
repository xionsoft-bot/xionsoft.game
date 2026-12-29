// 효과음: 녹음 파일 없이 Web Audio로 합성한다. C는 AudioContext, out은 '소리' 버튼이 여닫는 통로
function makeSfx(C,out){
  const R=Math.random,pre=C.createGain(),lim=C.createDynamicsCompressor(),wet=C.createGain(),rev=C.createConvolver();
  pre.gain.value=1.4;lim.threshold.value=-9;lim.knee.value=6;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.12;pre.connect(lim).connect(out);wet.gain.value=.55;wet.connect(rev).connect(pre);
  // 돌방 울림
  {const n=C.sampleRate*1.5|0,b=C.createBuffer(2,n,C.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=(R()*2-1-l)*.35;d[i]=l*Math.pow(1-i/n,3.2)}}rev.buffer=b}
  const NB=C.createBuffer(1,C.sampleRate*2,C.sampleRate);{const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}
  let G=1;
  const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*G,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
  const send=(g,w)=>{g.connect(pre);if(w){const s=C.createGain();s.gain.value=w;g.connect(s).connect(wet)}};
  // 낱소리: 음 하나
  const osc=(t,ty,f0,f1,v,d,{a=.002,w=0,lp=0,vib=0,vr=0}={})=>{const o=C.createOscillator(),g=C.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(12,f1),t+a+d);
    if(vib){const l=C.createOscillator(),m=C.createGain();l.frequency.value=vr;m.gain.value=vib;l.connect(m).connect(o.frequency);l.start(t);l.stop(t+a+d+.05)}
    env(g,t,v,a,d);if(lp){const q=C.createBiquadFilter();q.type='lowpass';q.frequency.value=lp;o.connect(q).connect(g)}else o.connect(g);send(g,w);o.start(t);o.stop(t+a+d+.05)};
  // 낱소리: 걸러 낸 잡음
  const noi=(t,ty,f0,f1,q,v,d,{a=.002,w=0,am=0}={})=>{const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain();s.buffer=NB;b.type=ty;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+a+d);env(g,t,v,a,d);let e=b;
    if(am){const m=C.createGain(),l=C.createOscillator(),k=C.createGain();m.gain.value=.5;l.type='square';l.frequency.value=am;k.gain.value=.5;l.connect(k).connect(m.gain);l.start(t);l.stop(t+a+d+.05);b.connect(m);e=m}
    s.connect(b);e.connect(g);send(g,w);s.start(t,R()*.4,a+d+.05)};
  // 쇠: 서로 어긋난 배음 여러 개가 높은 것부터 사그라든다
  const metal=(t,f,v,d,w=.3)=>{[1,1.483,2.09,2.756,3.61,4.92,6.31].forEach((r,i)=>{osc(t,'sine',f*r*(1+(R()-.5)*.012),f*r*.997,v*[.5,.8,1,.75,.6,.4,.28][i],d/(1+i*.38),{w});if(i<4)osc(t,'sine',f*r*1.006,f*r*1.004,v*.35,d/(1.3+i*.5))});noi(t,'highpass',3800,5200,.7,v*2.2,.035)};
  const thud=(t,v,f=130,d=.24)=>{osc(t,'sine',f,f*.3,v,d);noi(t,'lowpass',f*6,f*1.6,.8,v*.75,d*.5)};
  const bell=(t,f,v,d)=>{osc(t,'sine',f,f,v,d,{a:.004,w:.6});osc(t,'sine',f*2.01,f*2,v*.35,d*.6,{w:.5});osc(t,'sine',f*3.98,f*3.97,v*.12,d*.3,{w:.4})};
  const horn=(t,f,v,d)=>{for(const k of[.997,1.004])osc(t,'sawtooth',f*k,f*k,v*.5,d,{a:.05,w:.5,lp:Math.min(2400,f*4.2)});osc(t,'triangle',f,f,v*.6,d,{a:.04,w:.3})};
  const growl=(t,f0,f1,v,d,form,rough,noise=.6)=>{osc(t,'sawtooth',f0,f1,v,d,{a:.05,w:.35,lp:form,vib:f0*.35,vr:rough});osc(t,'sawtooth',f0*.505,f1*.505,v*.8,d,{a:.06,lp:form*.7,vib:f0*.2,vr:rough*.7});noi(t,'bandpass',form*1.3,form*.7,1.6,v*noise,d,{a:.05,w:.3,am:rough})};
  // 타격 전용 통로: 세게 밀어 넣어 찌그러뜨리고(tanh) 빠르게 눌러 단단하게 만든다. 울림은 넣지 않는다
  const drv=C.createWaveShaper(),dc=C.createDynamicsCompressor(),hp=C.createBiquadFilter(),hv=C.createGain();{const k=new Float32Array(2049);for(let i=0;i<2049;i++){const x=i/1024-1;k[i]=Math.tanh(x*3.4)}drv.curve=k;drv.oversample='2x'}
  dc.threshold.value=-14;dc.knee.value=3;dc.ratio.value=5;dc.attack.value=.004;dc.release.value=.07;hp.type='highpass';hp.frequency.value=30;hv.gain.value=.95;const drvH=C.createWaveShaper(),hg=C.createGain(),lg=C.createGain();drvH.curve=drv.curve;drvH.oversample='2x';hg.gain.value=.85;lg.gain.value=.62;drvH.connect(hg).connect(dc);drv.connect(lg).connect(dc);dc.connect(hp).connect(hv).connect(out);
  const smash=(t,p,foe)=>{const g0=C.createGain();g0.gain.value=(.42+.58*p)*G;g0.connect(drvH);const gl=C.createGain();gl.gain.value=g0.gain.value;gl.connect(drv);const V=.8+R()*.4;
    const burst=(at,ty,f0,f1,q,v,d)=>{const s=C.createBufferSource(),b=C.createBiquadFilter(),g=C.createGain();s.buffer=NB;b.type=ty;b.Q.value=q;b.frequency.setValueAtTime(f0,at);b.frequency.exponentialRampToValueAtTime(f1,at+d);g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0008,at+d);s.connect(b).connect(g).connect(g0);s.start(at,R()*1.5,d+.02)};
    // ① 파열: 고역 잡음 두 겹과 아주 짧은 쇳소리
    burst(t,'highpass',3000,2200,.7,1.3+.9*p,.03+.035*p);burst(t,'bandpass',(foe?1900:2700)*V,900,.8,2.2+1.3*p,.06+.05*p);
    for(const f of foe?[1130,1710,2390]:[1870,2630,3790]){const o=C.createOscillator(),g=C.createGain();o.type='square';o.frequency.setValueAtTime(f*V,t);o.frequency.exponentialRampToValueAtTime(f*V*.55,t+.05);g.gain.setValueAtTime(.16+.12*p,t);g.gain.exponentialRampToValueAtTime(.0008,t+.035+.04*p);o.connect(g).connect(g0);o.start(t);o.stop(t+.1)}
    // ② 중역: 뼈와 갑옷이 으깨지는 거친 덩어리. 셀수록 한 번 더 으스러진다
    burst(t+.003,'bandpass',foe?620:820,foe?190:260,.7,1.5+.9*p,.07+.07*p);if(p>.35)burst(t+.034+.012*R(),'bandpass',1500*V,420,1.1,.8*p,.05+.05*p);if(p>.7)burst(t+.075,'lowpass',900,140,.8,1.1*p,.16);
    // ③ 저역 주먹: 파열음보다 0.006초 늦게, 0.07초 만에 180 → 42Hz
    const o=C.createOscillator(),g=C.createGain(),D=.10+.17*p;t+=.006;o.type='triangle';o.frequency.setValueAtTime(foe?165:180,t);o.frequency.exponentialRampToValueAtTime(foe?36:42,t+.07+.03*p);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.9+.8*p,t+.002);g.gain.setValueAtTime(.9+.8*p,t+.03);g.gain.exponentialRampToValueAtTime(.0008,t+.03+D);o.connect(g).connect(gl);o.start(t);o.stop(t+D+.08)};
  // 괴물마다 다른 울음
  const CRY={slime:t=>{for(let i=0;i<4;i++){const u=t+i*.07;noi(u,'bandpass',300+R()*250,1100+R()*500,5,1.1,.07);osc(u,'sine',150+R()*60,320,.35,.07)}},
    rabbit:t=>{growl(t,210,300,.32,.16,1500,38);growl(t+.17,290,170,.36,.22,1300,44)},
    crab:t=>{for(let i=0;i<7;i++)noi(t+i*.045+R()*.012,'bandpass',1500+R()*900,900,7,1.3,.03);thud(t+.3,.5,150,.12)},
    sea:t=>{growl(t,95,62,.42,.75,520,17,.9);for(let i=0;i<5;i++)osc(t+.1+i*.11,'sine',190+R()*160,420+R()*200,.16,.07)},
    shroom:t=>{noi(t,'highpass',2600,4200,1,.42,.5,{a:.08,w:.2,am:31});for(let i=0;i<6;i++)noi(t+.05+i*.06,'bandpass',2300,1500,9,.9,.022)},
    wolf:t=>{growl(t,120,88,.5,.45,800,29);growl(t+.42,190,120,.55,.22,1100,33)},
    lizard:t=>{noi(t,'bandpass',3400,1700,1.2,.55,.45,{a:.05,w:.2});growl(t+.05,130,90,.34,.42,900,41)},
    moth:t=>{for(const u of[0,.24])growl(t+u,105,82,.62,.19,620,34,.4)},
    golem:t=>{for(let i=0;i<6;i++)thud(t+i*.085+R()*.03,.38+R()*.25,85+R()*50,.2);noi(t,'lowpass',420,150,1,.8,.7,{a:.06,w:.3,am:23})},
    bat:t=>{growl(t,560,330,.26,.42,2600,57,.9);noi(t,'bandpass',900,420,1,.7,.3,{a:.1})},
    skel:t=>{for(let i=0;i<9;i++){const f=620+R()*900;noi(t+i*.05+R()*.02,'bandpass',f,f*.8,12,1.9,.045,{w:.25});osc(t+i*.05,'triangle',f*.7,f*.5,.12,.03)}},
    ghost:t=>{osc(t,'sine',290,520,.26,.95,{a:.3,w:1.1,vib:14,vr:6});osc(t+.05,'sine',435,300,.17,.95,{a:.3,w:1.1,vib:18,vr:5});noi(t,'bandpass',700,1500,3,.35,.9,{a:.3,w:.8})},
    treant:t=>{growl(t,72,48,.5,.9,430,13,.9);for(let i=0;i<7;i++)noi(t+i*.09+R()*.04,'bandpass',500+R()*600,300,9,1.3,.05,{w:.2})},
    serpent:t=>{noi(t,'bandpass',4200,2300,1,.6,.9,{a:.12,w:.4,am:27});growl(t+.1,82,55,.42,.75,520,21)},
    ogre:t=>{growl(t,98,60,.72,.85,720,24);thud(t+.05,.5,80,.4)},
    captain:t=>{metal(t,310,.16,.7,.6);growl(t+.08,115,76,.46,.6,640,19,.4)},
    final:t=>{for(const f of[65,97.5,130.8,155.6])osc(t,'sawtooth',f,f*.94,.17,1.25,{a:.25,w:.9,lp:620,vib:2,vr:5});noi(t,'bandpass',400,1800,2,.4,1.1,{a:.5,w:.8})}};
  const F={
    tap:t=>{noi(t,'lowpass',1700,600,1,.9,.04);osc(t,'triangle',260,120,.5,.07)},
    step:t=>{noi(t,'lowpass',700,260,.9,.95,.07);osc(t,'sine',120,60,.6,.08)},
    // 베는 바람 → 쇳소리 → 묵직한 충격. 무기 단계가 오르면 룬 울림(3), 천둥(4)이 붙는다
    swing:t=>noi(t,'bandpass',500,3000,1.3,.55,.11,{a:.05}),
    // 콱!! 세 겹을 찌그러뜨려 한 덩어리로: 찢는 쇳소리 + 살을 치는 중역 + 180→42Hz로 떨어지는 저역. p는 타격 세기 0~1
    hit:(t,o)=>{smash(t,o.p??.5,0);if(o.tier===3)noi(t+.02,'bandpass',5200,2600,3,.4,.16,{am:61});if(o.tier===4){noi(t+.05,'lowpass',520,70,.7,1.1,1,{a:.02,w:.5});osc(t+.05,'sine',58,32,.5,.7)}},
    clang:t=>{metal(t,640+R()*60,.17,.8,.5);metal(t+.012,1510,.07,.35,.3);thud(t,.22,190,.08)},
    dodge:t=>{noi(t,'bandpass',600,2600,1.1,.6,.1,{a:.05});noi(t+.09,'bandpass',2400,900,1.2,.3,.1,{a:.02})},
    guard:t=>{noi(t,'bandpass',2300,4300,5,.45,.17,{a:.05,w:.3});metal(t+.14,520,.12,.6,.45);thud(t+.14,.5,140,.16)},
    block:(t,o)=>{metal(t,430,.19,.95,.55);metal(t+.01,1120,.08,.4,.3);thud(t,o.big?.6:.35,120,.16)},
    hurt:(t,o)=>{smash(t,o.p??.5,1);if(o.big)noi(t+.04,'lowpass',420,80,.8,.9,.6,{w:.4})},
    cry:(t,o)=>(CRY[o.k]||CRY.ogre)(t),
    rage:t=>{CRY.final(t);noi(t+.3,'lowpass',600,90,.8,1.1,1,{w:.5});thud(t+.3,1,70,.7)},
    boss:(t,o)=>{thud(t,1.1,72,.7);thud(t+.38,1.1,72,.8);horn(t,87.3,.2,.9);horn(t,130.8,.14,.9);(CRY[o.k]||CRY.ogre)(t+.5)},
    heal:t=>{[392,523.3,659.3,784].forEach((f,i)=>bell(t+i*.085,f,.17,.95));noi(t,'bandpass',1400,3600,2,.12,.6,{a:.2,w:.6})},
    level:t=>{thud(t,.8,98,.4);[[261.6,0],[392,.13],[523.3,.26]].forEach(([f,d])=>horn(t+d,f,.17,d===.26?.95:.2));horn(t+.26,329.6,.12,.95);horn(t+.26,392,.12,.95);bell(t+.3,1046.5,.1,1.1)},
    coin:t=>{for(let i=0;i<5;i++){const f=2900+R()*1500;[1,1.62,2.37].forEach((r,k)=>osc(t+i*.055+R()*.015,'sine',f*r,f*r,.075/(k+1),.16,{w:.3}));noi(t+i*.055,'highpass',6000,7000,1,.1,.02)}},
    chest:t=>{noi(t,'bandpass',420,760,9,.9,.16,{a:.05,am:36});thud(t+.18,.5,130,.12);F.coin(t+.24)},
    anvil:t=>{for(const[d,v]of[[0,1],[.27,.75]]){metal(t+d,1180,.17*v,.85,.4);thud(t+d,.6*v,165,.12)}},
    quest:t=>{[[392,0,.16],[392,.16,.1],[587.3,.27,.8]].forEach(([f,d,l])=>horn(t+d,f,.18,l));horn(t+.27,493.9,.1,.8);thud(t+.27,.6,98,.4);F.coin(t+.5)},
    warp:t=>{noi(t,'bandpass',400,3800,2,.6,.5,{a:.25,w:.6});[523.3,784,1174.7].forEach((f,i)=>bell(t+.2+i*.08,f,.12,.7))},
    slide:t=>{noi(t,'lowpass',500,120,.8,1.1,1,{a:.08,w:.4,am:19});for(let i=0;i<9;i++)thud(t+i*.09+R()*.05,.3+R()*.4,80+R()*80,.16)},
    fall:t=>{thud(t,1.1,80,.6);[[196,0],[155.6,.3],[130.8,.6]].forEach(([f,d])=>horn(t+d,f,.16,.6));thud(t+.6,.9,58,.9)},
    start:t=>{[[196,0,.2],[293.7,.2,.2],[392,.4,1]].forEach(([f,d,l])=>{horn(t+d,f,.2,l);horn(t+d,f*1.5,.09,l)});thud(t,.7,82,.4);thud(t+.4,.9,82,.6)},
    // 더블! 북 한 번 뒤에 짧은 나팔 두 음과 종소리
    dbl:t=>{thud(t,.7,110,.2);horn(t+.02,392,.16,.12);horn(t+.15,587.3,.2,.42);horn(t+.15,784,.1,.42);bell(t+.17,1174.7,.12,.7);bell(t+.25,1568,.08,.6)},
    // 재상의 부활: 거꾸로 빨려 드는 바람 → 큰 울림과 울부짖음
    rise:t=>{noi(t,'bandpass',180,3200,1.2,1,.12,{a:.55,w:.7});osc(t,'sawtooth',48,190,.22,.1,{a:.55,w:.6,lp:700});thud(t+.62,1.2,62,.9);noi(t+.62,'lowpass',700,70,.8,1.2,1.2,{w:.6});CRY.final(t+.62);for(const f of[98,116.5,138.6])horn(t+.66,f,.15,1.1)},
    six:t=>[1046.5,1568,2093].forEach((f,i)=>bell(t+i*.06,f,.07,.5))};
  const play=(n,o={},at=0)=>{G=o.v??1;F[n](C.currentTime+.005+at,o)};play.names=Object.keys(F);play.cries=Object.keys(CRY);return play}
