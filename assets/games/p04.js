/* כפולה 4 · הגלגל הענק – גלגל הפתרונות: בוחרים דרך שמרגיעה ומתנסים בה */
(function(){
/* טלפון לרוחב: גלילי המגילה דקים יותר כדי שהתוכן (קנבס, כפתורים) ייכנס למסך */
(function(){var s=document.createElement('style');s.textContent='@media (max-height:500px){.cb-veil:not(.cb-video) .scroll{width:min(96vw,860px);border-top-width:44px;border-bottom-width:44px;padding-top:0;padding-bottom:.2em;gap:.3em;max-height:calc(100dvh - 24px)}.cb-veil:not(.cb-video) .scroll h2{font-size:1.25em}.cb-veil:not(.cb-video) .scroll .stk{padding:.3em .7em;min-height:44px;font-size:.92em}.cb-veil:not(.cb-video) .scroll .btns{margin-top:0}.br{display:flex;align-items:center;gap:.5em}}';document.head.appendChild(s)})();
var C=[ // [שם, תיאור, x, y, פעילות]
 ['בְּמִלִּים','מְסַפְּרִים מָה מַרְגִּישִׁים',45,17,'words'],['בְּמִסְפָּרִים','סוֹפְרִים לְאַט עַד 10',30,23,'count'],['בְּצִיּוּר','מְצַיְּרִים אֶת הָרֶגֶשׁ',57,24,'draw'],
 ['בִּתְנוּעָה','קוֹפְצִים וּמוֹתְחִים אֶת הַגּוּף',63,45,'move'],['בְּמוּזִיקָה','מְזַמְזְמִים שִׁיר',26,45,'music'],['בַּטֶּבַע','מִסְתַּכְּלִים עַל הַשָּׁמַיִם וְהָעֵצִים',29,66,'nature'],
 ['בְּפִנָּה שְׁקֵטָה','נוֹשְׁמִים עָמֹק בְּפִנָּה שְׁקֵטָה',44,70,'breath'],['עִם חָבֵר/ה','מְדַבְּרִים עִם חָבֵר/ה',59,68,'friend']];
var KID={draw:22,words:23,count:24,friend:25,music:26,breath:27,move:28,nature:29}; // חייל/ת האור מהמדבקה של כל תא
/* הגלגל המסתובב: רוטור במרכז הציר + 8 תאים תלויים שנשארים זקופים */
var HX=43.46,HY=34.3,WW=33.8,RH=.465,PW=2600,PH=1353; // ציר, רוחב הגלגל (% מהעולם), רדיוס תלייה (חלק מרוחב הגלגל)
var Wh=null;
function wheel(g){if(Wh)return Wh;var box=g.el('div','wheel4');box.style.aspectRatio='1';box.style.pointerEvents='none';
  box.innerHTML='<img class="rot" src="'+g.A('city/wheel/rotor.webp')+'" alt="">';g.put(box,HX,HY,WW);
  var cabs=C.map(function(c,i){var d=g.el('div','cab4','<img src="'+g.A('city/wheel/cab'+(i+1)+'_v2.webp')+'" alt="'+c[0]+'">');box.appendChild(d);return d});
  Wh={box:box,rot:box.querySelector('.rot'),cabs:cabs,th:-90};lay(Wh.th);return Wh}
function lay(th){var w=Wh;w.th=th;w.rot.style.transform='rotate('+th+'deg)';
  w.cabs.forEach(function(d,i){var a=(th+i*45)*Math.PI/180;d.style.left=(50+100*RH*Math.cos(a))+'%';d.style.top=(50+100*RH*Math.sin(a))+'%'})}
/* מיקום מרכז התא בעולם (באחוזים) – לפוקוס */
function cabXY(i){var a=(Wh.th+i*45)*Math.PI/180,r=RH*WW*PW/100,cy=.42*(.25*WW*PW/100)*300/227;
  return [HX+r*Math.cos(a)/PW*100,HY+(r*Math.sin(a)+cy)/PH*100]}
function spinTo(g,i){return new Promise(function(done){var from=Wh.th,end=90-i*45;while(end<from+720)end+=360;
  var red=matchMedia('(prefers-reduced-motion:reduce)').matches,dur=red?900:4200,t0=performance.now(),lastStep=Math.floor(from/45);
  (function fr(t){var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3),th=from+(end-from)*e;lay(th);
    var st=Math.floor(th/45);if(st!==lastStep){lastStep=st;g.sfx.tick()}
    if(k<1)requestAnimationFrame(fr);else{lay(((end%360)+360)%360);done()}})(t0)})}
function seat(g,c,pop){var w=wheel(g),d=w.cabs[C.indexOf(c)];if(d.querySelector('.kid'))return d;
  var k=g.el('img','kid');k.src=g.A('city/wheel/kid'+KID[c[4]]+'.webp');k.alt='';d.appendChild(k);d.classList.add('full');
  if(pop){d.classList.add('pop');var p=cabXY(C.indexOf(c));g.sparks&&g.sparks(p[0],p[1])}return d}
/* משיכה פיזית בידית הכחולה (היד שבתחתית המסך) */
function pullLever(g){return new Promise(function(done){
  var hand=document.querySelector('.cb-hand'),hb=hand.querySelector('.hb'),img=hand.querySelector('img');document.body.classList.add('hand-lock');hand.classList.add('lever');
  var tip=g.el('div','lever-tip','<b>מִשְׁכוּ לְמַטָּה</b><i></i>');document.body.appendChild(tip);
  function place(){var r=img.getBoundingClientRect(),x=r.left+r.width*.3,y=r.top-6;tip.style.left=x+'px';tip.style.top=y+'px';
    /* שהחץ לא ייכנס מתחת לכותרת/כפתורי המסך (טלפון לרוחב): יורד עד שהוא פנוי */
    var ch=[].slice.call(document.querySelectorAll('.cb-title,.cb-why,.cb-mute,.cb-home')).map(function(e){return e.getBoundingClientRect()});
    for(var k=0;k<12;k++){var t=tip.getBoundingClientRect(),bad=ch.some(function(c){return c.width&&t.left<c.right&&c.left<t.right&&t.top<c.bottom&&c.top<t.bottom});if(!bad)break;y+=14;tip.style.top=y+'px'}}place();
  var st=null,dy=0,need=function(){return Math.max(28,Math.min(70,img.getBoundingClientRect().height*.3))};
  function hit(x,y){var r=img.getBoundingClientRect(),P=30;return x>=r.left-P&&x<=r.right+P&&y>=r.top-P&&y<=r.bottom+P}
  function down(e){if(!hit(e.clientX,e.clientY))return;e.preventDefault();e.stopPropagation();st=e.clientY;dy=0;hb.style.transition='none';tip.style.opacity=0}
  function move(e){if(st==null)return;e.preventDefault();dy=Math.max(0,Math.min(need()*1.25,e.clientY-st));hb.style.transform='translateY('+dy+'px) rotate('+(dy/need()*10)+'deg)';
    if(dy>=need()&&!hb.dataset.click){hb.dataset.click=1;g.sfx.tick()}}
  var fails=0;
  /* חלופה: מקש (רווח / Enter / חץ למטה) או – אחרי שני נסיונות קצרים – הקשה אחת מושכת עד הסוף */
  function auto(){st=0;dy=need();hb.style.transition='transform .35s';hb.style.transform='translateY('+dy+'px) rotate(10deg)';g.sfx.tick();setTimeout(up,380)}
  function key(e){if(e.target&&e.target.closest&&e.target.closest('button,a[href],input,textarea,select,[role=button]')&&e.key!=='ArrowDown')return;if(e.key===' '||e.key==='Enter'||e.key==='ArrowDown'){e.preventDefault();if(st==null)auto()}}
  addEventListener('keydown',key);
  function up(){if(st==null)return;if(dy<need()&&dy<=5&&fails>=2){auto();return}var ok=dy>=need();st=null;delete hb.dataset.click;hb.style.transition='transform .45s cubic-bezier(.3,1.6,.5,1)';hb.style.transform='';
    if(ok){off();g.sfx.ok();setTimeout(function(){hb.style.transition='';done()},300)}else{fails++;tip.style.opacity=1;if(dy>5)g.toast('חָזָק יוֹתֵר – עַד לְמַטָּה!');else if(fails>=2)g.toast('אֶפְשָׁר גַּם לְהַקִּישׁ פַּעַם אַחַת עַל הַיָּדִית')}}
  function off(){removeEventListener('keydown',key);removeEventListener('pointerdown',down,true);removeEventListener('pointermove',move,true);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true);
    tip.remove();hand.classList.remove('lever');setTimeout(function(){document.body.classList.remove('hand-lock')},50)}
  addEventListener('pointerdown',down,true);addEventListener('pointermove',move,{capture:true,passive:false});addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
})}
City.start({
  n:4, place:'הַגַּלְגַּל הָעֲנָק', title:'גַּלְגַּל הַפִּתְרוֹנוֹת', pano:'pano04-nowheel', ratio:2600/1353, start:[45,45,1],
  hand:{img:'hand04-v2',w:'34vw',maxw:'300px',side:'right',off:'1.5vw',move:'pull',fx:'pulse',tip:[0.3,0.25],origin:'75% 100%'},
  mine:'לִבְחֹר אֶת הַדֶּרֶךְ שֶׁמַּרְגִּיעָה אוֹתִי.',
  intro:'בְּאֶמְצַע הָעִיר עוֹמֵד גַּלְגַּל עֲנָק – גַּלְגַּל הַפִּתְרוֹנוֹת! כְּשֶׁמַּשֶּׁהוּ מַרְגִּיז אֶתְכֶם, עוֹלִים עָלָיו, בּוֹחֲרִים פִּתְרוֹן וְיוֹרְדִים רְגוּעִים יוֹתֵר. אַתֶּם מַפְעִילֵי הַגַּלְגַּל!',
  why:['לָמָּה גַּלְגַּל עֲנָק?','הַגַּלְגַּל תָּמִיד מִסְתּוֹבֵב – גַּם רֶגֶשׁ קָשֶׁה לֹא נִשְׁאָר לְתָמִיד. בַּגַּלְגַּל 8 תָּאִים, וּבְכָל תָּא דֶּרֶךְ אַחֶרֶת לְהֵרָגַע. לְכָל אֶחָד יֵשׁ דֶּרֶךְ מִשֶּׁלּוֹ!'],
  quote:['הַמֹּחַ שַׁלִּיט עַל הַלֵּב','סֵפֶר הַתַּנְיָא'],
  ours:'הַמַּחְשָׁבָה שֶׁלִּי יְכוֹלָה לְהַנְהִיג אֶת הָרְגָשׁוֹת שֶׁלִּי.',
  english:[['Take a deep breath.','נִשְׁמוּ עָמֹק.'],['I feel calm now.','עַכְשָׁיו אֲנִי מַרְגִּישׁ/ה רֹגַע.']],
  declaration:'כְּשֶׁאֶתְרַגֵּז, אֶעֱצֹר וְאֶבְחַר דֶּרֶךְ שֶׁמַּרְגִּיעָה אוֹתִי – וְאֶזְכֹּר שֶׁגַּם רֶגֶשׁ קָשֶׁה עוֹבֵר.',
  nitz:[35,80,2.4],
  game: async function(g){
    await g.say('מַשֶּׁהוּ הִרְגִּיז אֶתְכֶם? מוֹשְׁכִים בַּמָּנוֹף – וְהַגַּלְגַּל בּוֹחֵר תָּא. בְּכָל תָּא מִתְנַסִּים בְּדֶרֶךְ אַחֶרֶת לְהֵרָגַע – וְחַיָּל אוֹר רָגוּעַ מִתְיַשֵּׁב בּוֹ. נְמַלֵּא אֶת הַגַּלְגַּל!');
    wheel(g);var done=(Array.isArray(g.resume)?g.resume:[]).map(function(i){return C[i]}).filter(Boolean);done.forEach(function(c){seat(g,c)});
    while(true){if(done.length>=C.length)break;
      g.say(done.length?done.length+' מִתּוֹךְ 8 תָּאִים כְּבָר מְלֵאִים בְּחַיָּלֵי אוֹר. '+(done.length<3?'מִשְׁכוּ שׁוּב בַּיָּדִית הַכְּחֻלָּה!':'נְמַלֵּא אֶת כָּל הַגַּלְגַּל? מִשְׁכוּ בַּיָּדִית – אוֹ סַיְּמוּ.'):'הַמָּנוֹף בַּיָּדַיִם שֶׁלָּכֶם: תִּפְסוּ אֶת הַיָּדִית הַכְּחֻלָּה וּמִשְׁכוּ אוֹתָהּ לְמַטָּה!');
      var endP=null,tray=null;if(done.length>=3){endP=g.choose([{html:'סִיַּמְתִּי לְהִתְנַסּוֹת',v:'end'}]).then(function(){return 'end'})}
      var r=await (endP?Promise.race([pullLever(g).then(function(){return 'spin'}),endP]):pullLever(g).then(function(){return 'spin'}));
      if(r==='end'){var lt=document.querySelector('.lever-tip');if(lt)lt.remove();document.body.classList.remove('hand-lock');break}
      var tr=document.querySelector('.cb-tray');if(tr)tr.remove();
      g.hush();var left=C.filter(function(c){return done.indexOf(c)<0});if(!left.length)left=C;
      var target=left[Math.random()*left.length|0],ti=C.indexOf(target);
      Wh.cabs.forEach(function(d){d.classList.remove('hot4')});
      await spinTo(g,ti);g.sfx.chime();Wh.cabs[ti].classList.add('hot4');
      var tp=cabXY(ti);await g.focus(tp[0],tp[1],1.6);
      await g.say('הַגַּלְגַּל עָצַר: <b style="color:#e2357b">'+target[0]+'</b> – '+target[1]+'!','נְנַסֶּה');
      g.hush();await ACT[target[4]](g);
      if(done.indexOf(target)<0){done.push(target);seat(g,target,true)}
      g.mark(done.map(function(c){return C.indexOf(c)}));
      Wh.cabs[ti].classList.remove('hot4');await g.focus(45,45,1);
      if(done.length===C.length){g.sfx.chime();g.sparks&&g.sparks(45,45);await g.say('<b>הַגַּלְגַּל מָלֵא!</b> בְּכָל 8 הַתָּאִים יוֹשְׁבִים חַיָּלֵי אוֹר רְגוּעִים – וְאַתֶּם נִסִּיתֶם אֶת כָּל הַדְּרָכִים!','יֵשׁ!');break}
      g.toast('יוֹרְדִים רְגוּעִים יוֹתֵר – עוֹד '+(C.length-done.length)+' תָּאִים רֵיקִים');
    }
    /* מה מתאים איפה? לא כל דרך מתאימה לכל מקום – חושבים על המקום ובוחרים. נגד השעון */
    await g.say('<b>אֶתְגַּר הַמָּקוֹם הַנָּכוֹן!</b> לֹא כָּל דֶּרֶךְ מַתְאִימָה לְכָל מָקוֹם. חִשְׁבוּ אֵיפֹה אַתֶּם – וּבַחֲרוּ אֶת הַדֶּרֶךְ שֶׁמַּתְאִימָה שָׁם. יֵשׁ 45 שְׁנִיּוֹת!','מַתְחִילִים');
    var FIT=[['בְּאֶמְצַע מִבְּחָן בַּכִּתָּה – וּפִתְאוֹם לֹא זוֹכְרִים תְּשׁוּבָה וְנִלְחָצִים.',[['סוֹפְרִים לְאַט בַּלֵּב עַד 10',1],['שָׁרִים שִׁיר בְּקוֹל רָם',0,'בְּמִבְחָן צָרִיךְ שֶׁקֶט – אֶפְשָׁר לָשִׁיר רַק בַּלֵּב'],['קוֹפְצִים וּמוֹתְחִים אֶת הַגּוּף',0,'בְּמִבְחָן יוֹשְׁבִים בַּמָּקוֹם']]],
      ['בַּלַּיְלָה בַּמִּטָּה, הָאַחִים כְּבָר יְשֵׁנִים – וְיֵשׁ דְּאָגָה שֶׁלֹּא נוֹתֶנֶת לְהֵרָדֵם.',[['נוֹשְׁמִים עָמֹק וְלָאַט',1],['מְנַגְּנִים בַּתֻּפִּים',0,'הָאַחִים יִתְעוֹרְרוּ...'],['יוֹצְאִים לָרוּץ בַּגִּנָּה',0,'בַּלַּיְלָה נִשְׁאָרִים בַּבַּיִת']]],
      ['בָּאוֹטוֹבּוּס הַמָּלֵא בַּדֶּרֶךְ לְטִיּוּל – מִישֶׁהוּ תָּפַס לִי אֶת הַמָּקוֹם לְיַד הַחַלּוֹן.',[['מִסְתַּכְּלִים בַּחַלּוֹן עַל הַשָּׁמַיִם וְהָעֵצִים',1],['קוֹפְצִים בַּמַּעֲבָר',0,'בָּאוֹטוֹבּוּס יוֹשְׁבִים – זֶה מְסֻכָּן'],['צוֹעֲקִים עָלָיו עַד שֶׁיָּקוּם',0,'צְעָקוֹת לֹא מַרְגִּיעוֹת – הֵן מַגְבִּירוֹת']]],
      ['בַּהַפְסָקָה בֶּחָצֵר, אַחֲרֵי מְרִיבָה עַל הַכַּדּוּר – הַגּוּף מָלֵא כַּעַס וְאֵנֶרְגִּיָּה.',[['רָצִים סִבּוּב בֶּחָצֵר וְקוֹפְצִים',1],['דּוֹחֲפִים אֶת מִי שֶׁהִרְגִּיז',0,'דְּחִיפָה פּוֹגַעַת – מוֹצִיאִים אֶת הָאֵנֶרְגִּיָּה בְּלִי לִפְגֹּעַ'],['שׁוֹבְרִים אֶת הַכַּדּוּר',0,'אַחַר כָּךְ לְאַף אֶחָד לֹא יִהְיֶה כַּדּוּר...']]],
      ['בַּאֲרוּחַת שַׁבָּת עִם כָּל הַמִּשְׁפָּחָה – אָחִי לָקַח לִי אֶת הַכִּסֵּא.',[['אוֹמְרִים בְּמִלִּים: "אֲנִי מַרְגִּישׁ/ה כַּעַס כִּי..."',1],['זוֹרְקִים אֶת הַמַּפִּית עָלָיו',0,'זְרִיקָה תַּתְחִיל מְרִיבָה'],['בּוֹכִים וְצוֹעֲקִים מִתַּחַת לַשֻּׁלְחָן',0,'מִלִּים עוֹזְרוֹת לְכֻלָּם לְהָבִין מָה קָרָה']]]];
    var T=g.timer(45,1);
    for(var q=0;q<FIT.length;q++){var it=FIT[q];T.set((q+1)+'/'+FIT.length);
      g.say('<b>'+(q+1)+'/'+FIT.length+'</b> '+it[0]+'<br>אֵיזוֹ דֶּרֶךְ מַתְאִימָה <b>כָּאן</b>?');
      await g.choose(g.shuffle(it[1]).map(function(o){return {html:o[0],ok:!!o[1],hint:o[2]}}));}
    var fsec=T.stop();
    await g.say((T.over?'כָּל הַכָּבוֹד!':'תּוֹךְ '+fsec+' שְׁנִיּוֹת!')+' מְפַקֵּד/ת חָכָם/ה בּוֹחֵר/ת דֶּרֶךְ שֶׁמַּתְאִימָה לַמָּקוֹם – וְלֹא פּוֹגַעַת בְּאַף אֶחָד.','הַמְשֵׁךְ');
    var fav=await (function(){g.say('אֵיזוֹ דֶּרֶךְ הֲכִי מַרְגִּיעָה אֶתְכֶם? זוֹ "הַדֶּרֶךְ שֶׁלִּי לְהֵרָגַע".');
      return g.choose(done.map(function(c){return {html:c[0],c:c}}))})();
    g.store.set(function(s){s.calm=fav.c[0]});
    await g.say('הַדֶּרֶךְ שֶׁלִּי לְהֵרָגַע: <b>'+fav.c[0]+'</b> – '+fav.c[1]+'. <span class="en">Take a deep breath. I feel calm now.</span>','לַחֲתִימָה');
    g.finish();
  }
});
/* ---------- הפעילויות בתאים ---------- */
function panel(g,title,body,ok){return g.scroll('<h2>'+title+'</h2><div class="body">'+body+'</div><div class="btns">'+(ok?'<button class="go" data-ok disabled style="opacity:.45">'+ok+'</button>':'')+'</div>',{noclose:true})}
function enable(v){var b=v.querySelector('[data-ok]');b.disabled=false;b.style.opacity=1;return new Promise(function(r){b.onclick=function(){v.close();r()}})}
var ACT={
 words:function(g){var v=panel(g,'בְּמִלִּים','<p>עִזְרוּ לְחַיַּל הָאוֹר לְהַשְׁלִים אֶת הַמִּשְׁפָּט שֶׁלּוֹ:</p><p style="font-size:1.3em;margin:.4em 0">"אֲנִי מַרְגִּישׁ/ה <b class="w1">___</b> כִּי <b class="w2">___</b>"</p><div class="a" style="display:flex;flex-wrap:wrap;gap:10px"></div>','זֶה הַמִּשְׁפָּט!');
   var s=0;['כַּעַס','עֶצֶב','תִּסְכּוּל','פַּחַד'].forEach(function(t){var b=g.el('button','stk',t);b.onclick=function(){v.querySelector('.w1').textContent=t;g.sfx.ok();step()};v.querySelector('.a').appendChild(b)});
   function step(){var a=v.querySelector('.a');a.innerHTML='';['מִישֶׁהוּ לָקַח לִי','לֹא הִצְלַחְתִּי','לֹא שִׁתְּפוּ אוֹתִי','זֶה קָשֶׁה לִי'].forEach(function(t){var b=g.el('button','stk',t);b.onclick=function(){v.querySelector('.w2').textContent=t;g.sfx.chime();enable(v).then(R)};a.appendChild(b)})}
   var R;return new Promise(function(r){R=r})},
 count:function(g){var v=panel(g,'בְּמִסְפָּרִים','<p>סוֹפְרִים לְאַט עַד 10. הַקִּישׁוּ עַל כָּל מִסְפָּר כְּשֶׁהוּא נִדְלָק – לֹא לְמַהֵר!</p><div class="nums" style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;direction:ltr;margin-top:.5em"></div>','סָפַרְתִּי עַד 10');
   var R,p=new Promise(function(r){R=r}),cur=1,nums=v.querySelector('.nums');
   for(var i=1;i<=10;i++){var b=g.el('button','stk',''+i);b.dataset.n=i;b.style.opacity=.35;nums.appendChild(b);b.onclick=function(e){var n=+e.currentTarget.dataset.n;if(n!==cur)return;e.currentTarget.classList.add('ok');g.sfx.note(260+n*40);cur++;
     if(cur>10){enable(v).then(R);return}setTimeout(function(){nums.children[cur-1].style.opacity=1},900)}}
   nums.children[0].style.opacity=1;return p},
 draw:function(g){var v=panel(g,'בְּצִיּוּר','<p>צַיְּרוּ אֶת הָרֶגֶשׁ: אֵיזֶה צֶבַע יֵשׁ לוֹ? אֵיזוֹ צוּרָה? צַיְּרוּ עַד שֶׁהוּא נִרְגָּע.</p><div class="cols" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:.3em 0"></div><canvas style="width:100%;height:190px;background:#fffdf6;border-radius:10px;touch-action:none"></canvas>','צִיַּרְתִּי');
   var cv=v.querySelector('canvas'),x=cv.getContext('2d'),r={width:cv.offsetWidth,height:cv.offsetHeight};cv.width=r.width*2;cv.height=r.height*2;x.scale(2,2);x.lineWidth=7;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#e53935';var ink=0,last,R,p=new Promise(function(q){R=q}),er=false,cols=v.querySelector('.cols'),btns=[];
   function sel(b){btns.forEach(function(o){o.style.boxShadow=o===b?'0 0 0 3px #fff,0 0 0 6px #3d2f6b':'0 0 0 3px #fff';o.setAttribute('aria-pressed',o===b)})}
   [['#e53935','אָדֹם'],['#2f7fd6','כָּחֹל'],['#f5c518','צָהֹב'],['#43a047','יָרֹק'],['#8e5bd0','סָגֹל']].forEach(function(cn){var c=cn[0],b=g.el('button','');b.type='button';b.style.cssText='width:44px;height:44px;border-radius:50%;background:'+c;b.setAttribute('aria-label','צֶבַע '+cn[1]);b.onclick=function(){er=false;x.strokeStyle=c;sel(b)};cols.appendChild(b);btns.push(b)});
   var eb=g.el('button','stk','מַחַק');eb.style.cssText='height:44px;padding:0 .8em;border-radius:22px;background:#fff;color:#3d2f6b;font-size:.95em';eb.onclick=function(){er=true;sel(eb)};cols.appendChild(eb);btns.push(eb);
   var cb=g.el('button','stk','נִקּוּי הַכֹּל');cb.style.cssText='height:44px;padding:0 .8em;border-radius:22px;font-size:.95em';cb.onclick=function(){x.clearRect(0,0,cv.width,cv.height);g.sfx.tick()};cols.appendChild(cb);
   sel(btns[0]);
   /* מקלדת: חצים מציירים על הלוח */
   cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','לוּחַ צִיּוּר – אֶפְשָׁר לְצַיֵּר גַּם בַּחִצִּים');var kp=[r.width/2,r.height/2];
   cv.addEventListener('keydown',function(e){var K={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];if(!K)return;e.preventDefault();
     var q=[Math.max(6,Math.min(r.width-6,kp[0]+K[0])),Math.max(6,Math.min(r.height-6,kp[1]+K[1]))];x.save();if(er){x.globalCompositeOperation='destination-out';x.lineWidth=26}x.beginPath();x.moveTo(kp[0],kp[1]);x.lineTo(q[0],q[1]);x.stroke();x.restore();if(!er)ink+=Math.hypot(q[0]-kp[0],q[1]-kp[1]);kp=q;if(ink>500&&!p.on){p.on=1;enable(v).then(R)}});
   cv.onpointerdown=function(e){cv.setPointerCapture(e.pointerId);var b=cv.getBoundingClientRect();last=[e.clientX-b.left,e.clientY-b.top]};
   cv.onpointermove=function(e){if(!last)return;var b=cv.getBoundingClientRect(),q=[e.clientX-b.left,e.clientY-b.top];x.save();if(er){x.globalCompositeOperation='destination-out';x.lineWidth=26}x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(q[0],q[1]);x.stroke();x.restore();
     if(!er)ink+=Math.hypot(q[0]-last[0],q[1]-last[1]);last=q;if(ink>500&&!p.on){p.on=1;enable(v).then(R)}};
   cv.onpointerup=cv.onpointercancel=function(){last=null};return p},
 move:function(g){ /* הילד בוחר תנועות מרגיעות – וחייל האור מבצע אותן לפי הבחירה */
   var M=[['קְפִיצָה','jump',[{transform:'translateY(0) scale(1.06,.92)'},{transform:'translateY(-60px)',offset:.45},{transform:'translateY(-64px)',offset:.55},{transform:'translateY(0) scale(1.06,.92)',offset:.9},{transform:'none'}],560,3],
    ['מְתִיחָה לְמַעְלָה','stretch',[{transform:'none'},{transform:'scaleY(1.06)',offset:.5},{transform:'scaleY(1.06)',offset:.75},{transform:'none'}],1500,2],
    ['נִדְנוּד לַצְּדָדִים','sway',[{transform:'rotate(0)'},{transform:'rotate(-8deg)',offset:.25},{transform:'rotate(8deg)',offset:.75},{transform:'rotate(0)'}],1500,2],
    ['סִבּוּב','turn',[{transform:'scaleX(1)'},{transform:'scaleX(-1)',offset:.5},{transform:'scaleX(1)'}],1100,2],
    ['כְּפִיפָה','bend',[{transform:'none'},{transform:'translateY(6px)',offset:.5},{transform:'none'}],1300,2],
    ['נִעוּר יָדַיִם','shake',[{transform:'translateX(0)'},{transform:'translateX(-6px) rotate(-2deg)'},{transform:'translateX(6px) rotate(2deg)'},{transform:'translateX(-6px) rotate(-2deg)'},{transform:'translateX(6px) rotate(2deg)'},{transform:'none'}],700,3]];
   M.forEach(function(m){new Image().src=g.A('ui/kid-'+m[1]+'.webp')});
   var v=panel(g,'בִּתְנוּעָה','<p>גַּם הַגּוּף עוֹזֵר לְהֵרָגַע! אֵילוּ תְּנוּעוֹת מַרְגִּיעוֹת <b>אֶתְכֶם</b>? בַּחֲרוּ 3 – וְחַיַּל הָאוֹר יַעֲשֶׂה אוֹתָן אִתְּכֶם:</p><div class="mv" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"></div><div class="jz" style="position:relative;height:200px;display:grid;place-items:end center;margin-top:.4em"><img src="'+g.A('ui/kid-stand.webp')+'" alt="חַיַּל הָאוֹר" style="height:170px;display:block;transform-origin:50% 100%"></div><p class="lb" style="text-align:center;font-family:Oliver;font-size:1.3em;min-height:1.4em;margin:.2em 0"></p><div style="text-align:center"><button class="stk go2" disabled style="opacity:.45">'+g.ic('star')+' חַיַּל הָאוֹר, תַּתְחִיל!</button></div>','הַגּוּף רָגוּעַ');
   var R,p=new Promise(function(q){R=q}),pick=[],box=v.querySelector('.mv'),im=v.querySelector('.jz img'),go=v.querySelector('.go2'),lb=v.querySelector('.lb'),busy=0,played=0;
   M.forEach(function(m,k){var b=g.el('button','stk',m[0]);b.setAttribute('aria-pressed','false');b.onclick=function(){if(busy)return;var j=pick.indexOf(k);
     if(j>=0)pick.splice(j,1);else{if(pick.length>=3)return g.toast('אֶפְשָׁר לִבְחֹר 3 – הַקִּישׁוּ שׁוּב כְּדֵי לְבַטֵּל');pick.push(k);g.sfx.tick()}
     [].forEach.call(box.children,function(c,i){var n=pick.indexOf(i);c.setAttribute('aria-pressed',n>=0);c.style.background=n>=0?'#2e7d4f':'';c.style.color=n>=0?'#fffdf4':''});
     go.disabled=pick.length<3;go.style.opacity=pick.length<3?.45:1};box.appendChild(b)});
   go.onclick=async function(){if(busy)return;busy=1;go.disabled=true;go.style.opacity=.45;
     for(var s=0;s<pick.length;s++){var m=M[pick[s]];for(var r=1;r<=m[4];r++){lb.textContent=m[0]+' '+r+'/'+m[4];g.sfx.note(330+s*90+r*30);
       im.src=g.A('ui/kid-'+m[1]+'.webp');
       await new Promise(function(ok){im.animate(m[2],{duration:m[3],easing:'ease-in-out'}).onfinish=ok});
       im.src=g.A('ui/kid-stand.webp');await g.wait(260)}}
     lb.textContent='אֵיזֶה כֵּיף – הַגּוּף נִרְגַּע!';g.sfx.chime();busy=0;go.disabled=false;go.style.opacity=1;go.innerHTML=g.ic('star')+' עוֹד פַּעַם!';
     if(!played++)enable(v).then(R)};
   return p},
 music:function(g){var v=panel(g,'בְּמוּזִיקָה','<p>נַגְּנוּ מַנְגִּינָה רְגוּעָה (8 תָּוִים) וְזַמְזְמוּ אִתָּהּ:</p><div class="keys" style="display:flex;gap:8px;direction:ltr;justify-content:center;margin:.6em 0"></div><p style="text-align:center">'+g.ic('note')+' <b class="c">0</b>/8</p>','זִמְזַמְתִּי');
   var n=0,R,p=new Promise(function(q){R=q});[[262,'#e53935'],[294,'#fb8c00'],[330,'#f5c518'],[392,'#43a047'],[440,'#2f7fd6'],[523,'#8e5bd0']].forEach(function(k,ki){var b=g.el('button','');b.type='button';b.setAttribute('aria-label','תּוֹ '+(ki+1));b.style.cssText='width:44px;height:min(120px,26vh);border-radius:10px;background:'+k[1]+';box-shadow:0 4px 0 rgba(0,0,0,.25)';
     b.onclick=function(){g.sfx.note(k[0]);b.animate([{transform:'translateY(4px)'},{transform:'none'}],{duration:200});if(n<8){n++;v.querySelector('.c').textContent=n;if(n===8)enable(v).then(R)}};v.querySelector('.keys').appendChild(b)});return p},
 nature:function(g){var v=panel(g,'בַּטֶּבַע','<p>רוּחַ נְעִימָה נוֹשֶׁבֶת בַּגַּן. תִּפְסוּ 6 עֲלִים שֶׁעָפִים בָּרוּחַ:</p><div class="sk" style="position:relative;height:min(210px,40vh);border-radius:12px;overflow:hidden;background:url('+g.A('album/pano04.webp')+') 80% 30%/260% auto"></div>','הִסְתַּכַּלְתִּי');
   var n=0,R,p=new Promise(function(q){R=q}),sk=v.querySelector('.sk');
   function leaf(){if(n>=6)return;var l=g.el('button','');l.innerHTML='<img src="'+g.A('city/leaves/l'+(1+Math.random()*6|0)+'.webp')+'" alt="עָלֶה" style="width:46px;height:46px;object-fit:contain;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))">';l.style.background='none';
     l.style.cssText='position:absolute;background:none;border:0;padding:4px;left:-50px;top:'+(10+Math.random()*Math.max(20,Math.min(150,sk.offsetHeight-70)))+'px';sk.appendChild(l);var W=sk.offsetWidth+100,dy=Math.random()*50-25;var a=l.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+W*.33+'px,'+(dy-18)+'px) rotate(120deg)'},{transform:'translate('+W*.66+'px,'+(dy+18)+'px) rotate(220deg)'},{transform:'translate('+W+'px,'+dy+'px) rotate(320deg)'}],{duration:7000+Math.random()*2000,easing:'ease-in-out'});
     a.onfinish=function(){l.remove()};l.onclick=function(){l.remove();n++;g.sfx.note(500+n*50);if(n===6){enable(v).then(R)}}}
   leaf();var t=setInterval(function(){if(n>=6)clearInterval(t);else leaf()},1100);return p},
 breath:function(g){var v=panel(g,'בְּפִנָּה שְׁקֵטָה','<p>שְׁלוֹשׁ נְשִׁימוֹת: לוֹחֲצִים וּמַחֲזִיקִים עַל הָעִגּוּל בִּזְמַן שֶׁהוּא גָּדֵל (שְׁאִיפָה), וּמַרְפִּים כְּשֶׁהוּא קָטֵן (נְשִׁיפָה).</p><div class="br"><div style="display:grid;place-items:center;height:min(220px,34vh);flex:1"><button class="b" style="width:min(90px,19vh);height:min(90px,19vh);border-radius:50%;background:radial-gradient(circle,#bff0f6,#3cbfd4);box-shadow:0 0 0 6px #fff;transition:transform 4s ease-in-out;touch-action:none"></button></div><p class="t" style="flex:1;text-align:center;font-family:Oliver;font-size:1.4em">הַחֲזִיקוּ לִשְׁאִיפָה</p></div>','נָשַׁמְתִּי');
   var b=v.querySelector('.b'),t=v.querySelector('.t'),n=0,R,p=new Promise(function(q){R=q}),down=0;b.setAttribute('aria-label','נְשִׁימָה: לוֹחֲצִים וּמַחֲזִיקִים (גַּם רֶוַח אוֹ Enter)');
   City.keyHold(b);b.onpointerdown=function(e){b.setPointerCapture(e.pointerId);down=Date.now();b.style.transform='scale(2.1)';t.textContent='שְׁאִיפָה... 1, 2, 3, 4'};
   b.onpointerup=function(){var held=Date.now()-down;b.style.transform='scale(1)';if(held<3000){t.textContent='לְאַט יוֹתֵר... נַחֲזִיק עוֹד';g.sfx.soft();return}
     n++;t.textContent='נְשִׁיפָה... ('+n+'/3)';g.sfx.note(392);if(n===3){t.textContent='<span class=en>I feel calm now.</span>';t.innerHTML='עַכְשָׁיו אֲנִי רָגוּעַ/ה · <span class="en">I feel calm now.</span>';enable(v).then(R)}};return p},
 friend:function(g){var v=panel(g,'עִם חָבֵר/ה','<p>לְמִי הֲכִי נוֹחַ לָכֶם לְסַפֵּר כְּשֶׁמַּשֶּׁהוּ מַרְגִּיז?</p><div class="a" style="display:flex;flex-wrap:wrap;gap:10px;margin:.5em 0"></div><p class="s" style="font-size:1.2em"></p>','אֲנִי אֲדַבֵּר!');
   var R,p=new Promise(function(q){R=q});['אַבָּא','אִמָּא','חָבֵר/ה טוֹב/ה','הַמּוֹרָה','אָח/אָחוֹת','סַבָּא/סַבְתָּא'].forEach(function(t){var b=g.el('button','stk',t);b.onclick=function(){v.querySelector('.s').innerHTML='"'+t+', אֶפְשָׁר לְדַבֵּר? מַשֶּׁהוּ הִרְגִּיז אוֹתִי." <span class="en">Can we talk?</span>';g.sfx.chime();enable(v).then(R)};v.querySelector('.a').appendChild(b)});return p}
};
})();
