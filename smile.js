/* 笑顔バイソンの共通部品: 本編・リサーチ・水やりの3つで使う。TEST=0 にするとテスト用ボタンが全部消える */
window.SM=(()=>{const TEST=1,KEY='wara-smile-v3',H4=4*3600e3,CMAX=3;
/* st=体当たりの強さ・頻度・体力の★ im=図鑑の代表の絵 up=強化で伸びるもの(図鑑に出す順) gp=★と性格の「スキル」の倍率がかかるところ(動きは mizu.html の SKM) */
const KINDS=[
 {k:'normal',n:'ケンタロス',s:['そのまま笑','ふりむき笑','ピョン笑','ひとやすみ笑'],ab:'とっしん',d:'近くでいちばん体力の多いバイソンに、思いきりぶつかる',st:[3,4,3],im:1,gp:'突進の威力',up:['突進をくり返す早さ', 'そのあとは、突進の威力', '突進が、うしろのバイソンにも続けて当たる']},
 {k:'star',n:'子バイソン',s:['そのまま笑','ヨガ笑','ピョン笑','おすわり笑'],ab:'おうえん',d:'ぴょんぴょん跳ねて応援。わらびーの放水と足が、しばらく強くなる',st:[3,2,2],im:3,gp:'応援の長さ',up:['応援をくり返す早さ', 'そのあとは、応援の効き目', '応援が長くなり、応援中はわらびーが押されても止まらない']},
 {k:'america',n:'マリナのバイソン',s:['えっへん笑','ハッピー笑','ぬいぐるみ笑','考えるバイソン'],ab:'水やりのお手伝い',d:'かわいた花を走ってまわって、水をあげる',st:[4,3,4],im:1,gp:'1回に水をあげる花の数',up:['1回に水をあげる花の数', 'そのあとは、くり返す早さ']},
 {k:'pizza',n:'ピザバイソン',s:['ヨガピザ','こねピザ','ピザジャンプ','トマトのせピザ'],ab:'できたてピザ',d:'わらびーと自分の体力を回復する',st:[1.5,5,5],im:1,gp:'次に焼くまでの早さ',up:['ピザを焼く早さ', 'そのあとは、回復する量', '食べたあとしばらく、わらびーが押されても止まらない']},
 {k:'kami',n:'雷バイソン',s:['ふせ笑','おすわり笑','ふりむき笑','おしりたち笑'],ab:'かみなり',d:'まわりのバイソンに雷を何発も落とす。相手が少ないと、同じバイソンに重ねて落ちる',st:[2,3,2],im:1,gp:'雷の数',up:['雷の数', 'そのあとは、雷の威力', '雷を受けたバイソンと、すぐまわりのバイソンがしびれる']},
 {k:'hitsuji',n:'羊バイソン',s:['かわいい笑','みあげ笑','うらがわ笑','のび笑'],ab:'もこもこ子守歌',d:'まわりのバイソンを眠らせる。マリナ女王は、動きがおそくなる',st:[2.5,4,3],im:1,gp:'眠る長さ',up:['子守歌のとどく広さ', 'そのあとは、眠る長さ', '眠っているバイソンに、水と体当たりがよく効く']},
 {k:'tsuno',n:'ツノバイソン',s:['Hi!笑','ふりむき笑','ストレッチ笑','えっへん笑'],ab:'門番',d:'家にバイソンが近づくと駆けつけて、体当たりでまとめて押し返す',st:[3,3,5],im:4,gp:'押し返す長さ',up:['押し返す強さ', 'そのあとは、押し返す広さ', '押し返したとき、まわりのバイソンにもダメージ']},
 {k:'oji',n:'おじソン',s:['そのまま笑','がんばり笑','大ハグ笑','ごろごろ笑'],ab:'値切り',d:'花の種も買い物も、いつも安くなる。たまに全額おごってくれる',st:[2,3,3],im:1,gp:'値引きの大きさ',up:['値引きの大きさ', 'そのあとは、おごってくれる回数']},
 {k:'todo',n:'トドバイソン',s:['そのまま笑','ダイエット笑','トド笑','でぶトド'],ab:'水しぶき',d:'体をふるって、じょうろに水を足す。まわりのバイソンには水のダメージ',st:[4,2,5],im:1,gp:'水しぶきの威力',up:['水しぶきの威力', '水しぶきが広く、強くなる']},
 {k:'kiyo',n:'きよわバイソン',s:['きよわ笑','あとずさり笑','さよなら笑','こまった笑'],ab:'増殖バグ',d:'脆弱性が潜んでいる可能性がある',st:[2,4,2],im:1,gp:'増殖している時間',up:[]}];
/* 子とマリナのは、狙った相手に続けて2回当たることがある(mizu.html の petPass)。実際の戦いで平均1.5倍。強さは変えず、画面に出す数字と★だけをこれに合わせる。★は5まで */
const PX={star:1.5,america:1.5},px=k=>PX[k]||1,stv=(K,i)=>i?K.st[i]:Math.min(5,K.st[0]*px(K.k));
const KM=Object.fromEntries(KINDS.map(k=>[k.k,k])),RIGHT={kami_3:1,tsuno_2:1};
const AX={sp:'体当たりの頻度',pw:'げんき',rg:'お土産の量',cd:'スキル',gr:'成長',gl:'拾うお金'};
const NAT={'さみしがり':['sp','pw'],'いじっぱり':['sp','rg'],'やんちゃ':['sp','cd'],'ゆうかん':['sp','gr'],'わんぱく':['pw','rg'],'のうてんき':['pw','cd'],'のんき':['pw','gr'],'ずぶとい':['pw','sp'],'ひかえめ':['rg','sp'],'おっとり':['rg','pw'],'うっかりや':['rg','cd'],'れいせい':['rg','gr'],'おだやか':['cd','sp'],'おとなしい':['cd','pw'],'しんちょう':['cd','rg'],'なまいき':['cd','gr'],'おくびょう':['gr','sp'],'せっかち':['gr','pw'],'ようき':['gr','rg'],'むじゃき':['gr','cd'],'がんばりや':0,'すなお':0,'まじめ':0,'てれや':0,'きまぐれ':0,'こざかしい':'all'};
const NATK=Object.keys(NAT);
/* ★と性格の強さ。10匹とも同じ。春の村の計算も、画面の文も、ここの数字を使う。NV=[▲,▼] STM=★1〜4(5つ全部に、性格とは別にかける) */
const NV={sp:[1.5,.7],pw:[1.3,.75],rg:[3,.5],cd:[1.2,.85],gr:[2,.5],all:1.1,gl:.9},STM=[1,1.1,1.2,1.3];
const EFK=['sp','pw','rg','cd','gr'],EFL={sp:'体当たりの回数',pw:'体力',rg:'お土産',cd:'スキル',gr:'成長'},EFS={sp:'頻度',pw:'げんき',rg:'お土産',cd:'スキル',gr:'成長'},bai=v=>v==.5?'半分':v+'倍';
const natMul=(n,ax)=>{const v=NAT[n];return !v?1:v=='all'?(ax=='gl'?NV.gl:NV.all):v[0]==ax?NV[ax][0]:v[1]==ax?NV[ax][1]:1},starMul=s=>STM[(s||1)-1]||1;
const ef=(u,d)=>'<u class="up">'+u+'</u><u class="dn">'+d+'</u>',eff=n=>{const v=NAT[n];return v=='all'?ef('ぜんぶ'+bai(NV.all),'拾うお金が'+bai(NV.gl)):v?ef(EFL[v[0]]+'が<wbr>'+bai(NV[v[0]][0]),EFL[v[1]]+'が<wbr>'+bai(NV[v[1]][1])):'<u>変化なし</u>'};
const eff2=n=>{const v=NAT[n];return v=='all'?ef('ぜんぶ'+bai(NV.all),'お金'+bai(NV.gl)):v?ef(EFS[v[0]]+bai(NV[v[0]][0]),EFS[v[1]]+bai(NV[v[1]][1])):'<u>変化なし</u>'},effS=s=>'<u class="st">★'+(s||1)+': ぜんぶ'+bai(starMul(s))+'</u>';
/* ---- 保存 ---- */
const day=(t=Date.now())=>{const d=new Date(t-H4);return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()};
function load(){let D=null;try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){}D=D&&typeof D=='object'?D:{};
 D.box=(Array.isArray(D.box)?D.box:[]).filter(b=>b&&KM[b.k]&&b.s>=1&&b.s<=4&&b.nat in NAT);D.dex=D.dex||{};D.tut=D.tut||{};D.mint=D.mint|0;D.sent=D.sent|0;D.ch=D.ch||{n:1,t:Date.now()};D.play=D.play||{};D.cm={day:D.cm&&D.cm.day||'',n:Math.max(0,D.cm&&D.cm.n|0)};
 if(D.pet&&!D.box.some(b=>b.id==D.pet))D.pet=null;charge(D);if(D.play.day!=day())D.play={day:day(),rec:null,used:0};return D}
function save(D){const v=JSON.stringify(D);for(;;)try{localStorage.setItem(KEY,v);return true}catch(e){if(!cutSent())return false}}
/* 教授に送った子の記録(あとで救済がいるとき用。画面には出さない)。1匹1行「種類|★|性格|つかまえた日|送った日|もとの番号|そのほかの印(あればJSON)」。
   ボックスや記録を守るのが先: いつも ROOM 文字分のあきを残し、足りなければ古い半分から消す */
const SKEY='wara-sent-v1',ROOM=2e5,rawSent=()=>{try{return(localStorage.getItem(SKEY)||'').trim()}catch(e){return''}};
const half=o=>{const a=o.split('\n');return a.slice(Math.ceil(a.length/2)).join('\n')};
function cutSent(){const o=rawSent();if(!o)return false;try{const h=half(o);localStorage.removeItem(SKEY);if(h)localStorage.setItem(SKEY,h)}catch(e){}return true}
function logSent(L,t=day()){const a=L.map(b=>{const{k,s,nat,d,id,...x}=b;return[k,s,nat,d||'',t,id||'',Object.keys(x).length?JSON.stringify(x):''].join('|')}).join('\n');let o=rawSent();for(;;){const v=(o?o+'\n':'')+a;try{localStorage.setItem(SKEY,v+' '.repeat(ROOM));localStorage.setItem(SKEY,v);return true}catch(e){if(!o){try{localStorage.removeItem(SKEY)}catch(e){}return false}o=half(o)}}}
const sentLog=()=>rawSent().split('\n').filter(Boolean).map(l=>{const p=l.split('|');let x={};try{x=p[6]?JSON.parse(p.slice(6).join('|')):{}}catch(e){}return{k:p[0],s:+p[1],nat:p[2],d:p[3],sent:p[4],id:p[5],...x}});
/* 4時間に1回たまる。3回分まで */
function charge(D,now=Date.now()){const c=D.ch;if(!(c.t<=now))c.t=now;if(c.n>=CMAX)return c;const k=Math.floor((now-c.t)/H4);if(k>0){c.n=Math.min(CMAX,c.n+k);c.t+=k*H4}return c}
/* CMを見てもらった1回分(D.cm)は、3回の上限とは別。先にふつうの分から使う */
const stock=D=>charge(D).n+D.cm.n,cmUsed=D=>D.cm.day==day();
function giveCM(D,d=day()){if(D.cm.day==d)return false;D.cm={day:d,n:D.cm.n+1};return true}
function useCharge(D){const c=charge(D);if(c.n<1){if(D.cm.n<1)return false;D.cm.n--;return true}if(c.n>=CMAX)c.t=Date.now();c.n--;return true}
const left=D=>{const c=charge(D);return c.n>=CMAX?0:Math.max(0,c.t+H4-Date.now())};
/* ---- バイソンパワー。8匹の基準: S1 13分・S2 17分・FT 19分・春の村 タイムアタック12分・サバイバルWAVE15 ---- */
const BASE={s1:936,s2:1224,ft:1368,mt:864},SN={s1:'ステージ1',s2:'ステージ2',ft:'F1RST TAKE',mt:'春の村 タイムアタック',mz:'春の村 サバイバル'},MZW=16e6,CLR=136e6;
const GOAL=[['ステージ1','13分以内','17分43秒以内'],['ステージ2','17分以内','23分10秒以内'],['F1RST TAKE','19分以内','25分54秒以内'],['春の村 タイムアタック','12分以内','16分21秒以内'],['春の村 サバイバル','WAVE 15','WAVE 11']];
function pwOf(r){if(r.st=='mz')return Math.round(Math.max(1,r.w)*MZW);if(!r.ok)return Math.round(.8*Math.max(1,Math.min(99,r.p))*2e6);return Math.max(CLR,Math.round(BASE[r.st]*2e8/Math.max(30,r.t)))}
const nB=pw=>pw<1e8?4:pw<136e6?5:pw<176e6?6:pw<24e7?7:8;
function play(r){try{const D=load();if(D.play.used)return;const pw=pwOf(r);if(!D.play.rec||pw>pwOf(D.play.rec)){D.play.rec=r;save(D)}}catch(e){}}
const ready=D=>stock(D)+(D.play.rec&&!D.play.used?1:0)+(D.pend?1:0);
const img=(k,s)=>'img/sm/'+k+'_'+s+'.webp',rnd=a=>a[Math.floor(Math.random()*a.length)];
/* 「○○笑」は「○○え」と読む。絵に名札が書いてある種類は、鏡文字になるので左右反転しない */
const nm=(k,s)=>KM[k].s[(s||1)-1].replace(/笑$/,'<ruby>笑<rt>え</rt></ruby>'),canFlip=k=>k=='normal'||k=='star'||k=='pizza';
const make=(k,s,nat)=>({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),k,s,nat:nat||rnd(NATK),d:day()});
const pet=D=>{D=D||load();return D.box.find(b=>b.id==D.pet)||null};
const fmt=n=>Math.round(n).toLocaleString('en-US');
/* ---- ノポリ教授の会話 ---- */
let T=null;
/* bt: [[ボタンの文字,押したとき],…]。最後の文が出たら、吹き出しにボタンを出す */
function talk(lines,cb,root,bt){if(!document.getElementById('smtk-css')){const s=document.createElement('style');s.id='smtk-css';s.textContent=`#smtk{position:absolute;inset:0;z-index:60;background:rgba(40,28,20,.45);display:flex;align-items:flex-end;gap:8px;padding:0 10px calc(max(env(safe-area-inset-bottom),var(--sab,0px)) + 40px);cursor:pointer;color:#3A2A1E;animation:smin .3s ease-out}@keyframes smin{from{opacity:0}}
#smtk .fc{width:92px;height:92px;flex:none;border-radius:50%;border:3px solid #9A5B34;background:#C9EDFB url(img/nopori.webp) center/cover;box-shadow:0 3px 0 #3A2A1E}
#smtk .bb{flex:1;min-width:0;position:relative;background:#fff;border:3px solid #3A2A1E;border-radius:18px;padding:20px 14px 18px;min-height:104px;font-size:15px;font-weight:800;line-height:1.6;box-shadow:0 4px 0 #3A2A1E;text-align:left}
#smtk .nm{position:absolute;left:12px;top:-14px;background:#9A5B34;color:#fff;border:2.5px solid #3A2A1E;border-radius:999px;padding:1px 12px;font-size:12px;font-weight:900}#smtk .nx{position:absolute;right:12px;bottom:3px;font-size:12px;animation:smnx 1s infinite}@keyframes smnx{50%{transform:translateY(3px)}}#smtk .bt{display:grid;gap:8px;margin:12px 0 2px}#smtk .bt button{font:inherit;font-weight:900;font-size:16px;color:#F6EBD3;background:#5E9E4E;border:3px solid #3A2A1E;border-radius:14px;box-shadow:0 3px 0 #3A2A1E;min-height:48px;padding:4px 8px;cursor:pointer}#smtk .bt button+button{background:#FFF6E2;color:#3A2A1E;font-size:14px;min-height:44px}`;document.head.appendChild(s)}
 end(true);const e=document.createElement('div');e.id='smtk';e.innerHTML='<div class="fc"></div><div class="bb"><span class="nm">ノポリ教授</span><span class="tx"></span><span class="nx">▼</span></div>';(root||document.body).appendChild(e);
 T={e,q:lines.slice(),cb,bt,iv:0,full:''};e.onclick=ev=>{ev.stopPropagation();next()};for(const n of['pointerdown','pointerup'])e.addEventListener(n,ev=>ev.stopPropagation());next()}
