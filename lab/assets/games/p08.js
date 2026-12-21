/* כפולה 8 · המסעדה – בלשי המסעדה (12 חידות הסקה) ופתיחת הסיר: לא שומרים בבטן */
(function(){
/* [שאלה, כוכבים, סוג: 'tap' = מקישים על התשובה בתמונה [x,y,r], או אפשרויות, הסבר] */
var Q=[
 ['מִי אָכַל מַשֶּׁהוּ חָרִיף מִדַּי?',1,{tap:[21.5,55,4]},'הָאָח הַקָּטָן – פָּנָיו אֲדֻמּוֹת וְיוֹצֵא לוֹ קִיטוֹר מֵהָאָזְנַיִם!'],
 ['מִי בַּשֻּׁלְחָן עוֹד לֹא נָגַע בָּאֹכֶל?',1,{tap:[52,51,4.2]},'נוֹעָה – חֲתִיכַת פִּיצָה שְׁלֵמָה מְחַכָּה בַּצַּלַּחַת שֶׁלָּהּ.'],
 ['מָה הַשָּׁעָה? וְאֵיךְ יוֹדְעִים שֶׁזֶּה עֶרֶב?',2,{opts:['שֶׁבַע בָּעֶרֶב – בַּחַלּוֹן יָרֵחַ וְכוֹכָבִים','שֶׁבַע בַּבֹּקֶר – כֻּלָּם אוֹכְלִים','שְׁתֵּים עֶשְׂרֵה בַּצָּהֳרַיִם']},'שֶׁבַע בָּעֶרֶב: הַשָּׁעוֹן עַל 7, וּבַחַלּוֹן יָרֵחַ וְכוֹכָבִים.',[22,23]],
 ['לָמָּה נוֹעָה לֹא אוֹכֶלֶת?',2,{opts:['הִיא לְחוּצָה מֵהָעֲבוֹדָה מוּל הַכִּתָּה שֶׁל מָחָר','הִיא לֹא אוֹהֶבֶת פִּיצָה','הִיא כְּבָר אָכְלָה']},'בּוּעַת הַמַּחְשָׁבָה מְגַלָּה: הִיא דּוֹאֶגֶת מֵהָעֲבוֹדָה מוּל הַכִּתָּה.',[52,42]],
 ['לְאֵיזֶה שֻׁלְחָן הוֹלֵךְ הַמֶּלְצַר עִם הָעוּגָה?',3,{tap:[23.5,68,3]},'שֻׁלְחָן 12 – יֵשׁ שָׁם שֶׁלֶט, וּבָלוֹנִים עַל הַכִּסֵּא שֶׁל סַבָּא.'],
 ['בֶּן כַּמָּה סַבָּא? (רֶמֶז: הַנֵּרוֹת)',3,{opts:['70 – כָּל נֵר הוּא 10 שָׁנִים','7','17']},'7 נֵרוֹת × 10 = 70!',[33,35]],
 ['מִי בַּמִּשְׁפָּחָה לֹא יָכוֹל לֶאֱכֹל גְּלוּטֵן (קֶמַח)?',3,{tap:[12,45,4.5]},'אַבָּא – הוּא מַרְחִיק אֶת סַל הַלֶּחֶם, וְאֵין לוֹ פִּיצָה.'],
 ['אֵיזוֹ מָנָה מַתְאִימָה לְאַבָּא: שַׁקְשׁוּקָה אוֹ פַּסְטָה?',3,{opts:['שַׁקְשׁוּקָה','פַּסְטָה']},'שַׁקְשׁוּקָה – בְּפַסְטָה יֵשׁ קֶמַח.',[12,50]],
 ['הַכִּסֵּא לְיַד סַבָּא רֵיק. מִי יָשַׁב עָלָיו קֹדֶם?',3,{tap:[68,48,4.5]},'אִמָּא! הַתִּיק הָאָדֹם בְּצֶבַע הַשִּׂמְלָה שֶׁלָּהּ – הִיא עָבְרָה לְיַד נוֹעָה כְּדֵי לַעֲזֹר לָהּ.'],
 ['מִי גָּנַב חֲתִיכַת פִּיצָה מֵהַמַּגָּשׁ?',3,{tap:[33,81,3.6]},'חֲתוּל הַמִּסְעָדָה – יֵשׁ לוֹ רֹטֶב עַל הַשָּׂפָם!'],
 ['לְמִי שַׁיָּכִים הַמִּשְׁקָפַיִם שֶׁעַל הַשֻּׁלְחָן?',3,{tap:[40,48,4]},'לְסַבָּא – הוּא מְקָרֵב אֶת הַתַּפְרִיט עַד הָאַף.'],
 ['מָה כִּמְעַט קָרָה לַתַּבְשִׁיל בַּסִּיר הַסָּגוּר?',3,{opts:['כִּמְעַט נִשְׂרַף – צָרִיךְ לִפְתֹּחַ וּלְעַרְבֵּב','הוּא הִתְקָרֵר','הוּא נִשְׁפַּךְ']},'גַּם רֶגֶשׁ שֶׁסּוֹגְרִים בִּפְנִים "רוֹתֵחַ" – צָרִיךְ לִפְתֹּחַ וּלְשַׁתֵּף.',[89,40]]];
City.start({
  n:8, place:'הַמִּסְעָדָה', title:'מִסְעֶדֶת הַלֵּב: לֹא שׁוֹמְרִים בַּבֶּטֶן!', pano:'pano08-v2-lite', ratio:2600/1585, start:[50,50,1],
  hand:{img:'hand08-v2',w:'20vw',maxw:'190px',side:'right',off:'1.5vw',move:'stir',fx:'swirl',tip:[0.3,0.1],origin:'70% 100%'},
  mine:'לִפְתֹּחַ אֶת הַסִּיר – וּלְשַׁתֵּף.',
  intro:'אַתֶּם עוֹזְרֵי הַטַּבָּח! מֵהַמִּטְבָּח רוֹאִים מִשְׁפָּחָה שֶׁחוֹגֶגֶת לְסַבָּא יוֹם הֻלֶּדֶת. סִיר סָגוּר צָרִיךְ לִפְתֹּחַ, אַחֶרֶת הַתַּבְשִׁיל נִשְׂרָף. כָּךְ גַּם רֶגֶשׁ שֶׁשּׁוֹמְרִים בַּבֶּטֶן.',
  why:['לָמָּה מִסְעָדָה?','כְּשֶׁמְּבַשְּׁלִים תַּבְשִׁיל בְּסִיר סָגוּר, צָרִיךְ לִפְתֹּחַ אֶת הַמִּכְסֶה וּלְעַרְבֵּב, אַחֶרֶת הוּא נִשְׂרָף. כָּךְ גַּם רֶגֶשׁ שֶׁשּׁוֹמְרִים בַּבֶּטֶן: הוּא מַכְבִּיד. כְּשֶׁמְּשַׁתְּפִים מִישֶׁהוּ, נַעֲשֶׂה קַל יוֹתֵר.'],
  quote:['דְּאָגָה בְלֶב אִישׁ יַשְׁחֶנָּה, וְדָבָר טוֹב יְשַׂמְּחֶנָּה','סֵפֶר מִשְׁלֵי · וַחֲזַ"ל (יוֹמָא): "יְשִׂיחֶנָּה לַאֲחֵרִים"'],
  ours:'כְּשֶׁיֵּשׁ דְּאָגָה בַּלֵּב, כְּדַאי לְסַפֵּר עָלֶיהָ לְמִישֶׁהוּ, וּמִלָּה טוֹבָה תְּשַׂמֵּחַ אוֹתָנוּ.',
  english:[['I feel worried.','אֲנִי מַרְגִּישׁ/ה דְּאָגָה.'],['Tell someone.','סַפְּרוּ לְמִישֶׁהוּ.']],
  declaration:'כְּשֶׁיִּהְיֶה לִי קָשֶׁה בַּלֵּב, לֹא אֶשְׁמֹר בַּבֶּטֶן – אֲסַפֵּר לְמִישֶׁהוּ.',
  nitz:[84,23,2],
  game: async function(g){
    /* הכותרת הארוכה של הכפולה: בטלפון צר היא עולה על הסמל – מקטינים אותה מיד (וגם כשהשעון עולה למעלה) */
    function underChrome(p,m){return [].some.call(document.querySelectorAll('.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.cb-ribbon,.stormhud'),function(c){var r=c.getBoundingClientRect();return r.width&&p.x>r.left-m&&p.x<r.right+m&&p.y>r.top-m&&p.y<r.bottom+m})||p.x<m||p.y<m||p.x>innerWidth-m||p.y>innerHeight-m}
    function miniTitle(){var t=document.querySelector('.cb-title');if(t)t.classList.add('mini')}
    if(innerWidth<420)miniTitle();
    var stg=typeof g.resume==='number'?g.resume:0;
    if(stg<1){
    await g.say('סַבָּא: "נוֹעָה, לָמָּה אַתְּ לֹא אוֹכֶלֶת?" '+g.ic('feel:confusion')+' הַתְּשׁוּבוֹת מִסְתַּתְּרוֹת בַּתְּמוּנָה. 6 חִידוֹת לַבַּלָּשִׁים!','בּוֹאוּ נִבְלֹשׁ');
    var stars=0,T=g.timer(150,1);miniTitle();
    var keep=[1,3],rest=g.shuffle([0,2,4,5,6,7,8,9,10]).slice(0,3),QQ=keep.concat(rest).sort(function(a,b){return a-b}).concat([11]).map(function(k){return Q[k]});
    for(var i=0;i<QQ.length;i++){var q=QQ[i],st=Array(q[1]+1).join(g.ic('star'));
      if(q[2].tap){var fx=Math.max(20,Math.min(80,q[2].tap[0]+(q[2].tap[0]>50?-12:12)));await g.focus(fx,q[2].tap[1],1);
        /* מסך נמוך ורחב: אין מקום להזיז את התמונה, והתשובה עלולה להיות מתחת לכפתורי המסך – מתקרבים מעט כדי שתצא החוצה */
        if(underChrome(g.camera.toScreen(q[2].tap[0],q[2].tap[1]),30))await g.focus(q[2].tap[0]+(q[2].tap[0]>50?-5:5),q[2].tap[1],1.45);
        await new Promise(function(res){g.say('<b>חִידָה '+(i+1)+'/'+QQ.length+'</b> '+st+'<br>'+q[0]+' <small>(הַקִּישׁוּ בַּתְּמוּנָה)</small>');
          var t=q[2].tap,miss=0,cover=g.el('div','');cover.style.cssText='position:absolute;inset:0';g.world.appendChild(cover);
          /* מקלדת: Enter/רווח על התמונה מראה את המקום (העיגול הזוהר) ומסמן את החידה כפתורה */
          cover.tabIndex=0;cover.setAttribute('role','button');cover.setAttribute('aria-label','הַתְּמוּנָה – Enter מַרְאֶה אֶת הַתְּשׁוּבָה');
          cover.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();if(cover.dataset.k)return;cover.dataset.k=1;
            var h=g.hot(t[0],t[1],t[2],null,true);h.style.pointerEvents='none';setTimeout(function(){h.remove();cover.remove();res()},1200)});
          setTimeout(function(){if(cover.isConnected&&(document.activeElement===document.body||!document.activeElement))try{cover.focus({preventScroll:true})}catch(e){}},0);
          cover.onclick=function(e){var w=g.camera.toWorld(e.clientX,e.clientY);if(Math.hypot(w.x-t[0],(w.y-t[1])*.62)<t[2]){cover.remove();res()}else{g.sfx.soft();miss++;
            g.toast(miss===1?'לֹא שָׁם... הִסְתַּכְּלוּ עַל הַפָּנִים שֶׁל כֻּלָּם':'הִנֵּה רֶמֶז – חַפְּשׂוּ בָּעִגּוּל הַזּוֹהֵר');if(miss===2){var h=g.hot(t[0],t[1],t[2],null,true);h.style.pointerEvents='none';setTimeout(function(){h.remove()},2500)}}}});
        var p=g.camera.toScreen(q[2].tap[0],q[2].tap[1]);g.sparks(p.x,p.y,12);
      } else {await g.focus(q[4][0],q[4][1],1.6);
        g.say('<b>חִידָה '+(i+1)+'/'+QQ.length+'</b> '+st+'<br>'+q[0]);
        await g.choose(g.shuffle(q[2].opts.map(function(o,k){return {html:o,ok:k===0,hint:'הִסְתַּכְּלוּ שׁוּב בַּתְּמוּנָה...'}})));}
      g.sfx.chime();stars+=q[1];T.set((i+1)+'/'+QQ.length+' '+g.ic('star'));
      await g.say('✔ '+q[3],i<QQ.length-1?'לַחִידָה הַבָּאָה':'סִיַּמְנוּ!');
    }
    var dsec=T.stop();g.store.set(function(s){s.detective=stars});
    await g.say(T.over?'בַּלָּשִׁים סַבְלָנִיִּים – פִּצַּחְתֶּם הַכֹּל!':'<b>בַּלָּשִׁים מְהִירִים!</b> 6 חִידוֹת תּוֹךְ '+dsec+' שְׁנִיּוֹת '+g.ic('star')+g.ic('star')+g.ic('star'),'לַסִּיר');
    g.mark(1)}
    if(stg<2){
    /* הסיר */
    await g.focus(89,42,1.8);
    await g.say('הַסִּיר רוֹתֵחַ! פּוֹתְחִים וּמְעַרְבְּבִים – כְּמוֹ שֶׁמְּשַׁתְּפִים רֶגֶשׁ.','פּוֹתְחִים אֶת הַסִּיר');
    g.hush();await pot(g);
    g.mark(2)}
    await g.focus(57,50,1.7);
    var nb=g.bubble('אִמָּא, אֲנִי קְצָת לְחוּצָה מֵהָעֲבוֹדָה מוּל הַכִּתָּה.',52,36);
    await g.say('נוֹעָה פָּתְחָה אֶת "הַסִּיר" שֶׁלָּהּ וְשִׁתְּפָה. אִמָּא: "טוֹב שֶׁסִּפַּרְתְּ! בּוֹאִי נִתְאַמֵּן – אֲנִי אֶהְיֶה הַקָּהָל!"','וְאֵיךְ נוֹעָה עַכְשָׁיו?');nb.remove();
    var bg=g.world.querySelector('img.bg'),af=new Image();af.className='bg';af.alt='';af.src=g.A('album/pano08-after-lite.webp');af.style.cssText='opacity:0;transition:opacity 1.4s ease';bg.after(af);setTimeout(function(){af.style.opacity=1},50);await g.wait(1300);
    g.bubble('עַכְשָׁיו קַל לִי יוֹתֵר! '+g.ic('feel:joy'),52,30);g.sfx.sticker();
    await g.say('<span class="en">I feel worried. Tell someone.</span> – לֹא שׁוֹמְרִים בַּבֶּטֶן!','לַחֲתִימָה');
    g.finish();
  }
});
/* הסיר: מסובבים את המכסה (גרירה במעגל) – והאדים הופכים לשורות כתיבה */
function pot(g){return new Promise(function(done){
  /* הסיר שלי: מערבבים בכף העץ – האדים עולים ו"הלחץ" יורד; ואז בוחרים למי מספרים – וכל שם משחרר ענן אדים */
  var NAMES=['אִמָּא','אַבָּא','סַבָּא','סַבְתָּא','הַמּוֹרָה','חָבֵר/ה','אָח/אָחוֹת'];
  var v=g.scroll('<h2>הַסִּיר שֶׁלִּי</h2><div class="body"><p class="pq">כְּשֶׁשּׁוֹמְרִים בַּבֶּטֶן – הַסִּיר רוֹתֵחַ! תִּפְסוּ אֶת כַּף הָעֵץ וְעַרְבְּבוּ בְּסִבּוּבִים:</p>'+
    '<div class="pt"><div class="pm"><b>לַחַץ</b><i><s></s></i></div><img class="pot" src="'+g.A('city/pot-top.webp')+'" alt="סִיר"><div class="bb"></div>'+
    '<img class="sp" src="'+g.A('city/spoon.webp')+'" alt="כַּף עֵץ"><div class="sky"></div></div>'+
    '<div class="wr" style="display:none"><p>הָאֵדִים יוֹצְאִים כְּשֶׁמְּסַפְּרִים! לְמִי אֲנִי יָכוֹל/ה לְסַפֵּר כְּשֶׁקָּשֶׁה לִי? (אֶפְשָׁר כַּמָּה)</p><div class="chips">'+
    NAMES.map(function(n){return '<button class="stk chip" aria-pressed="false">'+n+'</button>'}).join('')+'</div>'+
    '<div class="btns"><button class="go" data-ok>אֲשַׁתֵּף!</button></div></div></div>',{noclose:true});
  var pt=v.querySelector('.pt'),sp=pt.querySelector('.sp'),pm=pt.querySelector('.pm s'),sky=pt.querySelector('.sky'),bb=pt.querySelector('.bb'),last=null,turn=0,NEED=10,lastPuff=0;
  for(var i=0;i<9;i++){var o=document.createElement('span');o.style.cssText='left:'+(28+Math.random()*44)+'%;top:'+(28+Math.random()*44)+'%;animation-delay:'+(Math.random()*1.6)+'s';bb.appendChild(o)}
  function puff(txt){var p=document.createElement('div');p.className='puff';p.innerHTML='<img src="'+g.A('city/steam.webp')+'" alt="">'+(txt?'<b>'+txt+'</b>':'');
    p.style.left=(30+Math.random()*40)+'%';if(txt)p.classList.add('named');sky.appendChild(p);setTimeout(function(){p.remove()},txt?3200:2200)}
  function place(a,rr){var r=pt.querySelector('.pot').getBoundingClientRect(),q=pt.getBoundingClientRect(),cx=r.left-q.left+r.width/2,cy=r.top-q.top+r.height*.52,R=r.width*.2*rr;
    sp.style.left=(cx+Math.cos(a)*R)+'px';sp.style.top=(cy+Math.sin(a)*R*.7)+'px';sp.style.transform='translate(-50%,-92%) rotate('+(Math.cos(a)*10)+'deg)'}
  setTimeout(function(){place(-.6,1)},60);
  pt.onpointerdown=function(e){pt.setPointerCapture(e.pointerId);last=null;sp.classList.add('held')};
  pt.onpointermove=function(e){if(e.buttons===0&&e.pointerType==='mouse')return;var r=pt.querySelector('.pot').getBoundingClientRect();ang(Math.atan2(e.clientY-r.top-r.height*.52,e.clientX-r.left-r.width/2))};
  /* חלופה לסיבוב: כפתור "עַרְבְּבוּ" – כל הקשה היא סיבוב שלם של הכף */
  var stb=document.createElement('button');stb.className='go stir';stb.type='button';stb.textContent='עַרְבְּבוּ';pt.after(stb);
  stb.onclick=function(){var a0=last==null?-.6:last,k=0;last=a0;(function st(){k++;ang(a0+k*.42);if(k<15)setTimeout(st,40);else last=null})()};
  function ang(a){
    place(a,1);if(last!=null){var d=a-last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;turn+=Math.abs(d);
      var k=Math.min(1,turn/NEED);pm.style.width=(100-k*80)+'%';bb.style.opacity=1-k*.75;
      if(Date.now()-lastPuff>450){lastPuff=Date.now();puff();g.sfx.note(300+k*300)}
      if(turn>NEED&&!pt.dataset.ok){pt.dataset.ok=1;g.sfx.chime();v.querySelector('.pq').innerHTML='<b>יוֹפִי!</b> הַסִּיר נִרְגַּע קְצָת. אֲבָל כְּדֵי שֶׁהָאֵדִים יֵצְאוּ בֶּאֱמֶת – מְסַפְּרִים לְמִישֶׁהוּ:';
        var w=v.querySelector('.wr');w.style.display='block';var hadF=document.activeElement===stb;stb.remove();if(hadF)try{w.querySelector('.chip').focus({preventScroll:true})}catch(e){}setTimeout(function(){w.scrollIntoView({block:'nearest',behavior:'smooth'})},200)}}last=a}
  pt.onpointerup=pt.onpointercancel=function(){last=null;sp.classList.remove('held')};
  [].forEach.call(v.querySelectorAll('.chip'),function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);
    if(on){puff(b.textContent);g.sfx.chime();var w=parseFloat(pm.style.width||'100');pm.style.width=Math.max(0,w-15)+'%'}else g.sfx.tick()}});
  v.querySelector('[data-ok]').onclick=function(){var n=v.querySelectorAll('.chip[aria-pressed="true"]').length;
    if(!n){g.toast('בַּחֲרוּ לְפָחוֹת אֶחָד');return}pm.style.width='0%';g.store.set(function(s){s.share=1});g.sfx.sticker();g.toast('כָּל הַכָּבוֹד – הַסִּיר רָגוּעַ!');setTimeout(function(){v.close();done()},500)};
})}
/* טלפון לרוחב: הסיר קטן יותר כדי שכולו (והכף) ייכנס למגילה בלי גלילה */
var css8=document.createElement('style');css8.textContent='@media (orientation:landscape) and (max-height:520px){'+
 '.cb-veil .scroll:has(.pt){border-top-width:44px;border-bottom-width:44px}'+
 '.cb-veil .body:has(>.pt){display:grid;grid-template-columns:1fr auto;column-gap:12px;align-items:center}'+
 '.cb-veil .body>.pq{grid-column:1;grid-row:1;margin:0}.cb-veil .body>.pt{grid-column:2;grid-row:1/3;width:min(150px,42vh);padding-top:30px;margin:0}'+
 '.cb-veil .body>.pt .bb{top:30px}.cb-veil .body>.pt .pm{top:0}.cb-veil .body>.stir{grid-column:1;grid-row:2;justify-self:center}.cb-veil .body>.wr{grid-column:1/3}}';
