/* כפולה 4 · הגלגל הענק – גלגל הפתרונות: בוחרים דרך שמרגיעה ומתנסים בה */
(function(){
var C=[ // [שם, תיאור, x, y, פעילות]
 ['בְּמִלִּים','מְסַפְּרִים מָה מַרְגִּישִׁים',45,17,'words'],['בְּמִסְפָּרִים','סוֹפְרִים לְאַט עַד 10',30,23,'count'],['בְּצִיּוּר','מְצַיְּרִים אֶת הָרֶגֶשׁ',57,24,'draw'],
 ['בִּתְנוּעָה','קוֹפְצִים וּמוֹתְחִים אֶת הַגּוּף',63,45,'move'],['בְּמוּזִיקָה','מְזַמְזְמִים שִׁיר',26,45,'music'],['בַּטֶּבַע','מִסְתַּכְּלִים עַל הַשָּׁמַיִם וְהָעֵצִים',29,66,'nature'],
 ['בְּפִנָּה שְׁקֵטָה','נוֹשְׁמִים עָמֹק בְּפִנָּה שְׁקֵטָה',44,70,'breath'],['עִם חָבֵר/ה','מְדַבְּרִים עִם חָבֵר/ה',59,68,'friend']];
City.start({
  n:4, place:'הַגַּלְגַּל הָעֲנָק', title:'גַּלְגַּל הַפִּתְרוֹנוֹת', pano:'pano04', ratio:2600/1353, start:[45,45,1],
  hand:{img:'hand04-v2',w:'34vw',maxw:'300px',side:'right',off:'1.5vw',move:'pull',fx:'pulse',tip:[0.3,0.25],origin:'75% 100%'},
  mine:'לִבְחֹר אֶת הַדֶּרֶךְ שֶׁמַּרְגִּיעָה אוֹתִי.',
  intro:'בְּאֶמְצַע הָעִיר עוֹמֵד גַּלְגַּל עֲנָק – גַּלְגַּל הַפִּתְרוֹנוֹת! כְּשֶׁמַּשֶּׁהוּ מַרְגִּיז אֶתְכֶם, עוֹלִים עָלָיו, בּוֹחֲרִים פִּתְרוֹן וְיוֹרְדִים רְגוּעִים יוֹתֵר. אַתֶּם מַפְעִילֵי הַגַּלְגַּל!',
  why:['לָמָּה גַּלְגַּל עֲנָק?','הַגַּלְגַּל תָּמִיד מִסְתּוֹבֵב – גַּם רֶגֶשׁ קָשֶׁה לֹא נִשְׁאָר לְתָמִיד. בַּגַּלְגַּל 8 תָּאִים, וּבְכָל תָּא דֶּרֶךְ אַחֶרֶת לְהֵרָגַע. לְכָל אֶחָד יֵשׁ דֶּרֶךְ מִשֶּׁלּוֹ!'],
  quote:['הַמֹּחַ שַׁלִּיט עַל הַלֵּב','סֵפֶר הַתַּנְיָא'],
  ours:'הַמַּחְשָׁבָה שֶׁלִּי יְכוֹלָה לְהַנְהִיג אֶת הָרְגָשׁוֹת שֶׁלִּי.',
  english:[['Take a deep breath.','נִשְׁמוּ עָמֹק.'],['I feel calm now.','עַכְשָׁיו אֲנִי מַרְגִּישׁ/ה רֹגַע.']],
  declaration:'כְּשֶׁאֶתְרַגֵּז, אֶעֱצֹר וְאֶבְחַר דֶּרֶךְ שֶׁמַּרְגִּיעָה אוֹתִי – וְאֶזְכֹּר שֶׁגַּם רֶגֶשׁ קָשֶׁה עוֹבֵר.',
  nitz:[25,85,2.4],
  game: async function(g){
    await g.say('מַשֶּׁהוּ הִרְגִּיז אֶתְכֶם? מוֹשְׁכִים בַּמָּנוֹף – וְהַגַּלְגַּל בּוֹחֵר תָּא. בְּכָל תָּא מִתְנַסִּים בְּדֶרֶךְ אַחֶרֶת לְהֵרָגַע. נְנַסֶּה לְפָחוֹת 3 תָּאִים!');
    var done=[],ring=g.el('div','hot ring');ring.style.width=ring.style.height='12em';ring.style.pointerEvents='none';ring.style.display='none';g.world.appendChild(ring);
    while(true){
      var label=done.length<3?'מוֹשְׁכִים בַּמָּנוֹף! '+g.ic('wheel'):'עוֹד סִבּוּב '+g.ic('wheel');
      var opts=[{html:label,v:'spin'}];if(done.length>=3)opts.push({html:'סִיַּמְתִּי לְהִתְנַסּוֹת',v:'end'});
      g.say(done.length?'נִסִּיתֶם '+done.length+' דְּרָכִים. '+(done.length<3?'עוֹד סִבּוּב?':'רוֹצִים לְהַמְשִׁיךְ אוֹ לְסַיֵּם?'):'הַמָּנוֹף בַּיָּדַיִם שֶׁלָּכֶם.');
      var o=await g.choose(opts);if(o.v==='end')break;
      g.hush();var left=C.filter(function(c){return done.indexOf(c)<0});if(!left.length)left=C;
      var target=left[Math.random()*left.length|0],steps=16+C.indexOf(target)+ (Math.random()*8|0)*0,idx=0,delay=60;
      ring.style.display='';
      var total=24+((C.indexOf(target)-0+8)%8);
      for(var k=0;k<=total;k++){var c=C[k%8];ring.style.left=c[2]+'%';ring.style.top=c[3]+'%';g.sfx.tick();await g.wait(delay);delay*=1.06}
      target=C[total%8];g.sfx.chime();
      await g.focus(target[2],target[3],1.6);
      await g.say('הַגַּלְגַּל עָצַר: <b style="color:#e2357b">'+target[0]+'</b> – '+target[1]+'!','נְנַסֶּה');
      g.hush();await ACT[target[4]](g);
      if(done.indexOf(target)<0){done.push(target);g.tag('✓ '+target[0],target[2],target[3]+10,'pink')}
      ring.style.display='none';g.toast('יוֹרְדִים רְגוּעִים יוֹתֵר');await g.focus(45,45,1);
    }
    var fav=await (function(){g.say('אֵיזוֹ דֶּרֶךְ הֲכִי מַרְגִּיעָה אֶתְכֶם? זוֹ "הַדֶּרֶךְ שֶׁלִּי לְהֵרָגַע".');
      return g.choose(done.map(function(c){return {html:c[0],c:c}}))})();
    g.store.set(function(s){s.calm=fav.c[0]});
    await g.say('הַדֶּרֶךְ שֶׁלִּי לְהֵרָגַע: <b>'+fav.c[0]+'</b> – '+fav.c[1]+'. <span class="en">Take a deep breath. I feel calm now.</span>','לַחֲתִימָה');
    g.finish();
  }
});
/* ---------- הפעילויות בתאים ---------- */
function panel(g,title,body,ok){return g.scroll('<h2>'+title+'</h2><div class="body">'+body+'</div><div class="btns">'+(ok?'<button class="go" data-ok disabled style="opacity:.45">'+ok+'</button>':'')+'</div>',{noclose:true})}
function enable(v){var b=v.querySelector('[data-ok]');b.disabled=false;b.style.opacity=1;return new Promise(function(r){b.onclick=function(){v.close();r()}})}
var ACT={
 words:function(g){var v=panel(g,'בְּמִלִּים','<p>עִזְרוּ לְחַיַּל הָאוֹר לְהַשְׁלִים אֶת הַמִּשְׁפָּט שֶׁלּוֹ:</p><p style="font-size:1.3em;margin:.4em 0">"אֲנִי מַרְגִּישׁ/ה <b class="w1">___</b> כִּי <b class="w2">___</b>"</p><div class="a" style="display:flex;flex-wrap:wrap;gap:10px"></div>','זֶה הַמִּשְׁפָּט!');
   var s=0;['כַּעַס','עֶצֶב','תִּסְכּוּל','פַּחַד'].forEach(function(t){var b=g.el('button','stk',t);b.onclick=function(){v.querySelector('.w1').textContent=t;g.sfx.ok();step()};v.querySelector('.a').appendChild(b)});
   function step(){var a=v.querySelector('.a');a.innerHTML='';['מִישֶׁהוּ לָקַח לִי','לֹא הִצְלַחְתִּי','לֹא שִׁתְּפוּ אוֹתִי','זֶה קָשֶׁה לִי'].forEach(function(t){var b=g.el('button','stk',t);b.onclick=function(){v.querySelector('.w2').textContent=t;g.sfx.chime();enable(v).then(R)};a.appendChild(b)})}
   var R;return new Promise(function(r){R=r})},
 count:function(g){var v=panel(g,'בְּמִסְפָּרִים','<p>סוֹפְרִים לְאַט עַד 10. הַקִּישׁוּ עַל כָּל מִסְפָּר כְּשֶׁהוּא נִדְלָק – לֹא לְמַהֵר!</p><div class="nums" style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;direction:ltr;margin-top:.5em"></div>','סָפַרְתִּי עַד 10');
   var R,p=new Promise(function(r){R=r}),cur=1,nums=v.querySelector('.nums');
   for(var i=1;i<=10;i++){var b=g.el('button','stk',''+i);b.dataset.n=i;b.style.opacity=.35;nums.appendChild(b);b.onclick=function(e){var n=+e.currentTarget.dataset.n;if(n!==cur)return;e.currentTarget.classList.add('ok');g.sfx.note(260+n*40);cur++;
     if(cur>10){enable(v).then(R);return}setTimeout(function(){nums.children[cur-1].style.opacity=1},900)}}
   nums.children[0].style.opacity=1;return p},
 draw:function(g){var v=panel(g,'בְּצִיּוּר','<p>צַיְּרוּ אֶת הָרֶגֶשׁ: אֵיזֶה צֶבַע יֵשׁ לוֹ? אֵיזוֹ צוּרָה? צַיְּרוּ עַד שֶׁהוּא נִרְגָּע.</p><div class="cols" style="display:flex;gap:8px;margin:.3em 0"></div><canvas style="width:100%;height:190px;background:#fffdf6;border-radius:10px;touch-action:none"></canvas>','צִיַּרְתִּי');
   var cv=v.querySelector('canvas'),x=cv.getContext('2d'),r={width:cv.offsetWidth,height:cv.offsetHeight};cv.width=r.width*2;cv.height=r.height*2;x.scale(2,2);x.lineWidth=7;x.lineCap='round';x.strokeStyle='#e53935';var ink=0,last,R,p=new Promise(function(q){R=q});
   ['#e53935','#2f7fd6','#f5c518','#43a047','#8e5bd0'].forEach(function(c){var b=g.el('button','');b.style.cssText='width:34px;height:34px;border-radius:50%;background:'+c+';box-shadow:0 0 0 3px #fff';b.onclick=function(){x.strokeStyle=c};v.querySelector('.cols').appendChild(b)});
   cv.onpointerdown=function(e){cv.setPointerCapture(e.pointerId);var b=cv.getBoundingClientRect();last=[e.clientX-b.left,e.clientY-b.top]};
   cv.onpointermove=function(e){if(!last)return;var b=cv.getBoundingClientRect(),q=[e.clientX-b.left,e.clientY-b.top];x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(q[0],q[1]);x.stroke();ink+=Math.hypot(q[0]-last[0],q[1]-last[1]);last=q;if(ink>500&&!p.on){p.on=1;enable(v).then(R)}};
   cv.onpointerup=function(){last=null};return p},
 move:function(g){var v=panel(g,'בִּתְנוּעָה','<p>גַּם הַגּוּף עוֹזֵר לְהֵרָגַע! הַקִּישׁוּ עַל חַיַּל הָאוֹר – וְהוּא יִקְפֹּץ וְיִמְתַּח יָדַיִם. 5 קְפִיצוֹת:</p><div class="jz" style="position:relative;height:230px;display:grid;place-items:end center"><button class="kid" aria-label="קְפִיצָה" style="height:180px;touch-action:manipulation"><img src="'+g.A('ui/kid-jump.webp')+'" alt="" style="height:100%;display:block;transform-origin:50% 100%"></button></div><p style="text-align:center;font-family:Oliver;font-size:1.3em"><b class="c">0</b>/5</p>','הַגּוּף רָגוּעַ');
   var n=0,R,p=new Promise(function(q){R=q}),b=v.querySelector('.kid'),im=b.querySelector('img'),busy=0;b.onclick=function(){if(n>=5)return;if(busy){im.animate([{transform:'scale(1.04)'},{transform:'none'}],{duration:150});return}busy=1;n++;v.querySelector('.c').textContent=n;
     im.animate([{transform:'translateY(0) scale(1.08,.9)'},{transform:'translateY(-70px) scale(.95,1.06)',offset:.45},{transform:'translateY(-74px) rotate('+(n%2?-6:6)+'deg)',offset:.55},{transform:'translateY(0) scale(1.1,.88)',offset:.9},{transform:'none'}],{duration:460,easing:'ease-in-out'}).onfinish=function(){busy=0};
     g.sfx.note(330+n*60);if(n===5)setTimeout(function(){enable(v).then(R)},650)};return p},
 music:function(g){var v=panel(g,'בְּמוּזִיקָה','<p>נַגְּנוּ מַנְגִּינָה רְגוּעָה (8 תָּוִים) וְזַמְזְמוּ אִתָּהּ:</p><div class="keys" style="display:flex;gap:8px;direction:ltr;justify-content:center;margin:.6em 0"></div><p style="text-align:center">'+g.ic('note')+' <b class="c">0</b>/8</p>','זִמְזַמְתִּי');
   var n=0,R,p=new Promise(function(q){R=q});[[262,'#e53935'],[294,'#fb8c00'],[330,'#f5c518'],[392,'#43a047'],[440,'#2f7fd6'],[523,'#8e5bd0']].forEach(function(k){var b=g.el('button','');b.style.cssText='width:44px;height:120px;border-radius:10px;background:'+k[1]+';box-shadow:0 4px 0 rgba(0,0,0,.25)';
     b.onclick=function(){g.sfx.note(k[0]);b.animate([{transform:'translateY(4px)'},{transform:'none'}],{duration:200});if(n<8){n++;v.querySelector('.c').textContent=n;if(n===8)enable(v).then(R)}};v.querySelector('.keys').appendChild(b)});return p},
 nature:function(g){var v=panel(g,'בַּטֶּבַע','<p>רוּחַ נְעִימָה נוֹשֶׁבֶת בַּגַּן. תִּפְסוּ 6 עֲלִים שֶׁעָפִים בָּרוּחַ:</p><div class="sk" style="position:relative;height:210px;border-radius:12px;overflow:hidden;background:url('+g.A('album/pano04.webp')+') 80% 30%/260% auto"></div>','הִסְתַּכַּלְתִּי');
   var n=0,R,p=new Promise(function(q){R=q}),sk=v.querySelector('.sk');
   function leaf(){if(n>=6)return;var l=g.el('button','');l.innerHTML='<svg viewBox="0 0 40 40" width="38"><path d="M6 34 C6 14 20 4 36 4 C36 22 26 34 6 34Z" fill="#7cc35a" stroke="#2f6b2a" stroke-width="2"/><path d="M8 32 L30 10" stroke="#2f6b2a" stroke-width="2"/></svg>';
     l.style.cssText='position:absolute;left:-40px;top:'+(20+Math.random()*150)+'px';sk.appendChild(l);var a=l.animate([{transform:'translate(0,0) rotate(0)'},{transform:'translate('+(sk.offsetWidth+80)+'px,'+(Math.random()*60-30)+'px) rotate(540deg)'}],{duration:4200+Math.random()*1500});
     a.onfinish=function(){l.remove()};l.onclick=function(){l.remove();n++;g.sfx.note(500+n*50);if(n===6){enable(v).then(R)}}}
   var t=setInterval(function(){if(n>=6)clearInterval(t);else leaf()},700);return p},
 breath:function(g){var v=panel(g,'בְּפִנָּה שְׁקֵטָה','<p>שְׁלוֹשׁ נְשִׁימוֹת: לוֹחֲצִים וּמַחֲזִיקִים עַל הָעִגּוּל בִּזְמַן שֶׁהוּא גָּדֵל (שְׁאִיפָה), וּמַרְפִּים כְּשֶׁהוּא קָטֵן (נְשִׁיפָה).</p><div style="display:grid;place-items:center;height:220px"><button class="b" style="width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#bff0f6,#3cbfd4);box-shadow:0 0 0 6px #fff;transition:transform 4s ease-in-out;touch-action:none"></button></div><p class="t" style="text-align:center;font-family:Oliver;font-size:1.4em">הַחֲזִיקוּ לִשְׁאִיפָה</p>','נָשַׁמְתִּי');
   var b=v.querySelector('.b'),t=v.querySelector('.t'),n=0,R,p=new Promise(function(q){R=q}),down=0;
   b.onpointerdown=function(e){b.setPointerCapture(e.pointerId);down=Date.now();b.style.transform='scale(2.1)';t.textContent='שְׁאִיפָה... 1, 2, 3, 4'};
   b.onpointerup=function(){var held=Date.now()-down;b.style.transform='scale(1)';if(held<3000){t.textContent='לְאַט יוֹתֵר... נַחֲזִיק עוֹד';g.sfx.soft();return}
     n++;t.textContent='נְשִׁיפָה... ('+n+'/3)';g.sfx.note(392);if(n===3){t.textContent='<span class=en>I feel calm now.</span>';t.innerHTML='עַכְשָׁיו אֲנִי רָגוּעַ/ה · <span class="en">I feel calm now.</span>';enable(v).then(R)}};return p},
 friend:function(g){var v=panel(g,'עִם חָבֵר/ה','<p>לְמִי הֲכִי נוֹחַ לָכֶם לְסַפֵּר כְּשֶׁמַּשֶּׁהוּ מַרְגִּיז?</p><div class="a" style="display:flex;flex-wrap:wrap;gap:10px;margin:.5em 0"></div><p class="s" style="font-size:1.2em"></p>','אֲנִי אֲדַבֵּר!');
   var R,p=new Promise(function(q){R=q});['אַבָּא','אִמָּא','חָבֵר/ה טוֹב/ה','הַמּוֹרָה','אָח/אָחוֹת','סַבָּא/סַבְתָּא'].forEach(function(t){var b=g.el('button','stk',t);b.onclick=function(){v.querySelector('.s').innerHTML='"'+t+', אֶפְשָׁר לְדַבֵּר? מַשֶּׁהוּ הִרְגִּיז אוֹתִי." <span class="en">Can we talk?</span>';g.sfx.chime();enable(v).then(R)};v.querySelector('.a').appendChild(b)});return p}
};
})();
