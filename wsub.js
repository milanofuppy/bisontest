/* 鳴る前の音量を0にしておく(音の頭で割れるのをふせぐ) */
window.WZG=window.WZG||(c=>{const g=c.createGain();g.gain.value=0;return g});
window.WSUB=window.WSUB||{
/* 笑顔リサーチの曲 */
research(AC,OUT){
let bus=null,noise=null,master=null,backBus=null;

const NF=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);return 440*Math.pow(2,({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)-9)/12+(+m[3]-4))};
const oct=(n,o)=>n.replace(/\d/,d=>+d+o);const rnd=(a,b)=>a+Math.random()*(b-a);
function env(g,t,a,v,d,lin){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(lin)g.gain.linearRampToValueAtTime(.0001,t+d);else g.gain.exponentialRampToValueAtTime(.0001,t+d)}
function osc(type,f,t,d,v,{a=.005,f2,filt,q=1,det=0,lin,vib}={}){const o=AC.createOscillator(),g=WZG(AC);o.type=type;o.frequency.setValueAtTime(f,t);o.detune.value=det;if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.9);env(g,t,a,v,d,lin);
 if(vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*vib,t+d*.6);l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+d+.05)}
 let n=o;if(filt){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filt;fl.Q.value=q;o.connect(fl);n=fl}n.connect(g).connect(bus);o.start(t);o.stop(t+d+.05)}
