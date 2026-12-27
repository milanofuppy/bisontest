/* 笑顔バイソンの共通部品: 本編・リサーチ・水やりの3つで使う。TEST=0 にするとテスト用ボタンが全部消える */
window.SM=(()=>{const TEST=1,KEY='wara-smile-v3',H4=4*3600e3,CMAX=3;
const KINDS=[
 {k:'normal',n:'ケンタロス',s:['そのまま笑','ふりむき笑','ピョン笑','ひとやすみ笑'],ab:'たいあたり',d:'近くのバイソンに突っこんで、押し返す'},
 {k:'star',n:'子バイソン',s:['そのまま笑','ヨガ笑','ピョン笑','おすわり笑'],ab:'お金ひろい',d:'落ちたお金を走って拾ってくる'},
 {k:'america',n:'マリナのバイソン',s:['えっへん笑','ハッピー笑','ぬいぐるみ笑','考えるバイソン'],ab:'水やりのお手伝い',d:'かわいた花を見つけて水をあげる'},
 {k:'pizza',n:'ピザバイソン',s:['ヨガピザ','こねピザ','ピザジャンプ','トマトのせピザ'],ab:'できたてピザ',d:'家と花とわらびーを、すこしずつ回復する'},
 {k:'kami',n:'雷バイソン',s:['ふせ笑','おすわり笑','ふりむき笑','おしりたち笑'],ab:'かみなり',d:'まわりのバイソンにまとめて雷を落とす'},
 {k:'hitsuji',n:'羊バイソン',s:['かわいい笑','みあげ笑','うらがわ笑','のび笑'],ab:'もこもこ子守歌',d:'まわりのバイソンを眠らせる'},
 {k:'tsuno',n:'ツノバイソン',s:['Hi!笑','ふりむき笑','ストレッチ笑','えっへん笑'],ab:'門番',d:'家の前に立って、来たバイソンを押し返す'},
 {k:'oji',n:'おじソン',s:['そのまま笑','がんばり笑','大ハグ笑','ごろごろ笑'],ab:'値切り',d:'買い物と花の種が安くなる'},
 {k:'todo',n:'トドバイソン',s:['そのまま笑','ダイエット笑','トド笑','でぶトド'],ab:'水はこび',d:'そばにいると、水が少しずつたまる'},
 {k:'kiyo',n:'きよわバイソン',s:['きよわ笑','あとずさり笑','さよなら笑','こまった笑'],ab:'増殖バグ',d:'脆弱性が潜んでいる可能性がある'}];
const KM=Object.fromEntries(KINDS.map(k=>[k.k,k])),RIGHT={kami_3:1,tsuno_2:1};
const AX={sp:'足の速さ',pw:'能力の強さ',rg:'能力の広さ',cd:'能力の早さ',gr:'花の育ち',gl:'拾うお金'};
const NAT={'さみしがり':['sp','pw'],'いじっぱり':['sp','rg'],'やんちゃ':['sp','cd'],'ゆうかん':['sp','gr'],'わんぱく':['pw','rg'],'のうてんき':['pw','cd'],'のんき':['pw','gr'],'ずぶとい':['pw','sp'],'ひかえめ':['rg','sp'],'おっとり':['rg','pw'],'うっかりや':['rg','cd'],'れいせい':['rg','gr'],'おだやか':['cd','sp'],'おとなしい':['cd','pw'],'しんちょう':['cd','rg'],'なまいき':['cd','gr'],'おくびょう':['gr','sp'],'せっかち':['gr','pw'],'ようき':['gr','rg'],'むじゃき':['gr','cd'],'がんばりや':0,'すなお':0,'まじめ':0,'てれや':0,'きまぐれ':0,'こざかしい':'all'};
const NATK=Object.keys(NAT);
const EFS=['足','強さ','広さ','早さ','花','お金'],EFK=['sp','pw','rg','cd','gr','gl'],es=k=>EFS[EFK.indexOf(k)],eff2=n=>{const v=NAT[n];return v=='all'?'<u class="up">全部▲</u><u class="dn">お金▼</u>':v?'<u class="up">'+es(v[0])+'▲</u><u class="dn">'+es(v[1])+'▼</u>':'<u>変化なし</u>'};
const eff=n=>{const v=NAT[n];return v=='all'?'<u class="up">ぜんぶ すこし▲</u><u class="dn">拾うお金▼</u>':v?'<u class="up">'+AX[v[0]]+'▲</u><u class="dn">'+AX[v[1]]+'▼</u>':'<u>変化なし</u>'};
/* ---- 保存 ---- */
const day=(t=Date.now())=>{const d=new Date(t-H4);return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()};
function load(){let D=null;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}D=D&&typeof D=='object'?D:{};
 D.box=(Array.isArray(D.box)?D.box:[]).filter(b=>b&&KM[b.k]&&b.s>=1&&b.s<=4&&b.nat in NAT);D.dex=D.dex||{};D.tut=D.tut||{};D.mint=D.mint|0;D.sent=D.sent|0;D.ch=D.ch||{n:1,t:Date.now()};D.play=D.play||{};
 if(D.pet&&!D.box.some(b=>b.id==D.pet))D.pet=null;charge(D);if(D.play.day!=day())D.play={day:day(),rec:null,used:0};return D}
function save(D){try{localStorage.setItem(KEY,JSON.stringify(D));return true}catch(e){return false}}
/* 4時間に1回たまる。3回分まで */
function charge(D,now=Date.now()){const c=D.ch;if(!(c.t<=now))c.t=now;if(c.n>=CMAX)return c;const k=Math.floor((now-c.t)/H4);if(k>0){c.n=Math.min(CMAX,c.n+k);c.t+=k*H4}return c}
function useCharge(D){const c=charge(D);if(c.n<1)return false;if(c.n>=CMAX)c.t=Date.now();c.n--;return true}
const left=D=>{const c=charge(D);return c.n>=CMAX?0:Math.max(0,c.t+H4-Date.now())};
/* ---- バイソンパワー。8匹の基準: S1 13分・S2 17分・FT 19分・春の村 タイムアタック12分・サバイバルWAVE15 ---- */
const BASE={s1:936,s2:1224,ft:1368,mt:864},SN={s1:'ステージ1',s2:'ステージ2',ft:'F1RST TAKE',mt:'春の村 タイムアタック',mz:'春の村 サバイバル'},MZW=16e6,CLR=136e6;
const GOAL=[['ステージ1','13分以内','17分43秒以内'],['ステージ2','17分以内','23分10秒以内'],['F1RST TAKE','19分以内','25分54秒以内'],['春の村 タイムアタック','12分以内','16分21秒以内'],['春の村 サバイバル','WAVE 15','WAVE 11']];
function pwOf(r){if(r.st=='mz')return Math.round(Math.max(1,r.w)*MZW);if(!r.ok)return Math.round(.8*Math.max(1,Math.min(99,r.p))*2e6);return Math.max(CLR,Math.round(BASE[r.st]*2e8/Math.max(30,r.t)))}
const nB=pw=>pw<1e8?4:pw<136e6?5:pw<176e6?6:pw<24e7?7:8;
function play(r){try{const D=load();if(D.play.used)return;const pw=pwOf(r);if(!D.play.rec||pw>pwOf(D.play.rec)){D.play.rec=r;save(D)}}catch(e){}}
const ready=D=>charge(D).n+(D.play.rec&&!D.play.used?1:0)+(D.pend?1:0);
const img=(k,s)=>'img/sm/'+k+'_'+s+'.webp',rnd=a=>a[Math.floor(Math.random()*a.length)];
/* 「○○笑」は「○○え」と読む。絵に名札が書いてある種類は、鏡文字になるので左右反転しない */
const nm=(k,s)=>KM[k].s[(s||1)-1].replace(/笑$/,'<ruby>笑<rt>え</rt></ruby>'),canFlip=k=>k=='normal'||k=='star'||k=='pizza';
const make=(k,s,nat)=>({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),k,s,nat:nat||rnd(NATK),d:day()});
const pet=D=>{D=D||load();return D.box.find(b=>b.id==D.pet)||null};
const fmt=n=>Math.round(n).toLocaleString('en-US');
/* ---- ノポリ教授の会話 ---- */
let T=null;
function talk(lines,cb,root){if(!document.getElementById('smtk-css')){const s=document.createElement('style');s.id='smtk-css';s.textContent=`#smtk{position:absolute;inset:0;z-index:60;background:rgba(40,28,20,.45);display:flex;align-items:flex-end;gap:8px;padding:0 10px calc(max(env(safe-area-inset-bottom),var(--sab,0px)) + 40px);cursor:pointer;color:#3A2A1E;animation:smin .3s ease-out}@keyframes smin{from{opacity:0}}
#smtk .fc{width:92px;height:92px;flex:none;border-radius:50%;border:3px solid #9A5B34;background:#C9EDFB url(img/nopori.webp) center/cover;box-shadow:0 3px 0 #3A2A1E}
#smtk .bb{flex:1;min-width:0;position:relative;background:#fff;border:3px solid #3A2A1E;border-radius:18px;padding:20px 14px 18px;min-height:104px;font-size:15px;font-weight:800;line-height:1.6;box-shadow:0 4px 0 #3A2A1E;text-align:left}
#smtk .nm{position:absolute;left:12px;top:-14px;background:#9A5B34;color:#fff;border:2.5px solid #3A2A1E;border-radius:999px;padding:1px 12px;font-size:12px;font-weight:900}#smtk .nx{position:absolute;right:12px;bottom:3px;font-size:12px;animation:smnx 1s infinite}@keyframes smnx{50%{transform:translateY(3px)}}`;document.head.appendChild(s)}
 end(true);const e=document.createElement('div');e.id='smtk';e.innerHTML='<div class="fc"></div><div class="bb"><span class="nm">ノポリ教授</span><span class="tx"></span><span class="nx">▼</span></div>';(root||document.body).appendChild(e);
 T={e,q:lines.slice(),cb,iv:0,full:''};e.onclick=ev=>{ev.stopPropagation();next()};for(const n of['pointerdown','pointerup'])e.addEventListener(n,ev=>ev.stopPropagation());next()}
