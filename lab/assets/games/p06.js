/* כפולה 6 · גן הסבלנות – סיפור הלל הזקן, משחק זיכרון של סבלנות והשקיית עץ הסבלנות */
(function(){
function heart(c,l,z){return City.heart(c,l,z)}
var S=[ // [man x,y, hillel x,y, מקום, דברי האיש, תשובת הלל]
 [73.8,30,79.3,30,'בַּשּׁוּק','"אֲנִי מִתְעָרֵב אִתְּךָ עַל 400 זוּז (הַרְבֵּה כֶּסֶף) שֶׁאֲנִי מַצְלִיחַ לְהַרְגִּיז אֶת הִלֵּל הַזָּקֵן!"',null],
 [42.2,33,48.3,30,'לְיַד הַדֶּלֶת','"מִי פֹּה הִלֵּל?! לָמָּה הָרָאשִׁים שֶׁל הַבַּבְלִים סְגַלְגַּלִּים?" (וְהִלֵּל רוֹחֵץ אֶת הָרֹאשׁ לִכְבוֹד שַׁבָּת!) – הָאִישׁ שׁוֹאֵל שְׁאֵלוֹת מַעֲלִיבוֹת בְּכַוָּנָה, כְּדֵי לְהַרְגִּיז; וְהִלֵּל עַצְמוֹ בָּא מִבָּבֶל!','"שְׁאֵלָה גְּדוֹלָה שָׁאַלְתָּ, בְּנִי! מִפְּנֵי שֶׁאֵין לָהֶם מְיַלְּדוֹת פִּקְּחוֹת."'],
 [19.8,31,27.5,26,'לְיַד הַחַלּוֹן','"מִי פֹּה הִלֵּל?! לָמָּה לַתַּרְמוֹדִים יֵשׁ עֵינַיִם קְטַנּוֹת?"','"מִפְּנֵי שֶׁהֵם גָּרִים בֵּין הַחוֹלוֹת."'],
 [23.4,60,35.6,60,'לְיַד הַשַּׁעַר','"מִי פֹּה הִלֵּל?! לָמָּה הָרַגְלַיִם שֶׁל הָאַפְרִיקָאִים רְחָבוֹת?"','"מִפְּנֵי שֶׁהֵם גָּרִים בֵּין בִּצּוֹת מַיִם."'],
 [69.2,60,80.9,60,'בֶּחָצֵר','"בִּגְלָלְךָ הִפְסַדְתִּי 400 זוּז!"','"עָדִיף שֶׁתַּפְסִיד 400 זוּז, וְעוֹד 400 זוּז – וְהִלֵּל לֹא יִכְעַס."']];
var FRUIT=[[46.5,63],[55,62],[44,71],[57.5,70],[51,57],[50.5,68]];
City.start({
  n:6, place:'גַּן הַסַּבְלָנוּת', title:'מִי לֹא כּוֹעֵס?', pano:'pano06', ratio:2555/1541, start:[50,50,1],
  hand:{img:'hand06-v2',w:'36vw',maxw:'330px',side:'right',off:'1.5vw',move:'pour',fx:'drops',tip:[0.12,0.45],origin:'85% 100%'},
  mine:'לִבְחֹר מָה עוֹשִׂים עִם הַכַּעַס.',
  intro:'הִלֵּל הַזָּקֵן הָיָה סַבְלָנִי מְאוֹד. אִישׁ אֶחָד הִתְעָרֵב שֶׁיַּצְלִיחַ לְהַרְגִּיז אוֹתוֹ, וּבָא לִשְׁאֹל שְׁאֵלוֹת מְשֻׁנּוֹת בְּכַוָּנָה. הַאִם הִצְלִיחַ? אַתֶּם הַגַּנָּנִים בֶּחָצֵר שֶׁל הִלֵּל – וְרוֹאִים הַכֹּל.',
  why:['לָמָּה דַּוְקָא גַּן?','בְּגַן לֹא שׁוֹתְלִים הַיּוֹם וְקוֹטְפִים מָחָר. מַשְׁקִים, מְחַכִּים, וְרַק אַחַר כָּךְ הָעֵץ נוֹתֵן פֵּרוֹת. כָּךְ גַּם הַסַּבְלָנוּת: מַמְתִּינִים, מִתְאַפְּקִים – וְהַפֵּרוֹת שֶׁלָּהּ מְתוּקִים.'],
  quote:['לְעוֹלָם יְהֵא אָדָם עַנְוְתָן כְּהִלֵּל','מַסֶּכֶת שַׁבָּת'],
  ours:'כְּדַאי לִהְיוֹת עַנְוְתָן (רַךְ וְסַבְלָנִי) כְּמוֹ הִלֵּל, גַּם כְּשֶׁמִּישֶׁהוּ מְנַסֶּה לְהַרְגִּיז אוֹתָנוּ. אֲבָל סַבְלָנוּת לֹא אוֹמֶרֶת לְהַסְכִּים שֶׁיִּפְגְּעוּ בִּי: אִם מַמְשִׁיכִים לִפְגֹּעַ – מְסַפְּרִים לִמְבֻגָּר.',
  english:[['Be patient.','הֱיוּ סַבְלָנִיִּים.'],['I can wait.','אֲנִי יָכוֹל/ה לְחַכּוֹת.']],
  declaration:'אֶבְחַר בִּנְעִימוּת וּבְסַבְלָנוּת, כִּי דְּבָרִים טוֹבִים צוֹמְחִים לְאַט.',
  nitz:[47.5,37,1.8],
  game: async function(g){
    /* הסיפור בקצרה – ואז משחק זיכרון: מצב מרגיז ↔ תגובה סבלנית. כל זוג = פרי על עץ הסבלנות */
    await g.focus(45,33,1.6);
    var b=g.bubble(g.ic('feel:anger').replace('class="ic"','class="ic big"'),42.2,21);
    await g.say('אִישׁ אֶחָד הִתְעָרֵב שֶׁיַּצְלִיחַ לְהַרְגִּיז אֶת <b>הִלֵּל הַזָּקֵן</b>. שׁוּב וָשׁוּב דָּפַק בַּדֶּלֶת וְשָׁאַל שְׁאֵלוֹת מְשֻׁנּוֹת – בְּכַוָּנָה!','וּמָה הִלֵּל?');b.remove();
    var hb=g.bubble('שְׁאַל, בְּנִי, שְׁאַל!',48.3,17);g.sfx.chime();
    await g.say('הִלֵּל עָנָה לוֹ כָּל פַּעַם בְּנַחַת וּבְסַבְלָנוּת – וְלֹא כָּעַס אַף פַּעַם. הָאִישׁ הִפְסִיד אֶת הַהִתְעָרְבוּת!','נִשְׂחַק');hb.remove();
    await g.focus(50.9,62,1.3);
    var mm=await memory(g),tries=mm.tries,stars=tries<=9?3:tries<=13?2:1;
    await g.say('מְצָאתֶם אֶת כָּל 6 הַזּוּגוֹת ב-'+tries+' נִסְיוֹנוֹת'+(mm.sec<=100?' וְתוֹךְ '+mm.sec+' שְׁנִיּוֹת':'')+'! '+Array(stars+1).join(g.ic('star'))+'<br> מִשְׂחַק זִכָּרוֹן דּוֹרֵשׁ סַבְלָנוּת – לְחַכּוֹת, לִזְכֹּר וְלֹא לְמַהֵר. בְּדִיּוּק כְּמוֹ הִלֵּל.','לְהַשְׁקוֹת אֶת הָעֵץ');
    await water(g);
    FRUIT.forEach(function(f,k){setTimeout(function(){var fr=g.put('<img src="'+g.A('city/fruit/f'+(k+1)+'.webp')+'" alt="" style="width:100%;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))">',f[0],f[1],3.2);fr.classList.add('peel');g.sfx.note(520+k*70)},k*260)});
    await g.wait(1800);g.sparks&&g.sparks(50.9,62);g.toast('עֵץ הַסַּבְלָנוּת נָתַן פֵּרוֹת!');
    await g.say('סַבְלָנוּת לֹא אוֹמֶרֶת לְהַסְכִּים שֶׁיִּפְגְּעוּ בָּנוּ: אִם מַמְשִׁיכִים לִפְגֹּעַ – מְסַפְּרִים לִמְבֻגָּר.','לַפְּרִי שֶׁלִּי');
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>הַפְּרִי שֶׁלִּי</h2><div class="body"><p>מָתַי הֱיִיתֶם סַבְלָנִיִּים הַשָּׁבוּעַ? כִּתְבוּ בְּתוֹךְ הַפְּרִי:</p>'+
      '<div style="display:grid;place-items:center;margin:.5em 0"><div style="width:230px;height:230px;background:url('+g.A('city/fruit/f2.webp')+') center/contain no-repeat;display:grid;place-items:center">'+
      '<textarea maxlength="80" style="width:140px;height:100px;margin-top:30px;background:rgba(255,253,244,.55);border-radius:50%;border:0;font:inherit;font-size:1em;text-align:center;resize:none;color:#3d2f6b;padding:14px 8px" placeholder="לְמָשָׁל: חִכִּיתִי בַּתּוֹר בְּלִי לִדְחֹף"></textarea></div></div></div>'+
      '<div class="btns"><button class="go" data-ok>תָּלִיתִי עַל הָעֵץ!</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<3){g.toast('כִּתְבוּ כַּמָּה מִלִּים');return}
        g.store.set(function(s){s.patience=1});g.sfx.chime();v.close();r()}});
    g.say('<span class="en">Be patient. I can wait.</span>','לַחֲתִימָה').then(function(){g.finish()});
  }
});
/* משחק הזיכרון */
var PAIRS=[['אָחִי הָרַס לִי אֶת הַמִּגְדָּל','נוֹשְׁמִים עָמֹק – וּבוֹנִים שׁוּב'],['תּוֹר אָרֹךְ לַמַּגְלֵשָׁה','מְחַכִּים בְּסַבְלָנוּת לַתּוֹר שֶׁלִּי'],
 ['שׁוֹאֲלִים אוֹתִי שׁוּב וָשׁוּב','עוֹנִים בְּנַחַת – כְּמוֹ הִלֵּל'],['הַתַּרְגִּיל לֹא מַצְלִיחַ לִי','מְנַסִּים שׁוּב, לְאַט לְאַט'],
 ['חָבֵר צוֹחֵק עָלַי','אוֹמְרִים בְּשֶׁקֶט: "זֶה לֹא נָעִים לִי"'],['אִמָּא עוֹד לֹא מוּכָנָה לָצֵאת','מְחַכִּים – וּמְשַׂחֲקִים בֵּינְתַיִם']];