function nz(t,d,v,fq,type='bandpass',{a=.002,f2,q=1}={}){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=WZG(AC);s.buffer=noise;f.type=type;f.frequency.setValueAtTime(fq,t);f.Q.value=q;if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,a,v,d);s.connect(f).connect(g).connect(bus);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
const CH={'B':['B2','D#3','F#3'],C:['C3','E3','G3'],Dm:['D3','F3','A3'],Em:['E3','G3','B3'],F:['F3','A3','C4'],G:['G3','B3','D4'],Am:['A2','C3','E3'],Bb:['A#2','D3','F3'],E:['E3','G#3','B3'],D:['D3','F#3','A3'],Gm:['G2','A#2','D3'],Eb:['D#3','G3','A#3'],B:['B2','D#3','F#3'],Cm:['C3','D#3','G3'],A:['A2','C#3','E3'],'A#':['A#2','D3','F3']};
const M=s=>s.replace(/\|/g,' ').split(/\s+/).filter(Boolean);
/* ---- instruments (all soft-edged, no harsh highs) ---- */
const I={
 pluck:(n,t,v=.05,d=.6)=>{const f=NF(n);osc('triangle',f,t,d,v,{filt:2600});osc('sine',f*2,t,d*.5,v*.25)},
 uke:(ch,t,v=.03,up)=>(up?ch.slice().reverse():ch).forEach((n,i)=>I.pluck(oct(n,1),t+i*.022,v,.5)),
 marimba:(n,t,v=.07)=>{const f=NF(n);osc('sine',f,t,.45,v);osc('sine',f*4,t,.08,v*.25)},
 glock:(n,t,v=.03)=>{const f=NF(n);osc('sine',f*2,t,.7,v);osc('sine',f*6,t,.12,v*.12)},
 ep:(n,t,d,v=.03)=>{const f=NF(n);osc('sine',f,t,d,v,{a:.01});osc('triangle',f*2,t,d*.3,v*.2)},
 bass:(n,t,d,v=.1)=>osc('sine',NF(n),t,d,v,{a:.01}),
 tuba:(n,t,d,v=.09)=>{osc('sawtooth',NF(n),t,d,v*.6,{filt:420,a:.02});osc('sine',NF(n),t,d,v*.7,{a:.02})},
 clar:(n,t,d,v=.045)=>osc('square',NF(n),t,d,v,{filt:1500,a:.03,lin:1,vib:.006}),
 brass:(n,t,d,v=.05)=>{const f=NF(n);osc('sawtooth',f,t,d,v,{filt:1300,a:.04,lin:1});osc('sawtooth',f,t,d,v*.6,{filt:1300,a:.04,det:9,lin:1})},
 accord:(n,t,d,v=.035)=>{const f=NF(n);osc('sawtooth',f,t,d,v,{filt:1700,a:.02,det:-8,lin:1,vib:.004});osc('square',f,t,d,v*.6,{filt:1500,a:.02,det:8,lin:1})},
 strS:(n,t,v=.04)=>{const f=NF(n);for(const dt of[-9,0,9])osc('sawtooth',f,t,.16,v*.5,{filt:1500,det:dt})},
 strP:(ch,t,d,v=.02)=>ch.forEach(n=>{for(const dt of[-8,8])osc('sawtooth',NF(oct(n,1)),t,d,v,{a:d*.35,filt:1100,det:dt,lin:1})}),
 choir:(n,t,d,v=.045)=>{osc('sine',NF(n),t,d,v,{a:.18,lin:1,vib:.004});osc('triangle',NF(oct(n,1)),t,d,v*.25,{a:.22,lin:1})},
 organ:(ch,t,d,v=.02)=>ch.forEach(n=>{const f=NF(oct(n,1));osc('sine',f,t,d,v,{a:.03,lin:1});osc('sine',f*2,t,d,v*.5,{a:.03,lin:1});osc('sine',f*3,t,d,v*.25,{a:.03,lin:1})}),
 sham:(n,t,v=.05)=>{const f=NF(n);osc('sawtooth',f*1.01,t,.22,v,{filt:2400,f2:f});osc('triangle',f,t,.3,v*.6)},
 koto:(n,t,v=.045)=>{const f=NF(n);osc('triangle',f,t,.8,v,{filt:4000});osc('sawtooth',f,t,.15,v*.3,{filt:2600})},
 fue:(n,t,d,v=.05)=>{const f=NF(n);osc('sine',f,t,d,v,{a:.05,lin:1,vib:.012});nz(t,.12,v*.4,f*2,'bandpass',{q:4})},
 chipL:(n,t,d,v=.035)=>osc('square',NF(n),t,d,v,{filt:3200,lin:1}),
 chipB:(n,t,d,v=.09)=>osc('triangle',NF(n),t,d,v,{lin:1}),
 kick:(t,v=.35)=>osc('sine',140,t,.22,v,{f2:45}),
 snare:(t,v=.07)=>{nz(t,.12,v,1800,'bandpass',{q:.8});osc('triangle',190,t,.07,v*.6,{f2:140})},
 rim:(t,v=.05)=>{osc('square',800,t,.03,v*.4,{filt:2000});nz(t,.03,v,2500,'bandpass',{q:3})},
 clap:(t,v=.06)=>{for(let i=0;i<3;i++)nz(t+i*.011,.08,v,1500,'bandpass',{q:1.5})},
 hat:(t,v=.014)=>nz(t,.03,v,7000,'highpass'),
 shaker:(t,v=.009)=>nz(t,.05,v,6000,'highpass'),
 tamb:(t,v=.012)=>{for(let i=0;i<3;i++)nz(t+i*.02,.05,v,6500,'highpass')},
 bells:(t,v=.008)=>{for(let i=0;i<4;i++)nz(t+i*.035,.06,v*(1-i*.2),7000,'highpass')},
 crash:(t,v=.05)=>nz(t,1.2,v,5000,'highpass'),
 timp:(t,f=90,v=.3)=>{osc('sine',f,t,.7,v,{f2:f*.85});nz(t,.15,v*.2,300,'lowpass')},
 taiko:(t,v=.42)=>{osc('sine',115,t,.5,v,{f2:55});nz(t,.1,v*.22,420,'lowpass')},
 ka:(t,v=.04)=>{osc('square',1100,t,.025,v,{filt:3000});nz(t,.03,v,2800,'bandpass',{q:3})},
 tom:(t,f=130,v=.25)=>osc('sine',f,t,.3,v,{f2:f*.6}),
 horagai:t=>{osc('sawtooth',NF('E3'),t,1.6,.04,{a:.25,filt:800,lin:1});osc('sine',NF('E4'),t,1.6,.025,{a:.3,lin:1})},
 noiseD:(t,v=.03,d=.05,f=3000)=>nz(t,d,v,f,'bandpass',{q:.7}),
 hey:t=>{nz(t,.14,.09,900,'bandpass',{q:2,f2:700});osc('sawtooth',260,t,.13,.05,{filt:1200,f2:200})}};

