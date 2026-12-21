/* דף הבית: האם כל 12 המקומות + חדר המפקד נלחצים, במבט "כל העיר" ובמבט קרוב, בכל גודל מסך.
   בודק גם: שהציור ממלא את כל המסך (בלי שוליים ריקים), מגדל התצפית (שני הכפתורים), חדר המפקד,
   ושימוש במקלדת בלבד (Tab/Enter מגיעים לכל המקומות והכפתורים, עם מסגרת מיקוד גלויה).
   DEVS=desktop,iphone   (ברירת מחדל: כל המכשירים)   PAR=3 – כמה מכשירים במקביל */
const {chromium, devices} = require('playwright');
const fs = require('fs');
const BASE = process.env.BASE || 'http://localhost:8080/';
const OUT = process.env.OUT || __dirname + '/shots';
fs.mkdirSync(OUT, {recursive: true});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DETECT = require('./overlap.js').toString();
const touch = (w, h, ua) => ({viewport: {width: w, height: h}, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: ua});
const UA_IOS = devices['iPhone 13'].userAgent, UA_AND = devices['Pixel 7'].userAgent, UA_IPAD = devices['iPad (gen 7)'].userAgent;
const DEV = {
  desktop: {viewport: {width: 1366, height: 820}},
  iphone: devices['iPhone 13'],
  ipad: devices['iPad (gen 7) landscape'],
  se: touch(375, 667, UA_IOS),
  android: touch(412, 915, UA_AND),
  ipadport: devices['iPad (gen 7)'],
  phoneland: touch(844, 390, UA_IOS),
  ultrawide: {viewport: {width: 2560, height: 1080}},
  laptop: {viewport: {width: 1366, height: 768}},
  tv: {viewport: {width: 1920, height: 1080}},
};
const LIST = (process.env.DEVS || Object.keys(DEV).join(',')).split(',');