function next(){if(!T)return;const x=T.e.querySelector('.tx');if(T.iv){clearInterval(T.iv);T.iv=0;x.textContent=T.full;return}if(!T.q.length)return end();T.full=T.q.shift();let i=0;x.textContent='';T.iv=setInterval(()=>{x.textContent=T.full.slice(0,++i);if(i>=T.full.length){clearInterval(T.iv);T.iv=0}},26)}
function end(q){if(!T)return;const t=T;T=null;clearInterval(t.iv);t.e.remove();if(!q&&t.cb)t.cb()}
/* ---- 本編の中で開いたページのつなぎ(BGMと音の設定は本編が持つ) ---- */
let P=null;try{if(window.parent!==window&&parent.WARA)P=parent.WARA}catch(e){}
if(P){const r=document.documentElement;const q=()=>{r.style.setProperty('--sat',P.sat()+'px');r.style.setProperty('--sab',P.sab()+'px')};q();if(P.pwa())r.classList.add('pwa')}
/* ---- ほかのアプリやタブに移って戻ったとき、音を起こし直す。
   スマホは戻ったあと「鳴っているつもりなのに無音」になることがあるので、
   1) 戻ったら起こす 2) 画面をさわったらもう一度起こす 3) 音の通り道を作り直す 4) だめなら音の元から作り直す */
