// גלאי חפיפות: מוצא טקסטים ואלמנטים שעולים אחד על השני במסך הנוכחי.
// רץ בתוך הדף (page.evaluate). מחזיר רשימה של {a,b,ra,rb,ratio,x,y}.
// מה נחשב: רק אלמנטים שבאמת נצבעים בנקודת החפיפה (בדיקת שכבות עם pointer-events מאולץ).
// מה לא נחשב: מה שמוסתר בכוונה מתחת לחלון קופץ (cb-veil/cb-intro), יד הקישוט, חותמת, קנבס.
module.exports = function detectOverlaps() {
  const W = innerWidth, H = innerHeight;
  const SKIP = '.cb-hand,.stamp,canvas,.cb-drag,.cb-toast,.bird,script,style,svg defs';
  const CHROME = 'button,a,[role=button],.stk,.hot,.tag,.cb-bubble,.stormhud,.cb-mute,.cb-title,.cb-why,.cb-tray,.goldtray,.cb-ribbon,.cb-eng,.cb-home,.spot,.lbl,#hqb,.brand,.timer,.tmr,.crate,.gc,.stormc,.pt,.chip';
  const vis = e => { if (!e.checkVisibility || !e.checkVisibility({opacityProperty: true, visibilityProperty: true})) return false;
    for (let p = e; p && p !== document.body; p = p.parentElement) { if (+getComputedStyle(p).opacity < 0.15) return false; } return true; };
  const clip = r => { const x1 = Math.max(0, r.left), y1 = Math.max(0, r.top), x2 = Math.min(W, r.right), y2 = Math.min(H, r.bottom);
    return x2 - x1 > 2 && y2 - y1 > 2 ? {x1, y1, x2, y2} : null; };
  const desc = e => { const c = (e.className && e.className.baseVal === undefined ? e.className : '').toString().trim().split(/\s+/).slice(0, 2).join('.');
    const t = (e.innerText || e.getAttribute('aria-label') || e.getAttribute('alt') || '').replace(/[\u0591-\u05C7]/g, '').replace(/\s+/g, ' ').trim().slice(0, 28);
    return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (c ? '.' + c : '') + (t ? ' "' + t + '"' : ''); };
  const items = [];
  const seen = new Set();
  // 1) טקסטים: אלמנט עם צומת טקסט ישיר – התיבה הצמודה של הטקסט עצמו
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = tw.nextNode());) {
    if (!n.nodeValue.trim()) continue; const e = n.parentElement; if (!e || e.closest(SKIP)) continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    for (const r of rg.getClientRects()) { const c = clip(r); if (c && r.width * r.height > 30) items.push({e, c, text: true}); }
    seen.add(e);
  }
  // 2) כפתורים, תוויות ורכיבי ממשק
  for (const e of document.querySelectorAll(CHROME)) {
    if (e.closest(SKIP)) continue; const r = e.getBoundingClientRect(); const c = clip(r);
    if (!c || (c.x2 - c.x1) * (c.y2 - c.y1) > W * H * 0.4) continue; items.push({e, c, text: false});
  }
  // אזור לחיצה שקוף (בלי רקע, מסגרת, צל או תוכן) אינו "אלמנט שעולה" – מדלגים
  const ghost = e => { if (e.innerText && e.innerText.trim()) return false; if (e.querySelector('img,svg,canvas')) return false; const c = getComputedStyle(e), b = getComputedStyle(e, '::before');
    const clear = st => (st.backgroundColor === 'rgba(0, 0, 0, 0)' || st.backgroundColor === 'transparent') && st.backgroundImage === 'none' && st.boxShadow === 'none' && (parseFloat(st.borderTopWidth) === 0 || st.borderTopStyle === 'none') && (st.outlineStyle === 'none' || parseFloat(st.outlineWidth) === 0);
    return clear(c) && (b.content === 'none' || b.content === 'normal' || clear(b)); };
  const ok = items.filter(i => vis(i.e) && !ghost(i.e));
  const st = document.createElement('style'); st.textContent = '*{pointer-events:auto!important}'; document.head.appendChild(st);
  const out = [], keys = new Set();
  for (let i = 0; i < ok.length; i++) for (let j = i + 1; j < ok.length; j++) {
    const A = ok[i], B = ok[j]; if (A.e === B.e || A.e.contains(B.e) || B.e.contains(A.e)) continue;
    if (!A.text && !B.text && (A.e.closest('.cb-tray,.goldtray') && B.e.closest('.cb-tray,.goldtray'))) continue;
    const x1 = Math.max(A.c.x1, B.c.x1), y1 = Math.max(A.c.y1, B.c.y1), x2 = Math.min(A.c.x2, B.c.x2), y2 = Math.min(A.c.y2, B.c.y2);
    if (x2 - x1 < 6 || y2 - y1 < 6) continue;
    const ia = (x2 - x1) * (y2 - y1), small = Math.min((A.c.x2 - A.c.x1) * (A.c.y2 - A.c.y1), (B.c.x2 - B.c.x1) * (B.c.y2 - B.c.y1));
    const ratio = ia / small; if (ratio < 0.12) continue;
    const x = (x1 + x2) / 2, y = (y1 + y2) / 2, stack = document.elementsFromPoint(x, y);
    const fa = stack.findIndex(s => A.e === s || A.e.contains(s)), fb = stack.findIndex(s => B.e === s || B.e.contains(s));
    if (fa < 0 || fb < 0) continue; // אחד מהם חתוך/מוסתר בנקודה הזו
    const lo = Math.min(fa, fb), hi = Math.max(fa, fb), bottom = fa > fb ? A.e : B.e;
    if (stack.slice(lo + 1, hi).some(s => s.matches('.cb-veil,.cb-intro,.cb-dim.on') && !s.contains(bottom))) continue; // מוסתר בכוונה מתחת לחלון
    const a = desc(A.e), b = desc(B.e), k = [a, b].sort().join(' | '); if (keys.has(k)) continue; keys.add(k);
    const zn = e => e.closest('.cb-guide') ? 'guide' : e.closest('.world') ? 'world' : e.closest('.cb-veil,.cb-intro') ? 'veil' : 'ui';
    out.push({za: zn(A.e), zb: zn(B.e), a, b, kind: (A.text ? 'T' : 'E') + (B.text ? 'T' : 'E'), ratio: +ratio.toFixed(2), x: Math.round(x), y: Math.round(y),
      box: [Math.round(x1), Math.round(y1), Math.round(x2 - x1), Math.round(y2 - y1)]});
  }
  st.remove();
  return out;
};
