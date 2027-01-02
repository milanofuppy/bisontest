/* 導入ムービー(夏・冬・春の村と、笑顔リサーチの前)。絵は movie/(名前).mp4(音なし)、音は movie/(名前).m4a。同じ名前で入れかえるだけで新しくなる。
   ・はじめての1回だけ流す(MV.first)。記録の画面から見返せる(MV.play)。見た印は wara-kusakari-bison-mv
   ・動画は丸ごと受け取ってから流す(demo.js と同じ理由)。音はゲームの音の元から鳴らすので、消音もBGMの切りかえもゲームと同じになる
   ・読めないとき、流せないときは、そのまま次へ進む */
(()=>{const KEY='wara-kusakari-bison-mv',get=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}},mark=id=>{try{const d=get();if(!d[id]){d[id]=1;localStorage.setItem(KEY,JSON.stringify(d))}}catch(e){}};
const st=document.createElement('style');st.textContent=`
#mvov{position:fixed;inset:0;z-index:70;background:#1c120b;opacity:0;transition:opacity .28s;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}#mvov.on{opacity:1}
#mvov video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;opacity:0;transition:opacity .2s;pointer-events:none}#mvov video.on{opacity:1}
#mvov .mvm{position:absolute;inset:0;display:grid;place-items:center;border:0;padding:0;background:none;color:#F6EBD3;font:inherit;font-weight:900;font-size:17px}#mvov .mvm[hidden]{display:none}
#mvov .mvm.tap span{background:#F6EBD3;color:#3A2A1E;border:3px solid #3A2A1E;border-radius:99px;padding:12px 26px}
#mvov .mvb{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 6px);height:30px;box-sizing:border-box;border:2px solid #3A2A1E;border-radius:99px;background:rgba(246,235,211,.92);color:#3A2A1E;font:inherit;font-weight:900;font-size:13px;line-height:1;padding:0 13px;cursor:pointer;white-space:nowrap}
#mvov .mvb::after{content:"";position:absolute;inset:-9px -8px}#mvov .mvk{right:10px}#mvov .mvs{left:10px}`;document.head.append(st);
const box={},pull=id=>box[id]||(box[id]=Promise.all([fetch('movie/'+id+'.mp4',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.blob()}),fetch('movie/'+id+'.m4a',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>null)]).catch(e=>{delete box[id];throw e}));
let busy=null;
function play(id,next,o={}){if(busy)return;const W=window.WARA,ov=document.createElement('div'),V=document.createElement('video');busy=ov;ov.id='mvov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','ムービー');
 V.muted=V.defaultMuted=V.playsInline=V.disablePictureInPicture=V.disableRemotePlayback=true;for(const k of['muted','playsinline','webkit-playsinline'])V.setAttribute(k,'');V.tabIndex=-1;
 const B=(c,t)=>{const b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;return b},msg=B('mvm',''),ms=document.createElement('span'),sk=B('mvb mvk','スキップ ▶▶'),sn=B('mvb mvs','');ms.textContent='絵本をひらいています…';msg.append(ms);ov.append(V,msg,sn,sk);document.body.append(ov);
 window._mvon=1;if(W)W.duck(true);requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));
 let fin=false,url='',raw=null,buf=null,dec=0,src=null,at=0,tk=0,lim=0;
 const face=()=>{const t=W&&W.on()?'♪ 音 ON':'♪ 音 OFF';if(sn.textContent!=t){sn.textContent=t;sn.setAttribute('aria-label',W&&W.on()?'音を消す':'音を出す')}},
 off=()=>{if(!src)return;const s=src;src=null;try{s.g.gain.cancelScheduledValues(0);s.g.gain.setValueAtTime(s.g.gain.value,s.c.currentTime);s.g.gain.linearRampToValueAtTime(0,s.c.currentTime+.06);s.n.stop(s.c.currentTime+.08)}catch(e){}},
 /* 音を絵に合わせる。消音・ほかのアプリから戻ったとき・ずれたときは、絵の時刻から鳴らし直す */
 tune=()=>{face();const c=window.__AC;if(!W||!W.on()||!raw||V.paused||V.ended||!c||c.state!='running'){if(src)off();return}
  if(!buf){if(!dec){dec=1;c.decodeAudioData(raw.slice(0),b=>{buf=b;tune()},()=>{raw=null})}return}
  if(src&&src.c==c&&Math.abs(c.currentTime-at-V.currentTime)<.14)return;off();const t=V.currentTime;if(t>=buf.duration-.05)return;
  try{const n=c.createBufferSource(),g=c.createGain();n.buffer=buf;g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(1,c.currentTime+.03);n.connect(g);g.connect(c.destination);n.start(0,t);at=c.currentTime-t;src={n,g,c}}catch(e){}},
 tap=()=>{ms.textContent='▶ タップで再生';msg.classList.add('tap');msg.hidden=false},
 go=()=>{if(fin||!url||document.hidden)return;const p=V.play();if(p)p.then(()=>{msg.hidden=true},()=>{if(!fin&&V.paused)tap()})},
 vis=()=>{if(document.hidden){V.pause();off()}else go()},
 key=e=>{if(e.key=='Tab')return;e.stopImmediatePropagation();if(e.key=='Escape')end(1);else if(e.key!='Enter'&&e.key!=' ')e.preventDefault()},
 end=seen=>{if(fin)return;fin=true;if(seen)mark(id);clearInterval(tk);clearTimeout(lim);off();V.pause();document.removeEventListener('visibilitychange',vis);removeEventListener('keydown',key,true);window._mvon=0;ov.style.pointerEvents='none';
  let n=0;const out=()=>{if(W)W.duck(false);busy=null;ov.classList.remove('on');setTimeout(()=>{ov.remove();V.removeAttribute('src');V.load();if(url)URL.revokeObjectURL(url);delete box[id]},320)};
  try{next&&next()}catch(e){out();throw e}
  /* 次のページが開くまで、幕をかけたまま待つ */
  if(o.sub){const w=setInterval(()=>{if(document.querySelector('#subov.on')||++n>50){clearInterval(w);out()}},60)}else if(o.page){if(W)W.duck(false);setTimeout(()=>{if(ov.isConnected)out()},8000)}else out()};
 sk.onclick=()=>end(1);sn.onclick=()=>{if(W){W.sound(!W.on());W.duck(true)}face();tune()};msg.onclick=()=>{if(W&&W.on())W.ac();go()};
 V.addEventListener('playing',()=>{mark(id);V.classList.add('on');msg.hidden=true;tune()});V.addEventListener('ended',()=>end(1));V.addEventListener('error',()=>{if(V.getAttribute('src'))end(0)});
 document.addEventListener('visibilitychange',vis);addEventListener('keydown',key,true);if(W&&W.on())W.ac();face();tk=setInterval(tune,200);lim=setTimeout(()=>end(0),25000);
 pull(id).then(([v,a])=>{if(fin)return;clearTimeout(lim);raw=a;url=URL.createObjectURL(new Blob([v],{type:'video/mp4'}));V.src=url;tune();go()}).catch(()=>end(0))}
window.MV={play,seen:id=>!!get()[id],ready:id=>{if(!get()[id])pull(id).catch(()=>{})},first(id,next,o){if(get()[id])next();else play(id,next,o)}}})();