const au=(()=>{const root=P?(()=>{try{return parent.SM&&parent.SM.au}catch(e){return null}})():null,mine=[];
 const add=(f,w)=>{if(root)root.add(f,window);else mine.push({f,w:w||window})};
 if(root){for(const n of['touchend','click','keydown'])document.addEventListener(n,()=>root.touch(),{capture:true});return{add,touch:root.touch,fix:root.fix}}
 let stale=0,busy=0,need=0;const cx=()=>window.__AC;
 const live=w=>{try{return w===window||!!(w.frameElement&&w.frameElement.isConnected)}catch(e){return false}};
 const fire=full=>{for(let i=mine.length-1;i>=0;i--)if(!live(mine[i].w))mine.splice(i,1);for(const m of mine.slice())try{m.f(full)}catch(e){}};
 const up=a=>{try{const r=a.resume&&a.resume();if(r&&r.catch)r.catch(()=>{})}catch(e){}};
 function check(g,n){const a=cx();if(!a)return busy=0;const c=a.currentTime;setTimeout(()=>{const b=cx();if(!b||document.hidden)return busy=0;if(b.state=='running'&&b.currentTime>c+.02){busy=0;need=0;if(stale){stale=0;fire(false)}return}
   if(g&&n<1){try{const r=b.suspend&&b.suspend();r&&r.then?r.then(()=>up(b),()=>up(b)):up(b)}catch(e){up(b)}return check(g,n+1)}busy=0;if(g)need=1},g?320:500)}
 function wake(g){const a=cx();if(!a||document.hidden)return;if(g&&(need||a.state=='closed')){need=0;stale=0;busy=0;try{a.close&&a.state!='closed'&&a.close().catch(()=>{})}catch(e){}try{window.__AC=new(window.AudioContext||window.webkitAudioContext)();up(window.__AC)}catch(e){}fire(true);return}
  up(a);if(busy)return;busy=1;check(g,0)}
 const touch=()=>{const a=cx();if(a&&(stale||need||a.state!='running'))wake(true)};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stale=1;else wake(false)});addEventListener('pageshow',e=>{if(e.persisted){stale=1;wake(false)}});addEventListener('focus',()=>{if(stale)wake(false)});
 for(const n of['touchend','click','keydown'])document.addEventListener(n,touch,{capture:true});
 /* 音のボタンを入れ直したときは、かならず作り直す */
 return{add,touch,fix(){const a=cx();if(!a||a.currentTime<3)return;stale=1;busy=0;wake(true)}}})();
return{au,TEST,KINDS,KM,RIGHT,AX,NAT,NATK,eff,eff2,day,load,save,charge,useCharge,left,CMAX,H4,BASE,SN,MZW,CLR,GOAL,pwOf,nB,play,ready,img,nm,canFlip,make,pet,fmt,rnd,talk,P}})();
