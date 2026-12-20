/* כפולה 3 · תחנת האוטובוס – עוצמת הרגש: מעט או הרבה, ואיפה בגוף */
(function(){
function heart(color,level,size){var id='h'+Math.random().toString(36).slice(2,7),y=100-100*level;
  return '<svg viewBox="0 0 100 92" width="'+(size||'100%')+'" style="overflow:visible;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))"><defs><clipPath id="'+id+'"><rect x="0" y="'+y+'" width="100" height="100"/></clipPath></defs>'+
  '<path d="M50 88 C10 60 0 38 12 20 C24 3 44 8 50 24 C56 8 76 3 88 20 C100 38 90 60 50 88Z" fill="#fff" stroke="#3d2f6b" stroke-width="5"/>'+
  '<path d="M50 88 C10 60 0 38 12 20 C24 3 44 8 50 24 C56 8 76 3 88 20 C100 38 90 60 50 88Z" fill="'+color+'" clip-path="url(#'+id+')"/></svg>'}
var P=[ // [רגש, צבע, מעט[x,y], הרבה[x,y], מה רואים על ה"הרבה"]
 ['פַּחַד','#8e5bd0',[27.5,57],[33,58],'הִיא צוֹעֶקֶת וְנִבְהֶלֶת בְּכָל הַגּוּף'],
 ['כַּעַס','#e53935',[45.5,63],[50.5,65],'פָּנָיו אֲדֻמּוֹת וְהָאֶגְרוֹפִים קְפוּצִים'],
 ['עֶצֶב','#2f7fd6',[61,65],[66,66],'הַצִּיּוּר שֶׁלָּהּ נִרְטַב וְנִמְרַח בַּגֶּשֶׁם וְהַכְּתֵפַיִם שְׁמוּטוֹת'],
 ['שִׂמְחָה','#f5c518',[78,56],[84,58],'הוּא קוֹפֵץ בַּשְּׁלוּלִית עִם יָדַיִם פְּתוּחוֹת'],
 ['הִתְרַגְּשׁוּת','#fb8c00',[43,21],[50,20],'הִיא קוֹפֶצֶת וּמְנוֹפֶפֶת בִּשְׁתֵּי יָדַיִם'],
 ['שִׁעֲמוּם','#43a047',[67,22],[73.5,25],'הִיא כְּבָר נִרְדְּמָה עַל הַמִּזְוָדָה']];
City.start({
  n:3, place:'תַּחֲנַת הָאוֹטוֹבּוּס', title:'הַתּוֹר בַּגֶּשֶׁם', pano:'pano03', ratio:2600/1488, start:[55,50,1],
  hand:{img:'hand03-v2',w:'30vw',maxw:'280px',side:'right',off:'1.5vw',move:'twirl',fx:'rain',tip:[0.5,0.1],origin:'60% 100%'},
  mine:'לָדַעַת מָה קוֹרֶה לִי בַּלֵּב – כַּמָּה, וְאֵיפֹה בַּגּוּף.',
  intro:'בְּתַחֲנַת הָאוֹטוֹבּוּס עוֹמֵד תּוֹר אָרֹךְ, וּפִתְאוֹם יוֹרֵד גֶּשֶׁם עַל כֻּלָּם! אוֹתוֹ גֶּשֶׁם מַשְׁפִּיעַ עַל כָּל אֶחָד אַחֶרֶת: יֵשׁ מִי שֶׁמַּרְגִּישׁ מְעַט, וְיֵשׁ מִי שֶׁמַּרְגִּישׁ הַרְבֵּה.',
  why:['לָמָּה תַּחֲנַת אוֹטוֹבּוּס?','כֻּלָּם נִמְצָאִים בְּאוֹתָהּ אֲוִירָה, אֲבָל כָּל אֶחָד מַרְגִּישׁ אוֹתָהּ אַחֶרֶת – מְעַט אוֹ הַרְבֵּה. זִכְרוּ! אֲוִירָה וְרֶגֶשׁ הֵם רַק תַּחֲנָה בַּדֶּרֶךְ: קֹדֶם מְזַהִים כַּמָּה מַרְגִּישִׁים, וְאָז בּוֹחֲרִים לְאָן לְהַמְשִׁיךְ.'],
  quote:['לֵב יוֹדֵעַ מָרַת נַפְשׁוֹ','סֵפֶר מִשְׁלֵי'],
  ours:'רַק אַתֶּם יוֹדְעִים מָה אַתֶּם מַרְגִּישִׁים, וְכַמָּה.',
  english:[['I feel a little sad.','אֲנִי קְצָת עָצוּב/ה.'],['I feel very sad.','אֲנִי עָצוּב/ה מְאֹד.']],
  declaration:'אֲנִי אָשִׂים לֵב כַּמָּה חָזָק הָרֶגֶשׁ שֶׁלִּי, וְאֵיפֹה אֲנִי מַרְגִּישׁ/ה אוֹתוֹ בַּגּוּף.',
  nitz:[34,40,2.2],
  game: async function(g){
    rain(g);
    await g.say('בַּתּוֹר עוֹמְדִים זוּגוֹת, וּבְכָל זוּג אוֹתוֹ רֶגֶשׁ. אֵצֶל מִי שֶׁמַּרְגִּישׁ "מְאֹד" רוֹאִים אֶת הָרֶגֶשׁ בְּכָל הַגּוּף. גַּלּוּ מִי מַרְגִּישׁ מְעַט, וּמִי הַרְבֵּה.','לַתּוֹר!');
    for(var i=0;i<P.length;i++){var p=P[i];
      await g.focus((p[2][0]+p[3][0])/2,(p[2][1]+p[3][1])/2,1.9);
      var resolve;var picked=new Promise(function(r){resolve=r});
      g.say('זוּג '+(i+1)+': '+p[0]+'. הַקִּישׁוּ עַל מִי שֶׁמַּרְגִּישׁ <b style="color:'+p[1]+'">הַרְבֵּה '+p[0]+'</b>.');
      var hs=[p[2],p[3]].map(function(xy,k){return g.hot(xy[0],xy[1],3.6,function(){if(k===1){resolve()}else{g.sfx.soft();g.say('הוּא/הִיא מַרְגִּישׁ/ה רַק מְעַט. חַפְּשׂוּ אֶת מִי שֶׁרוֹאִים עָלָיו אֶת הָרֶגֶשׁ בְּכָל הַגּוּף.')}},true)});
      await picked;hs.forEach(function(h){h.remove()});
      [[p[2],.35],[p[3],1]].forEach(function(a){var s=g.el('div','w peel',heart(a[1]>.5?p[1]:p[1],a[1]));s.style.left=a[0][0]+'%';s.style.top=(a[0][1]-13)+'%';s.style.width='3.6%';g.world.appendChild(s)});
      g.sfx.sticker();g.tag(p[0]+' – מְעַט',p[2][0],p[2][1]+12);g.tag('מְאֹד!',p[3][0],p[3][1]+13,'pink');
      g.say('נָכוֹן! '+p[4]+'. מַרְגִּישִׁים אֶת הָרֶגֶשׁ גַּם בַּגּוּף.');await g.wait(1600);
    }
    await g.focus(55,50,1);
    await g.say('וְעַכְשָׁיו – הַלֵּב שֶׁלָּכֶם. מָה אַתֶּם מַרְגִּישִׁים הַיּוֹם? כַּמָּה? וְאֵיפֹה בַּגּוּף?','לַלֵּב שֶׁלִּי');
    g.hush();await myHeart(g);
    g.say('רַק אַתֶּם יוֹדְעִים מָה יֵשׁ לָכֶם בַּלֵּב, וְכַמָּה. <span class="en">I feel a little sad. / I feel very sad.</span>','לַחֲתִימָה').then(function(){g.finish()});
  }
});
function rain(g){var c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;z-index:5;pointer-events:none;width:100%;height:100%';document.body.appendChild(c);
  var x=c.getContext('2d'),D=[];function sz(){c.width=innerWidth;c.height=innerHeight}sz();addEventListener('resize',sz);
  for(var i=0;i<110;i++)D.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:6+Math.random()*7,l:10+Math.random()*14});
  (function f(){x.clearRect(0,0,c.width,c.height);x.strokeStyle='rgba(190,215,240,.55)';x.lineWidth=1.4;x.beginPath();
    D.forEach(function(d){x.moveTo(d.x,d.y);x.lineTo(d.x-2,d.y+d.l);d.y+=d.v;d.x-=.6;if(d.y>c.height){d.y=-20;d.x=Math.random()*c.width*1.1}});x.stroke();requestAnimationFrame(f)})()}
