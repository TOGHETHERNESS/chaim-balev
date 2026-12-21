/* כפולה 10 · המגדלור – מאירים בפנס על העננים המפחידים והם הופכים לאור של ביטחון */
(function(){
var CL=[ // [x,y, מחשבה מפחידה, ענן האור שעונה לה, מספר ענן-מדבקה]
 [28,18,'"נִשְׁאַרְתִּי לְבַד בַּבַּיִת – אֲנִי מְפַחֵד/ת"','ה\' לִי לֹא אִירָא',1],[48,18,'"חֹשֶׁךְ בַּחֶדֶר – מִי יִשְׁמֹר עָלַי?"','הִנֵּה לֹא יָנוּם וְלֹא יִישָׁן שׁוֹמֵר יִשְׂרָאֵל',3],
 [69,19,'"עָבַרְנוּ דִּירָה – אֲנִי לְבַד"','כִּי אַתָּה עִמָּדִי',6],[29,38,'"מָחָר מִבְחָן קָשֶׁה – אֵין לִי כֹּחַ"','תְּפִלָּה נוֹתֶנֶת לִי כֹּחַ',2],
 [47,40,'"בַּטִּיּוּל בַּלַּיְלָה – מִי יָגֵן עָלַי?"','מִימִינִי מִיכָאֵל וּמִשְּׂמֹאלִי גַּבְרִיאֵל',4],[68,40,'"סַבָּא חוֹלֶה – מָה אִם יִקְרֶה מַשֶּׁהוּ רַע?"','רוֹפֵא חוֹלִים – מִתְפַּלְּלִים עֲבוּרוֹ וּמְשַׁתְּפִים אֶת אַבָּא וְאִמָּא',5]];
City.start({
  n:10, place:'הַמִּגְדַּלּוֹר', title:'הַמִּגְדַּלּוֹר: אוֹר שֶׁל בִּטָּחוֹן', pano:'pano10-lite', ratio:2600/1531, start:[50,40,1],
  hand:{img:'hand10-v2',w:'28vw',maxw:'250px',side:'right',off:'1.5vw',move:'lift',fx:'beam',tip:[0.4,0.1],origin:'60% 100%'},
  mine:'לִזְכֹּר שֶׁה\' אִתִּי וְלָלֶכֶת בְּבִטָּחוֹן.',
  intro:'בַּלַּיְלָה הַיָּם חָשׁוּךְ, אֲבָל הַמִּגְדַּלּוֹר מֵאִיר אֶת הַדֶּרֶךְ. גַּם לָנוּ יֵשׁ אוֹר: ה\' אִתָּנוּ תָּמִיד וְשׁוֹמֵר עָלֵינוּ. אַתֶּם שׁוֹמְרֵי הַמִּגְדַּלּוֹר – וְהַפָּנָס בַּיָּדַיִם שֶׁלָּכֶם.',
  why:['לָמָּה מִגְדַּלּוֹר?','הַמִּגְדַּלּוֹר לֹא עוֹצֵר אֶת הַגַּלִּים, אֲבָל אוֹרוֹ מַרְאֶה לַסְּפִינוֹת אֶת הַדֶּרֶךְ. כָּךְ גַּם הַבִּטָּחוֹן בַּה\': הוּא מֵאִיר לָנוּ אֶת הַדֶּרֶךְ.'],
  quote:['ה\' לִי לֹא אִירָא, מַה יַּעֲשֶׂה לִי אָדָם','סֵפֶר תְּהִלִּים'],
  ours:'כְּשֶׁיּוֹדְעִים שֶׁה\' אִתָּנוּ, אֶפְשָׁר לִהְיוֹת אַמִּיצִים.',
  english:[['I feel brave.','אֲנִי מַרְגִּישׁ/ה אֹמֶץ.'],['I am not alone.','אֲנִי לֹא לְבַד.']],
  declaration:'אֶזְכֹּר שֶׁה\' אִתִּי תָּמִיד, וְאֵלֵךְ בְּבִטָּחוֹן וּבְאֹמֶץ.',
  nitz:[62,73,1.6],
  game: async function(g){
    /* סערת המחשבות: מתאימים לכל ענן-פחד את ענן-האור (מהמדבקות) שעונה לו – נגד השעון */
    var narrow=innerWidth<innerHeight*1.2,TIME=75;
    /* טלפון צר: הכותרת הארוכה עולה על הסמל ועל העננים – מקטינים אותה מיד */
    if(innerWidth<420){var tt=document.querySelector('.cb-title');if(tt)tt.classList.add('mini')}
    var stg=typeof g.resume==='number'?g.resume:0;
    /* ענן-פחד שנבלע מתחת לכפתורי המסך (צר: "לָמָּה?", צליל, כותרת) – מתעמעם עד שהמצלמה מגיעה אליו; הענן הנבחר תמיד גלוי */
    var CHR='.cb-title,.cb-why,.cb-mute,.cb-eng,.cb-home,.stormhud,.goldtray';
    var tuck=setInterval(function(){var cs=[].slice.call(document.querySelectorAll(CHR)).filter(function(c){var st=getComputedStyle(c);return c.getClientRects().length&&+st.opacity>.05}).map(function(c){return c.getBoundingClientRect()});
      CL.forEach(function(c){if(!c.el)return;var r=c.el.getBoundingClientRect(),u=false;if(!(c.el.classList.contains('sel')&&c.el.dataset.ready))for(var i=0;i<cs.length;i++){var q=cs[i];if(r.left<q.right-2&&q.left<r.right-2&&r.top<q.bottom-2&&q.top<r.bottom-2){u=true;break}}c.el.classList.toggle('cb-tuck',u)})},120);
    CL.forEach(function(c,i){var d=g.put('<img src="'+g.A('city/p10/storm.webp')+'" alt=""><b>'+c[2]+'</b>',c[0],c[1],narrow?17:15);d.classList.add('stormc');d.setAttribute('role','button');d.dataset.i=i;c.el=d;
      d.onclick=function(){if(c.lit)return;sel(i)}});
    if(stg<1){
    await g.say('סְעָרָה מֵעַל הַמִּגְדַּלּוֹר! עַל כָּל עָנָן שָׁחֹר כְּתוּבָה מַחְשָׁבָה מַפְחִידָה. לְמַטָּה יֵשׁ 6 עַנְנֵי אוֹר. <b>מִצְאוּ לְכָל עָנָן שָׁחֹר אֶת עֲנַן הָאוֹר שֶׁעוֹנֶה לוֹ</b> – לִפְנֵי שֶׁהַזְּמַן נִגְמָר!','מַתְחִילִים '+g.ic('flashlight'));
    g.hush();document.body.classList.add('p10tray');var t0t=document.querySelector('.cb-title');if(t0t)t0t.classList.add('mini');
    var tray=g.el('div','goldtray');tray.setAttribute('data-nodrag','');document.body.appendChild(tray);
    g.shuffle(CL.map(function(c,i){return i})).forEach(function(i){var b=g.el('button','gc','<img src="'+g.A('city/p10/gold'+CL[i][4]+'.webp')+'" alt="'+CL[i][3]+'">');b.dataset.i=i;b.onclick=function(){pick(i,b)};tray.appendChild(b)});
    var hud=g.el('div','stormhud p10hud','<span class="tm"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18"/><circle class="r" cx="22" cy="22" r="18"/></svg><b>'+TIME+'</b></span><span class="ct">0/6 '+g.ic('sparkle')+'</span>');document.body.appendChild(hud);
    var flash=g.el('div','lightning');document.body.appendChild(flash);
    var cur=-1,left=CL.length,t0=Date.now(),over=false,wrong=0;
    function sel(i){cur=i;CL.forEach(function(c,k){c.el.classList.toggle('sel',k===i);delete c.el.dataset.ready});g.sfx.tick();
      /* הענן הנבחר נשאר מעומעם אם הוא מתחת לכפתורים – עד שהמצלמה מסיימת להגיע אליו */
      if(narrow)g.focus(CL[i][0],CL[i][1]+8,1).then(function(){if(cur===i)CL[i].el.dataset.ready=1});else CL[i].el.dataset.ready=1}
    function nextOpen(){for(var k=0;k<CL.length;k++)if(!CL[k].lit)return k;return -1}
    sel(nextOpen());
    function pick(i,b){if(b.disabled)return;if(cur<0){g.toast('בַּחֲרוּ קֹדֶם עָנָן שָׁחֹר');return}
      if(i!==cur){wrong++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');g.sfx.soft();g.toast(wrong%3===0?'קִרְאוּ שׁוּב: "'+CL[cur][2].replace(/"/g,'')+'" – אֵיזֶה עֲנַן אוֹר עוֹנֶה עַל זֶה?':'לֹא הֶעָנָן הַזֶּה – נַסּוּ אַחֵר');return}
      var c=CL[cur];c.lit=1;b.disabled=true;b.classList.add('used');c.el.classList.remove('sel');c.el.classList.add('gone');
      var gw=g.put('<img src="'+g.A('city/p10/gold'+c[4]+'.webp')+'" alt="'+c[3]+'">',c[0],c[1],narrow?22:17);gw.classList.add('goldw');
      var p=g.camera.toScreen(c[0],c[1]);g.sparks(p.x,p.y,18);g.sfx.chime();left--;hud.querySelector('.ct').innerHTML=(6-left)+'/6 '+g.ic('sparkle');
      if(left===0){finish();return}g.toast(['אוֹר!','הִתְבַּהֵר!','אֹמֶץ!'][left%3]);setTimeout(function(){sel(nextOpen())},500)}
    var R;var doneP=new Promise(function(r){R=r});
    var tick=setInterval(function(){var s=Math.max(0,TIME-(Date.now()-t0)/1000);hud.querySelector('b').textContent=Math.ceil(s);
      hud.querySelector('.r').style.strokeDashoffset=113*(1-s/TIME);hud.classList.toggle('low',s<15);
      if(s<=0&&!over){over=true;g.toast('הַזְּמַן נִגְמַר – אֲבָל הָאוֹר לֹא מְוַתֵּר! נַמְשִׁיךְ בְּלִי שָׁעוֹן');hud.classList.add('out')}},250);
    var lt=setInterval(function(){if(left<=0)return;flash.classList.remove('go');void flash.offsetWidth;flash.classList.add('go');if(Math.random()<.5)g.sfx.soft()},5200);
    function finish(){clearInterval(tick);clearInterval(lt);var sec=Math.round((Date.now()-t0)/1000);R(sec)}
    var sec=await doneP;tray.remove();hud.remove();flash.remove();document.body.classList.remove('p10tray');
    g.mark(1)}else{CL.forEach(function(c){c.lit=1;if(c.el)c.el.classList.add('gone');var gw=g.put('<img src="'+g.A('city/p10/gold'+c[4]+'.webp')+'" alt="'+c[3]+'">',c[0],c[1],narrow?22:17);gw.classList.add('goldw')});over=true;}
    clearInterval(tuck);CL.forEach(function(c){if(c.el)c.el.classList.remove('cb-tuck')});
    await g.focus(50,30,1);
    await g.say('<b>וְעוֹד דָּבָר חָשׁוּב:</b> בִּטָּחוֹן בַּה\' הוֹלֵךְ יַחַד עִם מַעֲשִׂים. מִי שֶׁמְּפַחֵד מִיֶּלֶד שֶׁמַּפְחִיד אוֹתוֹ – בּוֹטֵחַ בַּה\' <b>וְגַם</b> מְסַפֵּר לִמְבֻגָּר.','הַמְשֵׁךְ');
    await g.say('כָּל הָעֲנָנִים הִתְבַּהֲרוּ'+(over?'':' – תּוֹךְ '+sec+' שְׁנִיּוֹת!')+' וְהַסְּפִינָה הַקְּטַנָּה? אוֹר הַמִּגְדַּלּוֹר מוֹבִיל אוֹתָהּ בְּבִטָּחוֹן לַנָּמָל.','מָה נוֹתֵן לִי כֹּחַ?');
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>הָאוֹר שֶׁלִּי</h2><div class="body"><p>מָה מַזְכִּיר לִי שֶׁה\' אִתִּי תָּמִיד?</p>'+
      '<textarea maxlength="80" style="width:100%;height:80px;border-radius:10px;border:2px dashed #3d2f6b;background:rgba(255,236,150,.35);font:inherit;padding:.4em" placeholder="לְמָשָׁל: כְּשֶׁאֲנִי אוֹמֵר/ת שְׁמַע יִשְׂרָאֵל"></textarea>'+
      '<p class="en" style="text-align:left;color:#b8326b">I feel brave. I am not alone.</p></div><div class="btns"><button class="go" data-ok>'+g.ic('sparkle')+' מֵאִיר!</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<2){g.toast('כִּתְבוּ כַּמָּה מִלִּים');return}g.store.set(function(s){s.light=t});g.sfx.chime();v.close();r()}});
    g.finish();
  }
});
var css=document.createElement('style');css.textContent=
 /* בזמן מגש עננֵי האור: הסרט, כפתור האנגלית וניצוצי המתחבאת מפנים מקום מיד (בלי מעבר איטי) */
 '.world .cb-tuck{transition:none!important}'+
 'body.p10tray .cb-ribbon,body.p10tray .cb-eng,body.p10tray .nz-hide{opacity:0!important;pointer-events:none!important;transition:none!important}'+
 /* טלפון לרוחב: השעון עובר לצד ימין מתחת לכותרת – לא על העננים שבמרכז השמיים */
 '@media (orientation:landscape) and (max-height:520px){.stormhud.p10hud{top:calc(env(safe-area-inset-top) + 58px);left:auto;right:8px;transform:none;flex-direction:column;gap:2px;padding:4px;border-radius:26px}}'+
 '.cl-glow{width:16%;height:16%;border-radius:50%;background:radial-gradient(circle,rgba(255,236,140,.9),rgba(255,214,80,.45) 45%,rgba(255,214,80,0) 70%);pointer-events:none;animation:pop2 .8s both}';
document.head.appendChild(css);
})();
