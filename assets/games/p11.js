/* כפולה 11 · גשר הסליחה – הסיפור של רבי אלעזר, ובניית גשר מקרשי סליחה */
(function(){
var ST=[ // [x,y, סיפור, רגש נכון [key,שם], ...]
 [91,38,'רַבִּי אֶלְעָזָר חוֹזֵר מִבֵּית הַמִּדְרָשׁ, רוֹכֵב עַל חֲמוֹר. הוּא שָׂמֵחַ וּקְצָת גֵּאֶה בְּעַצְמוֹ: "לָמַדְתִּי הַיּוֹם הַרְבֵּה תּוֹרָה!"',['joy','שִׂמְחָה וְגַאֲוָה']],
 [76,38,'אִישׁ אוֹמֵר: "שָׁלוֹם עָלֶיךָ, רַבִּי!" רַבִּי אֶלְעָזָר לֹא עוֹנֶה, וְאוֹמֵר: "כַּמָּה מְכֹעָר הָאִישׁ הַזֶּה!" מָה מַרְגִּישׁ הָאִישׁ?',['lonely','עֶלְבּוֹן']],
 [59,36,'הָאִישׁ עוֹנֶה בְּשֶׁקֶט: "לֵךְ וֶאֱמֹר לָאֻמָּן שֶׁעָשָׂה אוֹתִי: כַּמָּה מְכֹעָר הַכְּלִי שֶׁעָשִׂיתָ!" מָה מַרְגִּישׁ רַבִּי אֶלְעָזָר?',['embarrassment','בּוּשָׁה']],
 [45,38,'רַבִּי אֶלְעָזָר מֵבִין שֶׁפָּגַע, יוֹרֵד מֵהַחֲמוֹר: "סְלַח לִי!" הָאִישׁ: "לֹא אֶסְלַח, עַד שֶׁתֵּלֵךְ לָאֻמָּן שֶׁעָשָׂה אוֹתִי."',['sadness','חֲרָטָה (מִצְטַעֵר)']],
 [32,36,'אַנְשֵׁי הָעִיר מְבַקְּשִׁים: "סְלַח לוֹ, הוּא גָּדוֹל בַּתּוֹרָה." הָאִישׁ: "בִּשְׁבִילְכֶם אֶסְלַח, אִם לֹא יִתְרַגֵּל לְדַבֵּר כָּךְ."',['calm','הֲקָלָה (קַל יוֹתֵר בַּלֵּב)']],
 [17,36,'רַבִּי אֶלְעָזָר נִכְנָס לְבֵית הַמִּדְרָשׁ וּמְלַמֵּד: "לְעוֹלָם יְהֵא אָדָם רַךְ כַּקָּנֶה וְאַל יְהֵא קָשֶׁה כָּאֶרֶז."',['joy','שִׂמְחָה']]];
var ALL=[['joy','שִׂמְחָה וְגַאֲוָה'],['lonely','עֶלְבּוֹן'],['embarrassment','בּוּשָׁה'],['sadness','חֲרָטָה (מִצְטַעֵר)'],['calm','הֲקָלָה (קַל יוֹתֵר בַּלֵּב)'],['joy','שִׂמְחָה'],['anger','כַּעַס'],['fear','פַּחַד']];
var ASK=['עוֹצְרִים וְאוֹמְרִים: טָעִיתִי','מְבִינִים מָה הַשֵּׁנִי הִרְגִּישׁ','אוֹמְרִים סְלִיחָה בְּלֵב שָׁלֵם','מְתַקְּנִים מָה שֶׁאֶפְשָׁר','מִשְׁתַּדְּלִים לֹא לַחֲזֹר עַל זֶה'];
var FORG=['מַקְשִׁיבִים','מְקַבְּלִים אֶת הַסְּלִיחָה','פּוֹתְחִים דַּף חָדָשׁ'];
City.start({
  n:11, place:'גֶּשֶׁר הַסְּלִיחָה', title:'בּוֹנִים גֶּשֶׁר', pano:'pano11', ratio:2600/1592, start:[60,45,1],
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
    await g.say('עִקְבוּ אַחֲרֵי הַסִּפּוּר מִ־1 עַד 6, וּבְכָל תַּחֲנָה הַדְבִּיקוּ אֶת הָרֶגֶשׁ הַנָּכוֹן.','לַתַּחֲנָה הָרִאשׁוֹנָה');
    for(var i=0;i<ST.length;i++){var s=ST[i];
      await g.focus(s[0],s[1]+5,1.7);g.tag(''+(i+1),s[0],s[1]-14);
      g.say('<b>'+(i+1)+'.</b> '+s[2]+'<br><b>אֵיזֶה רֶגֶשׁ?</b>');
      var opts=g.shuffle([s[3]].concat(g.shuffle(ALL.filter(function(a){return a[0]!==s[3][0]})).slice(0,2)));
      await g.choose(opts.map(function(a){return {html:'<img src="'+g.A('album/feel/'+a[0]+'.webp')+'" style="width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;margin:0 auto .2em">'+a[1],ok:a===s[3],hint:'קִרְאוּ שׁוּב אֶת הַסִּפּוּר... מָה קוֹרֶה בַּלֵּב שֶׁלּוֹ?'}}));
      var st=g.sticker(g.A('album/feel/'+s[3][0]+'.webp'),s[0]+5,s[1]-4,4.4,s[3][1]);st.style.borderRadius='50%';
      g.tag(s[3][1],s[0]+5,s[1]+2,'pink');await g.wait(500);
    }
    /* בניית הגשר */
    await g.focus(55,57,1);
    await g.say('עַכְשָׁיו בּוֹנִים אֶת הַגֶּשֶׁר! קֹדֶם 5 קְרָשִׁים מִצַּד <b>מִי שֶׁמְּבַקֵּשׁ סְלִיחָה</b>, אַחַר כָּךְ 3 מִצַּד <b>מִי שֶׁסּוֹלֵחַ</b>. בַּחֲרוּ אֶת הַקֶּרֶשׁ הַבָּא לְפִי הַסֵּדֶר.','לַפַּטִּישׁ '+g.ic('hammer'));
    var PX=[88,80,72,64,56],FX=[24,32,40];
    for(var a=0;a<ASK.length;a++){
      g.say('מְבַקֵּשׁ/ת סְלִיחָה – קֶרֶשׁ '+(a+1)+' מִתּוֹךְ 5:');
      await g.choose(g.shuffle(ASK.slice(a)).map(function(t){return {html:t,ok:t===ASK[a],hint:'מָה בָּא קֹדֶם? חִשְׁבוּ עַל הַסֵּדֶר...'}}));
      await plank(g,ASK[a],PX[a]);
    }
    for(var f=0;f<FORG.length;f++){
      g.say('הַסּוֹלֵחַ/ת – קֶרֶשׁ '+(f+1)+' מִתּוֹךְ 3:');
      await g.choose(g.shuffle(FORG.slice(f)).map(function(t){return {html:t,ok:t===FORG[f],hint:'מָה בָּא קֹדֶם?'}}));
      await plank(g,FORG[f],FX[f]);
    }
    await g.say('נִשְׁאַר רַק הָאֶמְצַע... הַדְבִּיקוּ אֶת לֵב הַסְּלִיחָה – וְהַגֶּשֶׁר שָׁלֵם!');
    await g.choose([{html:g.ic('heart')+' סְלִיחָה'}]);
    var hv=g.tag(g.ic('heart')+' סְלִיחָה',48,57,'pink');hv.style.fontSize='calc(30px / var(--z,1))';g.sfx.chime();var pp=g.camera.toScreen(48,57);g.sparks(pp.x,pp.y,30);
    await g.say('הַגֶּשֶׁר שָׁלֵם! עוֹד שְׁאֵלָה: כְּשֶׁבָּאָה רוּחַ חֲזָקָה – מִי נִשְׁאָר לַעֲמֹד?');
    await g.choose([{html:g.ic('reed')+' הַקָּנֶה הַגָּמִישׁ – מִתְכּוֹפֵף וְחוֹזֵר לַעֲמֹד'},{html:g.ic('cedar')+' הָאֶרֶז הַקָּשֶׁה',ok:false,hint:'הָאֶרֶז חָזָק וְקָשֶׁה – וּכְשֶׁבָּאָה רוּחַ חֲזָקָה הוּא נִשְׁבָּר...'}]);
    g.hush();
    await new Promise(function(r){var v=g.scroll('<h2>קָנֶה אוֹ אֶרֶז?</h2><div class="body"><p>מָתַי הָיִיתִי גָּמִישׁ/ה וְוִתַּרְתִּי?</p>'+
      '<textarea maxlength="80" style="width:100%;height:80px;border-radius:10px;border:2px dashed #3d2f6b;background:rgba(255,255,255,.45);font:inherit;padding:.4em"></textarea>'+
      '<p class="en" style="text-align:left;color:#b8326b">I am sorry. · I forgive you.</p></div><div class="btns"><button class="go" data-ok>כָּתַבְתִּי</button></div>',{noclose:true});
      v.querySelector('[data-ok]').onclick=function(){var t=v.querySelector('textarea').value.trim();if(t.length<2){g.toast('כִּתְבוּ כַּמָּה מִלִּים');return}g.store.set(function(s){s.flex=t});g.sfx.chime();v.close();r()}});
    g.finish();
  }
});
/* קרש: נופל למקומו ודופקים עליו פעמיים בפטיש */
function plank(g,text,x){if(innerWidth<innerHeight*1.2)g.focus(x,57,1);return new Promise(function(r){var p=g.el('button','w plank',text);p.style.left=x+'%';p.style.top='57.5%';g.world.appendChild(p);g.sfx.paper();
  var hits=0;g.toast('דִּפְקוּ פַּעֲמַיִם '+g.ic('hammer'));p.onclick=function(){hits++;g.sfx.thud();p.animate([{transform:'translate(-50%,-50%) translateY(.3em)'},{transform:'translate(-50%,-50%)'}],{duration:160});
    if(hits===2){p.classList.add('nailed');p.onclick=null;setTimeout(r,250)}}})}
var css=document.createElement('style');css.textContent='.plank{width:7.6%;min-height:3.4em;background:linear-gradient(#e7c08a,#c9965a);border:.15em solid #7a4f22;border-radius:.3em;color:#3d2410;'+
 'font-size:calc(12px / var(--z,1));line-height:1.15;padding:.3em;animation:pop2 .4s both;box-shadow:0 0 0 .25em rgba(255,220,90,.8)}.plank.nailed{box-shadow:none}';
document.head.appendChild(css);
})();
