/* עיר הלב – מנוע משותף לכל 12 המקומות.
   כל עמוד קורא ל-City.start({...}) עם התוכן שלו ופונקציית game(api). */
(function(){
'use strict';
var BASE=(function(){var s=document.currentScript.src;return s.slice(0,s.indexOf('assets/core/'));})();
var A=function(p){return BASE+'assets/'+p;};
document.documentElement.style.setProperty('--spark','url('+A('ic/sparkle.webp')+')');
/* מדבקות האלבום (המספר המודפס על המדבקה) לפי כפולה; 71–82 = "סיימתי שבוע" */
function rng(a,b){var r=[];for(var i=a;i<=b;i++)r.push(i);return r}
var STK=[rng(1,5),rng(6,14),rng(15,21),rng(22,29),rng(30,34),rng(35,39),rng(40,44),rng(45,48),rng(49,54),rng(55,60),rng(61,65),rng(66,70)];
var PLACES=['מִגְדַּל הַתַּצְפִּית','שַׁעַר הָעִיר','תַּחֲנַת הָאוֹטוֹבּוּס','הַגַּלְגַּל הָעֲנָק','בֵּית הַמִּשְׁפָּט','גַּן הַסַּבְלָנוּת','שׁוּק הָעִיר','הַמִּסְעָדָה','תַּחֲנַת הַשִּׁדּוּר','הַמִּגְדַּלּוֹר','גֶּשֶׁר הַסְּלִיחָה','כִּכַּר הַמִּסְדָּר'];

/* תשובות מוכנות לשדות הכתיבה (לפי כפולה) */
var IDEAS={
  5:['חָשַׁבְתִּי שֶׁחָבֵר הִתְעַלֵּם מִמֶּנִּי – וְהוּא פָּשׁוּט לֹא שָׁמַע','חָשַׁבְתִּי שֶׁלָּקְחוּ לִי עִפָּרוֹן – וְהוּא נָפַל','חָשַׁבְתִּי שֶׁצּוֹחֲקִים עָלַי – וְצָחֲקוּ מִבְּדִיחָה'],
  6:['חִכִּיתִי בַּתּוֹר בְּלִי לִדְחֹף','לֹא צָעַקְתִּי כְּשֶׁאָחִי הִרְגִּיז','הִקְשַׁבְתִּי עַד הַסּוֹף'],
  7:['כָּל הַכָּבוֹד עַל הַצִּיּוּר הַיָּפֶה!','אֵיזֶה יֹפִי שֶׁהִצְלַחְתָּ!','שָׂמַחְתִּי בִּשְׁבִילֵךְ!'],
  9:['חָבֵר לֹא שִׁתֵּף אוֹתִי','קִבַּלְתִּי צִיּוּן טוֹב','אָחִי לָקַח לִי מַשֶּׁהוּ'],
  10:['כְּשֶׁאֲנִי אוֹמֵר/ת שְׁמַע יִשְׂרָאֵל','כְּשֶׁאֲנִי מִתְפַּלֵּל/ת','כְּשֶׁאַבָּא אוֹ אִמָּא מְחַבְּקִים'],
  11:['וִתַּרְתִּי לְאָחִי עַל הַתּוֹר','שִׂחַקְתִּי בַּמִּשְׂחָק שֶׁהֶחָבֵר רָצָה','סָלַחְתִּי לְחָבֵר שֶׁדָּחַף בְּטָעוּת']};
/* ---------- שמירת התקדמות (בדפדפן בלבד) ---------- */
var KEY='chaimbalev.v1'+(/\/lab\//.test(location.pathname)?'.lab':'');
/* צעירים / בוגרים: אותו ברקוד, בחירה אחת שנשמרת במכשיר. לבוגרים שמירה נפרדת.
   בשלב אב־הטיפוס פעיל רק ב-/lab/ או עם ?older=1 */
var LKEY='chaimbalev.level',OLDER_ON=/\/lab\//.test(location.pathname)||/[?&]older=1/.test(location.search);
var KEYB='chaimbalev.b1'+(/\/lab\//.test(location.pathname)?'.lab':'');
function getLevel(){try{var l=localStorage.getItem(LKEY);return l==='y'||l==='b'?l:null}catch(e){return null}}
function setLevel(l){try{if(l)localStorage.setItem(LKEY,l);else localStorage.removeItem(LKEY)}catch(e){}}
function pickLevel(done){var v=el('div','cb-veil cb-level','<div class="scroll"><h2>בְּאֵיזוֹ קְבוּצָה אֲנִי?</h2>'+
    '<div class="body"><p>אוֹתוֹ אַלְבּוּם – שְׁתֵּי רָמוֹת מִשְׂחָק.</p></div><div class="lvbtns">'+
    '<button class="stk" data-l="y">'+ic('heart')+'<b>צְעִירִים</b></button>'+
    '<button class="stk" data-l="b">'+ic('rank')+'<b>בּוֹגְרִים</b><small>כִּתּוֹת ה׳–ח׳</small></button></div>'+
    '<p class="lvnote">אֶפְשָׁר לְהַחְלִיף בְּכָל רֶגַע בְּכַרְטִיס הַפְּתִיחָה.</p></div>');
  document.body.appendChild(v);var undo=dialog(v,v.querySelector('.scroll'),null);
  [].forEach.call(v.querySelectorAll('[data-l]'),function(b){b.onclick=function(){setLevel(b.dataset.l);Sfx.ok();undo();v.remove();done(b.dataset.l)}});
  setTimeout(function(){try{v.querySelector('[data-l]').focus({preventScroll:true})}catch(e){}},0)}
/* טקסט חופשי שהילד כותב לא נשמר במכשיר – רק סימון שהמשימה בוצעה */
var PRIVATE=['patience','kudos','share','broadcast','light','flex','heart3','judge','today'];
function norm(s){if(!s||typeof s!=='object'||Array.isArray(s))s={};['done','stk','nitz','eng'].forEach(function(k){if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))s[k]={}});
  ['name','cls','calm','avatar'].forEach(function(k){if(s[k]!=null&&typeof s[k]!=='string')delete s[k]});delete s.fav;delete s.lead;if(s.g!=='m'&&s.g!=='f')delete s.g;
  if(typeof s.seen!=='number')delete s.seen;
  if(s.ck&&!(typeof s.ck==='object'&&typeof s.ck.n==='number'&&typeof s.ck.t==='number'&&typeof s.ck.st==='string'&&s.ck.st.length<20&&(s.ck.v==null||typeof s.ck.v==='number'||(Array.isArray(s.ck.v)&&s.ck.v.length<20&&s.ck.v.every(function(x){return typeof x==='number'})))))delete s.ck;
  Object.keys(s.done).forEach(function(k){var d=s.done[k];if(!d||typeof d!=='object')s.done[k]={t:0};else if(typeof d.sig!=='string'||!/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(d.sig))delete d.sig});
  PRIVATE.forEach(function(k){if(s[k]!=null&&s[k]!==1)s[k]=1});return s}
var Store={
  /* מכשיר משותף: אחרי 30 יום בלי שימוש ההתקדמות נמחקת מעצמה */
  get:function(){var s;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){s={}}s=norm(s);
    if(s.seen&&Date.now()-s.seen>30*864e5){Store.reset();s=norm({})}return s},
  set:function(fn){var s=Store.get();fn(s);s=norm(s);s.seen=Date.now();var j=JSON.stringify(s);
    try{localStorage.setItem(KEY,j);if(localStorage.getItem(KEY)!==j)throw 0}catch(e){
      try{Object.keys(s.done).forEach(function(k){delete s.done[k].sig});localStorage.setItem(KEY,JSON.stringify(s))}catch(e2){
        if(!Store.warned){Store.warned=1;setTimeout(function(){toast('הַהִתְקַדְּמוּת לֹא נִשְׁמֶרֶת בַּמַּכְשִׁיר הַזֶּה')},400)}}}
    return s},
  reset:function(){try{localStorage.removeItem(KEY)}catch(e){}}
};

/* ---------- צלילים (מסונתזים, רכים) ---------- */
var ac=null;
var MUTE=false;try{MUTE=localStorage.getItem('chaimbalev.mute')==='1'}catch(e){}
function ctx(){if(MUTE)return null;if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return null;if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state!=='running'&&ac.state!=='closed'){try{ac.resume()}catch(e){}}return ac}
function tone(f,d,type,vol,when,slide){var a=ctx();if(!a)return;var t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.18,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,vol,hp){var a=ctx();if(!a)return;var n=a.sampleRate*d,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);
  for(var i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);var s=a.createBufferSource();s.buffer=b;var f=a.createBiquadFilter();
  f.type='highpass';f.frequency.value=hp||1200;var g=a.createGain();g.gain.value=vol||.2;s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