function btns(){if(!T||!T.bt||T.q.length||T.e.querySelector('.bt'))return;const d=document.createElement('div');d.className='bt';T.e.querySelector('.nx').hidden=true;/* 続けてたたいた指が、出たばかりのボタンに当たらないように、少しおく */const t0=Date.now();for(const[n,f]of T.bt){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=e=>{e.stopPropagation();if(Date.now()-t0<400)return;end(true);f&&f()};d.append(b)}T.e.querySelector('.bb').append(d)}
function next(){if(!T)return;const x=T.e.querySelector('.tx');if(T.iv){clearInterval(T.iv);T.iv=0;x.textContent=T.full;btns();return}if(!T.q.length)return T.bt?0:end();T.full=T.q.shift();let i=0;x.textContent='';T.iv=setInterval(()=>{x.textContent=T.full.slice(0,++i);if(i>=T.full.length){clearInterval(T.iv);T.iv=0;btns()}},26)}
function end(q){if(!T)return;const t=T;T=null;clearInterval(t.iv);t.e.remove();if(!q&&t.cb)t.cb()}
/* ---- バイソン図鑑: ボックスと、春の村のペットえらびから開く。秒数は書かない(★と性格の倍率だけ書く) ---- */
let GS=-1;
const star5=v=>'<span class="sr"><i>★★★★★</i><b style="width:'+v*20+'%">★★★★★</b></span>',STN=['体当たりの強さ','体当たりの頻度','体力'];
function guide(root,snd){const sd=snd||(()=>{});if(!document.getElementById('smbk-css')){const s=document.createElement('style');s.id='smbk-css';s.textContent=`#smbk{position:absolute;inset:0;z-index:40;background:#F6EBD3;color:#3A2A1E;display:flex;flex-direction:column;font-weight:800;text-align:left}#smbk *{box-sizing:border-box}#smbk button{font:inherit;color:inherit;cursor:pointer}
#smbk .hd{flex:none;display:flex;align-items:center;gap:10px;padding:calc(max(env(safe-area-inset-top),var(--sat,0px)) + 10px) 12px 8px;background:#FFE7A6;border-bottom:3px solid #3A2A1E}#smbk .hd h1{margin:0;font-size:20px;font-weight:900}#smbk .bk{width:44px;height:44px;flex:none;border-radius:50%;border:3px solid #3A2A1E;background:#FFF6E2;display:grid;place-items:center;box-shadow:0 3px 0 #3A2A1E;padding:0}#smbk .bk svg{width:24px;height:24px}
#smbk .ld{flex:none;margin:8px 12px 6px;font-size:12.5px;line-height:1.5;text-align:center;color:#7A5E44}#smbk .so{flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:0 12px 8px}#smbk .so button{min-height:44px;border:2.5px solid #3A2A1E;border-radius:13px;background:#fff;font-size:12px;font-weight:900;padding:2px;line-height:1.25}#smbk .so button.on{background:#5E9E4E;color:#FFF6E2}
#smbk .ls{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:2px 12px calc(max(env(safe-area-inset-bottom),var(--sab,0px)) + 44px)}#smbk .rw{width:100%;display:grid;grid-template-columns:78px 1fr;gap:8px;align-items:center;text-align:left;background:#fff;border:2.5px solid #3A2A1E;border-radius:15px;box-shadow:0 3px 0 #3A2A1E;padding:5px 9px 6px 5px;margin:0 0 9px}#smbk .rw img{width:78px;height:78px;object-fit:contain}
#smbk .nn{font-size:15.5px;font-weight:900;line-height:1.25;display:flex;flex-wrap:wrap;align-items:center;gap:2px 7px}#smbk .nn em{font-style:normal;font-size:11px;background:#5E9E4E;color:#FFF6E2;border-radius:999px;padding:1px 9px}#smbk .sl{display:grid;grid-template-columns:1fr auto;gap:0 6px;font-size:11.5px;line-height:1.5;margin-top:3px}#smbk .sl .on{color:#C2331F}
#smbk .sr{position:relative;display:inline-block;font-size:14px;letter-spacing:1px;line-height:1.2;white-space:nowrap}#smbk .sr i{font-style:normal;color:#DDD0B6}#smbk .sr b{position:absolute;left:0;top:0;overflow:hidden;color:#E8A400}
#smbk .dt{position:absolute;inset:0;background:rgba(40,30,24,.62);display:flex;align-items:center;justify-content:center;padding:16px}#smbk .dt>div{background:#FFF6E2;border:3px solid #3A2A1E;border-radius:22px;box-shadow:0 5px 0 #3A2A1E;width:min(94%,340px);max-height:100%;overflow:auto;padding:10px 16px 16px;text-align:center}#smbk .dt img{width:62%;display:block;margin:0 auto}#smbk .dt h3{margin:2px 0 4px;font-size:20px;font-weight:900}#smbk .dt .sl{font-size:13px;text-align:left}#smbk .kb{background:#fff;border:2px solid #3A2A1E;border-radius:12px;padding:6px 10px;margin:8px 0 0;font-size:13px;line-height:1.55;text-align:left}#smbk .kb b{display:block;font-weight:900}#smbk .nb{margin:2px 0 9px;font-size:12px}#smbk .n4{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:3px 0 8px;text-align:center;line-height:1.35}#smbk .n4 span{background:#FFE7A6;border-radius:9px;padding:3px 0}#smbk .nb table{width:100%;border-collapse:collapse;margin:2px 0 6px}#smbk .nb td{padding:2px 4px;border-bottom:1.5px dashed #D9C9A8;white-space:nowrap}#smbk .nb .u{color:#3F7A33}#smbk .nb .d{color:#C2331F}@media(max-width:359px){#smbk .so button{font-size:10.5px}#smbk .ld{font-size:11px}}#smbk .cl{width:100%;margin-top:12px;min-height:46px;border:3px solid #3A2A1E;border-radius:16px;background:#9A5B34;color:#FFF6E2!important;font-size:16px;font-weight:900;box-shadow:0 4px 0 #3A2A1E}`;document.head.appendChild(s)}
 const o=document.getElementById('smbk');if(o)o.remove();const e=document.createElement('div');e.id='smbk';e.innerHTML='<div class="hd"><button class="bk" aria-label="もどる"><svg viewBox="0 0 24 24" fill="none" stroke="#3A2A1E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h1>バイソン図鑑</h1></div><p class="ld">どの子も、WAVEが進むたびに少しずつ強くなるよ</p><div class="so">'+STN.map((n,i)=>'<button data-i="'+i+'">'+n+'</button>').join('')+'</div><div class="ls"></div>';(root||document.body).appendChild(e);
 for(const n of['pointerdown','pointerup','pointermove'])e.addEventListener(n,v=>v.stopPropagation());
 const rows=(K,hi)=>'<div class="sl">'+STN.map((n,i)=>'<span'+(i==hi?' class="on"':'')+'>'+n+'</span>'+star5(stv(K,i))).join('')+'</div>',L=e.querySelector('.ls');
 const NB='<div class="kb nb"><b>★の強さ(下の5つ全部に)</b><div class="n4">'+STM.map((v,i)=>'<span>★'+(i+1)+'<br>'+bai(v)+'</span>').join('')+'</div><b>性格の強さ</b><table>'+EFK.map(k=>'<tr><td>'+EFL[k]+'</td><td class="u">▲ '+bai(NV[k][0])+'</td><td class="d">▼ '+bai(NV[k][1])+'</td></tr>').join('')+'</table>「スキル」で変わるものは、それぞれのバイソンのページに書いてあるよ</div>';
 const draw=()=>{for(const b of e.querySelectorAll('.so button'))b.classList.toggle('on',+b.dataset.i==GS);const A=KINDS.slice();if(GS>=0)A.sort((a,b)=>stv(b,GS)-stv(a,GS));L.innerHTML=A.map(K=>'<button class="rw" data-k="'+K.k+'"><img src="'+img(K.k,K.im)+'" alt=""><div><div class="nn">'+K.n+'<em>'+K.ab+'</em></div>'+rows(K,GS)+'</div></button>').join('')+NB;for(const b of L.querySelectorAll('.rw'))b.onclick=()=>{sd();det(KM[b.dataset.k])}};
 const det=K=>{const d=document.createElement('div');d.className='dt';d.innerHTML='<div><img src="'+img(K.k,K.im)+'" alt=""><h3>'+K.n+'</h3>'+rows(K,-1)+'<div class="kb"><b>'+K.ab+'</b>'+K.d+'</div>'+'<div class="kb"><b>★と性格の「スキル」で変わるもの</b>'+K.gp+'</div>'+(K.up.length?'<div class="kb"><b>強化で伸びるもの</b>'+K.up.join('<br>')+'</div>':'')+'<button class="cl">とじる</button></div>';d.onclick=v=>{if(v.target==d||v.target.className=='cl'){sd();d.remove()}};e.appendChild(d)};
 for(const b of e.querySelectorAll('.so button'))b.onclick=()=>{sd();GS=GS==+b.dataset.i?-1:+b.dataset.i;draw();L.scrollTop=0};e.querySelector('.bk').onclick=()=>{sd();e.remove()};draw()}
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
return{px,au,TEST,KINDS,KM,RIGHT,AX,NAT,NATK,NV,STM,natMul,starMul,eff,eff2,effS,logSent,sentLog,day,load,save,charge,stock,cmUsed,giveCM,useCharge,left,CMAX,H4,BASE,SN,MZW,CLR,GOAL,pwOf,nB,play,ready,img,nm,canFlip,make,pet,fmt,rnd,talk,guide,P}})();
