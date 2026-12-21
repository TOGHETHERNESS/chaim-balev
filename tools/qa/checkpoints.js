const {chromium}=require('playwright');
const CK={7:[1,2,3,4],8:[1,2],9:[1,2],10:[1],11:[1,2,3],12:[1,2,3]};
const OUT=process.env.OUT;
(async()=>{const b=await chromium.launch();
for(const n of (process.env.PAGES||'7,8,9,10,11,12').split(',').map(Number)) for(const v of CK[n]){
  const ctx=await b.newContext({viewport:{width:1366,height:820}});const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/mp4/.test(m.text()))errs.push(m.text())});
  const f='http://localhost:8102/p'+String(n).padStart(2,'0')+'.html';
  await p.goto(f);await p.evaluate(([n,v])=>{localStorage.clear();localStorage.setItem('chaimbalev.mute','1');localStorage.setItem('chaimbalev.v1',JSON.stringify({ck:{n,st:'mid',v,t:Date.now()}}))},[n,v]);
  await p.reload();await p.waitForTimeout(1200);
  await p.evaluate(()=>document.querySelectorAll('.cb-video [data-x]').forEach(x=>x.click()));await p.waitForTimeout(500);
  const has=await p.$('.cb-intro .resume');if(!has){console.log(n,v,'NO RESUME BUTTON');await ctx.close();continue}
  await p.click('.cb-intro .resume');await p.waitForTimeout(3500);
  const st=await p.evaluate(()=>({bubble:(document.querySelector('.cb-guide:not(.off) .cb-bubble')||{}).innerText||'',veil:[...document.querySelectorAll('.cb-veil h2')].map(h=>h.innerText).join('/'),tray:document.querySelectorAll('.cb-tray .stk,.goldtray .gc').length}));
  await p.screenshot({path:`${OUT}/ck-p${n}-v${v}.png`});
  console.log('p'+n,'v'+v,'errs='+errs.length,errs.join(';').slice(0,200),'| bubble:',st.bubble.replace(/[\u0591-\u05C7]/g,'').replace(/\s+/g,' ').slice(0,90),'| veil:',st.veil.replace(/[\u0591-\u05C7]/g,''),'| tray:',st.tray);
  await ctx.close();}
await b.close()})();