var Sfx={
  sticker:function(){noise(.12,.12,2500);tone(520,.12,'triangle',.12,.05,780)},
  chime:function(){[784,988,1319].forEach(function(f,i){tone(f,.5,'sine',.12,i*.09)})},
  ok:function(){tone(660,.14,'triangle',.15);tone(990,.22,'triangle',.13,.1)},
  soft:function(){tone(300,.18,'sine',.12,0,220)},
  paper:function(){noise(.35,.09,900)},
  thud:function(){tone(140,.18,'sine',.3,0,70);noise(.08,.15,400)},
  stamp:function(){tone(110,.25,'sine',.35,0,60);noise(.12,.25,300)},
  note:function(f){tone(f,.6,'sine',.16);tone(f*2,.4,'sine',.04)},
  tick:function(){tone(1500,.04,'square',.04)}
};

/* ---------- עזרים ---------- */
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function sparks(x,y,n){for(var i=0;i<(n||14);i++){var s=el('i','spark');s.style.left=x+'px';s.style.top=y+'px';
  var a=Math.random()*6.28,r=40+Math.random()*90;s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');
  document.body.appendChild(s);setTimeout(s.remove.bind(s),1400)}}
/* כפולות שיש להן סרטון ב-videos/pNN.mp4 – להוסיף מספר כשמעלים קובץ */
var VIDEOS=[1,2,3,4,5,6,7,8,9,10,11,12];
function ic(n){var f=n.indexOf('feel:')==0?'feel/'+n.slice(5):'ic/'+n;return '<img class="ic" src="'+A(f+'.webp')+'" alt="">'}
/* שמירת תמונה (תעודה): הורדה רגילה, ובדפדפנים פנימיים (וואטסאפ/אינסטגרם) – תצוגה ללחיצה ארוכה */
function saveImage(url,name){var inapp=/FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)|GSA\//.test(navigator.userAgent);var a=document.createElement('a');
  if(!inapp&&'download' in a){a.download=name;a.href=url;document.body.appendChild(a);a.click();a.remove();return}
  var o=el('div','cb-save','<div class="in"><img alt="תְּעוּדָה" src="'+url+'"><p>לְחִיצָה אֲרֻכָּה עַל הַתְּעוּדָה – וּבוֹחֲרִים "שְׁמִירַת תְּמוּנָה"</p><button class="go">סְגִירָה</button></div>');
  o.querySelector('button').onclick=function(){o.remove()};o.onclick=function(e){if(e.target===o)o.remove()};document.body.appendChild(o)}