async function one(dev) {
  const browser = await chromium.launch();
  const R = {dev, views: [], errs: [], fails: []};
  const fail = m => R.fails.push(m);
  const ctx = await browser.newContext(DEV[dev]);
  const page = await ctx.newPage(); const mobile = !!DEV[dev].hasTouch;
  page.on('pageerror', e => R.errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') R.errs.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) R.errs.push(r.status() + ' ' + r.url()); });
  const shot = n => page.screenshot({path: `${OUT}/home-${dev}-${n}.png`});
  const tapAt = async (x, y) => { if (mobile) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); };
  /* מחכים שהמצלמה תעצור (המכונה האוטומטית איטית – לא מודדים באמצע תנועה) */
  const settle = async () => { let last = '', same = 0; for (let k = 0; k < 60 && same < 3; k++) { await sleep(200);
    const t = await page.evaluate(() => { const s = document.getElementById('stage'); return s ? s.className + '|' + s.style.transform + '|' + JSON.stringify(s.getBoundingClientRect()) : ''; });
    if (t === last && !/glide|zoom/.test(t.split('|')[0])) same++; else same = 0; last = t; } };
  /* הקשה אמיתית במרכז אלמנט – רק אם הוא באמת למעלה */
  const tapEl = async (sel, lbl) => {
    const r = await page.evaluate(s => { const e = [...document.querySelectorAll(s)].pop(); if (!e) return null; const b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
      const t = document.elementFromPoint(x, y); return {x, y, ok: !!t && (t === e || e.contains(t)), inView: x > 0 && y > 0 && x < innerWidth && y < innerHeight && b.bottom <= innerHeight + 1 && b.top >= -1, top: t ? t.tagName + '.' + t.className : 'none'}; }, sel);
    if (!r) { fail(lbl + ': not found ' + sel); return false; }
    if (!r.ok || !r.inView) fail(lbl + ': not tappable (' + (r.inView ? 'covered by ' + r.top : 'outside screen') + ')');
    await tapAt(r.x, r.y); return true;
  };
  /* כיסוי: האם הציור (שכבת העיר + הרחבות + שמיים) ממלא כל נקודה במסך */
  const coverage = () => page.evaluate(() => {
    const W = innerWidth, H = innerHeight, rects = [];
    const add = (sel, t, b, l, r) => document.querySelectorAll(sel).forEach(e => { const q = e.getBoundingClientRect(); if (getComputedStyle(e).display === 'none') return;
      rects.push({x1: q.left + q.width * l, x2: q.right - q.width * r, y1: q.top + q.height * t, y2: q.bottom - q.height * b}); });
    add('.sky>img.skyt', 0, .2, 0, 0); add('.sky>img.bg', 0, .12, 0, 0); add('.main>img.bg', 0, 0, 0, 0);
    add('.main>img.ext.l', 0, 0, 0, .08); add('.main>img.ext.r', 0, 0, .08, 0); add('.main>img.ext.b,.main>img.ext.b2', .2, 0, 0, 0);
    let miss = 0, tot = 0, ex = [];
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const x = W * i / 20, y = H * j / 20; tot++;
      if (!rects.some(r => x >= r.x1 - 1 && x <= r.x2 + 1 && y >= r.y1 - 1 && y <= r.y2 + 1)) { miss++; if (ex.length < 4) ex.push([Math.round(x), Math.round(y)]); } }
    return {miss, tot, ex};
  });
  const spotsCheck = () => page.evaluate(() => {
    const desc = e => e ? (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '')) : 'none';
    return [...document.querySelectorAll('.spot')].map(el => {
      const b = el.getBoundingClientRect(); let hit = 0, tot = 0, block = {};
      for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) { const x = b.left + b.width * i / 6, y = b.top + b.height * j / 6; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue; tot++;
        const t = document.elementFromPoint(x, y); if (t && (t === el || el.contains(t))) hit++; else block[desc(t)] = (block[desc(t)] || 0) + 1; }
      return {name: el.getAttribute('aria-label'), tot, hit, block};
    });
  });
  try {
    await page.goto(BASE + 'index.html');
    await page.evaluate(() => { try { localStorage.clear(); localStorage.setItem('chaimbalev.mute', '1'); sessionStorage.clear(); } catch (e) {} });
    await page.reload(); await sleep(900);
    await shot('0-gate');
    await tapEl('#gate .go', 'gate'); await sleep(2600);
    await shot('1-open');
    for (const view of ['now', 'all']) {
      if (view === 'all') { const a = await page.$('#all'); if (a && await a.isVisible()) { await tapEl('#all', 'all-btn'); await sleep(1700); } }
      await sleep(view === 'now' ? 3000 : 300); await settle();
      const spots = await spotsCheck();
      for (const s of spots) if (s.tot && s.hit / s.tot < .5) fail(`${view}: spot blocked ${s.name} ${s.hit}/${s.tot} ${JSON.stringify(s.block)}`);
      if (view === 'all' && spots.some(s => !s.tot)) fail('all: spot outside screen ' + spots.filter(s => !s.tot).map(s => s.name));
      const ov = await page.evaluate(`(${DETECT})()`);
      for (const o of ov) fail(`${view}: overlap ${o.ratio} ${o.a} || ${o.b}`);
      const cv = await coverage(); if (cv.miss) fail(`${view}: plain margin ${cv.miss}/${cv.tot} at ${JSON.stringify(cv.ex)}`);
      await shot('2-' + view);
      R.views.push({view, spotsOk: spots.filter(s => s.tot && s.hit / s.tot >= .5).length, ov: ov.length, margin: cv.miss});
    }
    /* גרירה והגדלה – הציור עדיין ממלא את המסך בקצוות */
    const vw = page.viewportSize();
    for (const [dx, dy] of [[4000, 4000], [-4000, -4000]]) {
      await page.mouse.move(vw.width / 2, vw.height / 2); await page.mouse.down(); await page.mouse.move(vw.width / 2 + dx / 8, vw.height / 2 + dy / 8, {steps: 8});
      await page.mouse.move(vw.width / 2 + dx, vw.height / 2 + dy, {steps: 8}); await page.mouse.up(); await sleep(400);
      const cv = await coverage(); if (cv.miss) fail(`drag ${dx}: plain margin ${cv.miss}/${cv.tot} at ${JSON.stringify(cv.ex)}`);
    }
    await shot('3-dragged');
    /* מגדל התצפית: בוחרים חדר המפקד */
    const goAll = async () => { const a = await page.$('#all'); if (a && await a.isVisible() && await page.evaluate(() => /כל העיר/.test(document.getElementById('all').textContent.replace(/[\u0591-\u05C7]/g, '')))) { await tapEl('#all', 'all-btn'); try { await page.waitForFunction(() => !/כל העיר/.test(document.getElementById('all').textContent.replace(/[\u0591-\u05C7]/g, '')), null, {timeout: 6000}); } catch (e) {} await sleep(500); await settle(); } };
    const tapSpot = async i => { await goAll(); await settle(); const b = await (await page.$$('.spot'))[i].boundingBox();
      const x = Math.max(4, Math.min(vw.width - 4, b.x + b.width / 2)), y = Math.max(4, Math.min(vw.height - 4, b.y + b.height / 2));
      const top = await page.evaluate(([x, y, i]) => { const t = document.elementFromPoint(x, y); return t === document.querySelectorAll('.spot')[i]; }, [x, y, i]);
      if (!top) fail('spot ' + (i + 1) + ' not on top at tap point'); await tapAt(x, y); await sleep(700); };
    await tapSpot(0);
    if (!(await page.$('.cb-veil .scroll'))) fail('tower chooser did not open');
    else {
      await shot('4-tower');
      const ov = (await page.evaluate(`(${DETECT})()`)).filter(o => o.za === 'veil' && o.zb === 'veil'); for (const o of ov) fail('tower: overlap ' + o.a + ' || ' + o.b);
      await tapEl('.cb-veil [data-h]', 'tower→hq'); await sleep(900);
      if (!(await page.$('#hqv.on'))) fail('tower→hq: commander room did not open');
      else {
        await shot('5-hq');
        const ov2 = await page.evaluate(`(${DETECT})()`); for (const o of ov2) if (o.a.includes('#hqv') || true) fail('hq: overlap ' + o.ratio + ' ' + o.a + ' || ' + o.b);
        await tapEl('#hqv .tabs [data-p=certp]', 'hq-cert-tab'); await sleep(600);
        const cv = await page.evaluate(() => { const c = document.getElementById('cv'), b = c.getBoundingClientRect(); return {w: c.width, vis: b.width > 50 && b.height > 30}; });
        if (!cv.w || !cv.vis) fail('certificate canvas not drawn/visible');
        await shot('6-cert');
        const ov3 = await page.evaluate(`(${DETECT})()`); for (const o of ov3) fail('cert: overlap ' + o.ratio + ' ' + o.a + ' || ' + o.b);
        if (!(await page.$('#pr'))) fail('print button missing');
        await tapEl('#hqx', 'hq-close'); await sleep(700);
        if (await page.$('#hqv.on')) fail('hq did not close');
      }
      await tapSpot(0);
      if (!(await page.$('.cb-veil [data-m]'))) fail('tower chooser (2nd) did not open');
      else { await tapEl('.cb-veil [data-m]', 'tower→mission'); try { await page.waitForURL(/p01\.html/, {timeout: 8000, waitUntil: 'commit'}); } catch (e) { fail('tower→mission did not go to p01 (' + page.url() + ')'); } }
    }
    /* כפתור חדר המפקד */
    await page.goto(BASE + 'index.html'); await sleep(2700);
    if (await page.$('#gate')) { await tapEl('#gate .go', 'gate2'); await sleep(2600); }
    await tapEl('#hqb', 'hq-btn'); await sleep(1400);
    if (!(await page.$('#hqv.on'))) fail('hq button: room did not open'); else { await tapEl('#hqx', 'hq-close2'); await sleep(600); }
    /* "סיימתי – השחקן הבא" מופיע כשיש התקדמות */
    await page.evaluate(() => localStorage.setItem('chaimbalev.v1', JSON.stringify({done: {1: {t: 1}, 2: {t: 1}}, name: 'נועה'})));
    await page.reload(); await sleep(2700); await settle();
    if (!(await page.isVisible('#nextp'))) fail('next-player button not visible with progress');
    else {
      const ov = await page.evaluate(`(${DETECT})()`); for (const o of ov) fail('progress: overlap ' + o.ratio + ' ' + o.a + ' || ' + o.b);
      await shot('7-progress');
      await tapEl('#nextp', 'next-player'); await sleep(500);
      if (!(await page.$('.cb-veil [data-y]'))) fail('next-player: confirm did not open');
      else { await shot('8-newp'); await tapEl('.cb-veil [data-n]', 'next-no'); await sleep(300); }
    }
    await page.evaluate(() => { localStorage.clear(); localStorage.setItem('chaimbalev.mute', '1'); });
    /* מקלדת בלבד */
    await page.evaluate(() => sessionStorage.clear()); await page.reload(); await sleep(900);
    /* בטעינה המיקוד כבר על כפתור השער; אם לא – Tab */
    let f0 = await page.evaluate(() => document.activeElement && document.activeElement.closest('#gate') ? 'gate' : '');
    if (!f0) { await page.keyboard.press('Tab'); await sleep(100); f0 = await page.evaluate(() => document.activeElement && (document.activeElement.closest('#gate') ? 'gate' : document.activeElement.className)); }
    await page.keyboard.press('Enter'); await sleep(2800);
    if (await page.$('#gate')) fail('keyboard: gate did not open with Tab+Enter (focused ' + f0 + ')');
    const seen = new Set(); let noRing = [], offscreen = [], pos = [];
    for (let k = 0; k < 40; k++) {
      await page.keyboard.press('Tab'); await sleep(k < 3 ? 120 : 700);
      const f = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null;
        const b = e.getBoundingClientRect(), cs = getComputedStyle(e), bf = getComputedStyle(e, '::before');
        const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) >= 2) || cs.boxShadow !== 'none' && /focus/.test(e.className) || (bf.outlineStyle !== 'none' && parseFloat(bf.outlineWidth) >= 2);
        const x = b.left + b.width / 2, y = b.top + b.height / 2;
        return {k: e.getAttribute('aria-label') || e.id || e.textContent.trim().slice(0, 20), ring, inView: x > 0 && y > 0 && x < innerWidth && y < innerHeight, sx: scrollX + document.getElementById('view').scrollLeft + document.getElementById('view').scrollTop}; });
      if (!f) continue; pos.push(f.k);
      if (!f.ring) noRing.push(f.k); if (!f.inView) offscreen.push(f.k); if (f.sx) fail('keyboard: container scrolled when focusing ' + f.k);
      seen.add(f.k);
    }
    const need = await page.evaluate(() => [...document.querySelectorAll('.spot')].map(e => e.getAttribute('aria-label')).concat(['hqb', 'all'].filter(id => getComputedStyle(document.getElementById(id)).display !== 'none')));
    const miss = need.filter(n => !seen.has(n)); if (miss.length) fail('keyboard: not reached ' + miss.join(', '));
    if (noRing.length) fail('keyboard: no visible focus on ' + [...new Set(noRing)].join(', '));
    if (offscreen.length) fail('keyboard: focused element off-screen ' + [...new Set(offscreen)].join(', '));
    await shot('9-kbd');
    /* Enter על מקום 5 */
    for (let k = 0; k < 60; k++) { const n = await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-label')); if (n && /^5\./.test(n)) break; await page.keyboard.press('Tab'); await sleep(60); }
    await page.keyboard.press('Enter'); try { await page.waitForURL(/p05\.html/, {timeout: 8000, waitUntil: 'commit'}); } catch (e) { fail('keyboard: Enter on place 5 did not navigate (' + page.url() + ')'); }
    /* הקשה אמיתית על מקום 5 */
    await page.goto(BASE + 'index.html'); await sleep(2700);
    await settle(); let sp = (await page.$$('.spot'))[4]; let bb = await sp.boundingBox();
    if (bb && (bb.x + bb.width / 2 > vw.width || bb.x + bb.width / 2 < 0 || bb.y + bb.height / 2 > vw.height || bb.y + bb.height / 2 < 0)) { await goAll(); await settle(); sp = (await page.$$('.spot'))[4]; bb = await sp.boundingBox(); }
    R.tap5at = await page.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); return Math.round(x) + ',' + Math.round(y) + ' ' + (t ? t.tagName + '.' + t.className + ' ' + (t.getAttribute('aria-label') || '') : 'none'); }, [bb.x + bb.width / 2, bb.y + bb.height / 2]);
    await tapAt(bb.x + bb.width / 2, bb.y + bb.height / 2); try { await page.waitForURL(/p05\.html/, {timeout: 8000, waitUntil: 'commit'}); } catch (e) {}
    R.realTap5 = page.url().replace(BASE, '');
    if (R.realTap5 !== 'p05.html') fail('real tap on place 5 → ' + R.realTap5 + ' (at ' + R.tap5at + ')');
  } catch (e) { fail('exception ' + e.message.split('\n')[0]); }
  if (R.errs.length) fail('console errors: ' + R.errs.join(' | '));
  await browser.close();
  return R;
}
(async () => {
  const par = +process.env.PAR || 3, q = LIST.slice(), res = [];
  await Promise.all(Array.from({length: par}, async () => { while (q.length) { const d = q.shift(); res.push(await one(d)); } }));
  res.sort((a, b) => LIST.indexOf(a.dev) - LIST.indexOf(b.dev));
  fs.writeFileSync(OUT + '/home-report.json', JSON.stringify(res, null, 1));
  for (const r of res) { console.log((r.fails.length ? 'FAIL ' : 'PASS ') + r.dev + ' ' + JSON.stringify(r.views) + ' tap5=' + r.realTap5); for (const f of r.fails) console.log('   - ' + f); }
})();
