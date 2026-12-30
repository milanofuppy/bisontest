/* あそびかたの動画(夏・冬・春で共通)。動画は demo/(名前).mp4、動く前の絵は demo/(名前).jpg。同じ名前で入れかえるだけで新しくなる。
   動画は丸ごと受け取ってから流す(公開サーバーが分けて送れないので、じかに貼ると iPhone で動かない)。開くたびに、新しいものかを確かめる(cache:'no-cache')。音の入っていない動画だけを使う */
(()=>{const I=document.getElementById('intro'),B=I&&I.querySelector('.dmv');if(!B)return;
const st=document.createElement('style');st.textContent=`
#stage.howto #snd.hint::after{display:none}
#intro{display:block;padding:0;overflow:hidden;--tp:72px;--rest:341px;--dg:12px;--st:max(env(safe-area-inset-top),var(--sat,0px))}
.dsc{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:center;box-sizing:border-box;padding:calc(var(--st) + var(--tp)) 0 16px}
.dtt{position:absolute;left:58px;right:58px;top:calc(var(--st) + 10px);height:44px;display:grid;place-items:center;font-size:clamp(12px,7cqi,28px);line-height:1;white-space:nowrap}
#intro .dmc{text-align:center;box-sizing:border-box;flex:none;width:min(90.5%,400px);border-width:4px;padding:10px 10px 12px;box-shadow:0 7px 0 var(--ink)}
.dmv{position:relative;box-sizing:border-box;margin:0 auto;height:max(96px,min(98.6cqi,440px,calc(100dvh - 12px - var(--st) - var(--rest))));aspect-ratio:616/732;max-width:100%;border:3px solid var(--ink);border-radius:18px;overflow:hidden;background:#8FB56A;isolation:isolate}
html.pwa .dmv{height:max(96px,min(98.6cqi,440px,calc(100dvh - 34px - var(--st) - var(--rest))))}
.dmv img,.dmv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}.dmv video{opacity:0}.dmv video.on{opacity:1}
#intro .dml{margin:var(--dg) 0;font-size:clamp(9px,4cqi,16.5px);font-weight:800;line-height:1.55;white-space:nowrap}
#intro #go{font-size:clamp(15px,5.2cqi,21px)}
.dmore{display:block;margin:var(--dg) auto 0;padding:3px 10px;border:0;background:none;color:var(--ink);font:inherit;font-size:clamp(11px,3.7cqi,15px);font-weight:800;line-height:1.3;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.ddet{position:absolute;inset:0;z-index:12;display:flex;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:calc(var(--st) + 62px) 7% 20px;background:rgba(58,42,30,.45)}.ddet>.card{margin:auto;animation-delay:0s!important;flex:none}
@media (max-height:820px){#stage.howto .thanks{display:none}}
@media (max-height:700px){#intro{--tp:62px;--rest:300px;--dg:8px}}
@media (max-height:600px){#intro{--tp:58px;--rest:270px;--dg:6px}#intro #go{min-height:44px;padding:6px 12px}}
@media (max-height:440px){#intro{--tp:58px;--rest:218px;--dg:4px}.dtt{font-size:13.5px;-webkit-text-stroke-width:5px}#intro .dmc{padding:6px 8px 5px}#intro .dml{line-height:1.45}#intro #go{min-height:38px;padding:3px 10px}.dsc{padding-bottom:12px}.dmore{padding:1px 8px}}`;document.head.append(st);
const n='demo/'+B.dataset.v,P=new Image(),V=document.createElement('video'),D=I.querySelector('.ddet');P.alt='';V.muted=V.defaultMuted=V.loop=V.playsInline=V.disablePictureInPicture=V.disableRemotePlayback=true;for(const k of['muted','loop','playsinline','webkit-playsinline','aria-hidden'])V.setAttribute(k,k=='aria-hidden'?'true':'');V.tabIndex=-1;B.append(P,V);
let on=false,ct=null,url='';
const seen=()=>{if(on&&!V.paused)V.classList.add('on')},play=()=>{if(!on||!url||document.hidden||!D.hidden)return;const p=V.play();if(p)p.catch(()=>{})};
V.addEventListener('timeupdate',()=>{if(V.currentTime>0)seen()});V.addEventListener('pause',()=>V.classList.remove('on'));V.addEventListener('error',()=>V.classList.remove('on'));
const SG=document.getElementById('stage'),open=()=>{on=true;SG.classList.add('howto');D.hidden=true;I.querySelector('.dsc').scrollTop=0;if(!P.getAttribute('src'))P.src=n+'.jpg';const c=ct=new AbortController();
 fetch(n+'.mp4',{cache:'no-cache',signal:c.signal}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(!on||c!=ct)return;url=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));V.src=url;play()}).catch(()=>{})},
close=()=>{on=false;SG.classList.remove('howto');if(ct)ct.abort();ct=null;V.pause();V.classList.remove('on');if(url){V.removeAttribute('src');V.load();URL.revokeObjectURL(url);url=''}},
chk=()=>{if(I.hidden==on)on?close():open()};
new MutationObserver(chk).observe(I,{attributes:true,attributeFilter:['hidden']});new MutationObserver(()=>D.hidden?play():V.pause()).observe(D,{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',()=>{if(V.isConnected)document.hidden?V.pause():play()});chk()})();