function toast(t){var e=el('div','cb-toast',t);e.setAttribute('role','status');document.body.appendChild(e);setTimeout(e.remove.bind(e),2700)}
/* נגישות: חלון קופץ = דיאלוג. הפוקוס נכנס פנימה, Tab נשאר בפנים, Escape סוגר (רק אם מותר לסגור), והפוקוס חוזר בסגירה */
var FOC='a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select,[tabindex]:not([tabindex="-1"])',dlgN=0;
function focusLost(){var a=document.activeElement;return !a||a===document.body||!a.isConnected}
function dialog(v,box,close){
  v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');
  var h=box.querySelector('h2,.vt,.big');if(h){if(!h.id)h.id='cb-dlg'+(++dlgN);v.setAttribute('aria-labelledby',h.id)}
  [].forEach.call(box.querySelectorAll('img:not([alt])'),function(i){i.alt=''});
  [].forEach.call(box.querySelectorAll('textarea,input:not([type=hidden])'),function(f){if(f.getAttribute('aria-label'))return;
    var p=f.previousElementSibling;while(p&&p.tagName!=='P')p=p.previousElementSibling;if(p&&p.textContent.trim())f.setAttribute('aria-label',p.textContent.trim())});
  var back=document.activeElement;box.setAttribute('tabindex','-1');
  setTimeout(function(){if(document.body.contains(v)&&!v.contains(document.activeElement))try{box.focus({preventScroll:true})}catch(e){}},60);
  function key(e){if(!document.body.contains(v)){removeEventListener('keydown',key,true);return}
    var all=document.querySelectorAll('.cb-veil,.cb-intro');if(all[all.length-1]!==v)return;
    if(e.key==='Escape'&&close){e.preventDefault();close();return}
    if(e.key!=='Tab')return;
    var f=[].filter.call(box.querySelectorAll(FOC),function(x){return x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden'}),a=document.activeElement,i=f.indexOf(a);
    if(!f.length){e.preventDefault();return}
    if(!v.contains(a)||(e.shiftKey&&(i<=0))||(!e.shiftKey&&i===f.length-1)){e.preventDefault();(e.shiftKey?f[f.length-1]:f[0]).focus()}}
  addEventListener('keydown',key,true);
  return function(){removeEventListener('keydown',key,true);
    setTimeout(function(){if(!focusLost()||document.querySelector('.cb-veil'))return;
      if(back&&back!==document.body&&document.body.contains(back))try{back.focus({preventScroll:true})}catch(e){}},0)}}
function speak(text,lang){if(MUTE)return;try{var u=new SpeechSynthesisUtterance(text);u.lang=lang||'en-US';var vs=speechSynthesis.getVoices(),L=(u.lang||'').slice(0,2),v=vs.filter(function(x){return x.lang&&x.lang.replace('_','-').indexOf(u.lang)===0})[0]||vs.filter(function(x){return x.lang&&x.lang.indexOf(L)===0})[0];if(v)u.voice=v;else if(!vs.length){}u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

/* פילטרים של מכחול/כתם צבעי מים */
function filters(){
  var s='<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+
  '<filter id="cb-brush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035 .09" numOctaves="3" seed="7"/>'+
  '<feDisplacementMap in="SourceGraphic" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter>'+
  '<filter id="cb-blot" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="3"/>'+
  '<feDisplacementMap in="SourceGraphic" scale="12" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
  document.body.insertAdjacentHTML('afterbegin',s);
  var sky=el('div','cb-sky');sky.setAttribute('aria-hidden','true');
  sky.innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 1200 600"><filter id="cb-cl" x="0" y="0" width="100%" height="100%">'+
   '<feTurbulence type="fractalNoise" baseFrequency=".0024 .0055" numOctaves="5" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 3 -1.55"/></filter>'+
   '<rect width="1200" height="600" filter="url(#cb-cl)"/></svg>';
  document.body.insertBefore(sky,document.body.firstChild.nextSibling);
}

/* ========== המצלמה: עולם בפנורמה שגוררים ומתקרבים אליו ========== */
function Camera(cam,world,ratio){
  var self=this,W,H,bw,bh,z=1,ox=0,oy=0,px=0,py=0,tx=0,ty=0;
  this.fit=function(){W=innerWidth;H=innerHeight;
    if(W/H>ratio){bw=W+28;bh=bw/ratio}else{bh=H+20;bw=bh*ratio}
    world.style.width=bw+'px';world.style.height=bh+'px';world.style.fontSize=(bw/100)+'px';self.clamp();self.apply()};
  this.clamp=function(){var mw=bw*z-W,mh=bh*z-H;ox=Math.min(0,Math.max(-mw,ox));oy=Math.min(0,Math.max(-mh,oy))};
  this.apply=function(){world.style.setProperty('--z',z);tx=Math.min(0,Math.max(W-bw*z,ox+px));ty=Math.min(0,Math.max(H-bh*z,oy+py));
    world.style.transform='translate3d('+tx+'px,'+ty+'px,0) scale('+z+')'};
  this.parallax=function(x,y){px=x;py=y;self.apply()};
  /* מרכז את המצלמה על נקודה באחוזים, אופציונלית עם זום */
  /* השטח הפנוי באמת: בלי הכותרת, הטור השמאלי ומגש הבחירה */
  function free(){var T=0,B=0,L=0,R=0,q=function(s){var e=document.querySelector(s);if(!e)return null;var r=e.getBoundingClientRect();return r.width&&r.height?r:null},r;
    if((r=q('.cb-title')))T=Math.min(H*.3,r.bottom);
    if((r=q('.cb-tray'))||(r=q('.goldtray')))B=Math.min(H*.55,H-r.top);else if((r=q('.cb-ribbon')))B=Math.min(H*.2,H-r.top);
    if((r=q('.cb-why')))L=Math.min(W*.2,r.right+4);
    return{x:(L+W-R)/2,y:(T+H-B)/2}}
  var last=null,moved=false;
  this.focus=function(x,y,zoom,instant){zoom=zoom||1;if(W<H)zoom=1+(zoom-1)*.3;z=zoom;var c=free();ox=c.x-bw*z*x/100;oy=c.y-bh*z*y/100;self.clamp();
    last=[x,y,zoom];moved=false;world.classList.toggle('glide',!instant);self.apply();return wait(instant?0:1100)};
  /* מגש נפתח/נסגר – מרכזים מחדש את מה שהמצלמה הראתה (אם לא גררו בינתיים) */
  this.refocus=function(){if(!last||moved)return;var c=free();ox=c.x-bw*z*last[0]/100;oy=c.y-bh*z*last[1]/100;self.clamp();world.classList.add('glide');self.apply()};
  this.toWorld=function(cx,cy){return{x:(cx-tx)/(bw*z)*100,y:(cy-ty)/(bh*z)*100}};
  this.toScreen=function(x,y){return{x:tx+bw*z*x/100,y:ty+bh*z*y/100}};
  this.size=function(){return{bw:bw,bh:bh,z:z,W:W,H:H}};
  /* גרירה: רק אחרי תזוזה של 7px, כדי שהקשות ימשיכו לעבוד */
  var down=null,dragged=false;
  cam.addEventListener('pointerdown',function(e){if(e.target.closest('[data-nodrag]'))return;down={x:e.clientX,y:e.clientY,ox:ox,oy:oy,id:e.pointerId};dragged=false});
  cam.addEventListener('pointermove',function(e){if(!down||e.pointerId!==down.id)return;var dx=e.clientX-down.x,dy=e.clientY-down.y;
    if(!dragged&&Math.hypot(dx,dy)>7){dragged=true;cam.setPointerCapture(e.pointerId);cam.classList.add('dragging');world.classList.remove('glide')}
    if(dragged){moved=true;ox=down.ox+dx;oy=down.oy+dy;self.clamp();self.apply()}});
  function up(){down=null;cam.classList.remove('dragging');setTimeout(function(){dragged=false},0)}
  cam.addEventListener('pointerup',up);cam.addEventListener('pointercancel',up);
  cam.addEventListener('click',function(e){if(dragged){e.stopPropagation();e.preventDefault()}},true);
  addEventListener('resize',function(){self.fit()});
}

/* ========== City.start ========== */
function start(cfg){
  if(cfg.older&&OLDER_ON&&!cfg._lv){var lv=getLevel();
    if(!lv){var go=function(){pickLevel(function(){start(cfg)})};if(document.body)go();else document.addEventListener('DOMContentLoaded',go);return}
    if(lv==='b'){cfg=Object.assign({},cfg,cfg.older);KEY=KEYB}cfg._lv=lv}
  document.documentElement.lang='he';document.documentElement.dir='rtl';
  filters();
  var n=cfg.n, st=Store.get();
  var cam=el('div');cam.id='cam';var world=el('div','world');cam.appendChild(world);document.body.appendChild(cam);
  var img=new Image();img.className='bg';img.alt='';img.src=A('album/'+cfg.pano+'.webp');world.appendChild(img);
  var camera=new Camera(cam,world,cfg.ratio);camera.fit();
  var hasFocus=cfg.start?camera.focus(cfg.start[0],cfg.start[1],cfg.start[2]||1,true):camera.focus(50,50,1,true);

  /* כותרת המקום */
  var title=el('div','cb-title',cfg.place+'<small>כְּפוּלָה '+n+' · '+(cfg.title||'')+'</small>');document.body.appendChild(title);
  /* מגש בחירה נכנס/יוצא – המצלמה מפנה לו מקום */
  /* תוויות בעולם שנבלעות מתחת לכפתורי המסך – נעלמות בעדינות עד שמזיזים */
  (function(){var CH='.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.cb-ribbon,.cb-tray,.goldtray,.stormhud',WT='.tag,.nz-hide,.case-n,.plank.nailed';
    function hit(a,b){return a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-2&&b.top<a.bottom-2}
    setInterval(function(){var cs=[].slice.call(document.querySelectorAll(CH)).filter(function(c){var st=getComputedStyle(c);return c.getClientRects().length&&st.visibility!=="hidden"&&+st.opacity>.05}).map(function(c){return c.getBoundingClientRect()});
      [].forEach.call(world.querySelectorAll(WT),function(t){var r=t.getBoundingClientRect(),u=false;for(var i=0;i<cs.length;i++)if(hit(r,cs[i])){u=true;break}t.classList.toggle('cb-tuck',u)})},300)})();
  (function(){var had=false;new MutationObserver(function(){var has=!!document.querySelector('.cb-tray,.goldtray');if(has!==had){had=has;setTimeout(camera.refocus,30)}}).observe(document.body,{childList:true})})();
  /* למה? */
  var why=el('button','cb-why','לָמָּה?');why.setAttribute('aria-label','לָמָּה? – '+cfg.place);document.body.appendChild(why);
  why.onclick=function(){Sfx.paper();openPanel('teal','<h2>'+cfg.why[0]+'</h2><div class="body"><p>'+cfg.why[1]+'</p>'+
    (cfg.quote?'<h3>מִן הַמְּקוֹרוֹת</h3><p class="quote">"'+cfg.quote[0]+'"<small>('+cfg.quote[1]+')</small></p>':'')+
    (cfg.ours?'<h3>בַּמִּלִּים שֶׁלָּנוּ</h3><p>'+cfg.ours+'</p>':'')+'</div>')};
  /* חזרה לעיר הלב: סמל חיילי האור */
  var home=el('a','cb-home','<img src="'+A('album/logo-soldiers.webp')+'" alt="חזרה לעיר הלב">');home.href=BASE+'index.html';document.body.appendChild(home);
  /* EngliShalhevot */
  var eng=el('button','cb-eng','<img src="'+A('album/englishalhevot.webp')+'" alt="EngliShalhevot">');document.body.appendChild(eng);
  var SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  eng.onclick=function(){Sfx.paper();var rows=cfg.english.map(function(p,i){return '<div class="eng-row"><button class="say" data-say="'+i+'" aria-label="הַשְׁמָעָה">'+SPK+'</button>'+
     '<span class="en">'+p[0]+'</span><span>'+p[1]+'</span></div>'}).join('');
    var v=openPanel('pink','<img class="logo" src="'+A('album/englishalhevot.webp')+'" alt="EngliShalhevot"><div class="body">'+rows+'</div>');
    v.querySelectorAll('[data-say]').forEach(function(b){b.onclick=function(){speak(cfg.english[+b.dataset.say][0]);
      Store.set(function(s){s.eng=s.eng||{};s.eng[n]=1})}})};
  /* היד והחפץ */
  var hand=el('div','cb-hand','<div class="hb"><img src="'+A('album/'+cfg.hand.img+'.webp')+'" alt=""></div>');
  hand.style.width=cfg.hand.w||'30vw';if(cfg.hand.origin)hand.querySelector('img').style.transformOrigin=cfg.hand.origin;hand.style[cfg.hand.side||'right']=cfg.hand.off||'0';if(cfg.hand.maxw)hand.style.maxWidth=cfg.hand.maxw;
  document.body.appendChild(hand);
  /* הידיים חיות: לחיצה מניעה את היד ומפעילה את הכפולה */
  var hImg=hand.querySelector('img');hImg.setAttribute('role','button');hImg.setAttribute('tabindex','0');hImg.alt='זֶה בַּיָּדַיִם שֶׁלִּי: '+cfg.mine;
  var MOV={
    lift:[{transform:'none'},{transform:'translateY(-14%) rotate(-4deg)',offset:.4},{transform:'translateY(-10%) rotate(3deg)',offset:.7},{transform:'none'}],
    peek:[{transform:'none'},{transform:'translateY(-22%) scale(1.06)',offset:.35},{transform:'translateY(-20%) scale(1.06)',offset:.75},{transform:'none'}],
    turn:[{transform:'none'},{transform:'rotate(-24deg)',offset:.35},{transform:'rotate(12deg)',offset:.7},{transform:'none'}],
    twirl:[{transform:'none'},{transform:'translateY(-8%) rotate(-12deg)',offset:.3},{transform:'translateY(-10%) rotate(10deg)',offset:.65},{transform:'none'}],
    pull:[{transform:'none'},{transform:'translateY(10%) rotate(14deg)',offset:.4},{transform:'translateY(8%) rotate(12deg)',offset:.6},{transform:'none'}],
    pour:[{transform:'none'},{transform:'rotate(-28deg) translateY(-6%)',offset:.35},{transform:'rotate(-30deg) translateY(-6%)',offset:.75},{transform:'none'}],
    strike:[{transform:'none'},{transform:'translateY(-10%) rotate(18deg)',offset:.3},{transform:'translateY(6%) rotate(-16deg)',offset:.45},{transform:'translateY(2%) rotate(-6deg)',offset:.6},{transform:'none'}],
    stir:[{transform:'none'},{transform:'translate(-6%,-3%) rotate(-8deg)',offset:.25},{transform:'translate(6%,-6%) rotate(8deg)',offset:.5},{transform:'translate(-4%,-3%) rotate(-5deg)',offset:.75},{transform:'none'}],
    slide:[{transform:'none'},{transform:'translateX(-3%) translateY(-4%)',offset:.25},{transform:'translateX(3%) translateY(-4%)',offset:.5},{transform:'translateX(-2%) translateY(-3%)',offset:.75},{transform:'none'}],
    raise:[{transform:'none'},{transform:'translateY(-18%) rotate(-3deg)',offset:.4},{transform:'translateY(-16%) rotate(3deg)',offset:.7},{transform:'none'}],
    press:[{transform:'none'},{transform:'translateY(6%) scale(.97)',offset:.3},{transform:'translateY(-4%)',offset:.6},{transform:'none'}],
    wave:[{transform:'none'},{transform:'rotate(-10deg)',offset:.25},{transform:'rotate(9deg)',offset:.5},{transform:'rotate(-6deg)',offset:.75},{transform:'none'}]};
  /* אפקט בתוך הכפולה – החפץ שבידיים "מפעיל" את המקום */
  function fxLayer(cls,ms){var d=el('div','hfx '+cls);document.body.appendChild(d);setTimeout(function(){d.remove()},ms||1800);return d}
  var FX={
    peek:function(){fxLayer('hfx-peek',1900)},
    glow:function(x,y){var d=fxLayer('hfx-glow',1600);d.style.left=x+'px';d.style.top=y+'px'},
    drops:function(x,y,spread){for(var i=0;i<22;i++){var d=fxLayer('hfx-drop',1500);d.style.left=(x+(Math.random()-.5)*(spread||260))+'px';d.style.top=(y+Math.random()*40)+'px';d.style.animationDelay=(Math.random()*.5)+'s'}},
    rain:function(){for(var i=0;i<34;i++){var d=fxLayer('hfx-drop',1700);d.style.left=(Math.random()*innerWidth)+'px';d.style.top='-20px';d.style.animationDuration=(1+Math.random()*.5)+'s';d.style.animationDelay=(Math.random()*.6)+'s'}},
    beam:function(x,y){var d=fxLayer('hfx-beam',1700);d.style.left=x+'px';d.style.top=y+'px'},
    ring:function(x,y){var d=fxLayer('hfx-ring',900);d.style.left=x+'px';d.style.top=y+'px';document.body.animate([{transform:'none'},{transform:'translate(3px,-2px)'},{transform:'translate(-3px,2px)'},{transform:'none'}],{duration:260,delay:250})},
    notes:function(x,y){var c=['#e8b23a','#3f9e8f','#d45a7a','#5b7fd1'];for(var i=0;i<9;i++){var d=fxLayer('hfx-note',1800);d.textContent=i%2?'\u266A':'\u266B';d.style.color=c[i%4];d.style.left=(x+(Math.random()-.5)*200)+'px';d.style.top=y+'px';d.style.animationDelay=(i*.08)+'s'}},
    swirl:function(x,y){for(var i=0;i<12;i++){var d=fxLayer('hfx-swirl',1500);d.style.left=x+'px';d.style.top=y+'px';d.style.setProperty('--a',(i*30)+'deg');d.style.animationDelay=(i*.04)+'s'}},
    pulse:function(){fxLayer('hfx-pulse',1200)}};
  function useHand(e){var H=cfg.hand;hand.classList.remove('nudge');hImg.animate(MOV[H.move||'lift'],{duration:H.dur||900,easing:'cubic-bezier(.45,.05,.35,1)'});Sfx.ok();
    setTimeout(function(){var b=hImg.getBoundingClientRect(),x=b.left+b.width*(H.tip?H.tip[0]:.5),y=b.top+b.height*(H.tip?H.tip[1]:.2);sparks(x,y,12);
      if(H.fx&&FX[H.fx])FX[H.fx](x,y)},(H.dur||900)*.35);
    if(H.act)H.act(api);else if(lastSay){guide.classList.remove('off');guide.animate([{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'none'}],{duration:400})}}
  /* פגיעה רק בחלק המצויר של היד (לא בשקיפות) – כדי לא לחסום את הכפולה */
  var hc=null;hImg.addEventListener('load',function(){try{hc=document.createElement('canvas');hc.width=hImg.naturalWidth;hc.height=hImg.naturalHeight;hc.getContext('2d').drawImage(hImg,0,0)}catch(e){hc=null}});
  function onHand(x,y){var b=hImg.getBoundingClientRect();if(x<b.left||x>b.right||y<b.top||y>b.bottom)return false;if(!hc)return true;
    try{return hc.getContext('2d').getImageData((x-b.left)/b.width*hc.width|0,(y-b.top)/b.height*hc.height|0,1,1).data[3]>40}catch(e){return true}}
  addEventListener('click',function(e){if(document.querySelector('.cb-veil,.cb-intro')||document.body.classList.contains('hand-lock'))return;var t=e.target;if(t.closest&&t.closest('.cb-tray,.cb-guide,.cb-dim,.cb-title,.cb-why,.cb-eng,.cb-home,.tool-layer,.cb-ribbon,[data-nodrag],.cb-mute'))return;if(onHand(e.clientX,e.clientY)){e.stopPropagation();e.preventDefault();useHand()}},true);hImg.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();useHand()}});
  setTimeout(function(){hand.classList.add('nudge')},6000);
  var ribbon=el('div','cb-ribbon','זֶה בַּיָּדַיִם שֶׁלִּי: <b>'+cfg.mine+'</b>');document.body.appendChild(ribbon);
  /* ניצוצי המדריכה */
  var guide=el('div','cb-guide off','<div class="cb-bubble"></div><img class="nz" src="'+BASE+'img/firefly.png" alt="ניצוצי">');document.body.appendChild(guide);
  var bubble=guide.querySelector('.cb-bubble');bubble.setAttribute('aria-live','polite');bubble.setAttribute('role','status');
  /* בועה עם כפתור = דיאלוג קצר (העולם מתעמעם מאחור); בועה בלי כפתור מתכווצת לניצוצי אחרי זמן קריאה או במגע בעולם */
  var dim=el('div','cb-dim');dim.setAttribute('data-nodrag','');document.body.appendChild(dim);var miniT=0;
  function miniLater(h){var len=String(h).replace(/<[^>]*>/g,'').length;miniT=setTimeout(function(){guide.classList.add('mini')},Math.max(4500,Math.min(12000,len*80)))}
  var nzi=guide.querySelector('.nz');nzi.setAttribute('role','button');nzi.setAttribute('tabindex','0');nzi.alt='מָה אָמְרָה נִיצוֹצִי?';nzi.removeAttribute('aria-label');
  nzi.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();nzi.onclick(e)}});
  nzi.onclick=function(e){e.stopPropagation();if(guide.classList.contains('mini')){guide.classList.remove('mini');clearTimeout(miniT);miniLater(bubble.textContent)}};
  addEventListener('pointerdown',function(e){if(dim.classList.contains('on')||guide.classList.contains('off'))return;var t=e.target;
    if(t.closest&&t.closest('.cb-guide,.cb-veil,.cb-intro'))return;if(bubble.querySelector('.go'))return;clearTimeout(miniT);guide.classList.add('mini')},true);
  /* ניצוצי המוסתרת */
  if(cfg.nitz){var nz=el('button','nz-hide','<img src="'+A('album/nitzotzi-binoc.webp')+'" alt="">');nz.style.left=cfg.nitz[0]+'%';nz.style.top=cfg.nitz[1]+'%';
    if(cfg.nitz[2])nz.style.width=cfg.nitz[2]+'%';nz.setAttribute('aria-label','ניצוצי מתחבאת כאן');world.appendChild(nz);
    nz.onclick=function(e){Sfx.chime();sparks(e.clientX,e.clientY,22);toast('מְצָאתֶם אֶת נִיצוֹצִי!');nz.style.transition='transform .6s,opacity .6s';
      nz.style.transform='translate(-50%,-180%) scale(1.6)';nz.style.opacity='0';Store.set(function(s){s.nitz=s.nitz||{};s.nitz[n]=1})};
    if(st.nitz&&st.nitz[n])nz.style.opacity='.55';}

  /* פרלקסה: הטיית טלפון / עכבר – העולם והיד זזים בכיוונים הפוכים */
  function par(x,y){camera.parallax(x*14,y*10);hand.style.transform='translate('+(-x*16)+'px,'+(-y*8)+'px)'}
  addEventListener('deviceorientation',function(e){if(e.gamma==null)return;par(Math.max(-1,Math.min(1,e.gamma/30)),Math.max(-1,Math.min(1,(e.beta-45)/30)))});
  if(matchMedia('(pointer:fine)').matches)addEventListener('mousemove',function(e){par(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)});

  function openPanel(color,html){var v=el('div','cb-veil');var s=el('div','panel '+color,'<button class="x" aria-label="סְגִירָה">✕</button>'+html);v.appendChild(s);document.body.appendChild(v);
    var undo=dialog(v,s,function(){close()});function close(){v.remove();undo()}s.querySelector('.x').onclick=close;v.addEventListener('click',function(e){if(e.target===v)close()});
    v.close=close;return v}
  function openScroll(html,opt){opt=opt||{};var v=el('div','cb-veil');var s=el('div','scroll'+(opt.tall?' tall':''),
      (opt.noclose?'':'<button class="x" aria-label="סגירה">✕</button>')+html);v.appendChild(s);document.body.appendChild(v);
    var undo=dialog(v,s,opt.noclose?null:function(){close()});
    function close(){v.remove();undo();if(opt.onclose)opt.onclose()}
    if(!opt.noclose){s.querySelector('.x').onclick=close;v.addEventListener('click',function(e){if(e.target===v)close()})}
    var ta=s.querySelector('textarea,input.c');if(ta&&IDEAS[n])ideas(ta,IDEAS[n]);
    v.close=close;return v}
  /* כתיבה לא חובה: תשובות מוכנות בהקשה, או "אֲנִי אַגִּיד בְּעַל פֶּה" (לעבודה בזוגות, לילדים שקשה להם לכתוב) */
  function ideas(ta,list){var row=el('div','ideas');row.setAttribute('role','group');row.setAttribute('aria-label','רַעֲיוֹנוֹת');
    list.concat(['🗣 אֲנִי אַגִּיד בְּעַל פֶּה']).forEach(function(t,i){var c=el('button','chip',t);c.type='button';
      c.onclick=function(){ta.value=i<list.length?t:'(אָמַרְתִּי בְּעַל פֶּה)';[].forEach.call(row.children,function(o){o.setAttribute('aria-pressed',o===c)});ta.dispatchEvent(new Event('input'));Sfx.tick()};row.appendChild(c)});
    ta.insertAdjacentElement(ta.tagName==='INPUT'?'afterend':'afterend',row);if(ta.tagName==='INPUT'){var p=ta.closest('p');if(p)p.after(row)}}

  var lastSay='';
  /* ---------- api למשחק ---------- */
  var api={
    resume:null,
    /* נקודת שמירה באמצע כפולה (מספר שלב או רשימת מספרים) – לחזרה אחרי רענון */
    mark:function(v){Store.set(function(s){s.ck={n:n,st:'mid',v:v,t:Date.now()}})},
    n:n,world:world,camera:camera,A:A,el:el,wait:wait,shuffle:shuffle,sfx:Sfx,sparks:sparks,toast:toast,speak:speak,store:Store,scroll:openScroll,
    focus:function(x,y,z,i){return camera.focus(x,y,z,i)},
    /* ניצוצי מדברת. אם ניתן כפתור – מחכה ללחיצה */
    ic:ic,
    say:function(html,btn){guide.classList.remove('off','mini');bubble.innerHTML=html;lastSay=html;Sfx.tick();Voice.play(bubble);clearTimeout(miniT);
      if(!btn){dim.classList.remove('on');miniLater(html);return Promise.resolve()}
      dim.classList.add('on');
      return new Promise(function(r){var b=el('button','go',btn);bubble.appendChild(b);b.onclick=function(){Sfx.ok();dim.classList.remove('on');r()};
        /* מקלדת / קורא מסך: הכפתור היחיד שפעיל עכשיו מקבל את הפוקוס */
        setTimeout(function(){if(document.body.contains(b)&&!document.querySelector('.cb-veil,.cb-intro'))try{b.focus({preventScroll:true})}catch(e){}},0)})},
    hush:function(){Voice.stop();guide.classList.add('off');dim.classList.remove('on');clearTimeout(miniT)},
    /* אלמנט בעולם במיקום באחוזים */
    put:function(node,x,y,w){if(typeof node==='string')node=el('div','w',node);else node.classList.add('w');node.style.left=x+'%';node.style.top=y+'%';
      if(w!=null)node.style.width=w+'%';world.appendChild(node);return node},
    /* בועת דיבור / תווית בתוך האיור */
    bubble:function(html,x,y,cls){var b=el('div','wb'+(cls?' '+cls:''),html);b.style.left=x+'%';b.style.top=y+'%';world.appendChild(b);return b},
    tag:function(html,x,y,cls){var b=el('div','tag'+(cls?' '+cls:''),html);b.style.left=x+'%';b.style.top=y+'%';world.appendChild(b);return b},
    /* נקודה לחיצה בעולם; מחזירה את האלמנט. r באחוזי רוחב */
    hot:function(x,y,r,fn,ring,label){var h=el('button','hot'+(ring?' ring':''));h.type='button';
      if(fn){h.setAttribute('aria-label',label||'כָּאן')}else{h.setAttribute('aria-hidden','true');h.tabIndex=-1}h.style.left=x+'%';h.style.top=y+'%';h.style.width=h.style.height=(2*r)+'em';
      h.onclick=function(e){fn&&fn(e,h)};world.appendChild(h);return h},
    /* מדבקה (תמונה מרובעת) שנדבקת בעולם */
    sticker:function(src,x,y,w,label){var s=el('div','sticker-img peel','<img src="'+src+'" alt="'+(label||'')+'">');s.style.left=x+'%';s.style.top=y+'%';
      s.style.width=s.style.height=w+'%';world.appendChild(s);Sfx.sticker();return s},
    /* מגש בחירה: מחזיר Promise עם הבחירה. options: [{html, ok}] */
    choose:function(options,opt){opt=opt||{};var tray=el('div','cb-tray');tray.setAttribute('data-nodrag','');document.body.appendChild(tray);
      return new Promise(function(res){options.forEach(function(o,i){var b=el('button','stk',o.html);if(opt.nums)b.insertAdjacentHTML('afterbegin','<span class="num">'+(i+1)+'</span>');
        b.onclick=function(){if(o.ok===false){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');Sfx.soft();if(o.hint)api.say(o.hint);return}
          b.classList.add('ok');Sfx.ok();setTimeout(function(){tray.remove();res(o)},opt.keep||380)};tray.appendChild(b)});
        tray.setAttribute('role','group');[].forEach.call(tray.querySelectorAll('img:not([alt])'),function(i){i.alt=''});setTimeout(function(){var f=tray.querySelector('button');if(f&&focusLost()&&!document.querySelector('.cb-veil,.cb-intro'))try{f.focus({preventScroll:true})}catch(e){}},0)})},
    /* שעון משחק (לא חוסם): מחזיר {stop()→שניות, over, add(n)} */
    timer:function(sec,icon){var hud=el('div','stormhud solo','<span class="tm"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle class="r" cx="22" cy="22" r="18"/></svg><b>'+sec+'</b></span>'+(icon?'<span class="ct"></span>':''));
      hud.setAttribute('data-nodrag','');document.body.appendChild(hud);var t0=Date.now(),T={over:false,hud:hud,
      set:function(h){var c=hud.querySelector('.ct');if(c)c.innerHTML=h},
      stop:function(){clearInterval(iv);hud.remove();return Math.round((Date.now()-t0)/1000)}};
      var iv=setInterval(function(){var q=Math.max(0,sec-(Date.now()-t0)/1000);hud.querySelector('b').textContent=Math.ceil(q);hud.querySelector('.r').style.strokeDashoffset=113*(1-q/sec);
        hud.classList.toggle('low',q<sec*.2);if(q<=0&&!T.over){T.over=true;hud.classList.add('out');toast('הַזְּמַן נִגְמַר – אֲבָל מַמְשִׁיכִים עַד הַסּוֹף!')}},250);return T},
    /* סיום: חתימה על המגילה */
    finish:function(extra){return finish(extra)}
  };

  function finish(extra){
    if(hasVid&&!finish.vid){finish.vid=1;api.hush();playing=false;Store.set(function(s){s.ck={n:n,st:'sign',t:Date.now()}});
      return new Promise(function(r){showVideo('לַחֲתִימָה ←',function(){finish(extra).then(r)})})}
    api.hush();playing=false;Store.set(function(s){s.ck={n:n,st:'sign',t:Date.now()}});
    return new Promise(function(res){
      var v=openScroll('<h2>יוֹמַן הַמְּפַקֵּד/ת</h2><div class="body"><p style="font-size:1.12em">'+cfg.declaration+'</p>'+(extra||'')+'</div>'+
        '<div class="sign"><canvas></canvas><span>חִתְמוּ כָּאן בָּאֶצְבַּע · חֲתִימַת הַמְּפַקֵּד/ת</span></div>'+
        '<div class="btns"><button class="go stampsig" type="button">'+ic('seal')+' חוֹתֶמֶת בִּלְחִיצָה</button><button class="go" data-ok>חָתַמְתִּי!</button></div>',{noclose:true});
      var cv=v.querySelector('canvas'),c2=cv.getContext('2d'),r,dpr=devicePixelRatio||1,inked=0,last=null;
      function sizeCv(){r={width:cv.offsetWidth,height:cv.offsetHeight};cv.width=r.width*dpr;cv.height=r.height*dpr;c2.setTransform(dpr,0,0,dpr,0,0);
        c2.lineWidth=3.2;c2.lineCap=c2.lineJoin='round';c2.strokeStyle='#3d2f6b'}
      sizeCv();
      /* סיבוב מסך: הקנבס מתאים את עצמו מחדש (והחתימה מתחילה מחדש) */
      function onRs(){if(!document.body.contains(cv)){removeEventListener('resize',onRs);return}if(Math.abs(cv.offsetWidth-r.width)<2&&Math.abs(cv.offsetHeight-r.height)<2)return;
        var had=inked>0;sizeCv();inked=0;last=null;if(had)api.toast('הַמָּסָךְ הִסְתּוֹבֵב – חִתְמוּ שׁוּב')}
      addEventListener('resize',onRs);
      /* חלופה בלי אצבע (מקלדת, שלט, קושי מוטורי): חותמת לב בלחיצה */
      v.querySelector('.stampsig').onclick=function(){var im=new Image();im.onload=function(){c2.clearRect(0,0,r.width,r.height);var h=r.height*.86,w=h*im.width/im.height;
          c2.drawImage(im,(r.width-w)/2,(r.height-h)/2,w,h);inked=999;Sfx.stamp()};im.src=A('ic/seal.webp')};
      cv.addEventListener('pointerdown',function(e){cv.setPointerCapture(e.pointerId);var b=cv.getBoundingClientRect();last=[e.clientX-b.left,e.clientY-b.top]});
      cv.addEventListener('pointermove',function(e){if(!last)return;var b=cv.getBoundingClientRect(),p=[e.clientX-b.left,e.clientY-b.top];
        c2.beginPath();c2.moveTo(last[0],last[1]);c2.lineTo(p[0],p[1]);c2.stroke();inked+=Math.hypot(p[0]-last[0],p[1]-last[1]);last=p});
      cv.addEventListener('pointerup',function(){last=null});
      v.querySelector('[data-ok]').onclick=function(){
        if(inked<40){api.toast('חִתְמוּ בָּאֶצְבַּע');return}
        var sm=document.createElement('canvas'),sw=Math.min(240,cv.width);sm.width=sw;sm.height=Math.max(1,Math.round(cv.height*sw/cv.width));sm.getContext('2d').drawImage(cv,0,0,sm.width,sm.height);var sig=sm.toDataURL('image/png');
        Store.set(function(s){s.done=s.done||{};s.done[n]={sig:sig,t:Date.now()};if(s.ck&&s.ck.n===n)delete s.ck});
        Sfx.stamp();var stp=el('div','stamp','נִכְבַּשׁ!<br>'+ic('seal'));v.querySelector('.scroll').appendChild(stp);

        var b=v.querySelector('.btns');b.innerHTML='';
        var next=n<12?'<a class="go" href="'+BASE+'p'+String(n+1).padStart(2,'0')+'.html">אֶל '+PLACES[n]+' ←</a>':'';
        b.innerHTML='<a class="go pink" href="'+BASE+'index.html">לְעִיר הַלֵּב</a>'+next;if(hasVid){var rv=el('button','go vagain',ic('binoculars')+' לַסִּרְטוֹן שׁוּב');rv.type='button';rv.onclick=function(){showVideo('סְגִירָה')};b.appendChild(rv)}
        sparks(innerWidth/2,innerHeight/2,30);setTimeout(Sfx.chime,300);try{b.querySelector('a').focus({preventScroll:true})}catch(e){}res();
      };
    });
  }

  /* פתיחה */
  var intro=el('div','cb-intro','<div class="card"><div class="n">'+n+'</div><br><div class="big">'+cfg.place+'</div>'+
    (function(){var st=Store.get(),dn=Object.keys(st.done).length;
      return '<p class="where">מָקוֹם '+n+' מִתּוֹךְ 12 בְּעִיר הַלֵּב'+(dn?' · כְּבַשְׁתֶּם '+dn:'')+'</p>'+
        (dn?'':'<p class="newbie">עִיר הַלֵּב הִיא הָעִיר שֶׁבְּתוֹךְ הַלֵּב שֶׁלָּכֶם. בְּכָל אֶחָד מִ-12 הַמְּקוֹמוֹת מְחַכָּה מְשִׂימָה – וְכָל מְשִׂימָה כּוֹבֶשֶׁת מָקוֹם!</p>')})()+
    (cfg._lv?'<p class="lvl">מְשַׂחֲקִים בְּרָמַת <b>'+(cfg._lv==='b'?'בּוֹגְרִים':'צְעִירִים')+'</b> · <button type="button" class="lvl-sw">הַחְלָפָה</button></p>':'')+'<p class="intro-p">'+cfg.intro+'</p>'+
    '<button class="cb-listen" type="button">'+ic('sound')+' הַקְשִׁיבוּ</button><small class="cb-credit" dir="ltr">Music: “Monkeys Spinning Monkeys” Kevin MacLeod (incompetech.com) · CC BY 4.0</small>'+
    '<button class="go pink">יוֹצְאִים לַמְּשִׂימָה!</button><br><a class="tocity" href="'+BASE+'index.html">'+ic('tower')+' לְכָל עִיר הַלֵּב</a></div>');
  document.body.appendChild(intro);dialog(intro,intro.querySelector('.card'),null);
  (function(){var sw=intro.querySelector('.lvl-sw');if(sw)sw.onclick=function(){setLevel(null);location.reload()}})();
  (function(){var l=intro.querySelector('.cb-listen');l.style.visibility='hidden';Voice.load().then(function(m){if(Voice.has(intro.querySelector('.intro-p'),m))l.style.visibility=''});l.onclick=function(){ctx();Voice.play(intro.querySelector('.intro-p'))}})();
  /* חזרה אחרי רענון: אם המשחק כבר הושלם (ב-6 השעות האחרונות) ולא נחתם – ממשיכים ישר לחתימה */
  (function(){var ck=Store.get().ck;if(!ck||ck.n!==n||Date.now()-ck.t>6*36e5)return;
    if(ck.st==='mid'){var m=el('button','go pink resume',ic('star')+' מַמְשִׁיכִים מֵאֵיפֹה שֶׁעָצַרְנוּ ←');var g0=intro.querySelector('button.go');g0.parentNode.insertBefore(m,g0);
      g0.classList.remove('pink');g0.textContent='מַתְחִילִים מֵהַהַתְחָלָה';m.onclick=function(){api.resume=ck.v;g0.onclick()};return}
    if(ck.st!=='sign')return;
    var r=el('button','go pink resume',ic('seal')+' מַמְשִׁיכִים לַחֲתִימָה ←');var go=intro.querySelector('button.go');go.parentNode.insertBefore(r,go);
    go.classList.remove('pink');go.textContent='מַתְחִילִים מֵהַהַתְחָלָה';
    r.onclick=function(){ctx();Sfx.chime();intro.style.transition='opacity .4s';intro.style.opacity=0;
      setTimeout(function(){intro.remove();var c0=cfg.start||[50,50,1];camera.focus(c0[0],c0[1],c0[2]||1);api.say('סִיַּמְתֶּם אֶת הַמְּשִׂימָה כָּאן! נִשְׁאַר רַק לַחְתֹּם בְּיוֹמַן הַמְּפַקֵּד/ת.','לַחֲתִימָה').then(function(){return finish()}).then(function(){if(cfg.afterSign)cfg.afterSign(api)})},400)}})();
  /* כפתורי הפתיחה בקבוצה אחת (.acts): במסך נמוך לרוחב היא בעמודה משלה, לא מעל הטקסט */
  (function(){var gs=intro.querySelectorAll('.card>.go');if(!gs.length)return;var a=el('div','acts');gs[0].parentNode.insertBefore(a,gs[0]);
    [].forEach.call(gs,function(g){a.appendChild(g)});var nx=a.nextSibling;while(nx&&(nx.nodeType!==1||nx.tagName==='BR')){var k=nx.nextSibling;a.appendChild(nx);nx=k}
    var t=intro.querySelector('.card>.tocity');if(t)a.appendChild(t)})();
  /* סרטון הכפולה: videos/pNN.mp4 – מוצג אחרי המשחק, לפני החתימה (רק לכפולות שברשימה VIDEOS, רק ברמת הצעירים) */
  var vidSrc=BASE+'videos/p'+String(n).padStart(2,'0')+'.mp4',hasVid=VIDEOS.indexOf(n)>=0&&cfg._lv!=='b';
  function showVideo(btn,onClose){var done=false;function end(){if(done)return;done=true;onClose&&onClose()}
    var v=el('div','cb-veil cb-video','<div class="scroll"><div class="vt">'+ic('binoculars')+' סִרְטוֹן הַמָּקוֹם</div>'+
      '<video src="'+vidSrc+'" controls playsinline preload="metadata"></video><div class="btns"><button class="go pink" data-x>'+btn+'</button></div>'+
      '<button class="vx" data-x aria-label="סְגִירַת הַסִּרְטוֹן">✕</button></div>');
    v.setAttribute('data-nodrag','');document.body.appendChild(v);var vd=v.querySelector('video');
    var vundo=dialog(v,v.querySelector('.scroll'),function(){v.querySelector('[data-x]').click()});
    vd.addEventListener('error',function(){v.remove();vundo();end()});
    Music.duck(true);var p=vd.play();if(p&&p.catch)p.catch(function(){});
    [].forEach.call(v.querySelectorAll('[data-x]'),function(b){b.onclick=function(){try{vd.pause()}catch(x){}Music.duck(false);v.style.transition='opacity .3s';v.style.opacity=0;setTimeout(function(){v.remove();vundo();end()},300)}})}
  intro.querySelector('button.go:not(.resume)').onclick=function(){ctx();if(api.resume==null)Store.set(function(s){if(s.ck&&s.ck.n===n)delete s.ck});Sfx.chime();intro.style.transition='opacity .4s';intro.style.opacity=0;
    setTimeout(function(){intro.remove();
      if(innerWidth/innerHeight<cfg.ratio*.8){var h=el('div','cb-drag',ic('point')+'<br>גִּרְרוּ כְּדֵי לְהִסְתַּכֵּל מִסָּבִיב');document.body.appendChild(h);setTimeout(h.remove.bind(h),7400)}
      setTimeout(function(){title.classList.add('mini');setTimeout(camera.refocus,350)},5000);
      playing=true;cfg.game(api)},400)};
  var playing=false;document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href]'))playing=false},true);
  addEventListener('beforeunload',function(e){if(playing){e.preventDefault();e.returnValue=''}});
  return api;
}

