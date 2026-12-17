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

  // Сұрақ сөздері мен жалғаулықтар (kk / ru / en) — іздеуде еленбейді
  const STOP = new Set(("не қалай деген деп дегеніміз бұл осы сол және мен пен бен үшін қандай неге қай қайда қашан керек ма ме ба бе па пе ғой туралы бойынша жасаймын жасау істейді істеу түсіндір айтшы бер маған жазамын жазу жазады жазамыз жазылады " +
    "что как это такое в во на и для по о об про ли сделать делать работает нужно можно зачем почему где какой какая какие чем от до из у же а или мне объясни расскажи написать пишется " +
    "what is are how the a an in of to do does i use used work works why when and for with about explain me write").split(" ").map(fold));
  // Тіл атауы: "C", "Си" — бәрі C туралы, жалғыз тұрса ғана мағынасы бар
  const LANG = new Set(["c", "с", "си", "сі"].map(fold));
  // Синоним топтары: бір топтағы кез келген сөз қалғандарын да іздейді
  const SYN = [
    "синтаксис syntax грамматика жазылуы",
    "цикл циклы loop loops for while қайталау итерация",
    "условие условия шарт шарттар condition conditional if else ветвление тармақталу",
    "функция функции function functions процедура метод",
    "переменная переменные айнымалы variable variables",
    "массив массивы array arrays",
    "строка строки жол жолдар string strings",
    "указатель указатели көрсеткіш pointer pointers адрес address",
    "память памяти жад memory",
    "сортировка сортировки сұрыптау sort sorting",
    "поиск іздеу search searching",
    "ошибка ошибки қате қателер error errors bug баг",
    "структура структуры struct құрылым",
    "список списки тізім list",
    "таблица кесте table",
    "сложность күрделілік complexity асимптотика скорость жылдамдық",
    "компиляция компилятор compile compiler компиляциялау",
    "вывод вывести выводить печать шығару output print printf",
    "ввод енгізу input get_int scanf",
    "число числа сан сандар number int integer",
    "дробь дробное бөлшек float double",
    "текст мәтін text",
    "тип типы типтер type types",
    "рекурсия recursion рекурсивті",
    "файл файлы file files",
    "хеш хэш hash хеширование",
    "дерево деревья ағаш tree trees",
    "стек stack", "очередь кезек queue",
    "шифр шифрование cipher шифрлау encrypt",
    "символ символы таңба char character",
    "библиотека кітапхана library include",
    "аргумент аргументы argument arguments параметр parameter",
    "отладка дебаг debug debugging отладчик",
    "сравнение сравнить сравнивать салыстыру compare comparison strcmp",
    "читать чтение прочитать оқу read fread fopen",
    "записать запись write fwrite",
    "объявить объявление жариялау declare declaration прототип prototype",
    "сегментации сегментация segmentation segfault",
    "утечка leak leaks",
    "логика логикалық логический boolean bool",
    "двоичный бинарный екілік binary"
  ].map(g => g.split(" ").map(fold));
  function synonyms(q) {
    const out = new Set();
    for (const g of SYN) if (g.some(w => w === q || (q.length >= 4 && w.length >= 4 && (w.startsWith(q) || q.startsWith(w))))) g.forEach(w => w !== q && out.add(w));
    return [...out];
  }
  function queryTokens(query) {
    let qt = Array.from(new Set(tokens(query)));
    const content = qt.filter(q => !STOP.has(q) && !LANG.has(q) && q.length > 1);
    if (content.length) qt = content;
    else if (qt.some(q => LANG.has(q))) qt = ["синтаксис"];      // тек "C" / "Си" -> C синтаксисі
    else qt = qt.filter(q => q.length > 1);
    return qt.map(q => ({ q, alts: synonyms(q) }));
  }
  // Бояу үшін: сұраудың сөздері + синонимдері
  function expand(query) { const out = []; for (const x of queryTokens(query)) out.push(x.q, ...x.alts); return out; }

  function scoreToken(x, toks) {
    let fb = 0;
    for (const tok of toks) {
      let m = match(x.q, tok);
      if (m < 1) for (const a of x.alts) { const ma = (a === tok ? 1 : match(a, tok, true)) * 0.9; if (ma > m) m = ma; }
      if (m > fb) { fb = m; if (m >= 1) break; }
    }
    return fb;
  }
  function search(query, weekFilter, _relaxed) {
    const qt = queryTokens(query);
    if (!qt.length) return [];
    const need = _relaxed || qt.length === 1 ? 1 : Math.ceil(qt.length * 0.6);
    const fq = fold(query).trim();
    const out = [];
    for (const d of DOCS) {
      if (weekFilter && d.t.w !== weekFilter) continue;
      let total = 0, matched = 0; const fieldScore = {};
      for (const x of qt) {
        let best = 0;
        for (const [name, w] of FIELDS) {
          const fb = scoreToken(x, d.tk[name]);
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
    // Барлық сөз табылмаса — ең жақын тақырыптарды көрсету
    if (!out.length && !_relaxed && qt.length > 1) return search(query, weekFilter, true).map(r => (r.partial = true, r));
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
  return { fold, tokens, build, search, highlight, snippet, esc, match, expand };
})();
if (typeof module !== "undefined") module.exports = Engine;
