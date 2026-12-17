// ===== Іздеу қозғалтқышы (fuzzy, kk/ru/en) =====
const Engine = (function () {
  const MAP = { "ә":"а","ғ":"г","қ":"к","ң":"н","ө":"о","ұ":"у","ү":"у","һ":"х","і":"и","ё":"е","й":"и","ы":"и","ъ":"","ь":"" };
  function fold(s) {
    s = (s || "").toLowerCase();
    let o = "";
    for (const ch of s) o += (ch in MAP ? MAP[ch] : ch);
    return o;
  }
  const WRE = /[\p{L}\p{N}_]+/gu;
  function tokens(s) { return fold(s).match(WRE) || []; }

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        cur[j] = v; if (v < best) best = v;
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  // q (қатыстық), d — екеуі де fold-талған. Қайтарады 0..1
  function match(q, d, strict) {
    if (q === d) return 1;
    const ql = q.length, dl = d.length;
    if (ql >= 2 && d.startsWith(q)) return 0.85;
    if (dl >= 4 && q.startsWith(d)) return 0.78;           // жұрнақ: көрсеткіштер ~ көрсеткіш
    let p = 0; const m = Math.min(ql, dl);
    while (p < m && q[p] === d[p]) p++;
    if (p >= 5 && p >= 0.7 * Math.max(ql, dl) - 1) return 0.62;
    if (!strict && ql >= 3 && d.includes(q)) return 0.5;
    const k = ql <= 3 ? 0 : ql <= 7 ? 1 : 2;
    if (k && dl >= 3) {
      const e = lev(q, d, k);
      if (e <= k) return 0.7 - 0.15 * (e - 1);
      // префикс бойынша typo ("pointr" -> "pointer")
      if (dl > ql) { const e2 = lev(q, d.slice(0, ql), k); if (e2 <= k) return 0.55; }
    }
    return 0;
  }

  const FIELDS = [["title", 6, "тақырып"], ["tags", 4, "тег"], ["terms", 3, "термин"], ["summary", 2, "түсініктеме"], ["code", 1.6, "код"], ["bad", 1.2, "қате"]];
  let DOCS = [];
  function build(topics) {
    DOCS = topics.map(t => {
      const f = {
        title: t.t + " " + t.id,
        tags: t.tags,
        terms: t.terms.map(x => x[0] + " " + x[1]).join(" "),
        summary: t.s,
        code: t.code.c,
        bad: t.bad.join(" ")
      };
      const tk = {}, raw = {};
      for (const [name] of FIELDS) { raw[name] = f[name]; tk[name] = Array.from(new Set(tokens(f[name]))); }
      return { t, tk, raw, ftitle: fold(f.title), full: fold(f.title + " " + f.tags + " " + f.summary) };
    });
  }

  function search(query, weekFilter) {
    const qt = Array.from(new Set(tokens(query)));
    if (!qt.length) return [];
    const need = qt.length === 1 ? 1 : Math.ceil(qt.length * 0.6);
    const fq = fold(query).trim();
    const out = [];
    for (const d of DOCS) {
      if (weekFilter && d.t.w !== weekFilter) continue;
      let total = 0, matched = 0; const fieldScore = {};
      for (const q of qt) {
        let best = 0;
        for (const [name, w] of FIELDS) {
          let fb = 0;
          for (const tok of d.tk[name]) { const m = match(q, tok); if (m > fb) { fb = m; if (m === 1) break; } }
          if (fb > 0) { fieldScore[name] = (fieldScore[name] || 0) + fb * w; }
          if (fb * w > best) best = fb * w;
        }
        if (best > 0.4) { matched++; total += best; }
      }
      if (matched < need) continue;
      // толық сөз тіркесі бонусы
      if (fq.length > 2 && d.full.includes(fq)) total += 3;
      if (fq.length > 2 && d.ftitle.includes(fq)) total += 4;
      total *= 0.6 + 0.4 * (matched / qt.length);
      let bestField = "summary", bs = -1;
      for (const k in fieldScore) if (fieldScore[k] > bs) { bs = fieldScore[k]; bestField = k; }
      out.push({ t: d.t, score: total, field: bestField });
    }
    out.sort((a, b) => b.score - a.score);
    const top = out.length ? out[0].score : 0;
    return out.filter(r => r.score >= top * 0.22);
  }

  // Мәтінде сәйкес сөздерді <mark> ету (HTML қауіпсіз)
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function highlight(text, qt) {
    if (!qt || !qt.length) return esc(text);
    let out = "", last = 0;
    WRE.lastIndex = 0;
    let m;
    const re = /[\p{L}\p{N}_]+/gu;
    while ((m = re.exec(text))) {
      const w = fold(m[0]);
      let hit = false;
      for (const q of qt) { if (match(q, w, true) >= 0.62 || (q.length >= 3 && w.includes(q))) { hit = true; break; } }
      out += esc(text.slice(last, m.index));
      out += hit ? "<mark>" + esc(m[0]) + "</mark>" : esc(m[0]);
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }
  // Сәйкес келетін сөздің төңірегінен үзінді
  function snippet(text, qt, len) {
    len = len || 170;
    text = text.replace(/\s+/g, " ").trim();
    let pos = -1;
    const re = /[\p{L}\p{N}_]+/gu; let m;
    outer: while ((m = re.exec(text))) {
      const w = fold(m[0]);
      for (const q of qt) if (match(q, w, true) >= 0.62 || (q.length >= 3 && w.includes(q))) { pos = m.index; break outer; }
    }
    if (pos < 0 || text.length <= len) return text.length > len ? text.slice(0, len) + "…" : text;
    let s = Math.max(0, pos - 50), e = Math.min(text.length, s + len);
    return (s > 0 ? "…" : "") + text.slice(s, e) + (e < text.length ? "…" : "");
  }
  return { fold, tokens, build, search, highlight, snippet, esc, match };
})();
if (typeof module !== "undefined") module.exports = Engine;