(function(){function mk(){if(document.querySelector('.cb-mute'))return;var b=el('button','cb-mute');
  function upd(){b.innerHTML=ic(MUTE?'mute':'sound');b.setAttribute('aria-label',MUTE?'הַפְעָלַת צְלִילִים':'הַשְׁתָּקָה');b.setAttribute('aria-pressed',MUTE?'true':'false')}
  b.onclick=function(e){e.stopPropagation();MUTE=!MUTE;try{localStorage.setItem('chaimbalev.mute',MUTE?'1':'0')}catch(x){}
    if(MUTE){Voice.stop();Music.stop();try{speechSynthesis.cancel()}catch(x){}if(ac&&ac.state==='running')ac.suspend()}else{var c=ctx();if(c)c.resume();Sfx.ok();Music.start()}upd()};
  upd();document.body.appendChild(b)}
 if(document.body)mk();else document.addEventListener('DOMContentLoaded',mk)})();
/* החזקה בלי אצבע: רווח/Enter על כפתור = לחיצה ממושכת (לנגישות, מקלדת ושלט) */
function keyHold(b){var on=false;b.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat&&!on){e.preventDefault();on=true;var o=b.setPointerCapture;b.setPointerCapture=function(){};
    try{b.onpointerdown&&b.onpointerdown({pointerId:-1,preventDefault:function(){}})}finally{b.setPointerCapture=o}}});
  b.addEventListener('keyup',function(e){if((e.key===' '||e.key==='Enter')&&on){e.preventDefault();on=false;b.onpointerup&&b.onpointerup({})}})}
