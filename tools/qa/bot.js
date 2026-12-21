/* בוט בדיקה: משחק כל כפולה עד החתימה, בודק שכל מטרת לחיצה באמת נלחצת, ואוסף שגיאות */
const {chromium, devices} = require('playwright');
const fs = require('fs');
const DETECT = require('./overlap.js').toString();
const BASE = process.env.BASE || 'http://localhost:8080/';
const OUT = process.env.OUT || __dirname + '/shots';
fs.mkdirSync(OUT, {recursive: true});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const strip = s => (s || '').replace(/[\u0591-\u05C7]/g, '').trim();

const PL = {'מגדל התצפית':[26,17],'שער העיר':[50.5,15],'תחנת האוטובוס':[39.5,22],'הגלגל הענק':[66,13],'בית המשפט':[83,24],'גן הסבלנות':[68,32],'שוק העיר':[77.5,52],'המסעדה':[61,57],'תחנת השדור':[18.5,37],'המגדלור':[28.5,60],'גשר הסליחה':[42,63],'ככר המסדר':[52.5,37]};
const P5 = [[19.5,34],[38,43],[76,40]];
const P8 = [['חריף',[21.5,55]],['עוד לא נגע',[52,51]],['העוגה',[23.5,68]],['גלוטן',[12,45]],['הכסא ליד סבא',[68,48]],['גנב',[33,81]],['משקפ',[40,48]]];

