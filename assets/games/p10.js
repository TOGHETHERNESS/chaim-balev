/* כפולה 10 · המגדלור – מאירים בפנס על העננים המפחידים והם הופכים לאור של ביטחון */
(function(){
var CL=[[28,18,'"אֵין לִי סִכּוּי"','ה\' לִי לֹא אִירָא'],[48,18,'"אֲנִי לֹא אַצְלִיחַ"','הִנֵּה לֹא יָנוּם וְלֹא יִישָׁן שׁוֹמֵר יִשְׂרָאֵל'],
 [69,19,'"אֲנִי לֹא מְסֻגָּל/ת"','כִּי אַתָּה עִמָּדִי'],[29,38,'"מָה יִהְיֶה?"','תְּפִלָּה נוֹתֶנֶת לִי כֹּחַ'],
 [47,40,'"מִי יִהְיֶה חָבֵר שֶׁלִּי?"','מִימִינִי מִיכָאֵל וּמִשְּׂמֹאלִי גַּבְרִיאֵל'],[68,40,'"מָה אִם יִקְרֶה מַשֶּׁהוּ רַע?"','יִהְיֶה לִי עוֹד יוֹתֵר טוֹב']];
City.start({
  n:10, place:'הַמִּגְדַּלּוֹר', title:'הַמִּגְדַּלּוֹר: אוֹר שֶׁל בִּטָּחוֹן', pano:'pano10', ratio:2600/1531, start:[50,40,1],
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
    CL.forEach(function(c){c.el=g.tag(c[2],c[0],c[1]);c.el.style.background='rgba(40,50,90,.75)';c.el.style.boxShadow='none';c.el.style.fontFamily='Tamlil'});
    await g.say('עֲנָנִים שְׁחֹרִים שֶׁל מַחְשָׁבוֹת מַפְחִידוֹת מְכַסִּים אֶת הַשָּׁמַיִם. הַדְלִיקוּ אֶת הַפָּנָס וְהַחֲזִיקוּ אֶת הָאוֹר עַל כָּל עָנָן – עַד שֶׁהוּא מִתְבַּהֵר.','מַדְלִיקִים אֶת הַפָּנָס '+g.ic('flashlight'));
    g.hush();
    var narrow=innerWidth<innerHeight*1.2;
    function goNext(){var c=CL.filter(function(x){return !x.lit})[0];if(c&&narrow)g.focus(c[0],c[1]+6,1)}
    var dark=g.el('div','tool-layer');dark.setAttribute('data-nodrag','');dark.style.zIndex=14;dark.style.background='rgba(2,6,30,.62)';document.body.appendChild(dark);
    var pos={x:innerWidth/2,y:innerHeight*.35},left=CL.length,hold={},R=Math.min(innerWidth,innerHeight)*.17;
    function draw(){var m='radial-gradient(circle '+R+'px at '+pos.x+'px '+pos.y+'px,transparent 60%,#000 100%)';dark.style.webkitMaskImage=dark.style.maskImage=m}
    draw();
    var lastEdge=0;function edge(x,y){var now=Date.now();if(now-lastEdge<600)return;var c=g.camera.toWorld(innerWidth/2,innerHeight/2),m=56,dx=0,dy=0;
      if(x<m)dx=-12;if(x>innerWidth-m)dx=12;if(y<m)dy=-8;if(y>innerHeight-m)dy=8;if(dx||dy){lastEdge=now;g.focus(c.x+dx,c.y+dy,1)}}
    function mv(e){pos={x:e.clientX,y:e.clientY};draw();edge(pos.x,pos.y)}
    goNext();
    dark.addEventListener('pointermove',mv);dark.addEventListener('pointerdown',function(e){dark.setPointerCapture(e.pointerId);mv(e)});
    await new Promise(function(done){
      (function loop(){var w=g.camera.toWorld(pos.x,pos.y);
        CL.forEach(function(c,i){if(c.lit)return;var d=Math.hypot(w.x-c[0],(w.y-c[1])*.8);
          if(d<7){hold[i]=(hold[i]||0)+1;c.el.style.opacity=1-hold[i]/90;if(hold[i]%15===0)g.sfx.tick();
            if(hold[i]>=70){c.lit=1;c.el.remove();g.sfx.chime();var p=g.camera.toScreen(c[0],c[1]);g.sparks(p.x,p.y,16);
              var glow=g.el('div','w cl-glow');glow.style.left=c[0]+'%';glow.style.top=c[1]+'%';g.world.appendChild(glow);
              var t=g.tag(c[3],c[0],c[1]);t.style.background='#ffd84d';t.style.color='#3d2f6b';t.style.boxShadow='0 0 1em .4em rgba(255,220,80,.8)';t.style.whiteSpace='normal';t.style.maxWidth='14em';t.style.textAlign='center';
              if(--left===0)done();else{g.toast(['אוֹר!','הִתְבַּהֵר!','אֹמֶץ!'][left%3]);setTimeout(goNext,900)}}}
          else hold[i]=Math.max(0,(hold[i]||0)-1)});
        if(left>0)requestAnimationFrame(loop)})();
      var hintT=setTimeout(function(){if(left===CL.length)g.toast('הַחֲזִיקוּ אֶת הָאוֹר עַל עָנָן')},8000);
    });
    dark.style.transition='opacity 1.2s';dark.style.opacity=0;setTimeout(function(){dark.remove()},1300);
    await g.say('כָּל הָעֲנָנִים הִתְבַּהֲרוּ, וְהַשָּׁמַיִם מְלֵאִים אוֹר! וְהַסְּפִינָה הַקְּטַנָּה? אוֹר הַמִּגְדַּלּוֹר מוֹבִיל אוֹתָהּ בְּבִטָּחוֹן לַנָּמָל.','מָה נוֹתֵן לִי כֹּחַ?');
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>הָאוֹר שֶׁלִּי</h2><div class="body"><p>מָה מַזְכִּיר לִי שֶׁה\' אִתִּי תָּמִיד?</p>'+
      '<textarea maxlength="80" style="width:100%;height:80px;border-radius:10px;border:2px dashed #3d2f6b;background:rgba(255,236,150,.35);font:inherit;padding:.4em" placeholder="לְמָשָׁל: כְּשֶׁאֲנִי אוֹמֵר/ת שְׁמַע יִשְׂרָאֵל"></textarea>'+
      '<p class="en" style="text-align:left;color:#b8326b">I feel brave. I am not alone.</p></div><div class="btns"><button class="go" data-ok>'+g.ic('sparkle')+' מֵאִיר!</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<2){g.toast('כִּתְבוּ כַּמָּה מִלִּים');return}g.store.set(function(s){s.light=t});g.sfx.chime();v.close();r()}});
    g.finish();
  }
});
var css=document.createElement('style');css.textContent='.cl-glow{width:16%;height:16%;border-radius:50%;background:radial-gradient(circle,rgba(255,236,140,.9),rgba(255,214,80,.45) 45%,rgba(255,214,80,0) 70%);pointer-events:none;animation:pop2 .8s both}';
document.head.appendChild(css);
})();