/* לב מצויר (צבעי מים) שמתמלא בצבע מלמטה לפי level (0..1) */
function heart(color,level,size){var u=A('city/heart-painted.webp'),y=Math.round(100-100*Math.max(0,Math.min(1,level)));
  return '<span class="ph" style="width:'+(size?size+'px':'100%')+'"><img src="'+u+'" alt=""><i style="background:'+color+';-webkit-mask-image:url('+u+');mask-image:url('+u+');clip-path:inset('+y+'% 0 0 0)"></i></span>'}
/* קריינות: כל משפט בבועה מושמע מהקלטה (narration/audio/<מפתח>.mp3) אם קיימת */
var Music=(function(){var a=null,on=false;
  function el(){if(!a){a=new Audio(BASE+'music/bg.mp3');a.loop=true;a.volume=.14;a.preload='none'}return a}
  function start(){if(MUTE)return;var x=el();on=true;var p=x.play();if(p&&p.catch)p.catch(function(){})}
  function stop(){on=false;if(a)a.pause()}
  function duck(d){if(a)a.volume=d?.05:.14}
  addEventListener('pointerdown',function(){if(!on)start()},{capture:true});addEventListener('keydown',function(){if(!on)start()},{capture:true});
  document.addEventListener('visibilitychange',function(){if(!a)return;if(document.hidden)a.pause();else if(on&&!MUTE)a.play().catch(function(){})});
  return {start:start,stop:stop,duck:duck}})();