function memory(g){return new Promise(function(done){
  var cards=[];PAIRS.forEach(function(p,k){cards.push({k:k,t:p[0],a:1},{k:k,t:p[1],a:0})});cards=g.shuffle(cards);
  var v=g.scroll('<h2>זִכָּרוֹן שֶׁל סַבְלָנוּת</h2><div class="body"><p>הָפְכוּ שְׁנֵי קְלָפִים. מְצָאוּ <b style="color:#c2410c">מַצָּב מַרְגִּיז</b> וְאֶת <b style="color:#2e7d4f">הַתְּגוּבָה הַסַּבְלָנִית</b> שֶׁלּוֹ:</p>'+
    '<div class="tmr"><i></i></div><div class="fr6" style="display:flex;justify-content:center;gap:6px;margin:.2em 0 .5em"></div><div class="mem"></div></div>',{noclose:true});
  var TIME=100,t0=Date.now(),bar=v.querySelector('.tmr i'),tk=setInterval(function(){var q=Math.max(0,1-(Date.now()-t0)/1000/TIME);bar.style.width=q*100+'%';bar.classList.toggle('low',q<.25)},250);
  var box=v.querySelector('.mem'),fr6=v.querySelector('.fr6'),open=[],lock=0,found=0,tries=0;
  for(var i=0;i<6;i++)fr6.innerHTML+='<img src="'+g.A('city/fruit/f'+(i+1)+'.webp')+'" alt="" style="height:30px;opacity:.18;filter:grayscale(1);transition:all .5s">';
  cards.forEach(function(c){var b=g.el('button','mc'+(c.a?' bad':' good'),'<span class="in"><span class="bk" style="background-image:url('+g.A('city/memory-back.webp')+')"></span><span class="fc">'+
      (c.a?g.ic('feel:anger'):'<img class="ic" src="'+g.A('city/fruit/f'+(c.k+1)+'.webp')+'" alt="">')+'<b>'+c.t+'</b></span></span>');
    b.setAttribute('aria-label','קְלָף');c.b=b;b.dataset.k=c.k;
    b.onclick=function(){if(lock||c.ok||open.indexOf(c)>=0)return;b.classList.add('on');b.setAttribute('aria-label',c.t);g.sfx.tick();open.push(c);
      if(open.length<2)return;tries++;var x=open[0],y=open[1];open=[];
      if(x.k===y.k&&x.a!==y.a){x.ok=y.ok=1;setTimeout(function(){x.b.classList.add('ok');y.b.classList.add('ok');g.sfx.chime();
          var f=fr6.children[x.k];f.style.opacity=1;f.style.filter='none';f.style.transform='scale(1.25)';setTimeout(function(){f.style.transform=''},400);
          if(++found===6){clearInterval(tk);var sec=Math.round((Date.now()-t0)/1000);setTimeout(function(){v.close();done({tries:tries,sec:sec})},1200)}},350)}
      else{lock=1;setTimeout(function(){x.b.classList.remove('on');y.b.classList.remove('on');lock=0;if(tries%4===0)g.toast('סַבְלָנוּת... נַסּוּ לִזְכֹּר אֵיפֹה הָיָה כָּל קְלָף')},1300)}};
    box.appendChild(b)});
})}
/* השקיה: לוחצים ומחזיקים 3 שניות ברצף. שחרור מוקדם – "סַבְלָנוּת..." */
function water(g){return new Promise(function(done){
  g.say('הַשְׁקוּ אֶת הָעֵץ: לַחֲצוּ וְהַחֲזִיקוּ עַל הַמַּזְלֵף עַד שֶׁהַטַּבַּעַת מִתְמַלֵּאת. אִם מְמַהֲרִים – הַמַּיִם נִשְׁפָּכִים!');
  var tray=g.el('div','cb-tray');tray.setAttribute('data-nodrag','');document.body.appendChild(tray);
  var b=g.el('button','stk','<svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" fill="none" stroke="#e8eef0" stroke-width="8"/><circle class="pr" cx="42" cy="42" r="36" fill="none" stroke="#3cbfd4" stroke-width="8" stroke-dasharray="226" stroke-dashoffset="226" stroke-linecap="round" transform="rotate(-90 42 42)"/><image href="'+g.A('ic/wateringcan.webp')+'" x="22" y="22" width="40" height="40"/></svg><span>מַשְׁקִים בְּסַבְלָנוּת</span>');
  b.style.touchAction='none';tray.appendChild(b);var pr=b.querySelector('.pr'),t0=0,raf,drops;
  function tick(){var k=Math.min(1,(Date.now()-t0)/3000);pr.setAttribute('stroke-dashoffset',226-226*k);if(k>=1){end(true)}else raf=requestAnimationFrame(tick)}
  function end(ok){cancelAnimationFrame(raf);clearInterval(drops);if(ok){t0=-1;tray.remove();done()}}
  b.onpointerdown=function(e){b.setPointerCapture(e.pointerId);t0=Date.now();tick();drops=setInterval(function(){g.sfx.note(700+Math.random()*300)},280)};
  b.onpointerup=b.onpointercancel=function(){if(t0<0)return;cancelAnimationFrame(raf);clearInterval(drops);if(Date.now()-t0<3000){pr.setAttribute('stroke-dashoffset',226);g.sfx.soft();g.toast('סַבְלָנוּת... לְאַט');}};
})}
})();