Object.assign(CH,{Bm:['B2','D3','F#3'],'F#m':['F#2','A2','C#3'],Gm:['G2','A#2','D3'],
 Cmaj7:['C3','E3','G3','B3'],Fmaj7:['F3','A3','C4','E4'],Dm7:['D3','F3','A3','C4'],Em7:['E3','G3','B3','D4'],Am7:['A2','C3','E3','G3'],G7:['G2','B2','D3','F3'],
 Bbmaj7:['A#2','D3','F3','A3'],Gm7:['G2','A#2','D3','F3'],C7:['C3','E3','G3','A#3'],Gmaj7:['G2','B2','D3','F#3'],Bm7:['B2','D3','F#3','A3'],A7:['A2','C#3','E3','G3'],D7:['D3','F#3','A3','C4'],Dmaj7:['D3','F#3','A3','C#4'],'F#m7':['F#2','A2','C#3','E3'],Ebmaj7:['D#3','G3','A#3','D4'],Cm7:['C3','D#3','G3','A#3'],F7:['F2','A2','C3','D#3'],E7:['E3','G#3','B3','D4']});
/* 追加の音色 */
I.whistle=(n,t,d,v=.05)=>{const f=NF(n);osc('sine',f,t,d,v,{a:.04,lin:1,vib:.010});osc('sine',f*2,t,d*.6,v*.08,{a:.04,lin:1})};
I.wflute=(n,t,d,v=.05)=>{const f=NF(n);osc('triangle',f,t,d,v,{a:.05,lin:1,vib:.008,filt:2200});nz(t,.08,v*.25,f*2,'bandpass',{q:5})};
I.soft=(n,t,d,v=.02)=>{const f=NF(n);osc('triangle',f,t,d,v,{a:d*.3,lin:1,filt:1400});osc('sine',f*2,t,d,v*.3,{a:d*.3,lin:1})};
I.kalimba=(n,t,v=.05)=>{const f=NF(n);osc('sine',f,t,.9,v);osc('sine',f*5.4,t,.06,v*.18)};
I.harp=(n,t,v=.035)=>{const f=NF(n);osc('triangle',f,t,1.1,v,{filt:3000});osc('sine',f*2,t,.4,v*.2)};
I.pizz=(n,t,v=.05)=>{const f=NF(n);osc('triangle',f,t,.22,v,{filt:1800})};
I.brush=(t,v=.008)=>nz(t,.09,v,3500,'bandpass',{q:.6,a:.02});
I.softkick=(t,v=.18)=>osc('sine',110,t,.18,v,{f2:50});
I.block=(t,v=.03)=>{osc('sine',1250,t,.05,v);osc('sine',1900,t,.03,v*.4)};
I.snap=(t,v=.03)=>{osc('sine',1500,t,.035,v,{f2:1150});nz(t,.03,v*.35,2600,'bandpass',{q:3,a:.003})};
I.clap=(t,v=.03)=>I.snap(t,v*1.1);
I.softbrush=(t,v=.006)=>nz(t,.09,v,2800,'bandpass',{q:.7,a:.015});
/* やわらかいビート(バチバチしない) */
const SOFT=(b,t,v=1,snap)=>{if(b==0||b==7)I.softkick(t,.14*v);if(b==10&&Math.random()<.4)I.softkick(t,.07*v);
 if(b==4||b==12){if(snap)I.snap(t,.03*v);else I.softbrush(t,.012*v)}if(b%4==2)I.softbrush(t,.0045*v)};
