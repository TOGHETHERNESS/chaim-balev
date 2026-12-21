/* כפולה 11 · גשר הסליחה – סיפור רבי אלעזר מונפש, אתגר סדר הסיפור (עם שעון), רגשות, ובניית גשר מקרשי סליחה */
(function(){
var ST=[ // [x,y, קריינות, רגש [key,שם], בועות [[טקסט,x,y]], רמז לסדר, שאלת הרגש]
 [91,38,'רַבִּי אֶלְעָזָר חוֹזֵר מִבֵּית הַמִּדְרָשׁ, רוֹכֵב עַל חֲמוֹר. הוּא שָׂמֵחַ וּקְצָת גֵּאֶה בְּעַצְמוֹ.',['proud','שִׂמְחָה וְגַאֲוָה'],[['"לָמַדְתִּי הַיּוֹם הַרְבֵּה תּוֹרָה!"',84,26]],'רַבִּי אֶלְעָזָר רוֹכֵב לְבַד עַל הַחֲמוֹר','מָה מַרְגִּישׁ <b>רַבִּי אֶלְעָזָר</b> כְּשֶׁהוּא חוֹזֵר מֵהַלִּמּוּד?'],
 [76,38,'אִישׁ פָּשׁוּט אוֹמֵר לוֹ שָׁלוֹם. רַבִּי אֶלְעָזָר לֹא עוֹנֶה לְשָׁלוֹמוֹ – וְאוֹמֵר מִלִּים פּוֹגְעוֹת.',['offended','עֶלְבּוֹן'],[['"שָׁלוֹם עָלֶיךָ, רַבִּי!"',80,30],['"כַּמָּה מְכֹעָר הָאִישׁ הַזֶּה!"',68,19]],'הָאִישׁ מְנוֹפֵף לְשָׁלוֹם','מָה מַרְגִּישׁ <b>הָאִישׁ</b> כְּשֶׁאוֹמְרִים עָלָיו "מְכֹעָר"?'],
 [59,36,'הָאִישׁ עוֹנֶה בְּשֶׁקֶט – וְרַבִּי אֶלְעָזָר מַבִּיט בּוֹ בְּהַפְתָּעָה.',['embarrassment','בּוּשָׁה'],[['"לֵךְ וֶאֱמֹר לָאֻמָּן שֶׁעָשָׂה אוֹתִי: כַּמָּה מְכֹעָר הַכְּלִי שֶׁעָשִׂיתָ!"',62,23]],'הָאִישׁ עוֹנֶה בְּשֶׁקֶט, וְרַבִּי אֶלְעָזָר עוֹד עַל הַחֲמוֹר','מָה מַרְגִּישׁ <b>רַבִּי אֶלְעָזָר</b> כְּשֶׁהוּא מֵבִין מָה אָמַר?'],
 [45,38,'רַבִּי אֶלְעָזָר יוֹרֵד מֵהַחֲמוֹר, הוֹלֵךְ אַחֲרָיו וּמְבַקֵּשׁ סְלִיחָה – אֲבָל הָאִישׁ עוֹד פָּגוּעַ.',['regret','חֲרָטָה (מִצְטַעֵר)'],[['"סְלַח לִי!"',49,21],['"לֹא אֶסְלַח..."',40,24]],'רַבִּי אֶלְעָזָר הוֹלֵךְ בָּרֶגֶל לְיַד הָאִישׁ','מָה מַרְגִּישׁ <b>רַבִּי אֶלְעָזָר</b> כְּשֶׁהוּא מְבַקֵּשׁ סְלִיחָה?'],
 [32,36,'בַּשַּׁעַר מְחַכִּים אַנְשֵׁי הָעִיר וּמְבַקְּשִׁים מֵהָאִישׁ לִסְלֹחַ.',['relief','הֲקָלָה (קַל יוֹתֵר בַּלֵּב)'],[['"סְלַח לוֹ – הוּא גָּדוֹל בַּתּוֹרָה!"',23,27],['"בִּשְׁבִילְכֶם – אֶסְלַח."',35,20]],'אַנְשֵׁי הָעִיר מְבַקְּשִׁים','מָה מַרְגִּישׁ <b>רַבִּי אֶלְעָזָר</b> כְּשֶׁהָאִישׁ סוֹלֵחַ?'],
 [17,36,'רַבִּי אֶלְעָזָר נִכְנָס לְבֵית הַמִּדְרָשׁ וּמְלַמֵּד אֶת כֻּלָּם מָה לָמַד הַיּוֹם.',['joy','שִׂמְחָה'],[['"לְעוֹלָם יְהֵא אָדָם רַךְ כַּקָּנֶה – וְאַל יְהֵא קָשֶׁה כָּאֶרֶז!"',19,21]],'נִכְנָסִים בַּשַּׁעַר לְבֵית הַמִּדְרָשׁ','מָה מַרְגִּישִׁים כֻּלָּם בַּסּוֹף, כְּשֶׁיֵּשׁ שָׁלוֹם?']];
var ALL=[['proud','שִׂמְחָה וְגַאֲוָה'],['offended','עֶלְבּוֹן'],['embarrassment','בּוּשָׁה'],['regret','חֲרָטָה (מִצְטַעֵר)'],['relief','הֲקָלָה (קַל יוֹתֵר בַּלֵּב)'],['joy','שִׂמְחָה'],['anger','כַּעַס'],['fear','פַּחַד']];
var ASK=['עוֹצְרִים וְאוֹמְרִים: טָעִיתִי','מְבִינִים מָה הַשֵּׁנִי הִרְגִּישׁ','אוֹמְרִים סְלִיחָה בְּלֵב שָׁלֵם','מְתַקְּנִים מָה שֶׁאֶפְשָׁר','מִשְׁתַּדְּלִים לֹא לַחֲזֹר עַל זֶה'];
var FORG=['מַקְשִׁיבִים','מְקַבְּלִים אֶת הַסְּלִיחָה','פּוֹתְחִים דַּף חָדָשׁ'];
/* כל קרש נשען על הסיפור – כך הסדר מוסבר ולא מנוחש */
var ASKQ=['כְּשֶׁהָאִישׁ עָנָה לוֹ – מָה רַבִּי אֶלְעָזָר הֵבִין <b>קֹדֶם כֹּל</b>?','וְאָז הוּא חָשַׁב עַל הָאִישׁ: אֵיךְ <b>הוּא</b> הִרְגִּישׁ?','מָה רַבִּי אֶלְעָזָר עָשָׂה כְּשֶׁיָּרַד מֵהַחֲמוֹר וְהָלַךְ אַחֲרָיו?','מִלִּים זֶה לֹא הַכֹּל – מָה עוֹד אֶפְשָׁר לַעֲשׂוֹת?','וּבַסּוֹף, בְּבֵית הַמִּדְרָשׁ – מָה הוּא לִמֵּד כְּדֵי שֶׁזֶּה לֹא יִקְרֶה שׁוּב?'];
var FORGQ=['הָאִישׁ הַפָּגוּעַ – מָה הוּא עוֹשֶׂה <b>קֹדֶם</b>, כְּשֶׁמְּבַקְּשִׁים מִמֶּנּוּ סְלִיחָה?','אַנְשֵׁי הָעִיר בִּקְּשׁוּ – וּמָה הוּא עָשָׂה אָז?','וּמָה קוֹרֶה אַחֲרֵי שֶׁסּוֹלְחִים בֶּאֱמֶת?'];
City.start({
  n:11, place:'גֶּשֶׁר הַסְּלִיחָה', title:'בּוֹנִים גֶּשֶׁר', pano:'pano11-lite', ratio:2600/1592, start:[60,45,1],
  hand:{img:'hand11-v2',w:'30vw',maxw:'270px',side:'right',off:'1.5vw',move:'strike',fx:'ring',tip:[0.25,0.1],origin:'65% 100%'},
  mine:'לִבְנוֹת גֶּשֶׁר שֶׁל סְלִיחָה.',
  intro:'כְּשֶׁפּוֹגְעִים בָּנוּ, הַלֵּב כּוֹאֵב – לָזֶה קוֹרְאִים עֶלְבּוֹן. וּכְשֶׁאֲנַחְנוּ פּוֹגְעִים בְּמִישֶׁהוּ, צָרִיךְ לִבְנוֹת גֶּשֶׁר כְּדֵי לַחֲזֹר אֵלָיו. אַתֶּם בּוֹנֵי הַגֶּשֶׁר – וְהַפַּטִּישׁ בַּיָּדַיִם שֶׁלָּכֶם!',
  why:['לָמָּה גֶּשֶׁר?','כִּי עֶלְבּוֹן הוּא כְּמוֹ נָהָר שֶׁמַּפְרִיד בֵּין שְׁנֵי אֲנָשִׁים, וְהַגֶּשֶׁר מְחַבֵּר אוֹתָם שׁוּב. אֶת הַגֶּשֶׁר בּוֹנִים מִשְּׁנֵי הַצְּדָדִים: מִי שֶׁמְּבַקֵּשׁ סְלִיחָה, וּמִי שֶׁסּוֹלֵחַ.'],
  quote:['לְעוֹלָם יְהֵא אָדָם רַךְ כַּקָּנֶה וְאַל יְהֵא קָשֶׁה כָּאֶרֶז','מַסֶּכֶת תַּעֲנִית'],
  ours:'עָדִיף לִהְיוֹת גָּמִישׁ וּלְוַתֵּר, מֵאֲשֶׁר לְהִתְעַקֵּשׁ וּלְהִשָּׁבֵר. וּסְלִיחָה בָּאָה מֵהַלֵּב: מֻתָּר לָקַחַת זְמַן עַד שֶׁמּוּכָנִים לִסְלֹחַ.',
  english:[['I am sorry.','סְלִיחָה.'],['I forgive you.','סָלַחְתִּי לְךָ.']],
  declaration:'אֲבַקֵּשׁ סְלִיחָה כְּשֶׁאֶפְגַּע, וְאֶסְלַח כְּשֶׁאֶהְיֶה מוּכָן/ה.',
  nitz:[22,80,2],
  game: async function(g){
    var stg=typeof g.resume==='number'?g.resume:0;
    if(stg<1){
    /* 1. הסיפור המונפש: המצלמה "הולכת" על הגשר מימין לשמאל, והדמויות מדברות בבועות */
    await g.say('עַל הַגֶּשֶׁר הַזֶּה קָרָה סִפּוּר אֲמִתִּי מֵהַגְּמָרָא. צְפוּ בּוֹ – וְאַחַר כָּךְ יְחַכּוּ לָכֶם שְׁנֵי אֶתְגָּרִים!','▶ לַסִּפּוּר');
    for(var i=0;i<ST.length;i++){var s=ST[i];
      await g.focus(s[0]-3,s[1]+4,1.7);
      await g.say('<b>'+(i+1)+'/6</b> '+s[2],'▶ צְפוּ');g.hush();
      var bs=[];for(var k=0;k<s[4].length;k++){var b=s[4][k];await g.wait(k?1600:350);var wb=g.bubble(b[0],b[1],b[2]);unclip(g,wb);bs.push(wb);g.sfx.tick()}
      await g.wait(600);
      var nx=g.choose([{html:i<ST.length-1?'הַמְשֵׁךְ ▶':'סוֹף הַסִּפּוּר'}]);
      /* המגש מזיז את המצלמה – מוודאים שוב שהבועות לא נבלעות מתחת לכפתורי המסך */
      var uc=setInterval(function(){bs.forEach(function(b){unclip(g,b)})},250);
      await nx;clearInterval(uc);
      bs.forEach(function(b){b.remove()});
    }
    g.mark(1)}
    if(stg<2){
    /* 2. אתגר: סדר הסיפור – נגד השעון */
    await g.focus(55,45,1);
    await g.say('<b>אֶתְגָּר 1:</b> הַתְּמוּנוֹת הִתְעַרְבְּבוּ! הַקִּישׁוּ עֲלֵיהֶן לְפִי הַסֵּדֶר – מֵהַהַתְחָלָה וְעַד הַסּוֹף. יֵשׁ לָכֶם 60 שְׁנִיּוֹת!','מַתְחִילִים');
    g.hush();
    var res=await order(g);
    await g.say(res.fast?'<b>מְסֻדָּר וּמָהִיר!</b> סִדַּרְתֶּם אֶת הַסִּפּוּר תּוֹךְ '+res.sec+' שְׁנִיּוֹת.':'<b>יָפֶה!</b> הַסִּפּוּר מְסֻדָּר.','לְאֶתְגָּר 2');
    g.mark(2)}
    if(stg<3){
    /* 3. אתגר: מה הרגיש הלב בכל תמונה */
    g.hush();
    await feelings(g);
    g.mark(3)}
    /* 4. בניית הגשר */
    await g.focus(55,57,1);
    await g.say('עַכְשָׁיו בּוֹנִים אֶת הַגֶּשֶׁר! קֹדֶם 5 קְרָשִׁים מִצַּד <b>מִי שֶׁמְּבַקֵּשׁ סְלִיחָה</b>, אַחַר כָּךְ 3 מִצַּד <b>מִי שֶׁסּוֹלֵחַ</b>. בַּחֲרוּ אֶת הַקֶּרֶשׁ הַבָּא לְפִי הַסֵּדֶר.','בּוֹנִים');
    var PX=[88,80,72,64,56],FX=[24,32,40];
    for(var a=0;a<ASK.length;a++){
      g.say('קֶרֶשׁ '+(a+1)+' מִתּוֹךְ 5 · '+ASKQ[a]);
      await g.choose(g.shuffle(ASK.slice(a)).map(function(t){return {html:t,ok:t===ASK[a],hint:'חִזְרוּ לַסִּפּוּר: '+ASKQ[a].replace(/<[^>]*>/g,'')}}));
      await plank(g,ASK[a],PX[a]);
    }
    for(var f=0;f<FORG.length;f++){
      g.say('הַסּוֹלֵחַ/ת – קֶרֶשׁ '+(f+1)+' מִתּוֹךְ 3 · '+FORGQ[f]);
      await g.choose(g.shuffle(FORG.slice(f)).map(function(t){return {html:t,ok:t===FORG[f],hint:'חִזְרוּ לַסִּפּוּר: '+FORGQ[f].replace(/<[^>]*>/g,'')}}));
      await plank(g,FORG[f],FX[f]);
    }
    await g.say('נִשְׁאַר רַק הָאֶמְצַע... הַדְבִּיקוּ אֶת לֵב הַסְּלִיחָה – וְהַגֶּשֶׁר שָׁלֵם!');
    await g.choose([{html:g.ic('heart')+' סְלִיחָה'}]);
    var hv=g.put(City.heart('#e2357b',1),48,57,4);g.sfx.chime();var pp=g.camera.toScreen(48,57);g.sparks(pp.x,pp.y,30);
    await g.say('הַגֶּשֶׁר שָׁלֵם! עוֹד שְׁאֵלָה: כְּשֶׁבָּאָה רוּחַ חֲזָקָה – מִי נִשְׁאָר לַעֲמֹד?');
    await g.choose([{html:g.ic('reed')+' הַקָּנֶה הַגָּמִישׁ – מִתְכּוֹפֵף וְחוֹזֵר לַעֲמֹד'},{html:g.ic('cedar')+' הָאֶרֶז הַקָּשֶׁה',ok:false,hint:'הָאֶרֶז חָזָק וְקָשֶׁה – וּכְשֶׁבָּאָה רוּחַ חֲזָקָה הוּא נִשְׁבָּר. מִי מִתְכּוֹפֵף וְחוֹזֵר?'}]);
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>קָנֶה אוֹ אֶרֶז?</h2><div class="body"><p>מָתַי הָיִיתִי גָּמִישׁ/ה וְוִתַּרְתִּי?</p>'+
      '<textarea maxlength="80" style="width:100%;height:80px;border-radius:10px;border:2px dashed #3d2f6b;background:rgba(255,255,255,.45);font:inherit;padding:.4em"></textarea>'+
      '<p class="en" style="text-align:left;color:#b8326b">I am sorry. · I forgive you.</p></div><div class="btns"><button class="go" data-ok>כָּתַבְתִּי</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<2){g.toast('כִּתְבוּ כַּמָּה מִלִּים');return}g.store.set(function(s){s.flex=t});g.sfx.chime();v.close();r()}});
    g.finish();
  }
});
/* בועה/תווית בעולם שנבלעת מתחת לכפתורי המסך (כותרת, "לָמָּה?", צליל, אנגלית) – זזה הצידה בדיוק כמה שצריך */
function unclip(g,el){var CH='.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.stormhud',W=innerWidth,H=innerHeight;
  var cs=[].slice.call(document.querySelectorAll(CH)).filter(function(c){var st=getComputedStyle(c);return c.getClientRects().length&&st.visibility!=='hidden'&&+st.opacity>.05}).map(function(c){return c.getBoundingClientRect()});
  for(var k=0;k<6;k++){var r=el.getBoundingClientRect(),hit=null;
    for(var i=0;i<cs.length;i++){var c=cs[i];if(r.left<c.right&&c.left<r.right&&r.top<c.bottom&&c.top<r.bottom){hit=c;break}}
    if(!hit)return;
    var mv=[[hit.right-r.left+8,0],[-(r.right-hit.left+8),0],[0,hit.bottom-r.top+8],[0,-(r.bottom-hit.top+8)]].filter(function(m){return r.left+m[0]>=4&&r.right+m[0]<=W-4&&r.top+m[1]>=4&&r.bottom+m[1]<=H-4});
    if(!mv.length)return;mv.sort(function(a,b){return Math.abs(a[0]+a[1])-Math.abs(b[0]+b[1])});
    var sz=g.camera.size();el.style.left=(parseFloat(el.style.left)+mv[0][0]/(sz.bw*sz.z)*100)+'%';el.style.top=(parseFloat(el.style.top)+mv[0][1]/(sz.bh*sz.z)*100)+'%'}}
/* אתגר 1: מסדרים את 6 התמונות לפי סדר הסיפור, עם שעון */
function order(g){return new Promise(function(done){var TIME=60,t0=Date.now(),next=0,wrong=0;
  var v=g.scroll('<h2>מָה קָרָה קֹדֶם?</h2><div class="body"><p class="oq">הַקִּישׁוּ עַל הַתְּמוּנָה שֶׁל <b>הַהַתְחָלָה</b>:</p><div class="tmr"><i></i></div><div class="ord"></div></div>',{noclose:true});
  var box=v.querySelector('.ord'),bar=v.querySelector('.tmr i');
  g.shuffle(ST.map(function(s,i){return i})).forEach(function(i){var b=g.el('button','oc','<img src="'+g.A('city/p11/scene'+(i+1)+'.webp')+'" alt=""><span class="n"></span>');b.dataset.i=i;b.setAttribute('aria-label',String(ST[i][2]).replace(/<[^>]*>/g,''));
    b.onclick=function(){if(b.classList.contains('ok'))return;
      if(i!==next){wrong++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');g.sfx.soft();if(wrong%2===0)g.toast('רֶמֶז: '+ST[next][5]);return}
      b.classList.add('ok');b.querySelector('.n').textContent=next+1;b.setAttribute('aria-label',(next+1)+' – '+b.getAttribute('aria-label'));g.sfx.note(400+next*70);next++;
      if(next===ST.length){clearInterval(tk);var sec=Math.round((Date.now()-t0)/1000);g.sfx.chime();setTimeout(function(){v.close();done({sec:sec,fast:sec<=TIME})},900)}
      else v.querySelector('.oq').innerHTML='וּמָה קָרָה אַחַר כָּךְ? <b>תְּמוּנָה '+(next+1)+'</b>'};box.appendChild(b)});
  var tk=setInterval(function(){var s=Math.max(0,1-(Date.now()-t0)/1000/TIME);bar.style.width=s*100+'%';bar.classList.toggle('low',s<.25)},200);
})}
/* אתגר 2: לכל תמונה – מדביקים את הרגש */
function feelings(g){return new Promise(function(done){var k=0;
  var v=g.scroll('<h2>מָה הִרְגִּישׁ הַלֵּב?</h2><div class="body"><div class="fl"><img class="sc" alt=""><div class="slot"></div></div><p class="fq"></p><div class="fo"></div></div>',{noclose:true});
  var sc=v.querySelector('.sc'),fq=v.querySelector('.fq'),fo=v.querySelector('.fo'),slot=v.querySelector('.slot');
  function show(){var s=ST[k];sc.src=g.A('city/p11/scene'+(k+1)+'.webp');slot.innerHTML='';fq.innerHTML='<b>'+(k+1)+'/6</b> '+s[6];fo.innerHTML='';
    g.shuffle([s[3]].concat(g.shuffle(ALL.filter(function(a){return a[0]!==s[3][0]})).slice(0,3))).forEach(function(a){var b=g.el('button','stk fe2','<img src="'+g.A('feel/'+a[0]+'.webp')+'" alt="">'+a[1]);
      b.onclick=function(){if(a!==s[3]){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');g.sfx.soft();g.toast('הִסְתַּכְּלוּ עַל הַפָּנִים בַּתְּמוּנָה...');return}
        slot.innerHTML='<img src="'+g.A('feel/'+a[0]+'.webp')+'" alt=""><b>'+a[1]+'</b>';g.sfx.sticker();k++;setTimeout(function(){if(k<ST.length)show();else{v.close();done()}},1100)};fo.appendChild(b)})}
  show();
})}
/* קרש: נופל למקומו ודופקים עליו פעמיים בפטיש */
async function plank(g,text,x){if(innerWidth<innerHeight*1.2)await g.focus(x,57,1.5);else if(innerHeight<520)await g.focus(x,57,2);return new Promise(function(r){var p=g.el('button','w plank',text);p.style.left=x+'%';p.style.top='57.5%';g.world.appendChild(p);g.sfx.paper();
  var hits=0;g.toast('דִּפְקוּ פַּעֲמַיִם '+g.ic('hammer'));p.onclick=function(){hits++;g.sfx.thud();p.animate([{transform:'translate(-50%,-50%) translateY(.3em)'},{transform:'translate(-50%,-50%)'}],{duration:160});
    if(hits===2){p.classList.add('nailed');p.onclick=null;setTimeout(r,250)}}})}
var css=document.createElement('style');css.textContent='.plank{width:7.9%;aspect-ratio:420/165;background:url('+City.base+'assets/city/plank.webp) center/100% 100% no-repeat;border:0;color:#4a2a10;font-family:Tamlil;'+
 'font-size:calc(12px / var(--z,1));line-height:1.05;padding:.2em .6em;display:grid;place-items:center;text-align:center;text-shadow:0 1px 0 rgba(255,230,180,.6);animation:plankIn .5s cubic-bezier(.3,1.5,.5,1) both;filter:drop-shadow(0 0 .5em rgba(255,220,90,.9))}'+
 '.plank.nailed{filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}@keyframes plankIn{from{transform:translate(-50%,-160%) rotate(-8deg);opacity:0}}';
css.textContent+='.world .wb{white-space:normal;width:max-content;max-width:calc(min(58vw,440px) / var(--z,1));text-align:center}';
css.textContent+='@media (orientation:landscape) and (max-height:520px){.cb-veil .scroll:has(.ord),.cb-veil .scroll:has(.fl){border-top-width:44px;border-bottom-width:44px}.cb-veil .ord{grid-template-columns:repeat(6,1fr);max-width:100%;gap:5px}'+
 '.cb-veil .body:has(>.fl){display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto 1fr;gap:4px 14px;align-items:start}'+
 '.cb-veil .body>.fl{grid-row:1/3;width:min(150px,36vh);margin:0}.cb-veil .body>.fq{grid-column:2;margin:0 0 .3em}.cb-veil .body>.fo{grid-column:2}}';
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
