/* כפולה 7 · שוק העיר – מודל אפר"ת: הופכים קנאה לכוח טוב, ותחרות לשיתוף */
(function(){
City.start({
  n:7, place:'שׁוּק הָעִיר', title:'הַשּׁוּק הָרוֹעֵשׁ', pano:'pano07-lite', ratio:2600/1505, start:[50,55,1],
  hand:{img:'hand07-v2',w:'52vw',maxw:'460px',side:'left',off:'max(calc(50% - min(52vw,460px)/2),calc(clamp(110px,25vw,150px) + 10px))',move:'raise',fx:'glow',tip:[0.5,0.4],origin:'50% 100%'},
  mine:'לַהֲפֹךְ קִנְאָה לְכֹחַ טוֹב.',
  intro:'בְּשׁוּק הָעִיר יֵשׁ רַעַשׁ: מִישֶׁהוּ מְנַצֵּחַ וּמִישֶׁהוּ מַפְסִיד, וְאָז מִתְגַּנֶּבֶת הַקִּנְאָה. אֶפְשָׁר לַהֲפֹךְ אוֹתָהּ לְכֹחַ טוֹב: "גַּם אֲנִי רוֹצֶה לִלְמֹד וּלְהַצְלִיחַ!" – כְּמוֹ חֹשֶׁךְ שֶׁהוֹפֵךְ לְאוֹר.',
  why:['לָמָּה שׁוּק?','בַּשּׁוּק כֻּלָּם מַשְׁוִים: לְמִי יֵשׁ יוֹתֵר, מִי מוֹכֵר יוֹתֵר. שָׁם קַל לְקַנֵּא – וְשָׁם גַּם אֶפְשָׁר לִלְמֹד מֵאֲחֵרִים אֵיךְ מַצְלִיחִים.'],
  quote:['קִנְאַת סוֹפְרִים תַּרְבֶּה חָכְמָה','מַסֶּכֶת בָּבָא בַּתְרָא'],
  ours:'כְּשֶׁאֲנִי רוֹאֶה מִישֶׁהוּ שֶׁיּוֹדֵעַ יוֹתֵר, זֶה יָכוֹל לָתֵת לִי חֵשֶׁק לִלְמֹד עוֹד.',
  english:[['Good job!','כָּל הַכָּבוֹד!'],['I will try again.','אֲנַסֶּה שׁוּב.']],
  declaration:'אֶהְפֹּךְ אֶת הַקִּנְאָה לְכֹחַ טוֹב: אֶלְמַד מֵאֲחֵרִים וְאַצְלִיחַ גַּם אֲנִי.',
  nitz:[12,64,2],
  game: async function(g){
    var stg=typeof g.resume==='number'?g.resume:0;
    if(stg<1){
    await g.focus(62,62,1.7);
    var hit=g.bubble('יֵשׁ! פָּגַעְתִּי!',59,50);
    await g.say('בְּדוּכַן הַחִצִּים: הַחֲבֵרָה נִצְּחָה, וְהַשְּׁנִיָּה עוֹמֶדֶת עִם יָדַיִם שְׁלוּבוֹת... מָה קוֹרֶה לָהּ בַּלֵּב? בּוֹאוּ נִפְתַּח אֶת מוֹדֶל אַפְרַ"ת: <b>אֵ</b>רוּעַ · <b>פַּ</b>רְשָׁנוּת · <b>רֶ</b>גֶשׁ · <b>תְּ</b>גוּבָה.','לְמוֹדֶל אַפְרַ"ת');
    g.hush();hit.remove();
    await afrat(g,{event:'הַחֲבֵרָה שֶׁלִּי נִצְּחָה אוֹתִי בַּמִּשְׂחָק.',img:'jealous-angry',
      before:['"הִיא תָּמִיד מַצְלִיחָה, וַאֲנִי אַף פַּעַם לֹא!"','קִנְאָה וְכַעַס','"זֶה לֹא הוֹגֵן!" וְעוֹזֶבֶת אֶת הַמִּשְׂחָק'],
      p:[['"הִיא מְשַׂחֶקֶת מַמָּשׁ טוֹב – אֲנִי יְכוֹלָה לִלְמֹד מִמֶּנָּה!"',1],['"הִיא בֶּטַח רִמְּתָה."',0],['"אֲנִי גְּרוּעָה בַּכֹּל."',0]],
      r:[['סַקְרָנוּת וְהִתְלַהֲבוּת',1],['עֶלְבּוֹן',0],['עֶצֶב',0]],
      t:[['"כָּל הַכָּבוֹד! תְּלַמְּדִי אוֹתִי?" – "בְּשִׂמְחָה! עוֹד סִבּוּב?"',1],['זוֹרֶקֶת אֶת הַחֵץ וּבוֹרַחַת',0],['לֹא מְדַבֶּרֶת אִתָּהּ כָּל הַיּוֹם',0]]});
    g.mark(1)}
    if(stg<2){
    var kb=g.bubble('כָּל הַכָּבוֹד! תְּלַמְּדִי אוֹתִי?',66,50,'');
    await g.say('אוֹתוֹ אֵרוּעַ – פַּרְשָׁנוּת אַחֶרֶת, וְהָרֶגֶשׁ וְהַתְּגוּבָה מִשְׁתַּנִּים! וְעַכְשָׁיו סִפּוּר שֶׁל יֶלֶד אַחֵר מֵהָעִיר...','לַמִּבְחָן');
    g.hush();kb.remove();
    await afrat(g,{event:'קִבַּלְתִּי צִיּוּן נָמוּךְ, וְלַחֲבֵרִים שֶׁלִּי הָיָה צִיּוּן גָּבוֹהַּ.',img:'jealous-sad',
      before:['"כֻּלָּם יוֹתֵר חֲכָמִים מִמֶּנִּי."','קִנְאָה וְעֶצֶב','מְקַמֵּט אֶת הַדַּף וּמַסְתִּיר אוֹתוֹ בַּתִּיק'],
      p:[['"גַּם אֲנִי יָכוֹל לְהַצְלִיחַ – אֶלְמַד מֵהַטָּעֻיּוֹת."',1],['"הַמּוֹרָה לֹא אוֹהֶבֶת אוֹתִי."',0],['"אֵין טַעַם לְנַסּוֹת."',0]],
      r:[['תִּקְוָה וְחֵשֶׁק לִלְמֹד',1],['בּוּשָׁה',0],['כַּעַס',0]],
      t:[['"תַּעֲזֹר לִי לְהָבִין?" – "בְּשִׂמְחָה, נִלְמַד יַחַד!"',1],['קוֹרֵעַ אֶת הַמִּבְחָן',0],['אוֹמֵר לַחֲבֵרִים שֶׁהֵם הֶעְתִּיקוּ',0]]});
    g.mark(2)}
    if(stg<3){
    /* השלטים הצעקניים */
    await g.focus(50,70,1);
    var SG=[[17.96,77.81,22.58,88.57,'a'],[41.46,81.40,45.77,89.44,'b'],[91.50,76.61,95.96,87.64,'c']]; // מלבן הלוח באיור + קבצי הגיר
    var left=SG.length,narrow=innerWidth<innerHeight*1.2;
    function nextSign(){var n=SG.filter(function(x){return !x.done})[0];if(!n)return;if(narrow)g.focus((n[0]+n[2])/2,(n[1]+n[3])/2-10,1);
      /* מסך רחב ונמוך: לוח שנבלע מתחת לכפתורי המסך – המצלמה מתקרבת אליו */
      else if(n.el&&covered(n.el))g.focus((n[0]+n[2])/2,(n[1]+n[3])/2-6,1.5)}
    function covered(el){var r=el.getBoundingClientRect();return [].some.call(document.querySelectorAll('.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.cb-ribbon'),function(c){var q=c.getBoundingClientRect();return q.width&&r.left<q.right&&q.left<r.right&&r.top<q.bottom&&q.top<r.bottom})}
    nextSign();
    await new Promise(function(r){
      g.say('וּבַשּׁוּק? הַמּוֹכְרִים כָּתְבוּ עַל הַלּוּחוֹת מִלִּים שֶׁל תַּחֲרוּת! הַקִּישׁוּ עַל כָּל לוּחַ – וְהַסְּפוֹג יִמְחַק וְיִכְתֹּב מִלִּים שֶׁל שִׁתּוּף פְּעֻלָּה.');
      SG.forEach(function(s){var b=g.el('button','w chalk2','<img class="c1" src="'+g.A('city/chalk/'+s[4]+'1.webp')+'" alt=""><img class="c2" src="'+g.A('city/chalk/'+s[4]+'2.webp')+'" alt=""><i class="sp"></i>');
        s.el=b;b.setAttribute('aria-label','לוּחַ גִּיר');b.style.left=(s[0]+s[2])/2+'%';b.style.top=(s[1]+s[3])/2+'%';b.style.width=(s[2]-s[0])+'%';b.style.height=(s[3]-s[1])+'%';g.world.appendChild(b);
        b.onclick=function(){if(b.dataset.f)return;b.dataset.f=1;s.done=1;setTimeout(nextSign,1500);b.classList.add('wipe');g.sfx.paper();setTimeout(function(){b.classList.add('good');g.sfx.chime()},700);
          if(--left===0)setTimeout(r,1200)}});
      nextSign();
    });
    g.mark(3)}
    if(stg<4){
    await g.say('הַשּׁוּק הָפַךְ מִתַּחֲרוּת לְשִׁתּוּף פְּעֻלָּה! <b>אֶתְגַּר הָאַרְגָּזִים:</b> מִשְׁפָּטִים שֶׁשּׁוֹמְעִים בַּכִּתָּה וּבַהַפְסָקָה. כָּל מִשְׁפָּט – לָאַרְגָּז הַנָּכוֹן: קִנְאָה שֶׁהוֹפֶכֶת לְכֹחַ טוֹב, אוֹ קִנְאָה שֶׁמַּזִּיקָה. יֵשׁ 60 שְׁנִיּוֹת!','לָאַרְגָּזִים');
    g.hush();var srt=await sortGame(g);
    await g.say(srt.ok+' מִתּוֹךְ '+SORT.length+' בְּלִי טָעוּת'+(srt.fast?' – תּוֹךְ '+srt.sec+' שְׁנִיּוֹת!':'!')+' קִנְאָה הִיא כְּמוֹ דֶּלֶק: אֶפְשָׁר לִשְׂרֹף אִתָּהּ – וְאֶפְשָׁר לִנְסֹעַ אִתָּהּ קָדִימָה. עַכְשָׁיו – פִּנַּת הַפִּרְגּוּן.','לְפִנַּת הַפִּרְגּוּן');
    g.mark(4)}else{await g.focus(50,60,1);}
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>פִּנַּת הַפִּרְגּוּן</h2><div class="body"><p>כִּתְבוּ מִלָּה טוֹבָה לְחָבֵר/ה שֶׁהִצְלִיחַ/ה:</p>'+
      '<textarea maxlength="90" style="width:100%;height:90px;border-radius:10px;border:2px dashed #3d2f6b;background:rgba(255,255,255,.5);font:inherit;padding:.4em" placeholder="לְמָשָׁל: כָּל הַכָּבוֹד שֶׁהִצְלַחְתָּ בַּמִּבְחָן!"></textarea>'+
      '<p style="font-family:Oliver;font-size:1.5em;text-align:center;color:#e2357b;margin-top:.4em">כָּל הַכָּבוֹד לְחַיָּלֵי הָאוֹר!</p></div><div class="btns"><button class="go" data-ok>פִּרְגַּנְתִּי!</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<3){g.toast('כִּתְבוּ מִלָּה טוֹבָה');return}
        g.store.set(function(s){s.kudos=t});g.sfx.chime();v.close();r()}});
    g.say('<span class="en">Good job! I will try again.</span>','לַחֲתִימָה').then(function(){g.finish()});
  }
});
/* ארגזי השוק: ממיינים משפטים מהחיים – קנאה שמקדמת (ארגז האור) או קנאה שמזיקה (ארגז הענן). נגד השעון */
var SORT=[['"גַּם אֲנִי רוֹצֶה לִקְרֹא מַהֵר כְּמוֹהָ – אֶתְאַמֵּן כָּל עֶרֶב."',1],['"אִם אֲנִי לֹא מְנַצֵּחַ – אֲנִי לֹא מְשַׂחֵק!"',0],
 ['"תְּלַמֵּד אוֹתִי אֵיךְ קוֹלְעִים כָּכָה?"',1],['"אַסְתִּיר לוֹ אֶת הַמַּחְבֶּרֶת – שֶׁלֹּא יַצְלִיחַ."',0],['"כָּל הַכָּבוֹד! בַּפַּעַם הַבָּאָה גַּם אֲנִי אֲנַסֶּה."',1],
 ['"אַגִּיד לְכֻלָּם שֶׁהוּא סְתָם הִתְחַזֵּק."',0],['"הַצִּיּוּר שֶׁלָּהּ יָפֶה – אֶשְׁאַל אוֹתָהּ אֵיךְ הִיא מְעָרְבֶבֶת צְבָעִים."',1],['"לָמָּה לָהּ יֵשׁ הַכֹּל? לֹא אֲדַבֵּר אִתָּהּ יוֹתֵר!"',0]];
