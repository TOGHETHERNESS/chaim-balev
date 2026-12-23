/* בית המשפט – רמת בוגרים (כיתות ה׳–ח׳). אב־טיפוס.
   נטען מ-p05.html ומוזן ל-City.start כ-cfg.older. אותו מקום, אותה יד (פטיש וזכוכית מגדלת), משימה מסדר גבוה:
   מיון ראיות (עובדה / פרשנות / שמועה) ← שתי גרסאות ← פסק דין מנומק ← תיקון. בתיק 3 ראיה "חזקה" מתגלה כחלקית. */
(function(){
var css=document.createElement('style');css.textContent=[
'.bcase{display:flex;align-items:center;gap:.6em;margin:.2em 0 .5em}',
'.bcase img{width:34%;max-width:150px;flex:none}',
'.bcase p{margin:0;font-size:.98em;line-height:1.4;color:#3a2a14}',
'.bcase p b{font-family:Oliver,sans-serif;font-weight:400;color:#2e5d4b;font-size:1.1em}',
'.blegend{font-size:.86em;line-height:1.5;color:#2e5d4b;margin:.2em 0 .5em;text-align:center}',
'.blegend b{font-family:Oliver,sans-serif;font-weight:400}',
'.bev{display:grid;gap:.6em}',
'.ev{position:relative;width:100%;max-width:30em;margin:0 auto;box-sizing:border-box;padding:2.4em 1.5em 1.7em 6em;background:url(assets/city-b/b05-note.webp) center/100% 100% no-repeat;min-height:7.5em;transition:transform .2s}',
'.ev.ph{background-image:url(assets/city-b/b05-phone.webp);background-size:100% 100%;width:15em;max-width:100%;min-height:19em;padding:3.4em 1.7em 2.6em}',
'.ev .tx{font-size:.95em;line-height:1.4;color:#2a2340}',
'.ev.ph .tx{background:#dff1e6;border-radius:.8em .8em .8em .2em;padding:.5em .6em;font-size:.9em}',
'.ev .look{display:inline-flex;align-items:center;gap:.3em;margin-top:.4em;font:inherit;font-size:.9em;color:#3d2f6b;background:rgba(255,255,255,.6);border:2px dashed #3d2f6b;border-radius:.6em;padding:.25em .6em;min-height:44px;cursor:pointer}',
'.ev .look .ic{width:1.5em;height:1.5em}',
'.ev .stamps{display:flex;gap:.35em;flex-wrap:wrap;margin-top:.45em}',
'.ev .stamps button{font-family:Oliver,sans-serif;font-size:.95em;min-height:44px;padding:.2em .7em;border-radius:.5em;border:2px solid currentColor;background:#fffef9;cursor:pointer}',
'.ev .stamps [data-k=f]{color:#1f6b4a}.ev .stamps [data-k=p]{color:#8a4b12}.ev .stamps [data-k=s]{color:#8a2552}',
'.ev .stamps button.no{animation:nope .4s}',
'.ev .done{position:absolute;left:3%;top:50%;margin-top:-2.6em;width:5.2em;aspect-ratio:1;display:grid;place-items:center;font-family:Oliver,sans-serif;font-size:1.12em;transform:rotate(-14deg);animation:bstamp .35s ease-out}',
'.ev .done::before{content:"";position:absolute;inset:0;background:url(assets/city-b/b05-stamp.webp) center/contain no-repeat}',
'.ev .done span{position:relative}',
'.ev.ph .done{left:-14%;top:auto;bottom:4%;margin:0}',
'.ev .done.f{color:#1f6b4a}.ev .done.f::before{filter:hue-rotate(-80deg) saturate(1.3)}.ev .done.p{color:#8a4b12}.ev .done.p::before{filter:hue-rotate(160deg) saturate(1.4)}.ev .done.s{color:#8a2552}.ev .done.s::before{filter:hue-rotate(95deg) saturate(1.3)}',
'.ev .note{font-size:.82em;color:#3d2f6b;margin-top:.3em;line-height:1.35}',
'@keyframes bstamp{from{transform:rotate(-14deg) scale(1.8);opacity:0}to{transform:rotate(-14deg) scale(1);opacity:1}}',
'.ev .hint{font-size:.82em;color:#b8326b;margin-top:.3em;line-height:1.35}',
'.blens{position:fixed;width:120px;aspect-ratio:1;border-radius:50%;border:8px solid #6b3f1d;box-shadow:0 0 0 3px #3a210d,0 8px 18px rgba(0,0,0,.35),inset 0 0 24px rgba(255,255,255,.6);',
'  background:rgba(255,255,255,.12);backdrop-filter:blur(0) saturate(1.2);transform:translate(-50%,-50%);pointer-events:none;z-index:99999}',
'.bchat{display:grid;gap:.35em;margin:.3em auto;max-width:17em}',
'.bchat div{padding:.4em .6em;border-radius:.8em;font-size:.92em;line-height:1.35;max-width:85%}',
'.bchat .a{background:#fff3c8;justify-self:start}.bchat .b{background:#dff1e6;justify-self:end}',
'.bchat .hit{outline:3px solid #d45a7a;outline-offset:2px}',
'.bcut{border-top:3px dashed #d45a7a;margin:.3em 0;position:relative}.bcut::after{content:"✂ כאן נחתך הצילום";position:absolute;top:-.8em;right:0;background:#fffef9;color:#b8326b;font-size:.75em;padding:0 .3em}',
'.bscore{display:grid;grid-template-columns:auto auto;gap:.2em 1em;justify-content:center;font-size:1.05em;margin:.4em 0}',
'.bscore b{font-family:Oliver,sans-serif;font-weight:400;color:#2e5d4b}',
'.bpick{display:grid;gap:.5em;margin:.5em 0}',
'.bpick .stk{text-align:right;justify-items:start}',
'.bpick .stk[aria-pressed=true]{background:#e9f8ea;box-shadow:0 0 0 3px #7ccf8a}'
,
'@media (max-height:500px){.cb-bubble{font-size:.82em;max-width:min(46vw,520px)}.cb-tray .stk{padding:.35em .8em}}'
].join('\n');

var K={f:'עובדה',p:'פרשנות',s:'שמועה'};
var CASES=[
 {t:'התמונה בקבוצה',who:'נועם',claim:'"יואב שלח לקבוצת הכיתה תמונה מביכה שלי. הוא עשה את זה בכוונה!"',
  ev:[
   {t:'צילום מסך: התמונה נשלחה לקבוצה מהטלפון של יואב, ביום שלישי בשעה 20:14.',k:'f',ph:1,why:'את זה אפשר לבדוק בקבוצה עצמה. זו עובדה.'},
   {t:'ליאור: "יואב תמיד עושה דברים כאלה."',k:'p',why:'"תמיד" זו מסקנה של ליאור, לא דבר שקרה ואפשר לבדוק. זו פרשנות.'},
   {t:'מנחם: "שמעתי מאחי שיואב צחק על התמונה בהפסקה."',k:'s',why:'מנחם לא ראה בעצמו. הוא שמע ממישהו ששמע. זו שמועה.'},
   {t:'מכתב מהמאמן: ביום שלישי בין 19:30 ל־21:00 יואב היה באימון שחייה. בבריכה אין טלפונים.',k:'f',why:'יש רשימת נוכחות ושעות אימון. אפשר לבדוק: עובדה.'},
   {t:'נועם: "ברור שהוא רצה להשפיל אותי."',k:'p',why:'נועם מנחש מה יואב רצה. כוונה של מישהו אחר היא תמיד פרשנות.'}],
  v1:'"יואב שלח בכוונה כדי להשפיל אותי."',v2w:'יואב',v2:'"לא שלחתי. אחי הקטן שיחק בטלפון שלי בערב."',
  key:[['מכתב המאמן: יואב היה באימון בלי טלפון בשעה 20:14',1],['ליאור: "יואב תמיד עושה דברים כאלה"',0,'זו פרשנות. היא לא בודקת אף גרסה.'],['מנחם שמע מאחיו',0,'שמועה לא בודקת כלום. איזו עובדה קשורה לשעה 20:14?']],
  verdict:[['לא הוכח שיואב שלח: בזמן השליחה הוא היה באימון, בלי טלפון.',1],
   ['יואב אשם, כי התמונה נשלחה מהטלפון שלו.',0,'זו עובדה, אבל היא לא אומרת מי החזיק את הטלפון. מה עוד ידוע על השעה 20:14?'],
   ['יואב אשם, כי כולם יודעים שהוא כזה.',0,'"כולם יודעים" בנוי על פרשנות ושמועה. שופט/ת פוסק/ת לפי עובדות.']],
  fixq:'ובכל זאת, נועם נפגע באמת, והתמונה עדיין בקבוצה. מה הצעד הנכון?',
  fix:[['יואב מוחק את התמונה, מדבר עם אחיו, ומספר לנועם מה קרה',1],
   ['כלום. יואב לא אשם, אז זה לא עניינו',0,'גם כשלא אשמים, אפשר לקחת אחריות על תיקון. זה הטלפון שלו, והתמונה עדיין שם.'],
   ['נועם צריך להפסיק להיעלב',0,'הפגיעה בנועם אמיתית, גם אם לא הייתה כוונה.']]},
 {t:'העבודה המשותפת',who:'תמר',claim:'"אורית לא עשתה כלום בעבודה הקבוצתית. לא מגיע לה אותו ציון כמו לנו!"',
  ev:[
   {t:'בהיסטוריה של הקובץ המשותף רואים: אורית כתבה 2 עמודים מתוך 10.',k:'f',why:'היסטוריית הקובץ מראה את זה. אפשר לבדוק: עובדה.'},
   {t:'תמר: "אורית עצלנית. היא תמיד מתחמקת מעבודה."',k:'p',why:'"עצלנית" ו"תמיד" הם שיפוט של תמר. זו פרשנות.'},
   {t:'דינה: "מישהי סיפרה לי שאורית אמרה שלא אכפת לה מהעבודה."',k:'s',why:'דינה לא שמעה את אורית בעצמה. זו שמועה.'},
   {t:'בהיסטוריה של המצגת רואים: אורית הכינה 12 מתוך 14 השקפים.',k:'f',why:'גם את זה אפשר לבדוק בהיסטוריה. עובדה.'},
   {t:'שירה: "המצגת זה החלק הקל. היא בחרה את הכי פשוט."',k:'p',why:'מה קל ומה קשה זו דעה של שירה. פרשנות.'}],
  v1:'"אורית לא תרמה לעבודה."',v2w:'אורית',v2:'"עבדתי על המצגת, לא על הקובץ."',
  key:[['היסטוריית המצגת: 12 מתוך 14 שקפים של אורית',1],['היסטוריית הקובץ: 2 מתוך 10 עמודים',0,'נכון, אבל זה רק חלק מהעבודה. יש עובדה נוספת שבודקת את הגרסה של אורית?'],['תמר: "היא תמיד מתחמקת"',0,'זו פרשנות של אחד הצדדים.']],
  verdict:[['שניהם תרמו, כל אחד בחלק אחר. "לא עשה כלום" לא נכון: רואים את השקפים שלה.',1],
   ['אורית לא עשתה כלום, כי כתבה רק 2 עמודים.',0,'בדקתם רק עובדה אחת. מה מראה ההיסטוריה של המצגת?'],
   ['אי אפשר לדעת, כל אחד אומר משהו אחר.',0,'יש כאן עובדות שאפשר לבדוק, והן מכריעות.']],
  fixq:'מה כדאי לקבוצה לעשות בפעם הבאה?',
  fix:[['לחלק תפקידים בכתב כבר בהתחלה, כך שכולם יראו מי עושה מה',1],
   ['לא לעבוד יותר עם אורית',0,'אורית דווקא עבדה. הבעיה הייתה שלא היה ברור מי עושה מה.'],
   ['שתמר תעשה הכול לבד',0,'זה לא פותר את הבעיה, ותמר תישחק.']]},
 {t:'צילום המסך',who:'רוני',claim:'"ליה מציקה לשקד! הנה צילום מסך שמסתובב בקבוצה. הוכחה!"',twist:1,
  ev:[
   {t:'ליה: את ממש מעצבנת 😡',k:'f',ph:1,why:'ההודעה קיימת, רואים אותה. עובדה. אבל האם זה כל מה שנכתב?'},
   {t:'ענבל: "ליה מקנאה בשקד מאז התחרות."',k:'p',why:'ענבל מנחשת מה ליה מרגישה. פרשנות.'},
   {t:'חנה: "שמעתי שליה מדברת על שקד מאחורי הגב."',k:'s',why:'חנה "שמעה". זו שמועה.'},
   {t:'המורה: "ראיתי את ליה ושקד יושבות יחד בהפסקה וצוחקות, יום אחרי ההודעה."',k:'f',why:'המורה ראתה בעצמה. זו עדות ראייה, עובדה.'}],
  v1:'"ליה מציקה לשקד."',v2w:'ליה',v2:'"זו הייתה בדיחה בינינו!"',
  verdict:[['ליה לא הציקה: בשיחה המלאה רואים שזו בדיחה בין חברות, והן צחקו יחד למחרת.',1],
   ['ליה הציקה, רואים את זה בצילום המסך.',0,'הצילום היה חתוך. מה רואים בשיחה המלאה?'],
   ['ליה הציקה, כי היא מקנאה בשקד.',0,'זו פרשנות של ענבל, לא עובדה.']],
  fixq:'מה הכלל לפני שמגיבים לצילום מסך, או מעבירים אותו הלאה?',
  fix:[['לבקש את כל השיחה, ולשאול את הצד השני',1],
   ['צילום מסך תמיד אומר את האמת',0,'ראיתם עכשיו: צילום מראה רק מה שבתוך המסגרת.'],
   ['להעביר לכולם, שיחליטו לבד',0,'העברה של צילום חתוך מפיצה שמועה ויכולה לפגוע.']]}
];

function lensOver(node){return new Promise(function(done){var r=node.getBoundingClientRect(),L=document.createElement('div');L.className='blens';document.body.appendChild(L);
  var a=L.animate([{left:(r.right-30)+'px',top:(r.top+r.height*.35)+'px'},{left:(r.left+r.width*.45)+'px',top:(r.top+r.height*.6)+'px'},{left:(r.left+30)+'px',top:(r.top+r.height*.4)+'px'}],{duration:900,easing:'ease-in-out',fill:'forwards'});
  node.animate([{transform:'none'},{transform:'scale(1.03)'},{transform:'none'}],{duration:900});
  a.onfinish=function(){L.remove();done()}})}

window.B05={
  title:'רמת בוגרים',
  mine:'לבדוק עובדות לפני שפוסקים.',
  intro:'שלושה תיקים מהחיים: קבוצת הכיתה, עבודה משותפת וצילום מסך. בכל תיק בודקים כל ראיה בזכוכית המגדלת וממיינים אותה: עובדה, פרשנות או שמועה. רק אחר כך פוסקים, עם נימוק.',
  why:['למה בית משפט?','שופט טוב לא מחליט לפי מה שנשמע הכי חזק, אלא לפי מה שאפשר להוכיח. כך גם אנחנו: לפני שכועסים על מישהו, מפרידים בין מה שקרה באמת לבין מה שמישהו חושב או שמע. ואם פוגעים במישהו שוב ושוב, לא שותקים: מספרים למבוגר.'],
  quote:['הֱווּ מְתוּנִים בַּדִּין','מסכת אבות א, א'],
  ours:'לא ממהרים לפסוק: בודקים עובדות, שומעים את שני הצדדים, ורק אז מחליטים. וגם אז – דנים לכף זכות.',
  english:[['Is it a fact or an opinion?','זו עובדה או דעה?'],['Let\'s hear both sides.','בואו נשמע את שני הצדדים.']],
  declaration:'אני לא פוסק/ת לפי שמועה או לפי צילום חתוך. אבדוק את העובדות, אשמע את שני הצדדים, ורק אז אחליט – ואדון כל אדם לכף זכות.',
  game:async function(g){
    if(!css.isConnected)document.head.appendChild(css);
    var from=typeof g.resume==='number'?g.resume:0,first=0,total=0,verd=0;
    await g.focus(50,45,1);
    await g.say('ברוכים הבאים לבית המשפט, כבוד השופט/ת. כאן לא מספיק לנחש: כל פסק דין צריך נימוק. בחרו רמה:');
    var lv=(await g.choose([{html:g.ic('star')+' מתחילים <small>(עם הסברים)</small>',l:1},{html:g.ic('scales')+' מתקדמים',l:2},{html:g.ic('gavel')+' מומחים <small>(שעון, בלי מקרא)</small>',l:3}])).l;
    for(var ci=from;ci<CASES.length;ci++){var C=CASES[ci];
      await g.say('<b>תיק '+(ci+1)+' מתוך 3: '+C.t+'</b><br>'+C.who+(ci?' מגישה תלונה.':' מגיש תלונה.'),'לפתוח את התיק');
      var res=await sortEvidence(g,C,ci,lv);first+=res.first;total+=C.ev.length;
      if(C.twist){
        g.say('יש צילום מסך. אז הכול ברור? יש לכם את כל הראיות?');
        await g.choose(g.shuffle([{html:'כן, יש צילום מסך: זו הוכחה חותכת',ok:false,hint:'צילום מסך מראה רק מה שבתוך המסגרת. מה כתוב מעליו ומתחתיו?'},
          {html:g.ic('magnifier')+' לבדוק את הצילום מקרוב בזכוכית'}]));
        await fullChat(g);
      }
      g.say('<b>שתי גרסאות:</b><br>'+C.who+': '+C.v1+'<br>'+C.v2w+': '+C.v2+(C.key?'<br>איזו ראיה הכי עוזרת להכריע בין הגרסאות?':''));
      if(C.key)await g.choose(g.shuffle(C.key.map(function(k){return {html:k[0],ok:!!k[1],hint:k[2]}})));
      await g.say('הגיע הזמן לפסק הדין. פסק דין טוב = החלטה + נימוק מעובדה.','לפסוק');
      await g.choose(g.shuffle(C.verdict.map(function(v){return {html:v[0],ok:!!v[1],hint:v[2]}})));
      g.sfx.thud();setTimeout(g.sfx.thud,180);verd++;
      var p=g.camera.toScreen(50,45);g.sparks(p.x,p.y,18);
      await g.say(C.fixq);
      await g.choose(g.shuffle(C.fix.map(function(v){return {html:v[0],ok:!!v[1],hint:v[2]}})));
      g.sfx.chime();
      if(ci<CASES.length-1){await g.say('התיק נסגר. ✓','לתיק הבא');g.mark(ci+1)}
    }
    g.hush();
    var rank=first>=total-1?'שופט/ת בכיר/ה':first>=total-4?'שופט/ת':'שופט/ת מתלמד/ת';
    var commit=await new Promise(function(r){var v=g.scroll('<h2>סיכום המשפט</h2><div class="body">'+
      (from===0?'<div class="bscore"><span>מיון ראיות בניסיון ראשון</span><b>'+first+'/'+total+'</b><span>פסקי דין מנומקים</span><b>'+verd+'/3</b><span>הדרגה שלי</span><b>'+rank+'</b></div>':'')+
      '<p>השבוע, כשאשמע סיפור על מישהו או אראה צילום מסך, אני:</p><div class="bpick">'+
      ['אשאל את עצמי: מה כאן עובדה, ומה רק פרשנות או שמועה?','אבקש לשמוע גם את הצד השני','לא אעביר הלאה צילום מסך לפני שאבדוק'].map(function(t){return '<button type="button" class="stk">'+t+'</button>'}).join('')+
      '</div></div><div class="btns"><button class="go" data-ok>'+g.ic('scales')+' זו ההתחייבות שלי</button></div>',{noclose:true,tall:true});
      var pick=null;[].forEach.call(v.querySelectorAll('.bpick .stk'),function(b){b.onclick=function(){pick=b.textContent;[].forEach.call(v.querySelectorAll('.bpick .stk'),function(o){o.setAttribute('aria-pressed',o===b)});g.sfx.tick()}});
      v.querySelector('[data-ok]').onclick=function(){if(!pick){g.toast('בחרו התחייבות אחת');return}g.store.set(function(s){s.judge=1});g.sfx.chime();v.close();r(pick)}});
    g.finish('<p style="color:#2e5d4b">ההתחייבות שלי השבוע: '+commit+'</p>');
  }
};

/* מיון ראיות במגילה: בודקים בזכוכית, ואז מטביעים חותמת */
function sortEvidence(g,C,ci,lv){return new Promise(function(done){
  var legend=lv<3?'<p class="blegend"><b>עובדה</b> – אפשר לבדוק ולהוכיח · <b>פרשנות</b> – מה מישהו חושב או מסיק · <b>שמועה</b> – מישהו שמע ממישהו</p>':'';
  var v=g.scroll('<h2>תיק '+(ci+1)+': '+C.t+'</h2><div class="body"><div class="bcase"><img src="assets/city-b/b05-folder.webp" alt=""><p><b>התלונה של '+C.who+':</b><br>'+C.claim+'</p></div>'+legend+
    '<p style="text-align:center">בדקו כל ראיה בזכוכית המגדלת, ואז החתימו: עובדה, פרשנות או שמועה?</p><div class="bev">'+
    C.ev.map(function(e,i){return '<div class="ev'+(e.ph?' ph':'')+'" data-i="'+i+'"><div class="tx">'+e.t+'</div><button type="button" class="look">'+g.ic('magnifier')+' לבדוק</button></div>'}).join('')+
    '</div></div><div class="btns"><button class="go" data-ok disabled style="opacity:.45">לשתי הגרסאות ←</button></div>',{noclose:true,tall:true});
  var T=lv===3?g.timer(75,1):null,left=C.ev.length,first=0;if(T)T.set('0/'+C.ev.length);
  var ok=v.querySelector('[data-ok]');
  [].forEach.call(v.querySelectorAll('.ev'),function(card){var e=C.ev[+card.dataset.i],tries=0,look=card.querySelector('.look');
    look.onclick=function(){look.disabled=true;g.sfx.paper();lensOver(card).then(function(){look.remove();
      var st=g.el('div','stamps');['f','p','s'].forEach(function(k){var b=g.el('button','',K[k]);b.type='button';b.dataset.k=k;
        b.onclick=function(){if(k!==e.k){tries++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');g.sfx.soft();
            var hn=card.querySelector('.hint')||card.insertBefore(g.el('div','hint'),st);hn.textContent=lv===1||tries>1?e.why:'חשבו שוב: אפשר להוכיח את זה? מי ראה בעצמו?';return}
          if(!tries)first++;st.remove();var oh=card.querySelector('.hint');if(oh)oh.remove();g.sfx.stamp();var d=g.el('div','done '+k,'<span>'+K[k]+'</span>');card.appendChild(d);
          if(lv===1||tries)card.appendChild(g.el('div','note',e.why));
          left--;if(T)T.set((C.ev.length-left)+'/'+C.ev.length);
          if(!left){ok.disabled=false;ok.style.opacity='';if(T){var s=T.stop();g.toast(T.over?'סיימתם את המיון':'מיינתם ב־'+s+' שניות')}try{ok.focus({preventScroll:true})}catch(x){}}};
        st.appendChild(b)});card.appendChild(st);try{st.querySelector('button').focus({preventScroll:true})}catch(x){}})}});
  ok.onclick=function(){if(left)return;v.close();done({first:first})};
})}

/* תיק 3: הצילום מתגלה כחתוך – מציגים את השיחה המלאה */
function fullChat(g){return new Promise(function(done){
  var v=g.scroll('<h2>השיחה המלאה</h2><div class="body"><p style="text-align:center">בדקו את הצילום מקרוב:</p>'+
    '<div class="ev ph" style="width:18em"><div class="bchat">'+
    '<div class="b">שקד: סיפרתי לכל הכיתה שזכית בתחרות 😜</div><div class="bcut"></div>'+
    '<div class="a hit">ליה: את ממש מעצבנת 😡</div><div class="bcut"></div>'+
    '<div class="a">ליה: רציתי לספר בעצמי! אבל תודה ❤️</div><div class="b">שקד: 😂😂</div></div></div>'+
    '<p>הצילום שהסתובב בקבוצה הראה <b>רק שורה אחת</b>. ראיה שנראית חזקה יכולה להיות חלקית.</p></div>'+
    '<div class="btns"><button class="go" data-ok>הבנתי ←</button></div>',{noclose:true,tall:true});
  var card=v.querySelector('.ev');setTimeout(function(){g.sfx.paper();lensOver(card).then(function(){g.sfx.chime()})},350);
  v.querySelector('[data-ok]').onclick=function(){v.close();done()}})}
})();
