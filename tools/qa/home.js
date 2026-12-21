/* דף הבית: האם כל 12 המקומות + חדר המפקד נלחצים, במבט "כל העיר" ובמבט קרוב, במחשב ובאייפון */
const {chromium, devices} = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8080/';
const OUT = process.env.OUT || __dirname + '/shots';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DETECT = require('./overlap.js').toString();
(async () => {
  const out = [];
  for (const dev of ['desktop', 'iphone', 'ipad']) {
    const browser = await chromium.launch();
    const ctx = await browser.newContext(dev === 'iphone' ? devices['iPhone 13'] : dev === 'ipad' ? devices['iPad (gen 7) landscape'] : {viewport: {width: 1366, height: 820}});
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
    await page.goto(BASE + 'index.html'); await sleep(800);
    await page.screenshot({path: `${OUT}/home-${dev}-0-gate.png`});
    await page.click('#gate .go'); await sleep(2600);
    await page.screenshot({path: `${OUT}/home-${dev}-1-open.png`});
    for (const view of ['now', 'all']) {
      if (view === 'all') { const a = await page.$('#all'); if (a && await a.isVisible()) { await a.click(); await sleep(1700); } }
      const r = await page.evaluate(() => {
        const desc = e => e ? (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '')) : 'none';
        return [...document.querySelectorAll('.spot'), document.querySelector('#hq')].filter(Boolean).map(el => {
          const b = el.getBoundingClientRect(); let hit = 0, tot = 0, block = {};
          for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) { const x = b.left + b.width * i / 6, y = b.top + b.height * j / 6; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue; tot++;
            const t = document.elementFromPoint(x, y); if (t && (t === el || el.contains(t))) hit++; else block[desc(t)] = (block[desc(t)] || 0) + 1; }
          return {name: el.getAttribute('aria-label') || 'hq', tot, hit, block};
        });
      });
      await page.screenshot({path: `${OUT}/home-${dev}-2-${view}.png`});
      const ov = await page.evaluate(`(${DETECT})()`);
      out.push({dev, view, spots: r, overlaps: ov.map(o => o.ratio + ' ' + o.a + ' || ' + o.b)});
    }
    /* לחיצה אמיתית על מקום בצד ימין (בית המשפט, 5) – האם עוברים לעמוד? */
    let sp = (await page.$$('.spot'))[4]; let bb = await sp.boundingBox(); const vw = page.viewportSize();
    if (bb && (bb.x + bb.width / 2 > vw.width || bb.x + bb.width / 2 < 0)) { const al = await page.$('#all'); if (al) { await al.click(); await sleep(1800); } sp = (await page.$$('.spot'))[4]; bb = await sp.boundingBox(); }
    if (bb) { const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
      if (process.env.DBG) console.log('tap5', dev, JSON.stringify(bb), await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + '.' + e.className + ' ' + innerWidth + 'x' + innerHeight : 'none'; }, [x, y]));
      if (dev === 'iphone') await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
      await sleep(1500); out.push({dev, realTap5: page.url().replace(BASE, '')}); }
    out.push({dev, errs});
    await browser.close();
  }
  console.log(JSON.stringify(out, null, 1));
})();