var Voice=(function(){var M=null,q=[],au=null,tok=0;
  function key(t){var h=0x811c9dc5;for(var i=0;i<t.length;){var c=t.codePointAt(i);i+=c>0xffff?2:1;h^=c;h=Math.imul(h,0x01000193)>>>0}return ('0000000'+h.toString(16)).slice(-8)}
  function segs(node){var c=node.cloneNode(true);[].forEach.call(c.querySelectorAll('svg,.en,button,script,style'),function(x){x.remove()});[].forEach.call(c.querySelectorAll('br'),function(x){x.replaceWith(' ')});
    var t=(c.textContent||'').replace(/[←→✕✓★♥]/g,' ').replace(/\d+\/\d+:?/g,' ').replace(/\s+/g,' ').replace(/\s+([.,!?:;])/g,'$1').trim();
    return (t.match(/[^.!?]+(?:[.!?]+["”]?|$)/g)||[]).map(function(x){return x.trim()}).filter(function(x){return /[\u0590-\u05FF]/.test(x)})}
  function load(){if(M)return M;M=fetch(BASE+'narration/audio/index.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}});return M}
  function stop(){tok++;q=[];Music.duck(false);if(au){try{au.pause()}catch(e){}au=null}}
  function next(t){if(t!==tok||MUTE)return;var f=q.shift();if(!f){Music.duck(false);return}Music.duck(true);au=new Audio(BASE+'narration/audio/'+f+'.mp3');au.onended=function(){next(t)};au.onerror=function(){next(t)};var p=au.play();if(p&&p.catch)p.catch(function(){})}
  function play(node){stop();if(MUTE||!node)return;var t=tok,ss=segs(node);load().then(function(m){if(t!==tok)return;var g=(Store.get()||{}).g==='f'?'f':'m';
    q=ss.map(function(s){var k=key(s);return m[k]?k:m[k+g]?k+g:null}).filter(Boolean);next(t)})}
  function has(node,m){return segs(node).some(function(x){var k=key(x);return m[k]||m[k+'m']})}
  return {play:play,stop:stop,load:load,has:has,_segs:segs,_key:key}})();
window.City={voice:Voice,ic:ic,heart:heart,keyHold:keyHold,saveImage:saveImage,start:start,store:Store,places:PLACES,sfx:Sfx,base:BASE,stickers:STK};
})();