const LOFI=(b,t,v=1,clap)=>SOFT(b,t,v,clap);
const EPC=(b,t,ch,spb,v=1)=>{if(b==0)ch.forEach((n,i)=>I.ep(oct(n,1),t+i*.02,spb*2.6,.018*v));if(b==6||b==10)ch.forEach((n,i)=>I.ep(oct(n,1),t+i*.01,spb*.9,.011*v))};
const BASS=(b,t,ch,spb)=>{if(b==0)I.bass(oct(ch[0],-1),t,spb*1.4,.085);if(b==6)I.bass(oct(ch[0],-1),t,spb*.5,.05);if(b==10)I.bass(oct(ch[2],-1),t,spb*1.2,.065)};
function GEN(c){const sec=[];for(let i=0;i<4;i++)sec.push([c.prog.slice(i*4,i*4+4),Array(32).fill('.').join(' ')]);
 const play=(n,t)=>{const f={glock:()=>I.glock(n,t,c.av),kalimba:()=>I.kalimba(oct(n,1),t,c.av),kalimba16:()=>I.kalimba(oct(n,1),t,c.av),marimba:()=>I.marimba(oct(n,1),t,c.av),harp:()=>I.harp(oct(n,1),t,c.av)}[c.arp];f&&f()};
 return{id:c.id,n:c.n,s:c.s,bpm:c.bpm,sec,lead:()=>{},arr(b,t,ch,spb,bar){
  const tn=[...ch,oct(ch[0],1),oct(ch[1],1)];
  if(c.pat.length==16){const ix=c.pat[b];if(ix>=0)play(tn[ix%tn.length],t)}else if(b%2==0){const ix=c.pat[(b>>1)%8];if(ix>=0)play(tn[ix%tn.length],t)}
  if(c.pad=='ep'){if(b==0)ch.forEach((n,i)=>I.ep(oct(n,1),t+i*.025,spb*3.8,.014));if(b==8)ch.forEach((n,i)=>I.ep(oct(n,1),t+i*.02,spb*1.8,.008))}
  if(c.pad=='soft'&&b==0)ch.forEach(n=>I.soft(oct(n,1),t,spb*3.95,.011));
  if(c.pad=='epoff'&&[2,6,10,14].includes(b))ch.forEach((n,i)=>I.ep(oct(n,1),t+i*.01,spb*.7,b==2?.013:.009));
  if(c.uke&&b%4==2)I.uke(ch,t,.014,1);
  if(b==0)I.bass(oct(ch[0],-1),t,spb*3,.075);if(b==8)I.bass(oct(ch[2],-1),t,spb*1.5,.045);
  if(c.beat){if(b==0)I.softkick(t,.12*c.beat);if(b==8)I.softkick(t,.07*c.beat);if(b==4||b==12)I.softbrush(t,.01*c.beat)}
  if(c.spark&&b==14&&bar%2==1)I.glock(oct(tn[tn.length-1],0),t,.009)}}}
const ARR_N3=function(b,t,ch,spb,bar){if(b%4==0)I.pizz(oct(b%8?ch[2]:ch[0],0),t,.07);if(b%4==2)ch.forEach(n=>I.pizz(oct(n,1),t,.018));
 if(b==0||b==8)I.softkick(t,.14);if(b==4||b==12)I.clap(t,.03);if(b%4==2)I.softbrush(t,.005)};
const SONGS=[
 {id:'z3',n:'しっぽふりふり 後半B・メロディ35%',s:'後半を「低めでおだやか」にして、メロディ35%',bpm:112,
  sec:[[['G','Em','C','D'],'D5 G5 . B5 . A5 G5 . | E5 . G5 . B5 . . . | C6 . B5 A5 G5 . E5 . | F#5 . A5 . D5 . . .'],[['G','Em','C','G'],'D5 G5 . B5 . A5 G5 . | E5 . G5 . B5 . D6 . | C6 . E6 . D6 . C6 B5 | G5 . . . . . . .'],[['Am7','D7','Gmaj7','Em7'],'C5 . E5 . . . A5 . | . . F#5 . . . D5 . | B4 . D5 . . . F#5 . | . . E5 . . . . .'],[['Cmaj7','D7','G','G'],'E5 . G5 . B5 . . . | A5 . F#5 . D5 . . . | G5 . . . . . . . | . . . . . . . .']],
  lead:(n,t)=>I.marimba(n,t,.026),arr:ARR_N3}
];
function flat(sg){const prog=[],mel=[];sg.sec.forEach(([p,m])=>{prog.push(...p);mel.push(...M(m))});return{prog,mel}}
SONGS.forEach(sg=>{const f=flat(sg);sg.P=f.prog;sg.ML=f.mel});
function playStep(sg,k,t,spb){const N=sg.P.length*16,s=k%N,bar=s>>4,b=s%16,ch=CH[sg.P[bar]],sec=bar>>2;
 if(s%2==0){const i=s>>1,n=sg.ML[i];if(n&&n!='.'&&n!='r'){let L=1;while(L<16&&sg.ML[(i+L)%sg.ML.length]=='.')L++;if(sg.back){const sv=bus;bus=backBus;sg.lead(n,t,L*spb/2,L);bus=sv}else sg.lead(n,t,L*spb/2,L)}}
 sg.arr(b,t,ch,spb,bar,sec,s)}