document.head.appendChild(css8);
/* תוויות בעולם שנבלעות מתחת לכפתורי המסך: אותו כלל כמו במנוע (cb-tuck), אבל בדיקה תכופה – כדי שלא ייראו לרגע מתחת לכפתור בזמן תנועת המצלמה */
(function(){var CH='.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.cb-ribbon,.cb-tray,.goldtray,.stormhud',WT='.world .tag,.world .nz-hide,.world .plank.nailed';
  function hit(a,b){return a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-2&&b.top<a.bottom-2}
  function run(){var cs=[].slice.call(document.querySelectorAll(CH)).filter(function(c){var st=getComputedStyle(c);return c.getClientRects().length&&st.visibility!=='hidden'&&+st.opacity>.05}).map(function(c){return c.getBoundingClientRect()});
    [].forEach.call(document.querySelectorAll(WT),function(t){var r=t.getBoundingClientRect(),u=false;for(var i=0;i<cs.length;i++)if(hit(r,cs[i])){u=true;break}t.classList.toggle('cb-tuck',u)})}
  setInterval(run,100);new MutationObserver(run).observe(document.body,{childList:true})})();
/* מגש תשובות פתוח: הסרט וכפתור האנגלית מפנים מקום מיד (בלי מעבר), ותוויות שנבלעות נעלמות מיד */
(function(){var st=document.createElement('style');st.textContent='body:has(.cb-tray,.goldtray) .cb-ribbon,body:has(.cb-tray,.goldtray) .cb-eng{transition:none!important}.world .cb-tuck{transition:none!important}';document.head.appendChild(st)})();
})();
