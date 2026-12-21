/* כפולה 9 · תחנת השידור – מכוונים כל שידור "לא נכון" לשידור נכון */
(function(){
var R=[['מְדַבְּרִים בְּקוֹל נָעִים, בְּלִי צְעָקוֹת.','Speak calmly.'],['בּוֹחֲרִים אֶת הַזְּמַן הַמַּתְאִים.','Choose the right time.'],
 ['מַתְחִילִים בְּ"אֲנִי מַרְגִּישׁ/ה...", בְּלִי לְהַאֲשִׁים.','Say: "I feel..."'],['אוֹמְרִים מָה אֲנִי צָרִיךְ/ה.','Say what you need.'],
 ['מַקְשִׁיבִים גַּם לַשֵּׁנִי.','Listen too.'],['דָּבָר מְסֻכָּן – מְסַפְּרִים לִמְבֻגָּר מִיָּד.','Tell an adult right away.']];
var BOX=[[17.42,9.84,34.08,30.48],[36.96,9.84,53.62,30.48],[65.46,9.91,82.38,30.55],[17.42,35.37,34.08,56.62],[37.12,35.30,53.77,56.01],[65.50,35.30,82.38,56.01]];
/* מה רואים במסך המתוקן */
var FIX=['אִמָּא סִיְּמָה לְדַבֵּר – וְעַכְשָׁיו הִיא מַקְשִׁיבָה רַק לוֹ.','עַכְשָׁיו הִיא מַקְשִׁיבָה – וְגַם הַחֲבֵרָה מְסַפֶּרֶת.','בִּמְקוֹם לְהַרְבִּיץ לַכָּרִית – הוּא אוֹמֵר לְאַבָּא מָה הוּא צָרִיךְ.','"אֲנִי מַרְגִּישָׁה עֲצוּבָה כְּשֶׁהַמִּגְדָּל נֶהֱרָס" – וְהָאָח מַקְשִׁיב.','הוּא מְבַקֵּשׁ בְּנַחַת – וַאֲחוֹתוֹ מַחֲזִירָה בְּשִׂמְחָה.','הוּא רָץ לַמּוֹרָה – וְהִיא מַגִּיעָה לַעֲזֹר מִיָּד!'];
/* תווית "תוקן" בתחתית המסך: ברוחב המסך, בגודל יחסי לאיור – כדי שהתוויות של מסכים שכנים לא יעלו זו על זו */
function fixTag(g,s,bx){var t=g.tag('✓ '+R[s[3]][0]+'<br><span class="en">'+R[s[3]][1]+'</span>',(bx[0]+bx[2])/2,bx[3]-2.2,'fx9');t.style.maxWidth=(bx[2]-bx[0]-1)+'%';return t}
var S=[ // [x,y, המצב, אינדקס הכלל]
 [26,19,'יֶלֶד רוֹצֶה לְסַפֵּר לְאִמָּא מַשֶּׁהוּ חָשׁוּב – בְּדִיּוּק כְּשֶׁהִיא מְדַבֶּרֶת בַּטֶּלֶפוֹן.',1],
 [45,19,'יַלְדָּה מְסַפֶּרֶת וּמְסַפֶּרֶת, וְלֹא נוֹתֶנֶת לַחֲבֵרָה לַעֲנוֹת.',4],
 [74,19,'יֶלֶד כּוֹעֵס וּמַרְבִּיץ לַכָּרִית: "אַף אֶחָד לֹא מֵבִין אוֹתִי!"',3],
 [26,45,'יַלְדָּה אוֹמֶרֶת לְאָחִיהָ: "אַתָּה תָּמִיד הוֹרֵס לִי!"',2],
 [45,45,'יֶלֶד צוֹעֵק עַל אֲחוֹתוֹ: "תַּחֲזִירִי לִי אֶת זֶה עַכְשָׁיו!!"',0],
 [74,45,'יֶלֶד רוֹאֶה יֶלֶד קָטָן מְטַפֵּס עַל גָּדֵר גְּבוֹהָה – וְשׁוֹתֵק.',5]];
City.start({
  n:9, place:'תַּחֲנַת הַשִּׁדּוּר', title:'מְשַׁדְּרִים רְגָשׁוֹת', pano:'pano09-lite', ratio:2600/1473, start:[50,40,1],
  hand:{img:'hand09-v2',w:'58vw',maxw:'520px',side:'left',off:'max(calc(50% - min(58vw,520px)/2),calc(clamp(110px,25vw,150px) + 10px))',move:'slide',fx:'notes',tip:[0.5,0.3],origin:'50% 100%'},
  mine:'לְסַפֵּר מָה בַּלֵּב – בְּנַחַת.',
  intro:'בְּתַחֲנַת הַשִּׁדּוּר שֶׁל הָעִיר מְסַפְּרִים מָה קוֹרֶה בַּלֵּב. אֲבָל צָרִיךְ לְשַׁדֵּר נָכוֹן: בְּקוֹל רָגוּעַ, לָאָדָם הַנָּכוֹן וּבַזְּמַן הַנָּכוֹן. אַתֶּם הַשַּׁדָּרִים!',
  why:['לָמָּה תַּחֲנַת שִׁדּוּר?','שַׁדָּר טוֹב מְדַבֵּר בָּרוּר וּבְנַחַת, כְּדֵי שֶׁכֻּלָּם יָבִינוּ. כָּךְ גַּם כְּשֶׁמְּסַפְּרִים מָה מַרְגִּישִׁים.<br><br><b>לְמִי?</b> לְמִי שֶׁיָּכוֹל לַעֲזֹר: הוֹרֶה, מוֹרֶה, חָבֵר טוֹב.<br><b>מָתַי?</b> כְּשֶׁנִּרְגָּעִים קְצָת, וּכְשֶׁיֵּשׁ מִי שֶׁיַּקְשִׁיב.<br><b>אֵיךְ?</b> "אֲנִי מַרְגִּישׁ/ה ___ כִּי ___", בְּלִי לִצְעֹק וּבְלִי לְהַאֲשִׁים.'],
  quote:['דִּבְרֵי חֲכָמִים בְּנַחַת נִשְׁמָעִים','סֵפֶר קֹהֶלֶת'],
  ours:'כְּשֶׁמְּדַבְּרִים בְּשֶׁקֶט וּבְנַחַת, מַקְשִׁיבִים לָנוּ יוֹתֵר.',
  english:[['Sharing feelings','שִׁתּוּף רְגָשׁוֹת'],['I feel ___ because ___.','אֲנִי מַרְגִּישׁ/ה ___ כִּי ___.'],['Can we talk?','אֶפְשָׁר לְדַבֵּר?']],
  declaration:'אֲנִי אֲדַבֵּר עַל מָה שֶׁבַּלֵּב בְּנַחַת, לָאָדָם הַנָּכוֹן וּבַזְּמַן הַנָּכוֹן.',
  nitz:[73,92,2.2],
  game: async function(g){
    var air=g.el('div','w onair');air.style.left='59.5%';air.style.top='12%';air.style.width='9.5%';air.style.height='6%';g.world.appendChild(air);
    if(innerWidth<420){var tt=document.querySelector('.cb-title');if(tt)tt.classList.add('mini')}
    var stg=typeof g.resume==='number'?g.resume:0;
    if(stg<1){
    await g.say('עַל כָּל מָסָךְ מִישֶׁהוּ מְשַׁתֵּף – אֲבָל לֹא בַּדֶּרֶךְ הַנְּכוֹנָה. כַּוְּנוּ אֶת הַשִּׁדּוּר: בַּחֲרוּ אֶת הַכְּלָל הַנָּכוֹן, וְנוּרַת ON AIR תִּדָּלֵק!','לַמָּסָךְ הָרִאשׁוֹן');
    for(var i=0;i<S.length;i++){var s=S[i];
      var bx=BOX[i];
      await g.focus((bx[0]+bx[2])/2,(bx[1]+bx[3])/2,innerHeight<520?1.25:1.8);air.classList.remove('lit');
      /* מסגרת זוהרת בגודל המסך עצמו (לא עיגול גדול שגולש לכותרת); "הַבְּעָיָה" כתובה בבועה של ניצוצי */
      var h=g.hot((bx[0]+bx[2])/2,(bx[1]+bx[3])/2,1,null,true);h.classList.add('scr9');h.style.width=(bx[2]-bx[0]+1.2)+'%';h.style.height=(bx[3]-bx[1]+2)+'%';h.style.pointerEvents='none';
      var lb={remove:function(){}};
      g.say('<b>מָסָךְ '+(i+1)+' – הַבְּעָיָה:</b> '+s[2]+'<br>אֵיזֶה כְּלָל יְתַקֵּן אֶת הַשִּׁדּוּר?');
      var wrong=g.shuffle(R.filter(function(r,k){return k!==s[3]})).slice(0,2);
      await g.choose(g.shuffle([R[s[3]]].concat(wrong)).map(function(r){return {html:r[0],ok:r===R[s[3]],hint:'הַתֶּדֶר לֹא מְכֻוָּן... חִשְׁבוּ: מָה הַבְּעָיָה בַּשִּׁדּוּר הַזֶּה?'}}));
      h.remove();lb.remove();
      /* מחליפים ערוץ: רעש קצר – והמסך מראה את השידור המתוקן */
      var fx=g.el('div','w fixscr','<i class="nz"></i><img src="'+g.A('city/p09/fix'+i+'.webp')+'" alt="">');fx.style.left=(bx[0]+bx[2])/2+'%';fx.style.top=(bx[1]+bx[3])/2+'%';fx.style.width=(bx[2]-bx[0])+'%';fx.style.height=(bx[3]-bx[1])+'%';
      g.world.appendChild(fx);g.sfx.paper();setTimeout(function(){fx.classList.add('on')},40);
      await g.wait(900);air.classList.add('lit');g.sfx.chime();
      fixTag(g,s,bx);
      await g.say('<b>הַתִּקּוּן:</b> '+FIX[i],i<S.length-1?'לַמָּסָךְ הַבָּא':'הַמְשֵׁךְ');
    }
    g.mark(1)}else{for(var i=0;i<S.length;i++){var s=S[i],bx=BOX[i];var fx=g.el('div','w fixscr on','<i class="nz"></i><img src="'+g.A('city/p09/fix'+i+'.webp')+'" alt="">');fx.style.left=(bx[0]+bx[2])/2+'%';fx.style.top=(bx[1]+bx[3])/2+'%';fx.style.width=(bx[2]-bx[0])+'%';fx.style.height=(bx[3]-bx[1])+'%';g.world.appendChild(fx);fixTag(g,s,bx)}air.classList.add('lit');}
    if(stg<2){
    await g.focus(50,40,1);
    await g.say('כָּל הַמָּסַכִּים מְשַׁדְּרִים נָכוֹן! <b>אֶתְגַּר הַשַּׁדָּר הַתּוֹרָן:</b> מָתַי וּלְמִי מְשַׁדְּרִים? 4 מַצָּבִים – 45 שְׁנִיּוֹת!','לַשִּׁדּוּר');
    var WH=[['אִמָּא נוֹהֶגֶת בִּכְבִישׁ עָמוּס, וַאֲנִי רוֹצֶה לְסַפֵּר לָהּ עַל רִיב עִם חָבֵר.',[['מְחַכִּים שֶׁנַּגִּיעַ הַבַּיְתָה – וְאָז מְסַפְּרִים',1],['צוֹעֲקִים עַכְשָׁיו כְּדֵי שֶׁתִּשְׁמַע',0],['לֹא מְסַפְּרִים אַף פַּעַם',0]]],
      ['בַּהַפְסָקָה יֶלֶד נָפַל מֵהַמִּתְקָן וְהוּא בּוֹכֶה.',[['רָצִים מִיָּד לַמּוֹרָה הַתּוֹרָנִית',1],['מְחַכִּים לְסוֹף הַיּוֹם',0],['מְסַפְּרִים רַק לַחֲבֵרִים',0]]],
      ['אֲנִי עֲדַיִן כּוֹעֵס/ת מְאוֹד עַל אָחִי – הַלֵּב דּוֹפֵק חָזָק.',[['קֹדֶם נִרְגָּעִים קְצָת – וְאָז מְדַבְּרִים',1],['צוֹעֲקִים עָלָיו עַכְשָׁיו',0],['שׁוֹמְרִים בַּבֶּטֶן לְתָמִיד',0]]],
      ['הַמּוֹרָה בְּאֶמְצַע הֶסְבֵּר, וַאֲנִי לֹא מֵבִין/ה אֶת הַתַּרְגִּיל.',[['מְרִימִים יָד וּמְחַכִּים לַתּוֹר',1],['קוֹרְאִים לָהּ בְּקוֹל בְּאֶמְצַע',0],['קוֹרְעִים אֶת הַדַּף',0]]]];
    var T=g.timer(45,1);
    for(var w=0;w<WH.length;w++){T.set((w+1)+'/'+WH.length);g.say('<b>'+(w+1)+'/'+WH.length+'</b> '+WH[w][0]+'<br>מָה הַשִּׁדּוּר הַנָּכוֹן?');
      await g.choose(g.shuffle(WH[w][1]).map(function(o){return {html:o[0],ok:!!o[1],hint:'חִשְׁבוּ: מָתַי יַקְשִׁיבוּ לִי? וּמִי יָכוֹל לַעֲזֹר?'}}));air.classList.add('lit');setTimeout(function(){air.classList.remove('lit')},700)}
    var wsec=T.stop();
    await g.say((T.over?'כָּל הַכָּבוֹד!':'תּוֹךְ '+wsec+' שְׁנִיּוֹת!')+' דָּבָר דָּחוּף – מִיָּד לִמְבֻגָּר. דָּבָר שֶׁיָּכוֹל לְחַכּוֹת – בַּזְּמַן הַנָּכוֹן וּבְנַחַת.','הַמְשֵׁךְ');
    g.mark(2)}else{await g.focus(50,40,1);}
    await g.say(' עַכְשָׁיו תּוֹרְכֶם לָשֶׁבֶת מוּל הַמִּיקְרוֹפוֹן.','לַמִּיקְרוֹפוֹן '+g.ic('mic'));
    g.hush();
    await new Promise(function(r){var FE=['שָׂמֵחַ/ה','עָצוּב/ה','כּוֹעֵס/ת','דּוֹאֵג/ת','מְאֻכְזָב/ת','נִרְגָּשׁ/ת'];
      var v=g.scroll('<h2>הַשִּׁדּוּר שֶׁלִּי</h2><div class="body"><p style="font-size:1.2em">"אֲנִי מַרְגִּישׁ/ה <b class="f" style="color:#e2357b">___</b> כִּי <input class="c" maxlength="40" style="border:0;border-bottom:2px dashed #3d2f6b;background:transparent;font:inherit;width:9em" placeholder="...">"</p>'+
        '<div class="fe" style="display:flex;flex-wrap:wrap;gap:8px;margin:.5em 0"></div><p><b>לְמִי</b> אֲשַׁדֵּר?</p><div class="to" style="display:flex;flex-wrap:wrap;gap:8px"></div>'+
        '<p class="en" style="text-align:left;margin-top:.5em;color:#b8326b">I feel ___ because ___.</p></div><div class="btns"><button class="go" data-ok>'+g.ic('onair')+' מְשַׁדְּרִים!</button></div>',{noclose:true});
      var fe=null,to=null;FE.forEach(function(f){var b=g.el('button','stk',f);b.onclick=function(){fe=f;v.querySelector('.f').textContent=f;v.querySelectorAll('.fe .stk').forEach(function(x){x.classList.toggle('ok',x===b)});g.sfx.ok()};v.querySelector('.fe').appendChild(b)});
      ['אַבָּא','אִמָּא','הַמּוֹרָה','חָבֵר/ה טוֹב/ה'].forEach(function(f){var b=g.el('button','stk',f);b.onclick=function(){to=f;v.querySelectorAll('.to .stk').forEach(function(x){x.classList.toggle('ok',x===b)});g.sfx.ok()};v.querySelector('.to').appendChild(b)});
      v.querySelector('[data-ok]').onclick=function(){var c=v.querySelector('.c').value.trim();if(!fe||!c||!to){g.toast('הַשְׁלִימוּ אֶת הַמִּשְׁפָּט');return}
        g.store.set(function(s){s.broadcast={fe:fe,c:c,to:to}});v.close();air.classList.add('lit');g.sfx.chime();
        var wv=g.el('div','waves');document.body.appendChild(wv);setTimeout(function(){wv.remove();r()},2200)}});
    g.say('שִׁדַּרְתֶּם בְּנַחַת, לָאָדָם הַנָּכוֹן וּבַזְּמַן הַנָּכוֹן! <span class="en">Can we talk?</span>','לַחֲתִימָה').then(function(){g.finish()});
  }
});
var css=document.createElement('style');css.textContent=
 '.world .tag.fx9{font-size:max(1.05em,calc(11px / var(--z,1)));line-height:1.15;white-space:normal;width:max-content;padding:.15em .5em .2em;text-align:center}.world .tag.fx9 .en{font-size:.8em}'+
 '.hot.ring.scr9{border-radius:6%}'+
 '.fixscr{pointer-events:none}.fixscr img{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s .45s}.fixscr.on img{opacity:1}'+
 '.fixscr .nz{position:absolute;inset:0;opacity:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.9) 0 2px,rgba(140,140,170,.9) 2px 4px);background-size:100% 6px}'+
 '.fixscr.on .nz{animation:tvnz .9s steps(8) both}@keyframes tvnz{0%{opacity:0}15%{opacity:1;background-position:0 0}85%{opacity:1;background-position:0 40px}100%{opacity:0}}'+
 '.onair{border-radius:.5em;transition:box-shadow .3s,background .3s}.onair.lit{background:rgba(80,220,120,.45);box-shadow:0 0 2em 1em rgba(120,255,150,.6)}'+
 '.waves{position:fixed;left:50%;top:55%;width:40px;height:40px;z-index:70;pointer-events:none}.waves::before,.waves::after{content:"";position:absolute;inset:0;border-radius:50%;border:5px solid #e2357b;animation:wv 1.1s ease-out 2}'+
 '.waves::after{animation-delay:.4s}@keyframes wv{to{transform:scale(12);opacity:0}}';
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