async function run(file, devName) {
  const browser = await chromium.launch();
  const mobile = devName !== 'desktop';
  const DEV = {iphone: devices['iPhone 13'], ipad: devices['iPad (gen 7)'], ipadland: devices['iPad (gen 7) landscape'], se: devices['iPhone SE'], phoneland: devices['iPhone 13 landscape']};
  const ctx = await browser.newContext(mobile ? {...DEV[devName]} : {viewport: {width: 1366, height: 820}});
  const page = await ctx.newPage();
  if (process.env.HARVEST) { await page.exposeFunction('__hv', (k, h) => fs.appendFileSync(process.env.HARVEST, JSON.stringify({file, k, h}) + '\n'));
    await page.addInitScript(() => { const seen = new Set(); const grab = () => { const b = document.querySelector('.cb-bubble'); if (b) { const c = b.cloneNode(true); c.querySelectorAll('button').forEach(x => x.remove()); const h = c.innerHTML; if (h && !seen.has(h)) { seen.add(h); window.__hv('say', h); } }
      const ip = document.querySelector('.cb-intro .intro-p'); if (ip && !seen.has('I' + ip.innerHTML)) { seen.add('I' + ip.innerHTML); window.__hv('intro', ip.innerHTML); } };
      new MutationObserver(grab).observe(document, {subtree: true, childList: true, characterData: true}); }); }
  const R = {file, dev: devName, errors: [], taps: [], net: [], ov: [], done: false, steps: 0, log: []};
  const OVK = new Set();
  const checkOv = async (lbl) => { if (process.env.NOOV) return; let o = []; try { o = await page.evaluate(`(${DETECT})()`); } catch (e) { return; }
    for (const x of o) { const k = x.a + ' | ' + x.b; if (OVK.has(k)) continue; OVK.add(k); x.at = lbl; R.ov.push(x);
      try { await page.evaluate(b => { const d = document.createElement('div'); d.id = 'qa-ov'; d.style.cssText = `position:fixed;left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px;outline:3px solid red;z-index:99999;pointer-events:none`; document.body.appendChild(d); }, x.box);
        x.shot = `${tag}-ov${R.ov.length}.png`; await page.screenshot({path: `${OUT}/${x.shot}`}); await page.evaluate(() => document.getElementById('qa-ov').remove()); } catch (e) {} } };
  page.on('console', m => { if (m.type() === 'error') R.errors.push('console: ' + m.text()); });
  page.on('pageerror', e => R.errors.push('pageerror: ' + e.message));
  page.on('response', r => { if (r.status() >= 400) R.net.push(r.status() + ' ' + r.url().replace(BASE, '')); });
  page.on('requestfailed', r => R.net.push('failed ' + r.url().replace(BASE, '')));
  if (process.env.RND) await page.addInitScript(r => { Math.random = () => r; }, +process.env.RND); /* בדיקה דטרמיניסטית */
  await page.goto(BASE + file);
  await page.evaluate(() => { try { localStorage.clear(); localStorage.setItem('chaimbalev.mute', '1'); sessionStorage.clear(); } catch (e) {} });
  await page.reload();
  await sleep(800);
  const tag = file.replace('.html', '') + '-' + devName;
  let shot = 0, lastShot = 0;
  const snap = async (n) => { await page.screenshot({path: `${OUT}/${tag}-${String(shot++).padStart(2, '0')}${n ? '-' + n : ''}.png`}); };

  /* הקשה אמיתית במרכז האלמנט + בדיקה מה באמת נמצא שם */
  async function tap(h, label, opt = {}) {
    if (typeof h === 'string') h = await page.$(h);
    if (!h) return false;
    if (await h.evaluate(el => { if (!el.closest('.scroll')) return false; const r = el.getBoundingClientRect(); if (r.top >= 0 && r.bottom <= innerHeight) return false; el.scrollIntoView({block: 'center', behavior: 'instant'}); return true; })) await sleep(450);
    const info = await h.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const desc = e => e ? (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '')) : 'none';
      function onHand(x, y) {
        const exempt = el.closest('.cb-tray,.goldtray,.cb-guide,.cb-title,.cb-why,.cb-eng,.cb-home,.tool-layer,.cb-ribbon') || document.querySelector('.cb-veil,.cb-intro') || document.body.classList.contains('hand-lock');
        const hi = document.querySelector('.cb-hand img'); if (!hi || exempt) return false;
        const b = hi.getBoundingClientRect(); if (x < b.left || x > b.right || y < b.top || y > b.bottom) return false;
        try { const c = document.createElement('canvas'); c.width = hi.naturalWidth; c.height = hi.naturalHeight; const cx = c.getContext('2d'); cx.drawImage(hi, 0, 0);
          return cx.getImageData((x - b.left) / b.width * c.width | 0, (y - b.top) / b.height * c.height | 0, 1, 1).data[3] > 40; } catch (e) { return false; }
      }
      const pts = [[.5, .5], [.3, .5], [.7, .5], [.5, .3], [.5, .7], [.25, .25], [.75, .75], [.75, .25], [.25, .75]];
      let first = null, good = null;
      for (const p of pts) {
        const x = r.left + r.width * p[0], y = r.top + r.height * p[1];
        const t = document.elementFromPoint(x, y);
        const ok = t && (t === el || el.contains(t)) && !onHand(x, y) && x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight;
        if (!first) first = {x, y, ok, top: desc(t), hand: onHand(x, y), inView: x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight};
        if (ok) { good = {x, y}; break; }
      }
      return {first, good, w: r.width, h: r.height, me: desc(el)};
    });
    if (!info.first) return false;
    let x = info.first.x, y = info.first.y;
    if (!info.first.ok) {
      const why = !info.first.inView ? 'מחוץ למסך' : info.first.hand ? 'היד מכסה' : 'מוסתר ע"י ' + info.first.top;
      R.taps.push({label, me: info.me, why, partial: !!info.good, size: Math.round(info.w) + 'x' + Math.round(info.h)});
      if (info.good) { x = info.good.x; y = info.good.y; }
      else { await h.evaluate(el => el.click()); R.log.push('forced ' + label); return true; }
    }
    if (info.w < 30 || info.h < 30) R.taps.push({label, me: info.me, why: 'קטן מדי ' + Math.round(info.w) + 'x' + Math.round(info.h), partial: true});
    if (mobile) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
    return true;
  }
  const vis = async (sel) => { for (const h of await page.$$(sel)) { if (await h.isVisible()) return h; } return null; };
  const visAll = async (sel) => { const o = []; for (const h of await page.$$(sel)) { if (await h.isVisible()) o.push(h); } return o; };
  const toScreen = (x, y) => page.evaluate(([x, y]) => { const r = document.querySelector('.world').getBoundingClientRect(); return {x: r.left + r.width * x / 100, y: r.top + r.height * y / 100, W: innerWidth, H: innerHeight}; }, [x, y]);
  async function drag(pts, hold = 30) { await page.mouse.move(pts[0][0], pts[0][1]); await page.mouse.down(); for (const p of pts.slice(1)) { await page.mouse.move(p[0], p[1], {steps: 3}); await sleep(hold); } await page.mouse.up(); }
  async function boxOf(h) { return await h.boundingBox(); }
  const S = {p5: 0};

  async function special() {
    const h2 = strip(await page.evaluate(() => { const v = [...document.querySelectorAll('.cb-veil .scroll h2')].pop(); return v ? v.textContent : ''; }));
    /* p01 משקפת */
    if (await page.$('.binoc')) {
      const name = strip(await page.evaluate(() => { const b = [...document.querySelectorAll('.cb-bubble b[style]')].pop(); return b ? b.textContent : ''; }));
      const p = PL[name]; if (!p) return null; if (process.env.DBG) console.log('binoc', name, JSON.stringify(await toScreen(p[0], p[1])));
      const s = await toScreen(p[0], p[1]);
      const m = 75;
      if (s.x > m && s.x < s.W - m && s.y > 30 && s.y < s.H - 30) { await page.mouse.move(s.x + 2, s.y, {steps: 4}); await sleep(250); await page.mouse.move(s.x, s.y + 1); await sleep(1100); return 'binoc ' + name; }
      const ex = s.x < m ? 20 : s.x > s.W - m ? s.W - 20 : s.W / 2, ey = s.y < m + 70 ? 40 : s.y > s.H - m ? s.H - 20 : s.H / 2;
      await page.mouse.move(ex, ey, {steps: 3}); await sleep(700); await page.mouse.move(s.W / 2, s.H / 2, {steps: 3}); return 'binoc-pan';
    }
    /* p03 הלב שלי */
    if (h2 === 'הלב שלי') {
      await tap(await vis('.cb-veil .fe .stk'), 'p03-feel'); await tap(await vis('.cb-veil .ht'), 'p03-heart'); await tap(await vis('.cb-veil .bd'), 'p03-body');
      await tap(await vis('.cb-veil button[data-ok]'), 'p03-ok'); return 'p03-heart';
    }
    /* p04 */
    if (await page.$('.lever-tip') && !(await page.$('.cb-tray'))) {
      const img = await page.$('.cb-hand img'); const b = await boxOf(img); const x = b.x + b.width * .45, y = b.y + b.height * .45;
      await drag([[x, y], [x, y + 40], [x, y + 80], [x, y + 120], [x, y + 140]]); return 'lever';
    }
    if (h2 === 'בפנה שקטה') { const bb = await vis('.cb-veil button.b'); if (bb) { const k = await boxOf(bb); for (let i = 0; i < 3; i++) { await page.mouse.move(k.x + k.width / 2, k.y + k.height / 2); await page.mouse.down(); await sleep(3300); await page.mouse.up(); await sleep(400); } await tap(await vis('.cb-veil button[data-ok]'), 'p04-breath'); return 'p04-breath'; } }
    if (h2 === 'במילים') { await tap(await vis('.cb-veil .a .stk'), 'p04-w1'); await sleep(200); await tap(await vis('.cb-veil .a .stk'), 'p04-w2'); }
    if (h2 === 'במספרים') { for (let i = 0; i < 10; i++) { const b = (await page.$$('.cb-veil .nums .stk'))[i]; await tap(b, 'p04-num'); await sleep(950); } }
    if (h2 === 'בציור') { const b = await boxOf(await page.$('.cb-veil canvas')); const pts = []; for (let i = 0; i < 30; i++) pts.push([b.x + 20 + (i % 2) * (b.width - 40), b.y + 20 + i * 5]); await drag(pts, 10); }
    if (h2 === 'בתנועה') { const bs = await page.$$('.cb-veil .mv .stk'); for (let i = 0; i < 3; i++) await tap(bs[i], 'p04-move'); await tap(await page.$('.cb-veil .go2'), 'p04-go'); await page.waitForFunction(() => { const b = document.querySelector('.cb-veil button[data-ok]'); return b && !b.disabled; }, null, {timeout: 30000}).catch(() => {}); }
    if (h2 === 'במוזיקה') { for (let i = 0; i < 8; i++) { await tap((await page.$$('.cb-veil .keys button'))[i % 6], 'p04-key'); await sleep(120); } }
    if (h2 === 'בטבע') { if (process.env.DBG) console.log('nature', await page.evaluate(() => [...document.querySelectorAll('.cb-veil .sk button')].map(b => JSON.stringify(b.getBoundingClientRect())).join(' '))); for (let k = 0; k < 40; k++) { const l = await page.$('.cb-veil .sk button'); if (l) { const b = await boxOf(l); if (b && b.x > 0) { if (mobile) await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); } } await sleep(300); const ok = await page.$('.cb-veil button[data-ok]:not([disabled])'); if (ok) break; } }
    if (h2 === 'בפינה שקטה') { const b = await boxOf(await page.$('.cb-veil .b')); for (let i = 0; i < 3; i++) { await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await sleep(3300); await page.mouse.up(); await sleep(300); } }
    if (h2 === 'עם חבר/ה') { await tap(await vis('.cb-veil .a .stk'), 'p04-friend'); }
    /* p05 זכוכית מגדלת */
    if (await page.$('.tool-layer')) { S.p5 = (await page.$$('.world .truth')).length; const c = P5[S.p5]; const s = await toScreen(c[0], c[1]); for (let k = 0; k < 14; k++) { await page.mouse.move(s.x + (k % 2 ? 3 : -3), s.y); await sleep(100); } if (!(await page.$('.tool-layer'))) S.p5++; return 'magnify'; }
    /* p06 */
    if (await page.$('.cb-veil .mem')) {
      const ks = await page.$$eval('.cb-veil .mc:not(.ok)', bs => bs.map(b => b.dataset.k));
      if (!ks.length) return 'mem-wait';
      const k = ks[0]; const two = await page.$$(`.cb-veil .mc[data-k="${k}"]:not(.ok)`);
      await tap(two[0], 'p06-card'); await sleep(150); await tap(two[1], 'p06-card'); await sleep(700); return 'memory';
    }
    const can = await page.$('.cb-tray .stk .pr');
    if (can) { const b = await boxOf(await page.$('.cb-tray .stk')); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await sleep(3400); await page.mouse.up(); return 'water'; }
    /* p07 לוחות גיר */
    const ch = await page.$('.chalk2:not([data-f])'); if (ch && !(await page.$('.cb-veil'))) { await tap(ch, 'p07-chalk'); await sleep(400); return 'chalk'; }
    if (await page.$('.cb-veil .crate')) { const cs = await page.$$('.cb-veil .crate'); const before = await page.$eval('.cb-veil .sq', e => e.textContent); await tap(cs[0], 'p07-crate'); await sleep(350);
      if (await page.$('.cb-veil .crate') && before === await page.$eval('.cb-veil .sq', e => e.textContent)) await tap(cs[1], 'p07-crate'); await sleep(350); return 'crate'; }
    /* p08 חידות בתמונה */
    const cover = await page.$('.world > div[style*="inset: 0"]');
    if (cover) { const q = strip(await page.evaluate(() => document.querySelector('.cb-bubble').textContent)); const e = P8.find(a => q.includes(a[0]));
      if (e) { const s = await toScreen(e[1][0], e[1][1]); if (mobile) await page.touchscreen.tap(s.x, s.y); else await page.mouse.click(s.x, s.y);
        if (s.x < 0 || s.y < 0 || s.x > s.W || s.y > s.H) R.taps.push({label: 'p08-tap ' + e[0], why: 'מחוץ למסך'}); await sleep(400); return 'p08 ' + e[0]; } }
    if (h2 === 'הסיר שלי' && !(await page.$('.cb-veil .pt[data-ok]'))) {
      const b = await boxOf(await page.$('.cb-veil .pot')); const cx = b.x + b.width / 2, cy = b.y + b.height * .52, r = b.width * .25; const pts = [];
      for (let a = 0; a < Math.PI * 8; a += .35) pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * .7]); await drag(pts, 15); return 'stir';
    }
    if (h2 === 'הסיר שלי') { if (process.env.DBG) console.log(await page.evaluate(() => { const b = document.querySelector('.cb-veil button[data-ok]'), r = b.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); const sc = document.querySelector('.cb-veil .scroll'); return JSON.stringify({r: [r.top, r.bottom], H: innerHeight, top: t && t.className, chips: [...document.querySelectorAll('.chip')].map(c => c.getAttribute('aria-pressed')).join(), scT: sc.scrollTop, scH: sc.scrollHeight, cH: sc.clientHeight, ov: getComputedStyle(sc).overflowY}); }));
      await tap(await vis('.cb-veil .chip'), 'p08-chip'); await tap(await vis('.cb-veil button[data-ok]'), 'p08-ok'); return 'pot-share'; }
    /* p09 */
    if (h2 === 'השדור שלי') { await tap(await vis('.cb-veil .fe .stk'), 'p09-fe'); await tap(await vis('.cb-veil .to .stk'), 'p09-to'); await page.fill('.cb-veil input.c', 'יש לי מבחן'); await tap(await vis('.cb-veil button[data-ok]'), 'p09-ok'); return 'p09-mic'; }
    /* p10 */
    if (await page.$('.goldtray')) { const i = await page.evaluate(() => { const s = document.querySelector('.stormc.sel'); return s ? s.dataset.i : null; });
      if (i == null) { await tap(await vis('.stormc:not(.gone)'), 'p10-cloud'); return 'p10-sel'; }
      const b = await page.$(`.goldtray .gc[data-i="${i}"]`); const wrong = await page.$(`.goldtray .gc:not([data-i="${i}"]):not([disabled])`);
      if (wrong && !S.p10w) { S.p10w = 1; await tap(wrong, 'p10-wrong'); await sleep(300); }
      await tap(b, 'p10-gold'); await sleep(700); return 'p10-match'; }
    /* p11 */
    if (await page.$('.cb-veil .ord')) { const n = (await page.$$('.cb-veil .oc.ok')).length; if (n >= 6) return 'ord-wait'; await tap(await page.$(`.cb-veil .oc[data-i="${n}"]`), 'p11-order'); await sleep(250); return 'p11-order'; }
    const pk = await page.$('.plank:not(.nailed)'); if (pk && !(await page.$('.cb-tray'))) { await sleep(500); await tap(pk, 'p11-plank'); await sleep(250); await tap(pk, 'p11-plank'); await sleep(400); return 'plank'; }
    /* p12 */
    if (h2 === 'לפני התעודה') { await page.fill('.cb-veil .nm', 'בודקת'); await tap(await vis('.cb-veil button[data-ok]'), 'p12-form'); return 'p12-form'; }
    if (h2 === 'טקס הדרגות') { await tap(await vis('.cb-veil .rk'), 'p12-rank'); await sleep(400); await tap(await vis('.cb-veil .sp'), 'p12-stamp'); await sleep(900); const nx = await vis('.cb-veil .nx'); if (nx) { await snap('cert'); await tap(nx, 'p12-next'); } return 'p12-cert'; }
    return null;
  }

  async function step() {
    /* p12: אחרי החתימה ממשיכים לטקס התעודה; הסוף – בועת ניצוצי עם כפתור חזרה לעיר */
    { const ct = await vis('.cb-veil .cont'); if (ct) { await snap('signed'); await tap(ct, 'p12-cont'); await sleep(600); return 'p12-cont'; } }
    if (await page.$('.cb-bubble .go .cb-end')) return 'DONE';
    if (await page.$('.scroll .stamp') && file !== 'p12.html') return 'DONE';
    { const vx = await vis('.cb-video .btns [data-x]'); if (vx) { await tap(vx, 'video-close'); await sleep(500); return 'video'; } }
    let b = await vis('.cb-intro button.go'); if (b) { await tap(b, 'intro'); await sleep(900); await snap('start'); return 'intro'; }
    const s = await special(); if (s) return s;
    /* חתימה */
    const cv = await vis('.cb-veil .sign canvas');
    if (cv) { const bb = await boxOf(cv); await drag([[bb.x + 30, bb.y + bb.height / 2], [bb.x + 90, bb.y + 20], [bb.x + 150, bb.y + bb.height - 20], [bb.x + 220, bb.y + 30]], 20);
      await snap('sign'); await tap(await vis('.cb-veil button[data-ok]'), 'sign-ok'); await sleep(900); return 'sign'; }
    /* טקסט חופשי */
    const ta = await vis('.cb-veil textarea');
    if (ta) { await ta.fill('בדיקה טובה מאוד'); await tap(await vis('.cb-veil button[data-ok]'), 'text-ok'); await sleep(500); return 'textarea'; }
    b = await vis('.cb-guide:not(.off) .cb-bubble .go'); if (b && !(await page.$('.cb-veil'))) { await tap(b, 'bubble:' + strip(await b.textContent())); await sleep(450); return 'bubble'; }
    const tr = (await visAll('.cb-tray .stk')).filter(Boolean);
    for (const t of tr) { if (await t.getAttribute('data-tried')) continue; await t.evaluate(e => e.setAttribute('data-tried', 1)); await tap(t, 'tray:' + strip(await t.textContent()).slice(0, 24)); await sleep(500); return 'tray'; }
    for (const t of await visAll('.cb-veil .scroll .stk:not([data-tried]):not([disabled])')) { await t.evaluate(e => e.setAttribute('data-tried', 1)); await tap(t, 'scroll-stk:' + strip(await t.textContent()).slice(0, 20)); await sleep(500); return 'scroll-stk'; }
    const ok = await vis('.cb-veil button[data-ok]:not([disabled]), .cb-veil .opts .go'); if (ok) { await tap(ok, 'scroll-ok'); await sleep(500); return 'scroll-ok'; }
    for (const t of await visAll('.hot:not([data-tried])')) { const pe = await t.evaluate(e => getComputedStyle(e).pointerEvents); if (pe === 'none') continue; await t.evaluate(e => e.setAttribute('data-tried', 1)); await tap(t, 'hot'); await sleep(450); return 'hot'; }
    return null;
  }

  const T0 = Date.now(); let idle = 0;
  while (Date.now() - T0 < (+process.env.TMAX || 300000)) {
    let a = null;
    try { a = await step(); } catch (e) { R.log.push('ERR ' + e.message.split('\n')[0]); await sleep(500); }
    R.steps++;
    if (a === 'DONE') { R.done = true; break; }
    if (a) { idle = 0; R.log.push(a); await sleep(250); await checkOv(a); } else { idle++; await sleep(400); }
    if (Date.now() - lastShot > 20000) { lastShot = Date.now(); await snap(); }
    if (idle > 60) { R.log.push('STUCK'); break; }
  }
  R.sec = Math.round((Date.now() - T0) / 1000);
  await snap(R.done ? 'end' : 'stuck');
  await browser.close();
  return R;
}

(async () => {
  const files = (process.argv[2] || 'p01,p02,p03,p04,p05,p06,p07,p08,p09,p10,p11,p12').split(',').map(f => f + '.html');
  const devs = (process.argv[3] || 'desktop,iphone').split(',');
  const jobs = []; for (const f of files) for (const d of devs) jobs.push([f, d]);
  const res = []; const N = +process.env.PAR || 4;
  async function worker() { while (jobs.length) { const [f, d] = jobs.shift(); const r = await run(f, d); res.push(r); fs.writeFileSync(OUT + '/report.json', JSON.stringify(res, null, 1));
    console.log(`${r.done ? 'OK  ' : 'FAIL'} ${f} ${d} ${r.sec}s errors=${r.errors.length} net=${r.net.length} tapIssues=${r.taps.length} overlaps=${r.ov.length}${r.done ? '' : ' last=' + r.log.slice(-4).join('|')}`); } }
  await Promise.all(Array.from({length: N}, worker));
  fs.writeFileSync(OUT + '/report.json', JSON.stringify(res, null, 1));
})();