function build(){master=AC.createGain();master.gain.value=.9;const comp=AC.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=3;
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;
 /* ちいさな部屋の響き */
 const cv=AC.createConvolver(),len=AC.sampleRate*1.6,ir=AC.createBuffer(2,len,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}cv.buffer=ir;
 const wet=AC.createGain();wet.gain.value=.16;bus=AC.createGain();bus.gain.value=1;bus.connect(lp);bus.connect(cv);cv.connect(wet).connect(lp);
 /* 主旋律を奥にするための道:こもらせて、響きを多めに */
 backBus=AC.createGain();const blp=AC.createBiquadFilter();blp.type='lowpass';blp.frequency.value=1700;blp.Q.value=.3;backBus.connect(blp);
 const bdry=AC.createGain();bdry.gain.value=.55;blp.connect(bdry).connect(lp);
 const cv2=AC.createConvolver(),l2=AC.sampleRate*2.6,ir2=AC.createBuffer(2,l2,AC.sampleRate);for(let c=0;c<2;c++){const d=ir2.getChannelData(c);for(let i=0;i<l2;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/l2,2.2)}cv2.buffer=ir2;
 const bwet=AC.createGain();bwet.gain.value=.5;blp.connect(cv2);cv2.connect(bwet).connect(lp);lp.connect(comp).connect(master).connect(OUT);
 noise=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1}

