/* כפולה 2 · שער העיר – שומר/ת השער נותן/ת שם לכל רגש שנכנס */
(function(){
/* טלפון לרוחב: גלילי המגילה דקים יותר כדי שהתוכן (קנבס, כפתורים) ייכנס למסך */
(function(){var s=document.createElement('style');s.textContent='@media (max-height:500px){.cb-veil:not(.cb-video) .scroll{width:min(96vw,860px);border-top-width:44px;border-bottom-width:44px;padding-top:0;padding-bottom:.2em;gap:.3em;max-height:calc(100dvh - 24px)}.cb-veil:not(.cb-video) .scroll h2{font-size:1.25em}.cb-veil:not(.cb-video) .scroll .stk{padding:.3em .7em;min-height:44px;font-size:.92em}.cb-veil:not(.cb-video) .scroll .btns{margin-top:0}}';document.head.appendChild(s)})();
var F=[ // [key, שם, x, y, נעים?, מה הרגש אומר]
 ['fear','פַּחַד',23,20,0,'אוֹי, אֲנִי לֹא רוֹצֶה לְהִכָּנֵס לְבַד לַחֶדֶר הֶחָשׁוּךְ!'],['lonely','בְּדִידוּת',34,20,0,'כֻּלָּם מְשַׂחֲקִים בַּהַפְסָקָה, וְאַף אֶחָד לֹא קָרָא לִי...'],['anger','כַּעַס',42,21,0,'הוּא לָקַח לִי אֶת הַכַּדּוּר בְּלִי לִשְׁאֹל! זֶה לֹא הוֹגֵן!'],['frustration','תִּסְכּוּל',50,21,0,'נִסִּיתִי כְּבָר עֶשֶׂר פְּעָמִים – וְהַמִּגְדָּל שׁוּב נָפַל!'],['calm','רֹגַע',63,21,1,'אֲנִי יוֹשֵׁב בַּגִּנָּה, נוֹשֵׁם לְאַט, וְהַכֹּל שָׁקֵט.'],['hope','תִּקְוָה',70,21,1,'מָחָר אַבָּא חוֹזֵר מֵהַנְּסִיעָה – יִהְיֶה טוֹב!'],
 ['pride','אֹמֶץ',23,44,1,'פָּחַדְתִּי לַעֲלוֹת עַל הַבָּמָה – וְעָלִיתִי בְּכָל זֹאת!'],['faith','אֱמוּנָה',32,43,1,'ה\' אִתִּי בְּכָל מָקוֹם, וְלָכֵן אֲנִי לֹא לְבַד.'],['surprise','הַפְתָּעָה',41,44,2,'וָאוּ! לֹא יָדַעְתִּי שֶׁכֻּלָּם הֵכִינוּ לִי מְסִבָּה!'],['confusion','בִּלְבּוּל',49,44,2,'רֶגַע... הַמּוֹרָה אָמְרָה יָמִינָה אוֹ שְׂמֹאלָה? אֲנִי לֹא מֵבִין.'],['embarrassment','מְבוּכָה',61,44,2,'נָפַלְתִּי מוּל כָּל הַכִּתָּה... אֲנִי רוֹצֶה לְהִתְחַבֵּא!'],['boredom','שִׁעֲמוּם',70,44,2,'אֵין לִי מָה לַעֲשׂוֹת... הַזְּמַן לֹא זָז.'],
 ['curiosity','סַקְרָנוּת',22,65,1,'מָה יֵשׁ בְּתוֹךְ הַקֻּפְסָה הַזֹּאת? אֲנִי חַיָּב לָדַעַת!'],['gratitude','הַכָּרַת תּוֹדָה',31,65,1,'עָזַרְתָּ לִי לְהָרִים אֶת הַתִּיק – תּוֹדָה רַבָּה לְךָ!'],['sadness','עֶצֶב',40,65,0,'הֶחָבֵר הֲכִי טוֹב שֶׁלִּי עָבַר לָגוּר בְּעִיר אַחֶרֶת...'],['jealousy','קִנְאָה',50,65,0,'לָמָּה לוֹ יֵשׁ אוֹפַנַּיִם חֲדָשִׁים – וְלִי אֵין?'],['joy','שִׂמְחָה',62,65,1,'הַיּוֹם יוֹם הַהֻלֶּדֶת שֶׁלִּי – יֵשׁ!'],['love','אַהֲבָה',69,64,1,'אֲנִי אוֹהֵב לְהִתְכַּרְבֵּל עִם סַבְתָּא וְלִשְׁמֹעַ סִפּוּר.']];
City.start({
  n:2, place:'שַׁעַר הָעִיר', title:'מִי נִכְנָס לָעִיר הַיּוֹם?', pano:'pano02-clean-lite', ratio:2600/1466, start:[50,55,1],
  hand:{img:'hand02-v2',w:'28vw',maxw:'250px',side:'right',off:'1.5vw',move:'turn',fx:'glow',tip:[0.3,0.08],origin:'70% 100%'},
  mine:'לָתֵת שֵׁם לְכָל רֶגֶשׁ שֶׁנִּכְנָס.',
  intro:'אַתֶּם שׁוֹמְרֵי הַשַּׁעַר! רְגָשׁוֹת נְעִימִים וְקָשִׁים מַגִּיעִים לָעִיר. הַשּׁוֹמֵר שׁוֹאֵל כָּל אֶחָד: "מִי אַתָּה?" – וְנוֹתֵן לוֹ שֵׁם.',
  why:['לָמָּה שַׁעַר?','הַשּׁוֹמֵר בַּשַּׁעַר שׁוֹאֵל כָּל מִי שֶׁנִּכְנָס: "מִי אַתָּה?" כָּךְ גַּם אֲנַחְנוּ: כְּשֶׁרֶגֶשׁ נִכְנָס לַלֵּב, נוֹתְנִים לוֹ שֵׁם.'],
  quote:['הַקָּדוֹשׁ בָּרוּךְ הוּא בָּרָא אֶת הָעוֹלָם בְּאַרְבַּע דְּרָגוֹת: דּוֹמֵם, צוֹמֵחַ, חַי וּמְדַבֵּר. רַק הָאָדָם יָכוֹל לְדַבֵּר וְלִקְרֹא לְכָל דָּבָר בְּשֵׁם','עַל פִּי סִפְרֵי הַחֲסִידוּת'],
  ours:'ה\' נָתַן לָאָדָם כֹּחַ לְדַבֵּר וּלְסַפֵּר מָה יֵשׁ לוֹ בַּלֵּב. גַּם לָרְגָשׁוֹת אֶפְשָׁר לִקְרֹא בְּשֵׁם – וְאָז קַל יוֹתֵר לְפַקֵּד עֲלֵיהֶם.',
  english:[['How do you feel?','אֵיךְ אַתֶּם מַרְגִּישִׁים?'],['I feel happy.','אֲנִי מַרְגִּישׁ/ה שִׂמְחָה.'],['happy','שָׂמֵחַ'],['sad','עָצוּב'],['angry','כּוֹעֵס'],
           ['scared','מְפַחֵד'],['calm','רָגוּעַ'],['excited','נִרְגָּשׁ'],['worried','דּוֹאֵג']],
  declaration:'כְּשֶׁרֶגֶשׁ נִכְנָס לַלֵּב, אֶתֵּן לוֹ שֵׁם – וְאֶזְכֹּר שֶׁאֲנִי הַמְּפַקֵּד/ת.',
  nitz:[92,86,2.2],
  game: async function(g){
    var stg=typeof g.resume==='number'?g.resume:0;
    if(stg<1){
    await g.say('כָּל פַּעַם רֶגֶשׁ אֶחָד מַגִּיעַ לַשַּׁעַר. תְּנוּ לוֹ שֵׁם – וְהוּא נִכְנָס לָעִיר!','פִּתְחוּ אֶת הַשַּׁעַר');
    await g.focus(50,60,1);
    var round=g.shuffle(F).slice(0,6),fast=0;
    var S=g.camera.size(),wide=S.W/S.bw>.7,fac=Math.min(1,(S.W/S.bw)/.4),EY=wide?80:68,talk=wide&&innerHeight>500; /* טלפון לרוחב: הדיבור בבועת ניצוצי ולא על התמונה */
    function hopTo(w,x,y,size,ms){return w.animate([{left:w.style.left,top:w.style.top,width:w.style.width},{left:x+'%',top:y+'%',width:size+'%'}],{duration:ms,easing:'ease-in-out',fill:'forwards'}).finished.then(function(){w.style.left=x+'%';w.style.top=y+'%';w.style.width=size+'%'})}
    for(var i=0;i<round.length;i++){var f=round[i];
      var w=g.put('<img src="'+g.A('feel/'+f[0]+'.webp')+'" alt="">',50.5,47,2.2);w.classList.add('feel','hop');
      g.say('רֶגֶשׁ '+(i+1)+' מִתּוֹךְ '+round.length+' מִתְקָרֵב לַשַּׁעַר...');
      g.sfx.tick();await hopTo(w,49,EY-12,7*fac,1500);await hopTo(w,47,EY,13*fac,1300);
      w.classList.remove('hop');w.classList.add('wait');
      var bub=talk?g.bubble('מִי אַתָּה?',20,40):{remove:function(){}};
      await g.wait(700);g.sfx.tick();
      var sb=talk?g.bubble('"'+f[5]+'"',47,EY-25,'feel-say'):{remove:function(){}};
      g.say((talk?'':'הַשּׁוֹמֵר שׁוֹאֵל: "מִי אַתָּה?" וְהָרֶגֶשׁ עוֹנֶה: <b>"'+f[5]+'"</b><br>')+'הַקְשִׁיבוּ לְמָה שֶׁהוּא אוֹמֵר וְהִסְתַּכְּלוּ עַל הַפָּנִים שֶׁלּוֹ – אֵיךְ קוֹרְאִים לָרֶגֶשׁ הַזֶּה?');
      var others=g.shuffle(F.filter(function(x){return x!==f})).slice(0,2);
      /* טיימר עדין: 15 שניות. כשנגמר – הרגש מתרגש ומופיע רמז, אבל אפשר להמשיך לענות */
      var LIM=15000,T0=Date.now(),late=false,L1=f[1].replace(/[\u0591-\u05C7]/g,'').charAt(0);
      var tm=g.put('<div class="gt"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle class="r" cx="22" cy="22" r="18"/></svg><b>15</b></div>',47+(wide?9:13)*fac,EY-8,wide?5:Math.max(5*fac,10));
      var tmi=setInterval(function(){var left=Math.max(0,LIM-(Date.now()-T0));tm.querySelector('b').textContent=Math.ceil(left/1000);
        tm.querySelector('.r').style.strokeDashoffset=(113*(1-left/LIM)).toFixed(1);
        if(!left&&!late){late=true;tm.querySelector('.gt').classList.add('out');w.animate([{transform:'translateX(0)'},{transform:'translateX(-8%)'},{transform:'translateX(8%)'},{transform:'none'}],{duration:450,iterations:2});
          g.sfx.soft();g.toast('הַזְּמַן נִגְמַר – אֲבָל מַמְשִׁיכִים! רֶמֶז: הַשֵּׁם מַתְחִיל בָּאוֹת '+L1)}},200);
      await g.choose(g.shuffle([f].concat(others)).map(function(x){return {html:x[1],ok:x===f,hint:'קִרְאוּ שׁוּב מָה הוּא אָמַר: "'+f[5]+'" רֶמֶז: הַשֵּׁם מַתְחִיל בָּאוֹת <b>'+f[1].replace(/[\u0591-\u05C7]/g,'').charAt(0)+'</b>'}}));
      clearInterval(tmi);tm.remove();var sec=(Date.now()-T0)/1000;if(sec<10){fast++;g.toast(g.ic('sparkle')+' שׁוֹמֵר/ת זָרִיז/ה!')}
      bub.remove();sb.remove();w.classList.remove('wait');
      var t=g.tag(f[1]+(f[4]===1?' '+g.ic('heart'):''),47,EY+(wide?11:4),f[4]===1?'pink':'');
      var p=g.camera.toScreen(47,EY-6);g.sparks(p.x,p.y,14);g.sfx.chime();
      g.say('<b>'+f[1]+'</b> קִבֵּל שֵׁם – וְנִכְנַס לָעִיר!');
      await g.wait(900);t.remove();w.classList.add('hop');
      var side=i%2?14:84;await hopTo(w,side,110,15*fac,1000);w.remove();
    }
    await g.say((fast?'נְתַתֶּם שֵׁם מָהֵר לְ-'+fast+' מִתּוֹךְ '+round.length+' רְגָשׁוֹת! ':'')+'כֻּלָּם קִבְּלוּ שֵׁם וְנִכְנְסוּ! גַּם רֶגֶשׁ קָשֶׁה – כְּשֶׁיֵּשׁ לוֹ שֵׁם, קַל יוֹתֵר לְפַקֵּד עָלָיו.','וּמָה עִם הַפִּירָמִידָה?');
    g.mark(1)}
    /* פירמידת הנבראים: מלמטה למעלה */
    var PY=[['דּוֹמֵם',82.7,71.6,'אֲבָנִים – לֹא גְּדֵלוֹת וְלֹא זָזוֹת'],['צוֹמֵחַ',82.7,59,'עֵצִים וּפְרָחִים – גְּדֵלִים, אֲבָל לֹא הוֹלְכִים'],
            ['חַי',82.7,47.5,'כְּבָשִׂים – זָזִים וּמַרְגִּישִׁים, אֲבָל לֹא מְדַבְּרִים'],['מְדַבֵּר',82.7,21,'הָאָדָם! רַק הוּא יָכוֹל לִקְרֹא בְּשֵׁם לָרְגָשׁוֹת']];
    if(stg<2){
    for(var j=0;j<PY.length;j++){var q=PY[j];
      await g.focus(80,q[2],1.7);
      var hh=g.hot(q[1],q[2],3.4,null,true);
      g.say('קוֹמָה '+(j+1)+' בַּפִּירָמִידָה: '+q[3]+'. אֵיזוֹ דַּרְגָּה זוֹ? (הַתְּשׁוּבָה תִּכָּתֵב עַל הַשֶּׁלֶט)');
      await g.choose(g.shuffle(PY).map(function(x){return {html:x[0],ok:x===q,hint:'לֹא בְּדִיּוּק... קִרְאוּ שׁוּב אֶת הַתֵּאוּר'}}));
      hh.remove();g.tag(q[0],q[1],q[2],j===3?'pink':'');g.toast(q[3].split('–')[0]);
    }
    g.mark(2)}else{PY.forEach(function(q,j){g.tag(q[0],q[1],q[2],j===3?'pink':'')});await g.focus(80,45,1.2);}
    await g.say('רַק הָאָדָם – הַ"מְּדַבֵּר" – יָכוֹל לוֹמַר: "אֲנִי מַרְגִּישׁ/ה...". וְעַכְשָׁיו הַשַּׁעַר <b>שֶׁלָּכֶם</b>: אֵיזֶה רֶגֶשׁ דָּפַק אֶצְלְכֶם בַּשַּׁעַר הַיּוֹם – בַּכִּתָּה, בַּהַפְסָקָה אוֹ בַּבַּיִת?');
    var mine=await g.choose(g.shuffle(F).slice(0,7).map(function(x){return {html:'<img class="ic" src="'+g.A('feel/'+x[0]+'.webp')+'" alt="">'+x[1],f:x}}));
    g.store.set(function(s){s.today=1});
    await g.say('"מִי אַתָּה?" – "אֲנִי <b>'+mine.f[1]+'</b>!" נְתַתֶּם לוֹ שֵׁם – וְעַכְשָׁיו אַתֶּם הַמְּפַקְּדִים עָלָיו. <span class="en">I feel...</span>','לַחֲתִימָה');
    g.finish();
  }
});
})();