function myHeart(g){return new Promise(function(done){
  var FE=[['שִׂמְחָה','#f5c518'],['עֶצֶב','#2f7fd6'],['כַּעַס','#e53935'],['פַּחַד','#8e5bd0'],['הִתְרַגְּשׁוּת','#fb8c00'],['רֹגַע','#43a047'],['אַחֵר','#8d6e63']];
  var v=g.scroll('<h2>הַלֵּב שֶׁלִּי</h2><div class="body"><p>1. מָה אֲנִי מַרְגִּישׁ/ה עַכְשָׁיו?</p><div class="fe" style="display:flex;flex-wrap:wrap;gap:10px;margin:.4em 0 .7em"></div>'+
    '<div style="display:flex;gap:12px;align-items:center;justify-content:space-between"><div style="flex:1"><p>2. כַּמָּה? הַקִּישׁוּ עַל הַלֵּב כְּדֵי לְמַלֵּא</p><div class="ht" style="width:110px;margin:.3em auto;cursor:pointer"></div></div>'+
    '<div style="flex:1;text-align:center"><p>3. אֵיפֹה בַּגּוּף? הַקִּישׁוּ וְצַבְּעוּ כֶּתֶם</p><div class="bd" style="position:relative;width:112px;margin:.3em auto;cursor:pointer;touch-action:manipulation">'+
    '<svg viewBox="0 0 120 220" width="112"><defs><clipPath id="bclip"><ellipse cx="60" cy="28" rx="19" ry="21"/><rect x="52" y="44" width="16" height="14"/><path d="M52 54 Q40 56 33 62 Q26 68 24 80 L19 118 Q17 128 22 131 Q27 132 28 124 L33 88 L36 86 L37 122 L38 132 L40 200 Q40 207 33 209 Q28 212 34 214 L54 214 Q58 213 57 206 L58 140 L62 140 L63 206 Q62 213 66 214 L86 214 Q92 212 87 209 Q80 207 80 200 L82 132 L83 122 L84 86 L87 88 L92 124 Q93 132 98 131 Q103 128 101 118 L96 80 Q94 68 87 62 Q80 56 68 54 Z"/></clipPath>'+
    '<filter id="bsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>'+
    '<g fill="#fff6e3" stroke="#3d2f6b" stroke-width="3" stroke-linejoin="round"><rect x="52" y="44" width="16" height="14"/><path d="M52 54 Q40 56 33 62 Q26 68 24 80 L19 118 Q17 128 22 131 Q27 132 28 124 L33 88 L36 86 L37 122 L38 132 L40 200 Q40 207 33 209 Q28 212 34 214 L54 214 Q58 213 57 206 L58 140 L62 140 L63 206 Q62 213 66 214 L86 214 Q92 212 87 209 Q80 207 80 200 L82 132 L83 122 L84 86 L87 88 L92 124 Q93 132 98 131 Q103 128 101 118 L96 80 Q94 68 87 62 Q80 56 68 54 Z"/><ellipse cx="60" cy="28" rx="19" ry="21"/></g>'+
    '<g class="stains" clip-path="url(#bclip)" filter="url(#bsoft)"></g>'+
    '<g fill="none" stroke="#3d2f6b" stroke-width="2" stroke-linecap="round"><circle cx="53" cy="27" r="1.6" fill="#3d2f6b"/><circle cx="67" cy="27" r="1.6" fill="#3d2f6b"/><path d="M53 36 Q60 41 67 36"/>'+
    '<path d="M42 22 Q48 8 62 9 Q76 9 79 22" stroke-width="2.5"/><path d="M37 88 L37 120 M83 88 L83 120 M60 140 L60 132" stroke-width="1.6" opacity=".55"/></g>'+
    '<g fill="none" stroke="#3d2f6b" stroke-width="3" stroke-linejoin="round"><ellipse cx="60" cy="28" rx="19" ry="21"/><path d="M52 54 Q40 56 33 62 Q26 68 24 80 L19 118 Q17 128 22 131 Q27 132 28 124 L33 88 L36 86 L37 122 L38 132 L40 200 Q40 207 33 209 Q28 212 34 214 L54 214 Q58 213 57 206 L58 140 L62 140 L63 206 Q62 213 66 214 L86 214 Q92 212 87 209 Q80 207 80 200 L82 132 L83 122 L84 86 L87 88 L92 124 Q93 132 98 131 Q103 128 101 118 L96 80 Q94 68 87 62 Q80 56 68 54 Z"/></g></svg></div></div></div>'+
    '<div class="oth" style="display:none;margin:.2em 0 .4em"><p>אֵיזֶה רֶגֶשׁ? (לֹא חוֹבָה)</p><input maxlength="20" style="width:70%;font:inherit;border:0;border-bottom:2px dashed #3d2f6b;background:transparent;text-align:center"></div></div>'+
    '<div class="btns"><button class="go" data-ok>זֶה הַלֵּב שֶׁלִּי</button></div>',{noclose:true});
  var col='#e2357b',lvl=0,star=null,stains=v.querySelector('.stains'),fe=null,ht=v.querySelector('.ht'),bd=v.querySelector('.bd');
  function dh(){ht.innerHTML=heart(col,lvl)}dh();
  FE.forEach(function(f){var b=g.el('button','stk',f[0]);b.style.borderBottom='4px solid '+f[1];b.onclick=function(){v.querySelectorAll('.fe .stk').forEach(function(x){x.classList.remove('ok')});b.classList.add('ok');col=f[1];fe=f[0];dh();v.querySelector('.oth').style.display=f[0]==='אַחֵר'?'block':'none';g.sfx.ok()};v.querySelector('.fe').appendChild(b)});
  ht.onclick=function(){lvl=lvl>=1?.2:Math.round((lvl+.2)*10)/10;dh();g.sfx.note(300+lvl*500)};
  bd.onclick=function(e){var r=bd.querySelector('svg').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*120,y=(e.clientY-r.top)/r.height*220;
    var NS='http://www.w3.org/2000/svg',gg=document.createElementNS(NS,'g');
    [[0,0,9],[5,-3,6],[-5,3,6],[3,5,5]].forEach(function(o){var c=document.createElementNS(NS,'ellipse');c.setAttribute('cx',x+o[0]+(Math.random()-.5)*3);c.setAttribute('cy',y+o[1]+(Math.random()-.5)*3);
      c.setAttribute('rx',o[2]*(.85+Math.random()*.4));c.setAttribute('ry',o[2]*(.85+Math.random()*.4));c.setAttribute('fill',col);c.setAttribute('opacity','.78');gg.appendChild(c)});
    stains.appendChild(gg);if(stains.childNodes.length>6)stains.removeChild(stains.firstChild);star=1;g.sfx.sticker()};
  v.querySelector('[data-ok]').onclick=function(){if(!fe){g.toast('בַּחֲרוּ רֶגֶשׁ');return}if(!lvl){g.toast('מַלְּאוּ אֶת הַלֵּב');return}if(!star){g.toast('הַקִּישׁוּ עַל הַגּוּף כְּדֵי לְצַבֵּעַ');return}
    g.store.set(function(s){s.heart3={fe:fe,lvl:lvl,t:Date.now()}});g.sfx.chime();v.close();done()};
})}
})();