build();const sg=SONGS.find(x=>x.id=='z3');master.gain.value=.9*(sg.g||1);const N=sg.P.length*16;return{q:60/sg.bpm/4,n:N,step:(k,t)=>playStep(sg,k,t,60/sg.bpm),off(){try{master.disconnect()}catch(e){}}}},
/* 水やりバイソンの曲 */
mizu(AC,OUT){
const rnd=(a,b)=>a+Math.random()*(b-a);const G={wave:20};const musBus=AC.createGain();musBus.gain.value=.42;musBus.connect(OUT);const sfxBus=musBus;
const noiseBuf=AC.createBuffer(1,AC.sampleRate*1.5,AC.sampleRate);{const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const NF=n=>{const m=/^([A-G])(#?)(\d)$/.exec(n);const i={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0);return 440*Math.pow(2,(i-9)/12+(+m[3]-4))};
const oct=(n,o)=>n.replace(/\d/,d=>+d+o);
function env(g,t,a,v,d,shape){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(shape=='lin')g.gain.linearRampToValueAtTime(.0001,t+d);else g.gain.exponentialRampToValueAtTime(.0001,t+d)}
function osc(type,f,t,d,v,bus,{a=.005,f2,filt,q=1,det=0,shape}={}){if(!AC)return;const o=AC.createOscillator(),g=WZG(AC);o.type=type;o.frequency.setValueAtTime(f,t);o.detune.value=det;if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.9);env(g,t,a,v,d,shape);
 let n=o;if(filt){const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filt;fl.Q.value=q;o.connect(fl);n=fl}n.connect(g).connect(bus||sfxBus);o.start(t);o.stop(t+d+.05)}
function nz(t,d,v,fq,type='bandpass',bus,{a=.002,f2,q=1}={}){if(!AC)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=WZG(AC);s.buffer=noiseBuf;f.type=type;f.frequency.setValueAtTime(fq,t);f.Q.value=q;if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,a,v,d);s.connect(f).connect(g).connect(bus||sfxBus);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
const MB=()=>musBus;
const CH={G:['G','B','D'],Em:['E','G','B'],C:['C','E','G'],D:['D','F#','A'],Bm:['B','D','F#'],Am:['A','C','E'],F:['F','A','C'],B7:['B','D#','F#'],E:['E','G#','B'],Dm:['D','F','A'],Gm:['G','A#','D'],Bb:['A#','D','F'],A:['A','C#','E']};
const TR={
 title:{n:6,e:.27,c:'C Am F G C Em F G F G Em Am F G C C',m:`E5 - G5 - C6 -|C6 - - - A5 -|A5 - F5 - A5 -|G5 - - - D5 -|E5 - G5 - E5 -|B5 - - - G5 -|A5 - C6 - A5 -|B5 - - - - -|C6 - A5 - F5 -|B5 - G5 - D5 -|G5 - E5 - B4 -|C5 - - - E5 -|F5 - A5 - C6 -|D6 - B5 - G5 -|C6 - - - - -|. . G5 - E5 -`},
 day:{n:6,e:.2,c:'G Em C D G Em Am D C D Bm Em Am D G G Em Bm C G Am Em C D Em Bm C G Am D G G',m:`D5 - B4 - D5 -|G5 - - - E5 -|E5 - C5 - E5 -|D5 - - - - -|B4 - D5 - G5 -|B5 - - - G5 -|A5 - G5 E5 C5 -|D5 - - - F#5 -|G5 - E5 - G5 -|F#5 - D5 - A5 -|B5 - - A5 F#5 -|G5 - - - - -|E5 - C5 - A4 -|F#5 - E5 - D5 -|G5 - - - D5 -|G5 - - - . .|G5 - F#5 E5 B4 -|F#5 - - - D5 -|E5 - G5 - C6 -|B5 - - - - -|C6 - B5 A5 E5 -|B5 - - - G5 -|G5 - E5 - C5 -|D5 - E5 - F#5 -|G5 - F#5 E5 B4 -|F#5 - - - A5 -|G5 - E5 - G5 -|D5 - - - B4 -|C5 - E5 - A5 -|A5 - F#5 - D5 -|G5 - - - - -|. . D5 - E5 F#5`},
 dusk:{n:6,e:.172,six:1,c:'Em D C B7 Em D C B7 Am Em D G C Am B7 Em',m:`E5 F#5 G5 B5 - G5|A5 - F#5 D5 - F#5|G5 F#5 E5 C5 - E5|D#5 - F#5 B4 - -|E5 F#5 G5 B5 - E6|D6 - A5 F#5 - A5|G5 A5 G5 E5 - G5|F#5 - D#5 B4 - -|A5 B5 C6 E6 - C6|B5 - G5 E5 - G5|F#5 G5 A5 D6 - A5|B5 - - G5 - -|C6 B5 A5 G5 - E5|A5 G5 E5 C5 - E5|F#5 - A5 D#5 - F#5|E5 - - - - -`},
 shop:{n:8,e:.19,c:'D Bm G A D Bm G A',m:`F#5 . A5 . D6 . A5 .|B5 . F#5 . D5 . F#5 .|G5 . B5 . G5 . D5 .|E5 . A5 . C#6 . A5 .|F#5 A5 . D6 . A5 F#5 .|D5 F#5 . B5 . F#5 D5 .|B5 . G5 . D5 . G5 .|C#5 . E5 . A5 . . .`},
 boss:{n:6,e:.152,c:'Dm C Bb A Dm Gm A Dm Bb C Dm Dm Gm A Dm A',m:`D5 - F5 - A5 -|G5 - E5 - C5 -|F5 - D5 - A#4 -|E5 - C#5 - A4 -|A5 - D6 - A5 -|A#5 - G5 - D5 -|C#5 - E5 - G5 -|F5 - - - D5 -|D6 - - - A#5 -|C6 - G5 - E5 -|A5 - - - F5 -|D5 - E5 - F5 -|G5 - A#5 - D6 -|C#6 - A5 - E5 -|F5 - E5 - D5 -|E5 - - - A4 -`},
 dry:{n:6,e:.165,c:'Am G F E Am G F E Dm Am F E',m:`A5 - C6 B5 A5 G5|G5 - B5 A5 G5 F5|F5 - A5 G5 F5 E5|E5 - - G#5 - B5|A5 - C6 B5 A5 C6|D6 - B5 G5 - B5|C6 - A5 F5 G5 A5|B5 - G#5 E5 - -|D5 - F5 A5 - F5|E5 - A5 C6 - A5|A5 G5 F5 A5 G5 F5|E5 - - - - -`},
 rage:{n:6,e:.136,c:'Dm Dm Bb A Gm Dm A A Dm C Bb A Gm A Dm A',m:`D6 - A5 F5 - A5|D6 E6 F6 D6 - A5|A#5 - D6 F6 - D6|C#6 - A5 E5 - -|G5 A5 A#5 D6 - A#5|A5 - F5 D5 - F5|E5 F5 G5 A5 - C#6|E6 - - C#6 - -|F6 - D6 A5 - D6|E6 - C6 G5 - C6|D6 - A#5 F5 - A#5|C#6 - A5 E5 - A5|A#5 A5 G5 D5 - G5|A5 - C#6 E6 - C#6|D6 - A5 F5 - D5|A5 - - C#6 - E6`}};
for(const k in TR){const t=TR[k];t.c=t.c.split(' ');t.m=t.m.split('|').map(b=>b.trim().split(/\s+/));t.bars=t.c.length}
const TNAME={title:'みずうみのオルゴール',day:'水やりワルツ',dusk:'夕やけタランテラ',shop:'花屋さんの歩きかた',boss:'女王の円舞曲',dry:'ひでりのファンダンゴ',rage:'怒れる春の女王'};
const mus={k:null,i:0,next:0,g:null};
const fq=(n,o,tr=0)=>NF(n+o)*Math.pow(2,tr/12);
const P={
 box:(f,t,v)=>{osc('sine',f,t,1.1,v,MB(),{a:.003});osc('sine',f*4,t,.22,v*.16,MB(),{a:.002})},
 pluck:(f,t,v,d=.7)=>{osc('triangle',f,t,d,v,MB(),{a:.004,filt:2600});osc('sine',f*2,t,d*.4,v*.25,MB())},
 pizz:(f,t,v)=>osc('triangle',f,t,.2,v,MB(),{a:.003,filt:1500}),
 acc:(f,t,d,v)=>{osc('square',f,t,d,v,MB(),{a:.03,filt:1500,shape:'lin',det:-7});osc('square',f,t,d,v,MB(),{a:.03,filt:1500,shape:'lin',det:7})},
 flute:(f,t,d,v)=>{osc('sine',f,t,d,v,MB(),{a:.04,shape:'lin'});osc('triangle',f,t,d,v*.35,MB(),{a:.05,shape:'lin'});nz(t,.05,v*.16,f*2,'bandpass',MB())},
 str:(f,t,d,v)=>osc('sawtooth',f,t,d,v,MB(),{a:.16,filt:1100,shape:'lin',det:rnd(-8,8)}),
 bass:(f,t,d,v)=>{osc('triangle',f,t,d,v,MB(),{a:.008,filt:700});osc('sine',f,t,d,v*.6,MB(),{a:.008})},
 brush:(t,v)=>nz(t,.1,v*.8,4200,'bandpass',MB(),{a:.014,q:.8}),tamb:(t,v)=>nz(t,.07,v*1.1,5600,'bandpass',MB(),{a:.008,q:1.1}),
 acc1:(f,t,d,v)=>osc('square',f,t,d,v*1.5,MB(),{a:.03,filt:1300,shape:'lin'}),
 cast:(t,v)=>{nz(t,.045,v,2300,'bandpass',MB(),{q:4});osc('triangle',1150,t,.03,v*.35,MB(),{a:.002})},
 drum:(t,v)=>osc('sine',120,t,.22,v,MB(),{f2:52})};
/* 育つ曲: WAVEが進むほど楽器がふえ、10WAVEごとに調が上がる */
function musStep(k,i,t){const T=TR[k],n=T.n,bar=Math.floor(i/n)%T.bars,s=i%n,E=T.e,c=CH[T.c[bar]],tok=T.m[bar][s];
 const w=G&&G.wave||1,lv=k=='day'||k=='dusk'?(w<3?0:w<6?1:w<12?2:w<18?3:4):4,tr=k=='day'||k=='dusk'?[0,2,-2,1][Math.floor((w-1)/10)%4]:0;
 let len=1;if(tok!='-'&&tok!='.'){let b=bar,q=s+1;while(len<12){if(q>=n){q=0;b++;if(b>=T.bars)break}if(T.m[b][q]!='-')break;len++;q++}}
 const mel=tok!='-'&&tok!='.'?NF(tok)*Math.pow(2,tr/12):0,root=x=>fq(c[0],'GAB'.includes(c[0][0])?2:3,tr)*(x||1);
 if(k=='title'){if(mel)P.box(mel,t,.085);const ar=[0,1,2,1,2,1];P.pluck(fq(c[ar[s]],s==0?3:4,0),t,s==0?.06:.028,.9);if(s==0&&bar%2==0)c.forEach(x=>P.str(fq(x,4),t,E*n*2,.007));return}
 if(k=='shop'){if(mel){P.pizz(mel,t,.1);P.box(mel*2,t,.012)}if(s%4==0)P.bass(root(s==4?1.5:1),t,.2,.13);if(s%4==2)c.forEach(x=>P.pizz(fq(x,4),t,.035));if(s%2)P.tamb(t,.012);return}
 if(k=='boss'){if(mel){P.acc(mel,t,len*E*.95,.02);P.str(mel/2,t,len*E,.03)}if(s==0){P.bass(root(),t,E*2,.2);P.drum(t,.3)}else if(s%2==0){c.forEach(x=>P.acc1(fq(x,4),t,E*.8,.009));P.brush(t,.03)}P.tamb(t,s%2?.008:.016);if(s==4)P.drum(t,.14);if(bar>=8&&s==0)c.forEach(x=>P.str(fq(x,5),t,E*n,.008));return}
 /* 日照り: かわいたギターとカスタネット */
 if(k=='dry'){if(mel){P.pluck(mel,t,.1,len*E+.35);P.pluck(mel/2,t,.035,.4)}if(s==0||s==3)P.bass(root(s?1.5:1),t,E*1.6,.15);if(s%3!=0)c.forEach((x,j)=>P.pluck(fq(x,4),t+j*.012,.026,.22));P.cast(t,s==0||s==3?.05:s==5?.036:.016);if(s==0)P.drum(t,.17);if(bar>=8&&s==0)c.forEach(x=>P.str(fq(x,4),t,E*n,.009));return}
 /* 本気の女王 */
 if(k=='rage'){if(mel){P.acc(mel,t,len*E*.92,.018);P.str(mel/2,t,len*E,.032);P.str(mel,t,len*E,.012)}P.bass(root(s==4?1.5:1),t,E*.85,s%2?.07:.17);if(s==0||s==3)P.drum(t,s?.2:.34);if(s==5&&bar%2)P.drum(t,.2);if(s%3!=0)c.forEach(x=>P.acc1(fq(x,4),t,E*.6,.008));P.tamb(t,s%3?.009:.02);if(s==0)c.forEach(x=>P.str(fq(x,3),t,E*n,.012));return}
 /* 畑の曲 */
 if(mel){if(lv<1)P.pluck(mel,t,.12,len*E+.4);else if(lv<2){P.pluck(mel,t,.1,len*E+.4);P.box(mel*2,t,.012)}else{P.flute(mel,t,len*E*.96,.06);P.pluck(mel,t,.055)}if(lv>=3&&bar>=T.bars/2)P.box(mel*2,t,.022)}
 const six=T.six;
 if(s==0)P.bass(root(),t,E*2.2,.17);if(six&&s==3)P.bass(root(1.5),t,E*2,.13);
 if(six?s%3!=0:(s==2||s==4)){c.forEach((x,j)=>lv<2?P.pluck(fq(x,4,tr),t+j*.01,.026,.3):P.acc1(fq(x,4,tr),t,E*.8,.0075))}
 if(lv>=1){if(six?s%3==0:s%2==0)P.tamb(t,s==0?.012:.018);if(s==0)P.drum(t,.13)}
 if(lv>=2){P.brush(t,s%2?.006:.012)}
 if(lv>=3&&s==0)c.forEach(x=>P.str(fq(x,4,tr),t,E*n,.0085));
 if(lv>=4&&s%2==1)P.box(fq(c[(s>>1)%3],5,tr),t,.013)}
function musWant(){if(!G)return'title';if(G.state=='shop')return'shop';if(G.state=='over'||G.state=='title')return'title';if(G.en.some(b=>b.type=='boss'&&!b.dead))return'boss';return((G.wave-1)%10)<5?'day':'dusk'}

return{TR,step:(k,i,t)=>{const T=TR[k],n=T.n*T.bars;musStep(k,i%n,t)},off(){try{musBus.disconnect()}catch(e){}}}}};
