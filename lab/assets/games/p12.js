/* כפולה 12 · כיכר המסדר – טקס הדרגות: מפקדים על הרגשות, ומקבלים תעודה */
(function(){
var F=[[25,79,'פַּחַד','מִי עוֹזֵר לִי לְהִזָּהֵר מִסַּכָּנָה?'],[30,72,'אֹמֶץ','מִי עוֹזֵר לִי לְנַסּוֹת דָּבָר חָדָשׁ – גַּם כְּשֶׁקָּשֶׁה?'],[33.5,66,'עֶצֶב','מִי מְגַלֶּה לִי שֶׁמַּשֶּׁהוּ הָיָה חָשׁוּב לִי – וְקוֹרֵא לְמִישֶׁהוּ לְחַבֵּק?'],
 [36.5,61,'כַּעַס','מִי מְסַמֵּן לִי שֶׁמַּשֶּׁהוּ לֹא הוֹגֵן – כְּדֵי שֶׁאֲתַקֵּן בְּנַחַת?'],[39.5,56,'דְּאָגָה','מִי מַזְכִּיר לִי לְהִתְכּוֹנֵן לַמִּבְחָן?'],[73,57,'קִנְאָה','מִי מַרְאֶה לִי מָה אֲנִי רוֹצֶה – כְּדֵי שֶׁאֶשְׁתַּדֵּל בְּעַצְמִי?'],
 [75.5,63,'רֹגַע','מִי עוֹזֵר לִי לַחְשֹׁב בִּבְהִירוּת לִפְנֵי שֶׁאֲנִי מַחְלִיט/ה?'],[80,68,'תִּקְוָה','מִי לוֹחֵשׁ לִי "יִהְיֶה טוֹב" – גַּם בְּיוֹם קָשֶׁה?'],[83,74,'שִׂמְחָה','מִי נוֹתֵן לִי כֹּחַ וְחֵשֶׁק לְשַׂחֵק וּלְשַׁתֵּף?']];
var s0=document.createElement('script');s0.src='assets/core/cert.js';document.head.appendChild(s0);
City.start({
  n:12, place:'כִּכַּר הַמִּסְדָּר', title:'מִסְדַּר הַנִּצָּחוֹן', pano:'pano12-lite', ratio:2600/1523, start:[55,50,1],
  hand:{img:'hand12-v2',w:'24vw',maxw:'220px',side:'right',off:'1.5vw',move:'raise',fx:'glow',tip:[0.55,0.6],origin:'50% 100%'},
  mine:'לִהְיוֹת הַמְּפַקֵּד/ת שֶׁל הַלֵּב שֶׁלִּי.',
  intro:(Object.keys(City.store.get().done).filter(function(k){return k!=='12'}).length>=11?'חַיָּלֵי הָאוֹר, כָּל הַכָּבוֹד! עֲבַרְתֶּם בְּכָל הָעִיר וְהִכַּרְתֶּם אֶת כָּל הָרְגָשׁוֹת.':'חַיָּלֵי הָאוֹר, הִגַּעְתֶּם לְכִכַּר הַמִּסְדָּר – כָּאן מִתְאַסְּפִים כָּל הָרְגָשׁוֹת שֶׁל הָעִיר.')+' עַכְשָׁיו כֻּלָּם מִתְאַסְּפִים לְטֶקֶס הַדַּרְגּוֹת. הָרְגָשׁוֹת עֲדַיִן גָּרִים בָּעִיר – וּמֵהַיּוֹם יֵשׁ לָהֶם מְפַקֵּד צָעִיר: אַתֶּם!',
  why:['לָמָּה כִּכָּר?','בַּכִּכָּר נִפְגָּשִׁים כָּל תּוֹשָׁבֵי הָעִיר. בַּמִּסְדָּר כָּל הָרְגָשׁוֹת עוֹמְדִים בְּשׁוּרָה – וְאַתֶּם הַמְּפַקְּדִים.'],
  quote:['אֵיזֶהוּ גִּבּוֹר? הַכּוֹבֵשׁ אֶת יִצְרוֹ','מַסֶּכֶת אָבוֹת'],
  ours:'גִּבּוֹר אֲמִתִּי הוּא מִי שֶׁמְּפַקֵּד עַל הָרְגָשׁוֹת וְעַל הָרְצוֹנוֹת שֶׁלּוֹ. כָּל אֶחָד מֵאִתָּנוּ הוּא הַמְּפַקֵּד שֶׁל עַצְמוֹ.',
  english:[['Well done, Soldiers of Light!','כָּל הַכָּבוֹד, חַיָּלֵי הָאוֹר!'],['It\'s in my hands!','זֶה בַּיָּדַיִם שֶׁלִּי!']],
  declaration:'אֲנִי הַמְּפַקֵּד/ת שֶׁל הַלֵּב שֶׁלִּי, וְאַמְשִׁיךְ לְהוֹבִיל אוֹתוֹ לְטוֹב.',
  nitz:[76.5,10,2],
  afterSign:function(g){return ceremony(g,2)},
  game: async function(g){
    var stg=typeof g.resume==='number'?g.resume:0;
    /* תוויות השם של כל רגש – מוצגות מההתחלה (בוחרים לפי קריאה, לא לפי ניחוש); כשמקבלים מדליה התווית נצבעת ורוד */
    F.forEach(function(f){var L=f[0]<55;f.tg=g.tag(f[2],f[0]+(L?4.6:-4.6),f[1]+(L?2.2:2.4),'fn');});
    /* מדליות התפקיד: לכל רגש יש תפקיד – והמפקד/ת מעניק/ה לו מדליה. נגד השעון */
    if(stg<1){
    await g.say('כָּל רֶגֶשׁ הוּא חַיָּל עִם <b>תַּפְקִיד</b> חָשׁוּב! אֲנִי אֲתָאֵר תַּפְקִיד – וְאַתֶּם תַּקִּישׁוּ עַל הָרֶגֶשׁ שֶׁעוֹשֶׂה אוֹתוֹ, וְהוּא יְקַבֵּל מֵדַלְיָה. יֵשׁ לָכֶם 90 שְׁנִיּוֹת!','מַתְחִילִים '+g.ic('medal'));
    var order=g.shuffle(F),TIME=90,t0=Date.now(),miss=0;
    var hud=g.el('div','stormhud solo','<span class="tm"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle class="r" cx="22" cy="22" r="18"/></svg><b>'+TIME+'</b></span><span class="ct">0/9 '+g.ic('medal')+'</span>');document.body.appendChild(hud);
    var tk=setInterval(function(){var q=Math.max(0,TIME-(Date.now()-t0)/1000);hud.querySelector('b').textContent=Math.ceil(q);hud.querySelector('.r').style.strokeDashoffset=113*(1-q/TIME);hud.classList.toggle('low',q<15);if(q<=0&&!hud.classList.contains('out')){hud.classList.add('out');g.toast('הַזְּמַן נִגְמַר – אֲבָל מַמְשִׁיכִים עַד הַסּוֹף!')}},250);
    for(var i=0;i<order.length;i++){var f=order[i];
      await g.focus(f[0]<55?32:78,66,1.5);
      await new Promise(function(res){var wrongs=0;g.say('<b>'+(i+1)+'/9</b> '+f[3]);
        var act=[];F.filter(function(x){return !x.ok}).forEach(function(x){function pick(){
          if(x===f){x.ok=1;act.forEach(function(k){k()});res()}else{wrongs++;miss++;g.sfx.soft();g.toast(wrongs>1?'רֶמֶז: זֶה '+f[2]:'זֶה '+x[2]+' – לֹא הַתַּפְקִיד שֶׁלּוֹ')}}
          var h=g.hot(x[0],x[1],2.4,pick,false,x[2]);x.tg.classList.add('on');x.tg.onclick=pick;
          act.push(function(){h.remove();x.tg.onclick=null;x.tg.classList.remove('on')})})});
      /* המדליה עפה מהיד אל הרגש */
      var hand=document.querySelector('.cb-hand img'),hr=hand?hand.getBoundingClientRect():{left:innerWidth-80,top:innerHeight-120,width:60,height:60},to=g.camera.toScreen(f[0],f[1]);
      var md=g.el('img','flymedal');md.src=g.A('ic/medal.webp');md.alt='';md.style.left=(hr.left+hr.width*.5)+'px';md.style.top=(hr.top+hr.height*.3)+'px';document.body.appendChild(md);
      g.sfx.tick();await new Promise(function(ok){md.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate('+(to.x-hr.left-hr.width*.5)+'px,'+(to.y-hr.top-hr.height*.3-60)+'px) translate(-50%,-50%) scale(1.3)',offset:.6},{transform:'translate('+(to.x-hr.left-hr.width*.5)+'px,'+(to.y-hr.top-hr.height*.3)+'px) translate(-50%,-50%) scale(.8)'}],{duration:800,easing:'ease-in-out',fill:'forwards'}).onfinish=ok});
      md.remove();g.sfx.stamp();var pm=g.put('<img src="'+g.A('ic/medal.webp')+'" alt="מֵדַלְיָה" style="width:100%;display:block">',f[0]+1.2,f[1]+1,2.2);pm.classList.add('peel');
      f.tg.classList.add('pink');g.sparks(to.x,to.y,10);hud.querySelector('.ct').innerHTML=(i+1)+'/9 '+g.ic('medal');
    }
    clearInterval(tk);var sec=Math.round((Date.now()-t0)/1000);hud.remove();
    await g.say(sec<=TIME?'<b>מְפַקֵּד/ת מְהִירָה!</b> חִלַּקְתֶּם 9 מֵדַלְיוֹת תּוֹךְ '+sec+' שְׁנִיּוֹת'+(miss?'':' – בְּלִי טָעוּת אַחַת')+'. אֵין רֶגֶשׁ "רַע": לְכָל אֶחָד תַּפְקִיד – וְהַמְּפַקֵּד/ת מַחְלִיט/ה מָה עוֹשִׂים אִתּוֹ.':'<b>כָּל הַכָּבוֹד!</b> לְכָל רֶגֶשׁ יֵשׁ תַּפְקִיד – וְהַמְּפַקֵּד/ת מַחְלִיט/ה מָה עוֹשִׂים אִתּוֹ.','הַמְשֵׁךְ');
    g.toast('כָּל הָרְגָשׁוֹת מַצְדִּיעִים!');g.sfx.chime();
    g.mark(1)}else{F.forEach(function(f){g.put('<img src="'+g.A('ic/medal.webp')+'" alt="מֵדַלְיָה" style="width:100%;display:block">',f[0]+1.2,f[1]+1,2.2);f.tg.classList.add('pink')});}
    await g.focus(56,24,1.5);
    if(stg<2){
    /* קודם חותמים על יומן המפקד/ת של הכיכר – ורק אחר כך התעודה הכללית (שכבר סופרת את הכיכר ככבושה) */
    await g.say('<span class="en">Well done, Soldiers of Light! It\'s in my hands!</span><br>חַיַּל הָאוֹר וְחַיֶּלֶת הָאוֹר מַצְדִּיעִים לָכֶם לְיַד דּוּכַן הַנְּאוּם. קֹדֶם חוֹתְמִים בְּיוֹמַן הַמְּפַקֵּד/ת – וְאָז לַתְּעוּדָה!','לַחֲתִימָה '+g.ic('seal'));
    await g.finish();
    g.mark(2)}
    await ceremony(g,stg);
  }
});
/* אחרי החתימה: ממשיכים מהמגילה החתומה לטופס ולטקס הדרגות */
async function ceremony(g,stg){
  g.mark(Math.max(2,stg));
  var sv=[].slice.call(document.querySelectorAll('.cb-veil')).filter(function(v){return v.querySelector('.sign')}).pop();
  if(sv){await new Promise(function(r){var b=sv.querySelector('.btns');b.innerHTML='';var c=g.el('button','go pink cont','לְטֶקֶס הַדַּרְגּוֹת '+g.ic('medal'));c.onclick=function(){sv.remove();r()};b.appendChild(c)})}
  g.hush();
  if(stg<3){
    var st=g.store.get();
    await new Promise(function(r){var v=g.scroll('<h2>לִפְנֵי הַתְּעוּדָה</h2><div class="body">'+
      '<p>שֵׁם הַמְּפַקֵּד/ת:</p><input class="nm" maxlength="24" value="'+(st.name||'').replace(/[&"<>]/g,function(c){return {'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]})+'" style="width:100%;font:inherit;font-size:1.2em;border:0;border-bottom:2px dashed #3d2f6b;background:rgba(255,255,255,.45)">'+
      '<p>כִּתָּה:</p><input class="cl" maxlength="8" value="'+(st.cls||'').replace(/[&"<>]/g,function(c){return {'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]})+'" style="width:40%;font:inherit;border:0;border-bottom:2px dashed #3d2f6b;background:rgba(255,255,255,.45)">'+
      '<p>הַתְּעוּדָה תִּכָּתֵב לְ:</p><div class="chips gsel"><button class="chip" data-g="m" aria-pressed="'+(st.g==='m')+'">מְפַקֵּד</button><button class="chip" data-g="f" aria-pressed="'+(st.g==='f')+'">מְפַקֶּדֶת</button></div></div>'+
      '<div class="btns"><button class="go" data-ok>לַטֶּקֶס!</button></div>',{noclose:true});
      var gg=st.g||'';[].forEach.call(v.querySelectorAll('.gsel .chip'),function(c){c.onclick=function(){gg=c.dataset.g;[].forEach.call(v.querySelectorAll('.gsel .chip'),function(o){o.setAttribute('aria-pressed',o===c)})}});
      v.querySelector('[data-ok]').onclick=function(){var nm=v.querySelector('.nm').value.trim();if(!nm){g.toast('כִּתְבוּ אֶת שִׁמְכֶם');return}
        g.store.set(function(s){s.name=nm;s.cls=v.querySelector('.cl').value.trim();if(gg)s.g=gg;});v.close();r()}});
    g.mark(3)}
  /* תעודה עם דרגה וחותמת – הכיכר כבר חתומה, אז היא נספרת */
  await new Promise(function(r){var v=g.scroll('<h2>טֶקֶס הַדַּרְגּוֹת</h2><div class="body"><canvas class="ct" style="width:100%;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,.25)"></canvas>'+
    '<div style="display:flex;gap:10px;justify-content:center;margin-top:.6em;flex-wrap:wrap"><button class="stk rk"><img src="'+g.A('ic/rank.webp')+'" style="width:56px;display:block;margin:auto">הַדַּרְגָּה</button>'+
    '<button class="stk sp"><span style="font-size:2em;color:#c0392b">◉</span><br>הַחוֹתֶמֶת</button></div></div>'+
    '<div class="btns"><button class="go dl" style="display:none">'+g.ic('down')+' הוֹרָדַת הַתְּעוּדָה</button><button class="go pink nx" style="display:none">סִיּוּם הַטֶּקֶס</button></div>',{noclose:true});
    var cv=v.querySelector('.ct');function rd(){return window.drawCertificate?window.drawCertificate(cv):Promise.resolve()}
    (function w(){window.drawCertificate?rd():setTimeout(w,100)})();
    function chk(){var s=g.store.get();if(s.rank&&s.stamp){v.querySelector('.dl').style.display='';v.querySelector('.nx').style.display=''}}
    v.querySelector('.rk').onclick=function(e){g.store.set(function(s){s.rank=1});g.sfx.sticker();e.currentTarget.classList.add('ok');rd().then(chk)};
    v.querySelector('.sp').onclick=function(e){g.store.set(function(s){s.stamp=1});g.sfx.stamp();e.currentTarget.classList.add('ok');rd().then(chk)};
    v.querySelector('.dl').onclick=function(){City.saveImage(cv.toDataURL('image/png'),'תעודת-מפקד-עיר-הלב.png')};
    v.querySelector('.nx').onclick=function(){v.close();r()};chk()});
  g.store.set(function(s){if(s.ck&&s.ck.n===12)delete s.ck});
  g.sfx.chime();
  await g.say('<b>הַטֶּקֶס הִסְתַּיֵּם!</b> מֵהַיּוֹם אַתֶּם הַמְּפַקְּדִים שֶׁל הַלֵּב. אֶת הַתְּעוּדָה אֶפְשָׁר לִרְאוֹת וּלְהוֹרִיד גַּם בְּחֶדֶר הַמְּפַקֵּד שֶׁבְּעִיר הַלֵּב.','<span class="cb-end">לְעִיר הַלֵּב '+g.ic('tower')+'</span>');
  location.href=City.base+'index.html';
}
var css=document.createElement('style');css.textContent=
 '.world .tag.fn{font-size:calc(clamp(13px,3.4vw,19px) / var(--z,1));padding:.05em .45em .12em;pointer-events:none;z-index:3;white-space:nowrap}'+
 '.world .tag.fn.on{pointer-events:auto;cursor:pointer}';
document.head.appendChild(css);
/* תוויות בעולם שנבלעות מתחת לכפתורי המסך: אותו כלל כמו במנוע (cb-tuck), אבל בדיקה תכופה – כדי שלא ייראו לרגע מתחת לכפתור בזמן תנועת המצלמה */
(function(){var CH='.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.cb-ribbon,.cb-tray,.goldtray,.stormhud',WT='.world .tag,.world .nz-hide,.world .plank.nailed';
  function hit(a,b){return a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-2&&b.top<a.bottom-2}
  function run(){var cs=[].slice.call(document.querySelectorAll(CH)).filter(function(c){var st=getComputedStyle(c);return c.getClientRects().length&&st.visibility!=='hidden'&&+st.opacity>.05}).map(function(c){return c.getBoundingClientRect()});
    [].forEach.call(document.querySelectorAll(WT),function(t){var r=t.getBoundingClientRect(),u=false;for(var i=0;i<cs.length;i++)if(hit(r,cs[i])){u=true;break}t.classList.toggle('cb-tuck',u)})}
  setInterval(run,100);new MutationObserver(run).observe(document.body,{childList:true})})();
/* מגש תשובות פתוח: הסרט וכפתור האנגלית מפנים מקום מיד (בלי מעבר), ותוויות שנבלעות נעלמות מיד */
(function(){var st=document.createElement('style');st.textContent='body:has(.cb-tray,.goldtray) .cb-ribbon,body:has(.cb-tray,.goldtray) .cb-eng{transition:none!important}.world .cb-tuck{transition:none!important}';document.head.appendChild(st)})();
})();