function sortGame(g){return new Promise(function(done){var L=g.shuffle(SORT),k=0,ok=0,miss=0,TIME=60,t0=Date.now();
  var v=g.scroll('<h2>אַרְגְּזֵי הַשּׁוּק</h2><div class="body"><div class="tmr"><i></i></div><p class="sn" style="font-family:Oliver;color:#2f7d5c;margin:.1em 0"></p>'+
    '<p class="sq" style="font-size:1.2em;text-align:center;background:#fffef9;border-radius:.4em;padding:.4em .6em;box-shadow:0 0 0 2px #fff,0 2px 6px rgba(0,0,0,.18);min-height:3.2em;display:grid;place-items:center"></p>'+
    '<div style="display:flex;gap:10px;justify-content:center;margin-top:.4em"><button class="crate" data-v="1"><img src="'+g.A('city/crate-light.webp')+'" alt=""><b>קִנְאָה שֶׁמְּקַדֶּמֶת</b></button>'+
    '<button class="crate" data-v="0"><img src="'+g.A('city/crate-storm.webp')+'" alt=""><b>קִנְאָה שֶׁמַּזִּיקָה</b></button></div></div>',{noclose:true});
  var bar=v.querySelector('.tmr i'),sq=v.querySelector('.sq'),sn=v.querySelector('.sn');
  var tk=setInterval(function(){var q=Math.max(0,1-(Date.now()-t0)/1000/TIME);bar.style.width=q*100+'%';bar.classList.toggle('low',q<.25)},200);
  function show(){miss=0;sn.textContent=(k+1)+' מִתּוֹךְ '+L.length;sq.innerHTML=L[k][0];sq.animate([{transform:'scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:300})}
  [].forEach.call(v.querySelectorAll('.crate'),function(b){b.onclick=function(){var it=L[k];if(!it)return;
    if(+b.dataset.v!==it[1]){miss=1;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');g.sfx.soft();g.toast(it[1]?'הַמִּשְׁפָּט הַזֶּה עוֹזֵר לִי לְהִשְׁתַּפֵּר – בְּלִי לִפְגֹּעַ':'הַמִּשְׁפָּט הַזֶּה פּוֹגֵעַ – בַּשֵּׁנִי אוֹ בִּי');return}
    if(!miss)ok++;g.sfx.sticker();var r=b.getBoundingClientRect();g.sparks(r.left+r.width/2,r.top+r.height/3,10);k++;
    if(k<L.length)show();else{clearInterval(tk);var sec=Math.round((Date.now()-t0)/1000);g.sfx.chime();setTimeout(function(){v.close();done({ok:ok,sec:sec,fast:sec<=TIME})},500)}}});
  show();
})}
/* כרטיס אפר"ת: האירוע מודפס, "לפני" אפור, ואת "אחרי" בונים ממדבקות */
function afrat(g,s){return new Promise(function(done){
  var col=function(k,lbl,txt,cls){return '<div class="af '+(cls||'')+'" data-k="'+k+'"><b>'+lbl+'</b><span>'+txt+'</span></div>'};
  var v=g.scroll('<h2>אַפְרַ"ת</h2><div class="body"><div class="af ev"><b>אֵרוּעַ</b><span>'+s.event+'</span></div>'+
    '<p class="afhow">בַּצַּד הַיְּמָנִי – מָה קָרָה בַּסִּפּוּר. <b>בַּצַּד הַשְּׂמָאלִי – אַתֶּם מְשַׁנִּים אֶת הַסּוֹף!</b> בְּכָל שָׁלָב בַּחֲרוּ אֶת הַתְּשׁוּבָה הַטּוֹבָה.</p><div class="afrow"><div class="afcol"><h3>לִפְנֵי</h3><img src="'+g.A('album/'+s.img+'.webp')+'" class="afimg">'+col('','פַּרְשָׁנוּת',s.before[0],'old')+col('','רֶגֶשׁ',s.before[1],'old')+col('','תְּגוּבָה',s.before[2],'old')+'</div>'+
    '<div class="afcol"><h3>אַחֲרֵי</h3><div class="afimg q">?</div>'+col('p','פַּרְשָׁנוּת','?','new')+col('r','רֶגֶשׁ','?','new')+col('t','תְּגוּבָה','?','new')+'</div></div>'+
    '<p class="ask" style="margin-top:.5em;font-family:Oliver;color:#e2357b"></p><div class="opts" style="display:flex;flex-direction:column;gap:8px"></div></div>',{noclose:true});
  var steps=[['p','מָה אֶפְשָׁר לַחְשֹׁב בִּמְקוֹם זֶה? (פַּרְשָׁנוּת)'],['r','וְאָז – אֵיזֶה רֶגֶשׁ מַרְגִּישִׁים?'],['t','וּמָה עוֹשִׂים עַכְשָׁיו? (תְּגוּבָה)']],i=0;
  function step(){if(i>=steps.length){v.querySelector('.afimg.q').innerHTML=g.ic('sun');v.querySelector('.afimg.q').classList.add('sun');g.sfx.chime();
      var o=v.querySelector('.opts');o.innerHTML='<div class="btns"><button class="go">הַקִּנְאָה הָפְכָה לְאוֹר!</button></div>';o.querySelector('button').onclick=function(){v.close();done()};return}
    var st=steps[i];v.querySelector('.ask').innerHTML='<span class="stp">שָׁלָב '+(i+1)+' מִתּוֹךְ 3</span> '+st[1];[].forEach.call(v.querySelectorAll('.af.new'),function(c){c.classList.toggle('now',c.dataset.k===st[0])});var o=v.querySelector('.opts');o.innerHTML='';setTimeout(function(){var a=v.querySelector('.ask');a.scrollIntoView({block:'start',behavior:'smooth'})},i?500:900);
    g.shuffle(s[st[0]]).forEach(function(c){var b=g.el('button','stk',c[0]);b.onclick=function(){if(!c[1]){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');g.sfx.soft();g.toast('לֹא בְּדִיּוּק – אֵיזוֹ תְּשׁוּבָה תַּהֲפֹךְ אֶת הַקִּנְאָה לְאוֹר?');return}
      var cell=v.querySelector('.af[data-k="'+st[0]+'"]');cell.querySelector('span').innerHTML=c[0];cell.classList.add('peeled');cell.classList.remove('now');g.sfx.sticker();i++;setTimeout(step,450)};o.appendChild(b)});}
  step();
})}
var css=document.createElement('style');css.textContent=
 '.af{background:#fffef9;border-radius:.4em;padding:.3em .5em;margin:.25em 0;box-shadow:0 0 0 2px #fff,0 2px 6px rgba(0,0,0,.18);font-size:.88em}'+
 '.af b{display:block;font-family:Oliver;font-weight:400;color:#2f7d5c;font-size:.9em}.af.ev{background:#fff3c8}.af.old{opacity:.6;filter:grayscale(.6)}.af.new span{color:#aaa}'+
 '.af.peeled{animation:pk .5s cubic-bezier(.2,1.5,.4,1)}.af.peeled span{color:#3d2f6b}@keyframes pk{from{transform:scale(1.25) rotate(-6deg)}}'+
 '.afhow{font-size:.9em;margin:.3em 0;line-height:1.35}.af.now{box-shadow:0 0 0 3px #ffd66e,0 0 12px rgba(255,200,60,.8)}.af.now span{color:#e2357b}'+
 '.ask .stp{display:inline-block;background:#2e7d4f;color:#fffdf4;border-radius:1em;padding:0 .6em;font-size:.85em;margin-left:.3em}'+
 '.chalk2{padding:0;border:0;background:none;transform:translate(-50%,-50%) perspective(400px) rotateY(-4deg);cursor:pointer;animation:softGlow 2.4s ease-in-out infinite}'+
 '.chalk2 img{position:absolute;inset:6% 6%;width:88%;height:88%;object-fit:contain;transition:opacity .35s;mix-blend-mode:screen}.chalk2 .c2{opacity:0}'+
 '.chalk2.good .c1{opacity:0}.chalk2.good .c2{opacity:1;animation:chalkIn .9s steps(6) both}.chalk2.good{animation:none}'+
 '.chalk2 .sp{position:absolute;width:45%;height:22%;left:0;top:10%;border-radius:20%;background:#f2c94c;box-shadow:inset 0 -3px 0 #c9971c;opacity:0}'+
 '.chalk2.wipe .sp{animation:sponge .8s ease-in-out both}@keyframes sponge{0%{opacity:1;transform:translate(10%,0)}25%{transform:translate(110%,80%)}50%{transform:translate(0,160%)}75%{transform:translate(110%,240%)}100%{opacity:0;transform:translate(50%,300%)}}'+
 '@keyframes chalkIn{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}'+
 '.afrow{display:flex;gap:10px}.afcol{flex:1;min-width:0}.afcol h3{text-align:center;margin:.2em 0}.afimg{width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;margin:0 auto .2em;box-shadow:0 0 0 3px #fff}'+
 '.afimg.q{display:grid;place-items:center;background:#eee;font-family:Oliver;font-size:2em;color:#999}.afimg.sun{background:radial-gradient(#fff6b0,#ffc83d);color:#c98a00}'+
 '.chalk{background:#2f3a33;color:#fff;border:.35em solid #8a5a2b;border-radius:.3em;padding:.4em .6em;font-family:Oliver;font-size:calc(15px / var(--z,1));max-width:9em;line-height:1.2;'+
 'box-shadow:0 .3em .6em rgba(0,0,0,.35);transition:transform .6s;cursor:pointer;animation:softGlow 2.4s ease-in-out infinite}.chalk.flip{transform:translate(-50%,-50%) rotateY(360deg)}.chalk.good{background:#2f7d5c;animation:none}';
css.textContent+='.crate{flex:1;max-width:220px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px;border-radius:14px;transition:transform .15s}.crate img{width:100%;max-height:22vh;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}'+
 '.crate b{font-family:Oliver;font-weight:400;color:#3d2f6b;font-size:1.05em}.crate:active{transform:scale(.95)}.crate.no{animation:shake .4s}';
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
