/* תעודת מפקד/ת עיר הלב – ציור על canvas להורדה ולהדפסה (בשימוש בכיכר המסדר ובדף הבית) */
(function(){
function load(src){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src=src})}
window.drawCertificate=async function(cv){
  var B=City.base,s=City.store.get(),W=1600,H=1130,f=s.g==='f',m=s.g==='m',G=function(a,b,c){return f?b:m?a:c};cv.width=W;cv.height=H;var x=cv.getContext('2d');
  try{await document.fonts.load('60px Oliver');await document.fonts.load('30px Tamlil')}catch(e){}
  var [rank,logo,logo2,nz]=await Promise.all([load(B+'assets/ic/rank.webp'),load(B+'assets/album/logo-soldiers.webp'),load(B+'assets/album/logo-hands.webp'),load(B+'img/firefly.png')]);
  /* נייר */
  var gr=x.createRadialGradient(W/2,H/2,200,W/2,H/2,900);gr.addColorStop(0,'#fffaf0');gr.addColorStop(1,'#efe0bd');x.fillStyle=gr;x.fillRect(0,0,W,H);
  x.strokeStyle='#d4a72c';x.lineWidth=26;x.strokeRect(30,30,W-60,H-60);x.strokeStyle='#8a6a14';x.lineWidth=4;x.strokeRect(58,58,W-116,H-116);
  x.direction='rtl';x.textAlign='center';x.fillStyle='#2f7d5c';
  x.font='92px Oliver';x.fillText('תְּעוּדַת '+G('מְפַקֵּד','מְפַקֶּדֶת','מְפַקֵּד/ת')+' עִיר הַלֵּב',W/2,190);
  x.fillStyle='#3d2f6b';x.font='40px Tamlil';
  var name=s.name||'_____________';
  x.fillText('תְּעוּדָה זוֹ נִתֶּנֶת לְ'+name+(s.cls?' מִכִּתָּה '+s.cls:''),W/2,280);
  var done=Object.keys(s.done||{}).length;
  x.fillText(done>=12?G('שֶׁכָּבַשׁ','שֶׁכָּבְשָׁה','שֶׁכָּבַשׁ/שֶׁכָּבְשָׁה')+' אֶת כָּל 12 הַמְּקוֹמוֹת בְּעִיר הַלֵּב!':G('שֶׁכָּבַשׁ','שֶׁכָּבְשָׁה','שֶׁכָּבַשׁ/שֶׁכָּבְשָׁה')+' '+done+' מִתּוֹךְ 12 הַמְּקוֹמוֹת בְּעִיר הַלֵּב',W/2,340);
  x.font='80px Oliver';x.fillStyle='#e2357b';x.fillText('מֵהַיּוֹם – '+G('מְפַקֵּד','מְפַקֶּדֶת','מְפַקֵּד/ת')+' עִיר הַלֵּב!',W/2,450);
  /* 12 המקומות עם החתימות */
  var P=City.places;x.font='26px Tamlil';
  for(var i=0;i<12;i++){var col=i%6,row=i/6|0,cx=W-200-col*240,cy=560+row*190,d=s.done&&s.done[i+1];
    x.fillStyle=d?'#e9f8ea':'rgba(255,255,255,.5)';x.strokeStyle=d?'#2f7d5c':'#c9b994';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(cx-105,cy-60,210,160,16):x.rect(cx-105,cy-60,210,160);x.fill();x.stroke();
    x.fillStyle='#2f7d5c';x.fillText((i+1)+'. '+P[i],cx,cy-24);
    if(d&&d.sig){var si=await load(d.sig);if(si)x.drawImage(si,cx-95,cy-10,190,80)}else{x.fillStyle='#b0a27a';x.fillText('—',cx,cy+40)}}
  /* ציטוט והצהרה */
  x.fillStyle='#3d2f6b';x.font='36px Tamlil';x.fillText('"אֵיזֶהוּ גִּבּוֹר? הַכּוֹבֵשׁ אֶת יִצְרוֹ" (מַסֶּכֶת אָבוֹת)',W/2,960);
  x.font='32px Tamlil';x.fillText('אֲנִי '+G('הַמְּפַקֵּד','הַמְּפַקֶּדֶת','הַמְּפַקֵּד/ת')+' שֶׁל הַלֵּב שֶׁלִּי, וְאַמְשִׁיךְ לְהוֹבִיל אוֹתוֹ לְטוֹב.',W/2,1010);
  x.font='26px Tamlil';x.fillText('חֲתִימַת הַמּוֹרֶה/הַמּוֹרָה: ________________',W/2+380,1065);
  if(logo)x.drawImage(logo,110,90,150,160);if(logo2)x.drawImage(logo2,W-270,80,160,155);
  if(s.rank&&rank)x.drawImage(rank,120,780,230,230);
  if(s.stamp){x.save();x.translate(W-240,880);x.rotate(-.25);x.strokeStyle='#c0392b';x.lineWidth=8;x.beginPath();x.arc(0,0,95,0,7);x.stroke();x.lineWidth=3;x.beginPath();x.arc(0,0,80,0,7);x.stroke();
    x.fillStyle='#c0392b';x.font='34px Oliver';x.fillText(G('מְפַקֵּד','מְפַקֶּדֶת','מְפַקֵּד/ת'),0,-8);x.fillText('עִיר הַלֵּב',0,32);x.restore()}
  if(nz)x.drawImage(nz,W/2-40,1030,70,74);
};
})();
