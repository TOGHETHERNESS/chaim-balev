/* כפולה 6 · גן הסבלנות – הלל הזקן, והשקיה סבלנית של עץ הסבלנות */
(function(){
function heart(color,level){var id='h'+Math.random().toString(36).slice(2,7);
  return '<svg viewBox="0 0 100 92" width="100%" style="overflow:visible;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))"><defs><clipPath id="'+id+'"><rect x="0" y="'+(100-100*level)+'" width="100" height="100"/></clipPath></defs>'+
  '<path d="M50 88 C10 60 0 38 12 20 C24 3 44 8 50 24 C56 8 76 3 88 20 C100 38 90 60 50 88Z" fill="#fff" stroke="#3d2f6b" stroke-width="5"/>'+
  '<path d="M50 88 C10 60 0 38 12 20 C24 3 44 8 50 24 C56 8 76 3 88 20 C100 38 90 60 50 88Z" fill="'+color+'" clip-path="url(#'+id+')"/></svg>'}
var S=[ // [man x,y, hillel x,y, מקום, דברי האיש, תשובת הלל]
 [73.8,30,79.3,30,'בַּשּׁוּק','"אֲנִי מִתְעָרֵב אִתְּךָ עַל 400 זוּז (הַרְבֵּה כֶּסֶף) שֶׁאֲנִי מַצְלִיחַ לְהַרְגִּיז אֶת הִלֵּל הַזָּקֵן!"',null],
 [42.2,33,48.3,30,'לְיַד הַדֶּלֶת','"מִי פֹּה הִלֵּל?! לָמָּה הָרָאשִׁים שֶׁל הַבַּבְלִים סְגַלְגַּלִּים?" (וְהִלֵּל רוֹחֵץ אֶת הָרֹאשׁ לִכְבוֹד שַׁבָּת!) – הָאִישׁ שׁוֹאֵל שְׁאֵלוֹת מַעֲלִיבוֹת בְּכַוָּנָה, כְּדֵי לְהַרְגִּיז; וְהִלֵּל עַצְמוֹ בָּא מִבָּבֶל!','"שְׁאֵלָה גְּדוֹלָה שָׁאַלְתָּ, בְּנִי! מִפְּנֵי שֶׁאֵין לָהֶם מְיַלְּדוֹת פִּקְּחוֹת."'],
 [19.8,31,27.5,26,'לְיַד הַחַלּוֹן','"מִי פֹּה הִלֵּל?! לָמָּה לַתַּרְמוֹדִים יֵשׁ עֵינַיִם קְטַנּוֹת?"','"מִפְּנֵי שֶׁהֵם גָּרִים בֵּין הַחוֹלוֹת."'],
 [23.4,60,35.6,60,'לְיַד הַשַּׁעַר','"מִי פֹּה הִלֵּל?! לָמָּה הָרַגְלַיִם שֶׁל הָאַפְרִיקָאִים רְחָבוֹת?"','"מִפְּנֵי שֶׁהֵם גָּרִים בֵּין בִּצּוֹת מַיִם."'],
 [69.2,60,80.9,60,'בֶּחָצֵר','"בִּגְלָלְךָ הִפְסַדְתִּי 400 זוּז!"','"עָדִיף שֶׁתַּפְסִיד 400 זוּז, וְעוֹד 400 זוּז – וְהִלֵּל לֹא יִכְעַס."']];
var FRUIT=[[46.5,63],[55,62],[44,71],[57.5,70],[51,57]];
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
    await g.say('עִקְבוּ אַחֲרֵי הָאִישׁ מִתַּחֲנָה 1 עַד 5. בְּכָל תַּחֲנָה בַּחֲרוּ מָה הִלֵּל עוֹנֶה – וְאַחַר כָּךְ הַשְׁקוּ אֶת עֵץ הַסַּבְלָנוּת: לְאַט, בְּלִי לְמַהֵר.','לַתַּחֲנָה הָרִאשׁוֹנָה');
    for(var i=0;i<S.length;i++){var s=S[i];
      await g.focus((s[0]+s[2])/2,s[1]+4,1.8);
      var num=g.tag(''+(i+1),s[0]-4,s[1]-10);
      var mh=g.el('div','w',heart('#e53935',(i+1)/5));mh.style.left=(s[0]+3)+'%';mh.style.top=(s[1]-9)+'%';mh.style.width='2.6%';g.world.appendChild(mh);
      var b=g.bubble(g.ic('feel:anger').replace('class="ic"','class="ic big"'),s[0],s[1]-12);
      await g.say('<b>תַּחֲנָה '+(i+1)+' – '+s[4]+':</b> '+s[5],'וּמָה הִלֵּל?');b.remove();
      if(s[6]){
        g.say('הָאִישׁ צוֹעֵק וְהַכַּעַס שֶׁלּוֹ הוֹלֵךְ וְגָדֵל. מָה עוֹנֶה הִלֵּל?');
        await g.choose(g.shuffle([{html:i===4?'"בְּנִי, לָמָּה אַתָּה כּוֹעֵס?"':'"בְּנִי, מָה אַתָּה צָרִיךְ?"'},{html:'"דַּי! תַּפְסִיק לְהַצִּיק לִי!"',ok:false,hint:'זֶה מָה שֶׁהָאִישׁ רוֹצֶה – שֶׁהִלֵּל יִכְעַס! מָה הָיָה עוֹנֶה הִלֵּל הַסַּבְלָנִי?'},
          {html:'סוֹגֵר אֶת הַדֶּלֶת בִּטְרִיקָה',ok:false,hint:'הִלֵּל לֹא מְאַבֵּד אֶת הַסַּבְלָנוּת. נַסּוּ שׁוּב.'}]));
        var hb=g.bubble(i===4?'בְּנִי, לָמָּה אַתָּה כּוֹעֵס?':'בְּנִי, מָה אַתָּה צָרִיךְ?',s[2],s[3]-13);g.sfx.chime();
        await g.say('הִלֵּל: '+s[6],'הַמְשֵׁךְ');hb.remove();
      } else {var bag=g.el('div','w peel','<div class="zs" style="font-size:calc(34px / var(--z,1))">'+g.ic('moneybag')+'</div>');bag.style.left=(s[0]+5)+'%';bag.style.top=(s[1]+4)+'%';g.world.appendChild(bag);g.sfx.sticker()}
      /* השקיה סבלנית */
      await g.focus(50.9,66,1.5);
      await water(g,i);
      var f=FRUIT[i],fr=g.el('div','w peel','<svg viewBox="0 0 40 40" width="100%"><circle cx="20" cy="22" r="15" fill="#ffc83d" stroke="#c98a00" stroke-width="2.5"/><path d="M20 7 Q24 2 29 4" stroke="#3f7f2a" stroke-width="3" fill="none"/><circle cx="14" cy="17" r="4" fill="#fff6c8"/></svg>');
      fr.style.left=f[0]+'%';fr.style.top=f[1]+'%';fr.style.width='3.4%';g.world.appendChild(fr);g.sfx.chime();g.toast('פְּרִי שֶׁל סַבְלָנוּת!');
      await g.wait(700);
    }
    await g.focus(75,55,1.4);
    g.bubble('סַבְלָנוּת וְרֹגַע שָׁוִים יוֹתֵר מִכָּל הוֹן שֶׁבָּעוֹלָם!',75,45);g.sfx.sticker();
    await g.say('הָאִישׁ הִפְסִיד – הִלֵּל לֹא כָּעַס אַף פַּעַם! אֲבָל זִכְרוּ: סַבְלָנוּת לֹא אוֹמֶרֶת לְהַסְכִּים שֶׁיִּפְגְּעוּ בָּנוּ. אִם מַמְשִׁיכִים לִפְגֹּעַ – מְסַפְּרִים לִמְבֻגָּר.','לְעֵץ הַסַּבְלָנוּת שֶׁלִּי');
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>עֵץ הַסַּבְלָנוּת שֶׁלִּי</h2><div class="body"><p>מָתַי הֱיִיתֶם סַבְלָנִיִּים הַשָּׁבוּעַ? כִּתְבוּ בְּתוֹךְ הַפְּרִי:</p>'+
      '<div style="display:grid;place-items:center;margin:.5em 0"><div style="width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#ffc83d 60%,#e0a100);display:grid;place-items:center;box-shadow:0 6px 0 #c98a00">'+
      '<textarea maxlength="80" style="width:150px;height:110px;background:transparent;border:0;font:inherit;font-size:1.05em;text-align:center;resize:none;color:#3d2f6b" placeholder="לְמָשָׁל: חִכִּיתִי בַּתּוֹר בְּלִי לִדְחֹף"></textarea></div></div></div>'+
      '<div class="btns"><button class="go" data-ok>תָּלִיתִי עַל הָעֵץ!</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<3){g.toast('כִּתְבוּ כַּמָּה מִלִּים');return}
        g.store.set(function(s){s.patience=(s.patience||[]).concat([{t:t,ts:Date.now()}])});g.sfx.chime();v.close();r()}});
    g.say('<span class="en">Be patient. I can wait.</span>','לַחֲתִימָה').then(function(){g.finish()});
  }
});
/* השקיה: לוחצים ומחזיקים 3 שניות ברצף. שחרור מוקדם – "סַבְלָנוּת..." */
function water(g,i){return new Promise(function(done){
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
