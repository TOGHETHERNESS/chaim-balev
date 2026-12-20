/* כפולה 12 · כיכר המסדר – טקס הדרגות: מפקדים על הרגשות, ומקבלים תעודה */
(function(){
var F=[[25,79,'פַּחַד'],[30,72,'אֹמֶץ'],[33.5,66,'עֶצֶב'],[36.5,61,'כַּעַס'],[39.5,56,'דְּאָגָה'],[73,57,'קִנְאָה'],[75.5,63,'רֹגַע'],[80,68,'תִּקְוָה'],[83,74,'שִׂמְחָה']];
var s0=document.createElement('script');s0.src='assets/core/cert.js';document.head.appendChild(s0);
City.start({
  n:12, place:'כִּכַּר הַמִּסְדָּר', title:'מִסְדַּר הַנִּצָּחוֹן', pano:'pano12', ratio:2600/1523, start:[55,50,1],
  hand:{img:'hand12-v2',w:'24vw',maxw:'220px',side:'right',off:'1.5vw',move:'raise',fx:'glow',tip:[0.55,0.6],origin:'50% 100%'},
  mine:'לִהְיוֹת הַמְּפַקֵּד/ת שֶׁל הַלֵּב שֶׁלִּי.',
  intro:'חַיָּלֵי הָאוֹר, כָּל הַכָּבוֹד! עֲבַרְתֶּם בְּכָל הָעִיר וְהִכַּרְתֶּם אֶת כָּל הָרְגָשׁוֹת. עַכְשָׁיו כֻּלָּם מִתְאַסְּפִים לְטֶקֶס הַדַּרְגּוֹת. הָרְגָשׁוֹת עֲדַיִן גָּרִים בָּעִיר – וּמֵהַיּוֹם יֵשׁ לָהֶם מְפַקֵּד צָעִיר: אַתֶּם!',
  why:['לָמָּה כִּכָּר?','בַּכִּכָּר נִפְגָּשִׁים כָּל תּוֹשָׁבֵי הָעִיר. בַּמִּסְדָּר כָּל הָרְגָשׁוֹת עוֹמְדִים בְּשׁוּרָה – וְאַתֶּם הַמְּפַקְּדִים.'],
  quote:['אֵיזֶהוּ גִּבּוֹר? הַכּוֹבֵשׁ אֶת יִצְרוֹ','מַסֶּכֶת אָבוֹת'],
  ours:'גִּבּוֹר אֲמִתִּי הוּא מִי שֶׁמְּפַקֵּד עַל הָרְגָשׁוֹת וְעַל הָרְצוֹנוֹת שֶׁלּוֹ. כָּל אֶחָד מֵאִתָּנוּ הוּא הַמְּפַקֵּד שֶׁל עַצְמוֹ.',
  english:[['Well done, Soldiers of Light!','כָּל הַכָּבוֹד, חַיָּלֵי הָאוֹר!'],['It\'s in my hands!','זֶה בַּיָּדַיִם שֶׁלִּי!']],
  declaration:'אֲנִי הַמְּפַקֵּד/ת שֶׁל הַלֵּב שֶׁלִּי, וְאַמְשִׁיךְ לְהוֹבִיל אוֹתוֹ לְטוֹב.',
  nitz:[76.5,10,2],
  game: async function(g){
    await g.say('הָרְגָשׁוֹת עוֹמְדִים בְּשׁוּרוֹת וּמְחַכִּים לַמְּפַקֵּד/ת. אֲנִי אֶקְרָא בְּשֵׁם – וְאַתֶּם תַּקִּישׁוּ עַל הָרֶגֶשׁ הַנָּכוֹן, כְּדֵי שֶׁיִּתְיַצֵּב!','הַמִּסְדָּר מַתְחִיל! '+g.ic('drum'));
    var order=g.shuffle(F);
    for(var i=0;i<order.length;i++){var f=order[i];
      await g.focus(f[0]<55?32:78,66,1.5);
      await new Promise(function(res){g.say('<b style="font-family:Oliver;font-size:1.3em;color:#e2357b">'+f[2]+', הִתְיַצֵּב!</b> <small>('+(i+1)+'/'+order.length+')</small>');
        var hs=F.filter(function(x){return !x.ok}).map(function(x){return g.hot(x[0],x[1],2.8,function(e,h){
          if(x===f){x.ok=1;hs.forEach(function(k){k.remove()});res()}else{g.sfx.soft();g.toast('זֶה '+x[2])}},true)})});
      g.sfx.stamp();g.tag(f[2]+' '+g.ic('hand'),f[0],f[1]+8,'pink');var p=g.camera.toScreen(f[0],f[1]);g.sparks(p.x,p.y,10);
    }
    g.toast('כָּל הָרְגָשׁוֹת מַצְדִּיעִים!');g.sfx.chime();
    await g.focus(56,30,1.5);
    await g.say('וְעַכְשָׁיו – חַיַּל הָאוֹר וְחַיֶּלֶת הָאוֹר מַצְדִּיעִים לָכֶם לְיַד דּוּכַן הַנְּאוּם. הִגִּיעַ הַזְּמַן לִתְעוּדָה!','לַתְּעוּדָה '+g.ic('medal'));
    g.hush();
    var st=g.store.get();
    await new Promise(function(r){var v=g.scroll('<h2>לִפְנֵי הַתְּעוּדָה</h2><div class="body">'+
      '<p>שֵׁם הַמְּפַקֵּד/ת:</p><input class="nm" maxlength="24" value="'+(st.name||'').replace(/[&"<>]/g,function(c){return {'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]})+'" style="width:100%;font:inherit;font-size:1.2em;border:0;border-bottom:2px dashed #3d2f6b;background:rgba(255,255,255,.45)">'+
      '<p>כִּתָּה:</p><input class="cl" maxlength="8" value="'+(st.cls||'').replace(/[&"<>]/g,function(c){return {'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]})+'" style="width:40%;font:inherit;border:0;border-bottom:2px dashed #3d2f6b;background:rgba(255,255,255,.45)">'+
      '<p>הַמָּקוֹם בָּעִיר שֶׁהֲכִי אָהַבְתִּי:</p><select class="pl" style="width:100%;font:inherit">'+City.places.map(function(p){return '<option>'+p+'</option>'}).join('')+'</select>'+
      '<p>הָרֶגֶשׁ שֶׁאֲנִי הֲכִי רוֹצֶה לְהַנְהִיג:</p><input class="fe" maxlength="20" style="width:100%;font:inherit;border:0;border-bottom:2px dashed #3d2f6b;background:rgba(255,255,255,.45)"></div>'+
      '<div class="btns"><button class="go" data-ok>לַטֶּקֶס!</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var nm=v.querySelector('.nm').value.trim();if(!nm){g.toast('כִּתְבוּ אֶת שִׁמְכֶם');return}
        g.store.set(function(s){s.name=nm;s.cls=v.querySelector('.cl').value.trim();s.fav=v.querySelector('.pl').value;s.lead=v.querySelector('.fe').value.trim()});v.close();r()}});
    /* מסמנים את המקום הזה כחתום כבר עכשיו? לא – חותמים בסוף. מציגים תעודה עם דרגה וחותמת */
    await new Promise(function(r){var v=g.scroll('<h2>טֶקֶס הַדַּרְגּוֹת</h2><div class="body"><canvas class="ct" style="width:100%;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,.25)"></canvas>'+
      '<div style="display:flex;gap:10px;justify-content:center;margin-top:.6em;flex-wrap:wrap"><button class="stk rk"><img src="images/rank-gold.webp" style="width:56px;display:block;margin:auto">הַדַּרְגָּה</button>'+
      '<button class="stk sp"><span style="font-size:2em;color:#c0392b">◉</span><br>הַחוֹתֶמֶת</button></div></div>'+
      '<div class="btns"><button class="go dl" style="display:none">'+g.ic('down')+' הוֹרָדַת הַתְּעוּדָה</button><button class="go pink nx" style="display:none">לַחֲתִימָה</button></div>',{noclose:true});
      var cv=v.querySelector('.ct');function rd(){return window.drawCertificate?window.drawCertificate(cv):Promise.resolve()}
      (function w(){window.drawCertificate?rd():setTimeout(w,100)})();
      function chk(){var s=g.store.get();if(s.rank&&s.stamp){v.querySelector('.dl').style.display='';v.querySelector('.nx').style.display=''}}
      v.querySelector('.rk').onclick=function(e){g.store.set(function(s){s.rank=1});g.sfx.sticker();e.currentTarget.classList.add('ok');rd().then(chk)};
      v.querySelector('.sp').onclick=function(e){g.store.set(function(s){s.stamp=1});g.sfx.stamp();e.currentTarget.classList.add('ok');rd().then(chk)};
      v.querySelector('.dl').onclick=function(){City.saveImage(cv.toDataURL('image/png'),'תעודת-מפקד-עיר-הלב.png')};
      v.querySelector('.nx').onclick=function(){v.close();r()};chk()});
    await g.say('<span class="en">Well done, Soldiers of Light! It\'s in my hands!</span><br>חִתְמוּ עַל הַמְּגִלָּה – וְהַתְּעוּדָה תִּתְעַדְכֵּן גַּם בְּחֶדֶר הַמְּפַקֵּד.','לַחֲתִימָה');
    g.finish();
  }
});
})();
