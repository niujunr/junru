// 「AI 用量」页的图表和数字，中文页 usage.html 和英文页 en/usage.html 共用。
// 页面语言看 <html lang>，所有显示的文字都在下面的 TEXT 里。
(function () {
  var EN = /^en/i.test(document.documentElement.lang);
  var NS = 'http://www.w3.org/2000/svg';
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WD_ZH = '日一二三四五六';
  var WD_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  var TEXT = EN ? {
    total: 'Total',
    estimate: 'ChatGPT figure is an estimate',
    seen: 'Used Claude, but no Token record for this day',
    none: 'No use',
    calLabel: function (a, b) { return 'Usage calendar, ' + a + ' to ' + b; },
    heroLabel: function (y, m) { return 'Total since ' + MONTHS_LONG[m - 1] + ' ' + y; },
    heroWord: 'Tokens',
    heroDays: function (n) { return 'across <strong>' + n + (n === 1 ? ' day' : ' days') + '</strong>'; },
    monthAdded: function (m, v) { return '+' + v + ' in ' + MONTHS_LONG[m - 1]; },
    streak: 'Current streak', peak: 'Busiest day', last30: 'Last 30 days',
    asOfDay: function (k) { return 'As of ' + md(k); },
    days: function (n) { return n + (n === 1 ? ' day' : ' days'); },
    curveLabel: 'Cumulative Tokens over time, stacked by tool',
    quietLabel: function (s) { return 'Light use, ' + s; },
    milestone: function (d, v) { return v + ' on ' + d; },
    todayLabel: function (v) { return 'Today ' + v; },
    cumTo: 'Total up to this day',
    thatDay: 'That day',
    thDate: 'Date', thMix: 'Mix', est: 'est.', todayRow: 'Today, still counting',
    monthHead: function (y, m) { return MONTHS_LONG[m - 1] + ' ' + y; },
    showAll: function (n) { return 'Show all ' + n + ' days'; },
    showLess: function (n) { return 'Show the latest ' + n + ' days'; },
    otherModels: function (n) { return n + ' other models'; },
    showAllModels: function (n) { return 'Show all ' + n + ' models'; },
    showTopModels: function (n) { return 'Show the top ' + n + ' models'; },
    updated: function (s) { return 'Updated automatically · ' + s; },
    thTool: 'Tool', thModel: 'Model', thTokens: 'Tokens',
    loadError: 'Usage data couldn’t be loaded. Please refresh later.',
    modelNames: { 'Grok 对话': 'Grok chat' },
    ghSub: 'Code commits, pull requests and issues since September 2026, aligned with the AI usage calendar above.',
    ghPastYear: 'Past 12 months', ghActiveDays: 'Active days', ghPeak: 'Busiest day', ghLast30: 'Last 30 days',
    ghInclPrivate: 'incl. private',
    ghContribs: function (n) { return n + (n === 1 ? ' contribution' : ' contributions'); },
    ghNone: 'No GitHub contributions',
    ghAiTokens: 'AI Tokens',
    ghCalLabel: function (a, b) { return 'GitHub activity calendar, ' + a + ' to ' + b; },
  } : {
    total: '合计',
    estimate: 'ChatGPT 的数字是估算',
    seen: '用过 Claude，但没有当天的 Token 记录',
    none: '没用',
    calLabel: function (a, b) { return '使用日历，' + a + ' 到 ' + b; },
    heroLabel: function (y, m) { return '自 ' + y + ' 年 ' + m + ' 月起，累计用了'; },
    heroWord: 'Token',
    heroDays: function (n) { return '分布在 <strong>' + n + ' 天</strong>里'; },
    monthAdded: function (m, v) { return m + ' 月新增 ' + v; },
    streak: '连续使用', peak: '单日最高', last30: '最近 30 天',
    asOfDay: function (k) { return '截至 ' + md(k); },
    days: function (n) { return n + ' 天'; },
    curveLabel: '累计 Token 随时间的变化，按工具叠起来',
    quietLabel: function (s) { return s + '，用得少'; },
    milestone: function (d, v) { return d + ' 破 ' + v; },
    todayLabel: function (v) { return '今天 ' + v; },
    cumTo: '截至这天的累计',
    thatDay: '当天',
    thDate: '日期', thMix: '构成', est: '估算', todayRow: '今天，还没结束',
    monthHead: function (y, m) { return y + '年' + m + '月'; },
    showAll: function (n) { return '显示全部 ' + n + ' 天'; },
    showLess: function (n) { return '只显示最近 ' + n + ' 天'; },
    otherModels: function (n) { return '其他 ' + n + ' 个模型'; },
    showAllModels: function (n) { return '显示全部 ' + n + ' 个模型'; },
    showTopModels: function (n) { return '只显示前 ' + n + ' 个模型'; },
    updated: function (s) { return '最近自动更新：' + s; },
    thTool: '工具', thModel: '模型', thTokens: 'Token',
    loadError: '用量数据暂时加载不出来，请稍后刷新。',
    modelNames: {},
    ghSub: '自 2026 年 9 月起的代码提交、PR 与 Issue 活跃度，与上方 AI 用量日历按同一时间轴对齐。',
    ghPastYear: '近一年贡献', ghActiveDays: '活跃天数', ghPeak: '单日最高', ghLast30: '最近 30 天',
    ghInclPrivate: '含私有库',
    ghContribs: function (n) { return n + ' 次贡献'; },
    ghNone: '当天无 GitHub 贡献',
    ghAiTokens: '当日 AI 用量',
    ghCalLabel: function (a, b) { return 'GitHub 贡献日历，' + a + ' 到 ' + b; },
  };

  // 按厂商分四栏，数据文件里的各个工具归到对应的厂商下。
  // 颜色写在 styles.css 的 .usage-key-*（图例、圆点、构成条）和 .usage-area-*（累计曲线）里
  var GROUPS = [
    { id: 'claude', name: 'Claude', tools: ['claude_code', 'cowork'] },
    { id: 'chatgpt', name: 'ChatGPT', tools: ['chatgpt', 'codex'], prefer: true },
    { id: 'grok', name: 'Grok', tools: ['grok'] },
    { id: 'gemini', name: 'Gemini', tools: ['antigravity'] },
  ];
  var STACK = GROUPS.map(function (g) { return g.id; });
  // 总览、累计曲线、日历筛选和每日明细的顺序：加载数据后按累计用量从大到小自动排（曲线里从下往上叠）
  var ORDER = ['chatgpt', 'claude', 'gemini', 'grok'];
  function zeros() { var o = {}; ORDER.forEach(function (id) { o[id] = 0; }); return o; }
  function sumOf(o) { return ORDER.reduce(function (s, id) { return s + (o[id] || 0); }, 0); }
  // 累计曲线上的事件标注
  var EVENTS = [
  ];
  function eventOn(k) { return EVENTS.filter(function (e) { return e.day === k; })[0] || null; }
  function eventText(ev) { return EN ? (md(ev.day) + ' · ' + ev.en) : (md(ev.day) + ' ' + ev.zh); }
  var SHOW_DAYS = 10, SHOW_MODELS = 10;
  var CAL_START = '2026-09-01';
  var D = null, OFFICIAL = null;
  var state = { tool: 'all', scale: 'linear', expanded: false, modelsExpanded: false };
  var $ = function (s) { return document.querySelector(s); };

  // 动效：只在第一次滚到时播一次；浏览器不支持或系统开了"减少动态效果"就直接显示最终画面
  var MOTION = 'IntersectionObserver' in window && 'requestAnimationFrame' in window &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // 图表要露出大半才开始，免得在屏幕底边刚冒头时就播完了
  function whenSeen(node, fn, share) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { threshold: share || 0.3 });
    io.observe(node);
  }
  function tween(ms, ease, onFrame, onDone) {
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / ms);
      onFrame(ease(p));
      if (p < 1) requestAnimationFrame(step); else if (onDone) onDone();
    }
    requestAnimationFrame(step);
  }
  function easeOut(p) { return 1 - Math.pow(1 - p, 3); }
  function easeInOut(p) { return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }

  // ---------- 格式化 ----------
  function trim(s) { return s.replace(/\.0+$|(\.\d*?)0+$/, '$1'); }
  function num(n) {
    if (EN) {
      if (n >= 1e9) return trim((n / 1e9).toFixed(n >= 1e10 ? 1 : 2)) + 'B';
      if (n >= 1e6) return trim((n / 1e6).toFixed(n >= 1e8 ? 0 : 1)) + 'M';
      if (n >= 1e3) return trim((n / 1e3).toFixed(n >= 1e5 ? 0 : 1)) + 'K';
      return Math.round(n).toLocaleString('en-US');
    }
    if (n >= 1e8) return trim((n / 1e8).toFixed(n >= 1e10 ? 0 : n >= 1e9 ? 1 : 2)) + ' 亿';
    if (n >= 1e4) return trim((n / 1e4).toFixed(n >= 1e6 ? 0 : 1)) + ' 万';
    return Math.round(n).toLocaleString('zh-CN');
  }
  // 把 "98.3 亿" / "9.83B" 拆成数字和单位，给总览的大数字用
  function splitNum(n) {
    var s = num(n), m = EN ? s.match(/^([\d.,]+)([KMB]?)$/) : s.match(/^([\d.,]+)\s*(\S*)$/);
    return m ? [m[1], m[2]] : [s, ''];
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- 日期 ----------
  function parseDay(s) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function key(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function diff(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 864e5); }
  function md(s) { var d = parseDay(s); return EN ? MONTHS[d.getMonth()] + ' ' + d.getDate() : (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
  function ymd(s) { var d = parseDay(s); return EN ? md(s) + ', ' + d.getFullYear() : d.getFullYear() + '年' + md(s); }
  function dayLabel(s) { var d = parseDay(s); return EN ? WD_EN[d.getDay()] + ', ' + ymd(s) : ymd(s) + ' 周' + WD_ZH[d.getDay()]; }
  function rowDate(s) { var d = parseDay(s); return EN ? WD_EN[d.getDay()] + ', ' + md(s) : md(s) + ' 周' + WD_ZH[d.getDay()]; }
  function monthLabel(d) { return EN ? MONTHS[d.getMonth()] : (d.getMonth() + 1) + '月'; }
  function span(a, b) { return EN ? md(a) + '–' + md(b) : md(a) + '到' + md(b); }

  // ---------- 派生数据 ----------
  function group(id) { return GROUPS.filter(function (g) { return g.id === id; })[0]; }
  function groupOfTool(tool) { return GROUPS.filter(function (g) { return g.tools.indexOf(tool) >= 0; })[0]; }
  function groupTotal(r, id) {
    var g = group(id); if (!r) return 0;
    if (g.prefer) { for (var i = 0; i < g.tools.length; i++) if (r[g.tools[i]] != null) return r[g.tools[i]]; return 0; }
    return g.tools.reduce(function (s, t) { return s + (r[t] || 0); }, 0);
  }
  function localEstimate(k) { var r = D.days[k]; return r && r.chatgpt == null && r.codex && D.estimated.indexOf(k) >= 0; }
  function dayTotal(k, id) {
    var r = D.days[k]; if (!r) return 0;
    if (id && id !== 'all') return groupTotal(r, id);
    return STACK.reduce(function (s, g) { return s + groupTotal(r, g); }, 0);
  }
  function ghCount(k) {
    return (D && D.github && D.github.days && D.github.days[k]) || 0;
  }
  function shanghaiClock() { return new Date(Date.now() + 8 * 3600000); }
  function today() { return shanghaiClock().toISOString().slice(0, 10); }
  function snapshotDay() {
    var stamp = /^\d{4}-\d{2}-\d{2}/.exec(D.updated || '');
    return stamp ? stamp[0] : usedDays().pop() || today();
  }
  function usedDays() {
    var set = {};
    Object.keys(D.days).forEach(function (k) { if (dayTotal(k) > 0) set[k] = 1; });
    D.seen.forEach(function (k) { set[k] = 1; });
    return Object.keys(set).sort();
  }
  function vendorTotals() {
    var t = zeros();
    Object.keys(D.days).forEach(function (k) { ORDER.forEach(function (id) { t[id] += groupTotal(D.days[k], id); }); });
    var pick = function (id) { var o = OFFICIAL && OFFICIAL[id]; return o && o.tokens ? o : null; };
    var gpt = D.chatgpt && D.chatgpt.lifetime ? { tokens: D.chatgpt.lifetime, asOf: D.chatgpt.asOf } : pick('codex');
    if (gpt) t.chatgpt = Math.max(t.chatgpt, gpt.tokens);
    var gk = pick('grok');
    if (gk) t.grok = Math.max(t.grok, gk.tokens);
    return { totals: t, gpt: gpt, grokOfficial: gk };
  }

  // ---------- 提示框 ----------
  var tip = $('#tip');
  function showTip(e, html) {
    tip.innerHTML = html; tip.hidden = false;
    var w = tip.offsetWidth, h = tip.offsetHeight, x = e.clientX + 14, y = e.clientY + 16;
    if (x + w > innerWidth - 8) x = Math.max(8, e.clientX - w - 14);
    if (y + h > innerHeight - 8) y = Math.max(8, e.clientY - h - 12);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function hideTip() { tip.hidden = true; }
  function row(a, b) { return '<div class="usage-tip-row"><span>' + a + '</span><span>' + b + '</span></div>'; }
  function keyDot(id) { return '<i class="usage-dot usage-key-' + id + '"></i>'; }
  function dayTip(k) {
    var r = D.days[k], ev = eventOn(k), gh = ghCount(k), html = '<b>' + dayLabel(k) + '</b>';
    if (ev) html += '<div class="usage-tip-note">' + esc(EN ? ev.en : ev.zh) + '</div>';
    if (r) {
      ORDER.forEach(function (id) { var v = groupTotal(r, id); if (v) html += row(keyDot(id) + group(id).name, num(v)); });
      html += row(TEXT.total, num(dayTotal(k)));
      if (gh) html += row(keyDot('github') + 'GitHub', TEXT.ghContribs(gh));
      if (localEstimate(k)) html += '<div class="usage-tip-note">' + TEXT.estimate + '</div>';
      return html;
    }
    if (D.seen.indexOf(k) >= 0) html += '<div>' + TEXT.seen + '</div>';
    else html += '<div>' + TEXT.none + '</div>';
    if (gh) html += row(keyDot('github') + 'GitHub', TEXT.ghContribs(gh));
    return html;
  }
  function ghTip(k) {
    var gh = ghCount(k), ai = dayTotal(k), html = '<b>' + dayLabel(k) + '</b>';
    html += gh ? row(keyDot('github') + 'GitHub', TEXT.ghContribs(gh)) : '<div>' + TEXT.ghNone + '</div>';
    if (ai > 0) html += row(TEXT.ghAiTokens, num(ai));
    return html;
  }
  function bindTips(root, attr, fn) {
    if (!root) return;
    var a = attr || 'data-day', tipFn = fn || dayTip;
    var on = function (e) { var t = e.target.closest('[' + a + ']'); if (t) showTip(e, tipFn(t.getAttribute(a))); else hideTip(); };
    root.addEventListener('pointermove', on);
    root.addEventListener('pointerdown', on);
    root.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') hideTip(); });
  }
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('[data-day], [data-gh-day], .usage-curve')) hideTip(); });

  // ---------- SVG ----------
  function svg(w, h, label) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('width', w); s.setAttribute('height', h); s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', label);
    return s;
  }
  function el(parent, tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    parent.appendChild(n); return n;
  }
  function niceTicks(max, n) {
    if (max <= 0) return { top: 1, ticks: [0, 1] };
    var rough = max / n, pow = Math.pow(10, Math.floor(Math.log10(rough)));
    var step = [1, 2, 2.5, 5, 10].map(function (f) { return f * pow; }).filter(function (s) { return s >= rough; })[0];
    var top = Math.ceil(max / step) * step, ticks = [];
    for (var v = 0; v <= top + step / 2; v += step) ticks.push(v);
    return { top: top, ticks: ticks };
  }
  function logTicks(minVal, maxVal) {
    var loExp = Math.floor(Math.log10(Math.max(1, minVal)));
    var lo = Math.pow(10, loExp);
    var hiExp = Math.floor(Math.log10(Math.max(lo * 10, maxVal)));
    var hi = Math.pow(10, hiExp + 1);
    var mults = [1, 2, 5];
    for (var i = 0; i < mults.length; i++) {
      var cand = mults[i] * Math.pow(10, hiExp);
      if (cand >= maxVal * 1.15) { hi = cand; break; }
    }
    var ticks = [];
    for (var e = loExp; e <= hiExp + 1; e++) {
      for (var j = 0; j < mults.length; j++) {
        var v = mults[j] * Math.pow(10, e);
        if (v >= lo * 0.999 && v <= hi * 1.001) ticks.push(v);
      }
    }
    return { min: lo, top: hi, ticks: ticks };
  }
  function legendHTML() {
    return ORDER.map(function (id) { return '<span><i class="usage-swatch usage-key-' + id + '"></i>' + group(id).name + '</span>'; }).join('');
  }

  // ---------- 总览 ----------
  function formatUpdated(s) {
    var m = s && s.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2})(?:\s+([+-]\d{2})(\d{2}))?/);
    if (!m) return s || '';
    var day = m[1] + '-' + m[2] + '-' + m[3];
    var tz = m[5] ? ' UTC' + (m[5] === '+00' ? '' : (+m[5] >= 0 ? '+' + +m[5] : +m[5])) + (m[6] && m[6] !== '00' ? ':' + m[6] : '') : '';
    return EN ? (ymd(day) + ', ' + m[4] + tz) : (ymd(day) + ' ' + m[4]);
  }
  function renderHero(anim) {
    var upd = $('#usage-updated');
    if (upd && D.updated) { upd.textContent = TEXT.updated(formatUpdated(D.updated)); upd.hidden = false; }
    var v = vendorTotals(), t = v.totals, all = sumOf(t);
    var used = usedDays();
    if (D.first) { var f = parseDay(D.first); $('#hero-label').textContent = TEXT.heroLabel(f.getFullYear(), f.getMonth() + 1); }
    var parts = splitNum(all);
    var heroNum = $('#hero-number');
    heroNum.innerHTML = esc(parts[0]) + (parts[1] ? '<span>' + esc(parts[1]) + '</span>' : '') + '<span>' + TEXT.heroWord + '</span>';
    $('#hero-days').innerHTML = TEXT.heroDays(used.length);

    // 这个月新增多少
    var asOf = snapshotDay(), now = parseDay(asOf), prefix = asOf.slice(0, 7), monthSum = 0;
    Object.keys(D.days).forEach(function (k) { if (k.slice(0, 7) === prefix) monthSum += dayTotal(k); });
    var chip = $('#hero-month');
    chip.hidden = !(monthSum > 0);
    chip.textContent = monthSum > 0 ? TEXT.monthAdded(now.getMonth() + 1, num(monthSum)) : '';

    $('#hero-vendors').innerHTML = ORDER.map(function (id) {
      var share = all ? t[id] / all * 100 : 0;
      return '<div class="usage-vendor">' +
        '<span class="usage-vendor-name"><i class="usage-swatch usage-key-' + id + '"></i>' + group(id).name + '</span>' +
        '<span class="usage-vendor-bar"><i class="usage-key-' + id + '" data-w="' + share.toFixed(1) + '%" style="width:' + (anim ? 0 : share.toFixed(1)) + '%"></i></span>' +
        '<span class="usage-vendor-total">' + num(t[id]) + '</span>' +
        '<span class="usage-vendor-share">' + (share >= 10 ? share.toFixed(0) : share.toFixed(1)) + '%</span>' +
        '</div>';
    }).join('');

    // 连续使用、单日最高、最近 30 天
    var set = {}; used.forEach(function (k) { set[k] = 1; });
    var cur = 0, d = now;
    if (!set[key(d)]) d = addDays(d, -1);
    var streakEnd = key(d);
    while (set[key(d)]) { cur++; d = addDays(d, -1); }
    var peakDay = null, peak = 0;
    Object.keys(D.days).forEach(function (k) { var x = dayTotal(k); if (x > peak) { peak = x; peakDay = k; } });
    var last30 = 0;
    for (var i = 0; i < 30; i++) last30 += dayTotal(key(addDays(now, -i)));
    $('#hero-mini').innerHTML = [
      [TEXT.streak, TEXT.days(cur) + '<small>' + TEXT.asOfDay(cur ? streakEnd : asOf) + '</small>'],
      [TEXT.peak, num(peak) + (peakDay ? '<small>' + md(peakDay) + '</small>' : '')],
      [TEXT.last30, num(last30)],
    ].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('');

    // 大数字从 0 滚到当前值（单位不变，只滚数字），三条比例条依次伸到各自的长度
    if (!anim) return;
    var target = parseFloat(parts[0]), decimals = (parts[0].split('.')[1] || '').length;
    heroNum.firstChild.nodeValue = (0).toFixed(decimals);
    whenSeen(heroNum, function () {
      tween(1300, easeOut, function (e) { heroNum.firstChild.nodeValue = (target * e).toFixed(decimals); },
        function () { heroNum.firstChild.nodeValue = parts[0]; });
      Array.prototype.forEach.call(document.querySelectorAll('#hero-vendors .usage-vendor-bar i'), function (bar, i) {
        bar.style.transitionDelay = (0.15 + i * 0.12) + 's';
        bar.style.width = bar.getAttribute('data-w');
      });
    });
  }

  // ---------- 累计曲线 ----------
  // 从 CAL_START（2026-09-01）开始画，更早的用量算进起点，与下方两张热力图保持同一时间窗口
  function curveSeries() {
    var used = Object.keys(D.days).filter(function (k) { return dayTotal(k) > 0; }).sort();
    if (!used.length) return null;
    var end = snapshotDay();
    var start = end >= CAL_START ? CAL_START : used[0];
    var base = zeros();
    used.forEach(function (k) { if (k < start) ORDER.forEach(function (id) { base[id] += groupTotal(D.days[k], id); }); });
    var n = diff(start, end) + 1, cum = Object.assign({}, base), out = [];
    for (var j = 0; j < n; j++) {
      var k = key(addDays(parseDay(start), j)), r = D.days[k];
      ORDER.forEach(function (id) { cum[id] += groupTotal(r, id); });
      out.push(Object.assign({ k: k, day: dayTotal(k), all: sumOf(cum) }, cum));
    }
    return { start: start, pts: out, base: sumOf(base) };
  }
  // 最长的一段"用得少"：至少 21 天，每天都不到单日最高的 10%
  function quietRun(pts) {
    var max = Math.max.apply(null, pts.map(function (p) { return p.day; }).concat([0])), lim = max * 0.1;
    var best = null, runStart = -1;
    for (var i = 0; i <= pts.length; i++) {
      var quiet = i < pts.length && pts[i].day < lim;
      if (quiet && runStart < 0) runStart = i;
      if (!quiet && runStart >= 0) {
        if (!best || i - runStart > best[1] - best[0]) best = [runStart, i];
        runStart = -1;
      }
    }
    return best && best[1] - best[0] >= 21 ? { from: best[0], to: best[1] - 1 } : null;
  }
  function renderCurve(anim) {
    var box = $('#curve'), series = curveSeries();
    $('#curve-legend').innerHTML = legendHTML();
    if (!series) { box.replaceChildren(); return; }
    var pts = series.pts, n = pts.length;
    var W = Math.max(300, box.clientWidth), narrow = W < 560;
    var H = narrow ? 240 : 320, ml = 52, mr = 12, mt = 24, mb = 30;
    var pw = W - ml - mr, ph = H - mt - mb;
    var isLog = state.scale === 'log';
    var maxAll = pts[n - 1].all;
    var minPos = pts.reduce(function (m, p) { return p.all > 0 && p.all < m ? p.all : m; }, maxAll || 1);
    var nt = isLog ? logTicks(minPos, maxAll) : niceTicks(maxAll, 4);
    var top = nt.top, logMin = isLog ? Math.log10(nt.min) : 0, logSpan = isLog ? Math.max(0.01, Math.log10(top) - logMin) : 1;
    var x = function (i) { return ml + (n > 1 ? pw * i / (n - 1) : pw / 2); };
    var y = function (v) {
      if (!isLog) return mt + ph * (1 - v / top);
      var clamped = Math.max(nt.min, v);
      return mt + ph * (1 - (Math.log10(clamped) - logMin) / logSpan);
    };
    var quiet = quietRun(pts);

    var s = svg(W, H, TEXT.curveLabel);
    var pat = el(el(s, 'defs', {}), 'pattern', { id: 'usage-curve-stripes', width: 4, height: 4, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
    el(pat, 'rect', { width: 4, height: 4, class: 'usage-chatgpt-bg' });
    el(pat, 'line', { x1: 0, y1: 0, x2: 0, y2: 4, class: 'usage-chatgpt-line' });
    if (quiet) el(s, 'rect', { x: x(quiet.from), y: mt, width: Math.max(1, x(quiet.to) - x(quiet.from)), height: ph, class: 'usage-curve-quiet' });
    nt.ticks.forEach(function (v, ti) {
      var isBase = isLog ? ti === 0 : !v;
      el(s, 'line', { x1: ml, x2: W - mr, y1: y(v), y2: y(v), class: isBase ? 'usage-base' : 'usage-grid' });
      el(s, 'text', { x: ml - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'usage-ax' }, v ? num(v).replace(' ', '') : '0');
    });
    // 月份刻度
    var lastX = -99;
    pts.forEach(function (p, i) {
      var d = parseDay(p.k);
      if ((d.getDate() === 1 || i === 0) && x(i) - lastX > 36) {
        el(s, 'line', { x1: x(i), x2: x(i), y1: mt + ph, y2: mt + ph + 5, class: 'usage-base' });
        el(s, 'text', { x: x(i), y: H - 8, class: 'usage-ax' }, monthLabel(d));
        lastX = x(i);
      }
    });
    // 按 ORDER 一层层往上叠面积；对数刻度下总曲线严格按 log10，下方各厂商面积按占比切分避免视觉失真
    var yBase = mt + ph;
    var yBand = function (p, val) {
      if (!isLog) return y(val);
      if (p.all <= 0) return yBase;
      var yTop = y(p.all);
      return yBase - (yBase - yTop) * (val / p.all);
    };
    var lineY = function (fn) { return pts.map(function (p, i) { return x(i).toFixed(1) + ',' + yBand(p, fn(p)).toFixed(1); }); };
    var below = function (j) { return function (p) { var s = 0; for (var i = 0; i < j; i++) s += p[ORDER[i]]; return s; }; };
    var layers = ORDER.map(function (id, j) { return { id: id, up: below(j + 1), low: below(j) }; });
    var plot = el(s, 'g', {}), clip = null;
    if (anim) {
      clip = el(el(el(s, 'defs', {}), 'clipPath', { id: 'usage-curve-clip' }), 'rect', { x: ml - 2, y: 0, width: 0, height: H });
      plot.setAttribute('clip-path', 'url(#usage-curve-clip)');
    }
    layers.forEach(function (L) {
      el(plot, 'path', { d: 'M' + lineY(L.up).join('L') + 'L' + lineY(L.low).reverse().join('L') + 'Z', class: 'usage-area-' + L.id });
    });
    el(plot, 'path', { d: 'M' + pts.map(function (p, i) { return x(i).toFixed(1) + ',' + y(p.all).toFixed(1); }).join('L'), class: 'usage-curve-line' });

    // 里程碑：累计第一次超过 1 亿、10 亿、50 亿、100 亿、200 亿……的那天
    var labels = [], marks = [], thresholds = [1e8, 1e9, 5e9, 1e10, 2e10, 5e10, 1e11, 2e11, 5e11, 1e12];
    thresholds.forEach(function (th) {
      if (series.base >= th) return;
      for (var i = 0; i < n; i++) if (pts[i].all >= th) { marks.push({ i: i, v: th, text: TEXT.milestone(md(pts[i].k), num(th)) }); break; }
    });
    // 每个里程碑一组（引线 + 圆点 + 标签），画到它的位置时再出现
    var reveal = [];
    var dot = function (px, py) { return 'M' + (px - 4.5).toFixed(1) + ',' + py.toFixed(1) + 'a4.5,4.5 0 1,0 9,0a4.5,4.5 0 1,0 -9,0'; };
    var last = pts[n - 1], lx = x(n - 1), ly = y(last.all);
    marks.forEach(function (m, j) {
      var px = x(m.i), py = y(m.v), right = px > ml + pw * 0.6;
      var g = el(s, 'g', { class: 'usage-ms' });
      var item = { x: px, nodes: [g] };
      if (!narrow) {
        var nearEnd = right && (lx - px) < 210;
        var dy = nearEnd ? -34 : -(30 + (j % 2) * 34);
        var dx = nearEnd ? -30 : (right ? -20 : 14);
        var labelY = Math.max(mt - 4, py + dy);
        el(g, 'path', { d: 'M' + px.toFixed(1) + ',' + py.toFixed(1) + 'L' + (px + dx * 0.72).toFixed(1) + ',' + (py + (labelY - py) * 0.72).toFixed(1), class: 'usage-curve-leader' });
        labels.push({ text: m.text, x: px + dx, y: labelY, end: right, item: item });
      }
      el(g, 'path', { d: dot(px, py), class: 'usage-curve-dot' });
      reveal.push(item);
    });
    // 关键事件标注：竖虚线标出当天位置，引线指向上方空白处
    EVENTS.forEach(function (ev) {
      var ei = -1;
      for (var i = 0; i < n; i++) if (pts[i].k === ev.day) { ei = i; break; }
      if (ei < 0) return;
      var px = x(ei), py = y(pts[ei].all);
      var lyEv = Math.max(mt + 4, py - (narrow ? 34 : 52));
      var g = el(s, 'g', { class: 'usage-ms' });
      el(g, 'line', { x1: px, x2: px, y1: py, y2: mt + ph, class: 'usage-curve-event-line' });
      el(g, 'path', { d: 'M' + px.toFixed(1) + ',' + py.toFixed(1) + 'L' + px.toFixed(1) + ',' + (lyEv + 10).toFixed(1), class: 'usage-curve-event-leader' });
      el(g, 'path', { d: dot(px, py), class: 'usage-curve-event-dot' });
      var item = { x: px, nodes: [g] };
      labels.push({ text: eventText(ev), x: px, y: lyEv, center: !narrow, end: narrow, cls: 'usage-curve-label--event', item: item });
      reveal.push(item);
    });
    var todayG = el(s, 'g', { class: 'usage-ms' });
    el(todayG, 'circle', { cx: lx, cy: ly, r: 4.5, class: 'usage-curve-pulse' });
    el(todayG, 'path', { d: dot(lx, ly), class: 'usage-curve-dot' });
    var todayItem = { x: lx, nodes: [todayG] };
    var endLabel = last.k === today() ? TEXT.todayLabel(num(last.all)) : TEXT.asOfDay(last.k) + ' · ' + num(last.all);
    labels.push({ text: endLabel, x: lx - 8, y: Math.max(mt - 4, ly - 22), end: true, item: todayItem });
    reveal.push(todayItem);

    // 悬停时显示竖线和那天的累计
    var cross = el(s, 'line', { x1: 0, x2: 0, y1: mt, y2: mt + ph, class: 'usage-curve-cross', visibility: 'hidden' });
    var hit = el(s, 'rect', { x: ml, y: mt, width: pw, height: ph, class: 'usage-curve-hit' });
    var move = function (e) {
      var rect = s.getBoundingClientRect(), px = e.clientX - rect.left;
      var i = Math.max(0, Math.min(n - 1, Math.round((px - ml) / pw * (n - 1))));
      var p = pts[i];
      cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('visibility', 'visible');
      var html = '<b>' + dayLabel(p.k) + '</b><div class="usage-tip-note">' + TEXT.cumTo + '</div>';
      var ev = eventOn(p.k);
      if (ev) html += '<div class="usage-tip-note">' + esc(EN ? ev.en : ev.zh) + '</div>';
      ORDER.forEach(function (id) { if (p[id]) html += row(keyDot(id) + group(id).name, num(p[id])); });
      html += row(TEXT.total, num(p.all)) + row(TEXT.thatDay, num(p.day));
      var gh = ghCount(p.k);
      if (gh) html += row(keyDot('github') + 'GitHub', TEXT.ghContribs(gh));
      showTip(e, html);
    };
    var leave = function (e) { if (e.pointerType !== 'touch') { cross.setAttribute('visibility', 'hidden'); hideTip(); } };
    hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerdown', move);
    hit.addEventListener('pointerleave', leave);

    var frag = document.createDocumentFragment();
    frag.appendChild(s);
    if (quiet && !narrow) {
      var q = document.createElement('span');
      q.className = 'usage-curve-note';
      q.style.left = ((x(quiet.from) + x(quiet.to)) / 2) + 'px';
      q.style.top = (mt + 8) + 'px';
      q.textContent = TEXT.quietLabel(span(pts[quiet.from].k, pts[quiet.to].k));
      frag.appendChild(q);
    }
    labels.forEach(function (l) {
      var t = document.createElement('span');
      t.className = 'usage-curve-label' + (l.cls ? ' ' + l.cls : '');
      t.style.left = l.x + 'px';
      t.style.top = l.y + 'px';
      t.style.transform = l.center ? 'translate(-50%, -50%)' : (l.end ? 'translate(-100%, -50%)' : 'translate(0, -50%)');
      t.textContent = l.text;
      if (l.item) l.item.nodes.push(t);
      frag.appendChild(t);
    });
    box.replaceChildren(frag);

    if (!anim) { if (MOTION) s.classList.add('is-live'); return; }
    reveal.forEach(function (r) { r.nodes.forEach(function (node) { node.classList.add('usage-ms-hide'); }); });
    whenSeen(box, function () {
      tween(1800, easeInOut, function (e) {
        clip.setAttribute('width', (pw * e + 4).toFixed(1));
        var cx = ml + pw * e;
        reveal.forEach(function (r) {
          if (!r.on && r.x <= cx + 1) { r.on = true; r.nodes.forEach(function (node) { node.classList.remove('usage-ms-hide'); }); }
        });
      }, function () {
        plot.removeAttribute('clip-path');
        s.classList.add('is-live');
      });
    }, 0.6);
  }

  // ---------- 日历 ----------
  function renderCalendar(anim) {
    var calSec = $('#cal-section'), seenLeg = $('#cal-seen-legend');
    if (calSec) calSec.setAttribute('data-palette', state.tool);
    if (seenLeg) seenLeg.hidden = !(state.tool === 'all' || state.tool === 'claude');
    var box = $('#calendar');
    var end = parseDay(snapshotDay());
    var startKey = CAL_START;
    if (key(end) < startKey) startKey = D.first || key(end);
    var start = parseDay(startKey);
    var maxWeeks = 53;
    var gridStart = addDays(start, -((start.getDay() + 6) % 7));
    var weeks = Math.floor(diff(key(gridStart), key(end)) / 7) + 1;
    if (weeks > maxWeeks) { gridStart = addDays(gridStart, (weeks - maxWeeks) * 7); weeks = maxWeeks; start = gridStart; }
    var lw = EN ? 30 : 22, th = 20, gap = 3;
    var cell = Math.max(10, Math.min(20, Math.floor((box.clientWidth - lw) / weeks) - gap));
    var W = lw + weeks * (cell + gap), H = th + 7 * (cell + gap);
    var s = svg(W, H, TEXT.calLabel(key(start), key(end)));
    s.style.display = 'block';
    var pat = el(el(s, 'defs', {}), 'pattern', { id: 'usage-hatch', width: 5, height: 5, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
    el(pat, 'rect', { width: 5, height: 5, class: 'usage-q0' });
    el(pat, 'line', { x1: 0, y1: 0, x2: 0, y2: 5, class: 'usage-hatch-line' });

    var startFloor = key(start);
    var vals = Object.keys(D.days).filter(function (k) { return k >= startFloor; }).map(function (k) { return dayTotal(k, state.tool); }).filter(function (v) { return v > 0; }).sort(function (a, b) { return a - b; });
    var q = function (p) { return vals[Math.min(vals.length - 1, Math.floor(p * vals.length))]; };
    var t1 = q(0.25), t2 = q(0.5), t3 = q(0.75);
    var level = function (v) { return v <= t1 ? 1 : v <= t2 ? 2 : v <= t3 ? 3 : 4; };

    // 行标签：周一、周三、周五
    [0, 2, 4].forEach(function (i) {
      el(s, 'text', { x: 0, y: th + i * (cell + gap) + cell / 2 + 4, class: 'usage-ax' }, EN ? WD_EN[(i + 1) % 7] : WD_ZH[(i + 1) % 7]);
    });
    var lastLabel = -9;
    for (var w = 0; w < weeks; w++) {
      for (var dow = 0; dow < 7; dow++) {
        var d = addDays(gridStart, w * 7 + dow);
        if (d < start || d > end) continue;
        var k = key(d), v = dayTotal(k, state.tool);
        if ((d.getDate() === 1 || (w === 0 && +d === +start)) && w - lastLabel >= 3) {
          el(s, 'text', { x: lw + w * (cell + gap), y: 12, class: 'usage-ax' }, monthLabel(d));
          lastLabel = w;
        }
        var cls = v > 0 ? 'usage-q' + level(v) : (D.seen.indexOf(k) >= 0 && (state.tool === 'all' || state.tool === 'claude') ? 'usage-hatch' : 'usage-q0');
        var r = el(s, 'rect', { x: lw + w * (cell + gap), y: th + dow * (cell + gap), width: cell, height: cell, rx: 2, class: 'usage-cell ' + cls + (k === today() ? ' usage-today' : ''), 'data-day': k });
        if (anim) r.style.transitionDelay = Math.round(w / Math.max(1, weeks - 1) * 900) + 'ms';
      }
    }
    box.replaceChildren(s);
    box.scrollLeft = box.scrollWidth;
    if (!anim) return;
    s.classList.add('usage-cal-anim');
    whenSeen(box, function () { s.classList.add('is-lit'); }, 0.6);
  }

  // ---------- GitHub 活跃度日历 ----------
  function renderGitHub(anim) {
    var sec = $('#gh-section'), box = $('#gh-calendar');
    var gh = D && D.github;
    if (!sec || !box || !gh || !gh.days) { if (sec) sec.hidden = true; return; }
    sec.hidden = false;
    var login = gh.login || 'niujunr';
    var link = $('#gh-link');
    if (link) { link.href = 'https://github.com/' + encodeURIComponent(login); link.textContent = '@' + login + ' ↗'; }
    var sub = $('#gh-sub');
    if (sub) sub.textContent = TEXT.ghSub;

    var ghKeys = Object.keys(gh.days).filter(function (k) { return gh.days[k] > 0; }).sort();
    var endKey = gh.to || snapshotDay();
    var end = parseDay(endKey);
    // 与上方 AI 用量日历一致，统一从 2026-09-01 起展示热力图
    var firstKey = endKey >= CAL_START ? CAL_START : (D.first || ghKeys[0] || endKey);
    var start = parseDay(firstKey);
    var maxWeeks = 53;
    var gridStart = addDays(start, -((start.getDay() + 6) % 7));
    var weeks = Math.floor(diff(key(gridStart), key(end)) / 7) + 1;
    if (weeks > maxWeeks) { gridStart = addDays(gridStart, (weeks - maxWeeks) * 7); weeks = maxWeeks; start = gridStart; }

    var peakDay = null, peak = 0;
    ghKeys.forEach(function (k) { var v = gh.days[k]; if (v > peak) { peak = v; peakDay = k; } });
    var last30 = 0;
    for (var i = 0; i < 30; i++) last30 += ghCount(key(addDays(end, -i)));
    var total = gh.total != null ? gh.total : ghKeys.reduce(function (s, k) { return s + gh.days[k]; }, 0);
    var stats = $('#gh-stats');
    if (stats) {
      stats.innerHTML = [
        [TEXT.ghPastYear, total.toLocaleString(EN ? 'en-US' : 'zh-CN') + '<small>' + TEXT.ghInclPrivate + '</small>'],
        [TEXT.ghActiveDays, TEXT.days(ghKeys.length)],
        [TEXT.ghPeak, peak.toLocaleString(EN ? 'en-US' : 'zh-CN') + (peakDay ? '<small>' + md(peakDay) + '</small>' : '')],
        [TEXT.ghLast30, last30.toLocaleString(EN ? 'en-US' : 'zh-CN')],
      ].map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('');
    }

    var lw = EN ? 30 : 22, th = 20, gap = 3;
    var cell = Math.max(10, Math.min(20, Math.floor((box.clientWidth - lw) / weeks) - gap));
    var W = lw + weeks * (cell + gap), H = th + 7 * (cell + gap);
    var s = svg(W, H, TEXT.ghCalLabel(key(start), key(end)));
    s.style.display = 'block';

    var startFloor = key(start);
    var vals = ghKeys.filter(function (k) { return k >= startFloor; }).map(function (k) { return gh.days[k]; }).sort(function (a, b) { return a - b; });
    var q = function (p) { return vals.length ? vals[Math.min(vals.length - 1, Math.floor(p * vals.length))] : 1; };
    var t1 = q(0.25), t2 = q(0.5), t3 = q(0.75);
    var level = function (v) { return v <= t1 ? 1 : v <= t2 ? 2 : v <= t3 ? 3 : 4; };

    [0, 2, 4].forEach(function (rIdx) {
      el(s, 'text', { x: 0, y: th + rIdx * (cell + gap) + cell / 2 + 4, class: 'usage-ax' }, EN ? WD_EN[(rIdx + 1) % 7] : WD_ZH[(rIdx + 1) % 7]);
    });
    var lastLabel = -9;
    for (var w = 0; w < weeks; w++) {
      for (var dow = 0; dow < 7; dow++) {
        var d = addDays(gridStart, w * 7 + dow);
        if (d < start || d > end) continue;
        var k = key(d), v = ghCount(k);
        if ((d.getDate() === 1 || (w === 0 && +d === +start)) && w - lastLabel >= 3) {
          el(s, 'text', { x: lw + w * (cell + gap), y: 12, class: 'usage-ax' }, monthLabel(d));
          lastLabel = w;
        }
        var cls = v > 0 ? 'usage-gh-q' + level(v) : 'usage-q0';
        var rect = el(s, 'rect', { x: lw + w * (cell + gap), y: th + dow * (cell + gap), width: cell, height: cell, rx: 2, class: 'usage-cell ' + cls + (k === today() ? ' usage-today' : ''), 'data-gh-day': k });
        if (anim) rect.style.transitionDelay = Math.round(w / Math.max(1, weeks - 1) * 900) + 'ms';
      }
    }
    box.replaceChildren(s);
    box.scrollLeft = box.scrollWidth;
    if (!anim) return;
    s.classList.add('usage-cal-anim');
    whenSeen(box, function () { s.classList.add('is-lit'); }, 0.6);
  }

  // ---------- 每日明细：按月分组，每天一行，构成条按单日最高的那天算长度 ----------
  function renderDaily() {
    var days = Object.keys(D.days).filter(function (k) { return dayTotal(k) > 0; }).sort().reverse();
    var maxDay = Math.max.apply(null, days.map(function (k) { return dayTotal(k); }).concat([1]));
    var head = '<div class="usage-daily-head" role="row"><span role="columnheader">' + TEXT.thDate + '</span><span role="columnheader">' + TEXT.thMix + '</span>' +
      ORDER.map(function (id) { return '<span role="columnheader" class="usage-num">' + group(id).name + '</span>'; }).join('') +
      '<span role="columnheader" class="usage-num">' + TEXT.total + '</span></div>';
    var months = [];
    days.forEach(function (k) {
      var m = k.slice(0, 7);
      if (!months.length || months[months.length - 1].m !== m) months.push({ m: m, days: [] });
      months[months.length - 1].days.push(k);
    });
    var shown = 0, html = head;
    months.forEach(function (mo) {
      var y = +mo.m.slice(0, 4), m = +mo.m.slice(5, 7);
      var sum = mo.days.reduce(function (s, k) { return s + dayTotal(k); }, 0);
      html += '<div class="usage-daily-month' + (shown >= SHOW_DAYS ? ' is-extra' : '') + '" role="row">' +
        '<span role="rowheader"><strong>' + TEXT.monthHead(y, m) + '</strong><small>' + TEXT.days(mo.days.length) + '</small></span>' +
        '<span role="cell" class="usage-strong">' + num(sum) + '</span></div>';
      mo.days.forEach(function (k) {
        var r = D.days[k];
        var mix = ORDER.map(function (id) {
          var v = groupTotal(r, id);
          return v > 0 ? '<i class="usage-key-' + id + '" style="width:' + (v / maxDay * 100).toFixed(2) + '%"></i>' : '';
        }).join('');
        html += '<div class="usage-daily-row' + (shown >= SHOW_DAYS ? ' is-extra' : '') + '" role="row">' +
          '<span role="cell">' + rowDate(k) + (localEstimate(k) ? ' <span class="usage-est">' + TEXT.est + '</span>' : '') +
            (k === today() ? '<small class="usage-row-today">' + TEXT.todayRow + '</small>' : '') + '</span>' +
          '<span role="cell" class="usage-mix">' + mix + '</span>' +
          ORDER.map(function (id) { var v = groupTotal(r, id); return '<span role="cell" class="usage-num">' + (v ? num(v) : '—') + '</span>'; }).join('') +
          '<span role="cell" class="usage-num usage-strong">' + num(dayTotal(k)) + '</span></div>';
        shown++;
      });
    });
    var box = $('#daily'), btn = $('#daily-more');
    box.innerHTML = html;
    box.classList.toggle('is-expanded', state.expanded);
    btn.hidden = days.length <= SHOW_DAYS;
    btn.textContent = state.expanded ? TEXT.showLess(SHOW_DAYS) : TEXT.showAll(days.length);
    btn.setAttribute('aria-expanded', String(state.expanded));
  }

  // ---------- 模型表 ----------
  function renderModels() {
    var foldable = D.models.length > 12;
    var keep = (!foldable || state.modelsExpanded) ? D.models.length : SHOW_MODELS;
    var rows = D.models.slice(0, keep), rest = D.models.slice(keep);
    if (rest.length) rows.push({ tool: null, fold: true, name: TEXT.otherModels(rest.length), tokens: rest.reduce(function (s, m) { return s + m.tokens; }, 0) });
    var max = rows.length ? rows[0].tokens : 1;
    $('#models').innerHTML = '<thead><tr><th>' + TEXT.thTool + '</th><th>' + TEXT.thModel + '</th><th class="usage-num">' + TEXT.thTokens + '</th></tr></thead><tbody>' +
      rows.map(function (m) {
        var g = m.tool ? groupOfTool(m.tool) : null;
        return '<tr' + (m.fold ? ' class="usage-model-fold" tabindex="0" role="button"' : '') + '><td>' + (g ? keyDot(g.id) + esc(g.name) : '—') + '</td>' +
          '<td>' + esc(TEXT.modelNames[m.name] || m.name) + '<span class="usage-meter"><i style="width:' + (m.tokens / max * 100).toFixed(1) + '%"></i></span></td>' +
          '<td class="usage-num">' + num(m.tokens) + '</td></tr>';
      }).join('') + '</tbody>';
    var btn = $('#models-more');
    if (btn) {
      btn.hidden = !foldable;
      btn.textContent = state.modelsExpanded ? TEXT.showTopModels(SHOW_MODELS) : TEXT.showAllModels(D.models.length);
      btn.setAttribute('aria-expanded', String(state.modelsExpanded));
    }
  }

  // ---------- 启动 ----------
  function renderCharts() { renderCurve(false); renderCalendar(false); renderGitHub(false); }
  var scaleChips = $('#scale-chips');
  if (scaleChips) {
    scaleChips.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      state.scale = b.getAttribute('data-scale') || 'linear';
      Array.prototype.forEach.call(scaleChips.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderCurve(false);
    });
  }
  $('#tool-chips').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    state.tool = b.getAttribute('data-tool');
    Array.prototype.forEach.call(document.querySelectorAll('#tool-chips button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    renderCalendar(false);
  });
  $('#daily-more').addEventListener('click', function () { state.expanded = !state.expanded; renderDaily(); });
  var modelsMore = $('#models-more');
  if (modelsMore) modelsMore.addEventListener('click', function () { state.modelsExpanded = !state.modelsExpanded; renderModels(); });
  $('#models').addEventListener('click', function (e) { if (e.target.closest('.usage-model-fold')) { state.modelsExpanded = true; renderModels(); } });
  $('#models').addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.usage-model-fold')) { e.preventDefault(); state.modelsExpanded = true; renderModels(); } });
  bindTips($('#calendar'));
  bindTips($('#gh-calendar'), 'data-gh-day', ghTip);

  function getJSON(url, options) {
    return fetch(url + '?v=' + Date.now(), options).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  function publishedUsage() {
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 4000);
    return getJSON('https://niujunr.github.io/junru/data/ai-usage.json', {
      signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer'
    }).finally(function () { clearTimeout(timeout); });
  }
  function loadUsage() {
    var local = getJSON((EN ? '../' : '') + 'data/ai-usage.json');
    if (['localhost', '127.0.0.1', '[::1]'].indexOf(location.hostname) < 0) return local;
    var run = shanghaiClock();
    if (run.getUTCHours() * 60 + run.getUTCMinutes() < 23 * 60 + 50) run.setUTCDate(run.getUTCDate() - 1);
    var expected = run.toISOString().slice(0, 10) + ' 23:50';
    return local.then(function (saved) {
      if ((saved.updated || '') >= expected) return saved;
      return publishedUsage().then(function (live) {
        return live.days && live.updated > (saved.updated || '') ? live : saved;
      }).catch(function () { return saved; });
    }, publishedUsage);
  }
  loadUsage().then(function (data) {
    OFFICIAL = data.official || null;
    D = data; D.days = D.days || {}; D.seen = D.seen || []; D.estimated = D.estimated || []; D.models = D.models || []; D.tools = D.tools || [];
    var vt = vendorTotals().totals;
    ORDER = ORDER.slice().sort(function (a, b) { return (vt[b] || 0) - (vt[a] || 0); });
    var chips = $('#tool-chips');
    if (chips) ORDER.forEach(function (id) { var btn = $('#chip-' + id); if (btn) chips.appendChild(btn); });
    renderHero(MOTION); renderModels(); renderDaily(); renderCurve(MOTION); renderCalendar(MOTION); renderGitHub(MOTION);
    var lastW = document.body.clientWidth, raf = 0;
    window.addEventListener('resize', function () {
      if (document.body.clientWidth === lastW) return; lastW = document.body.clientWidth;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(renderCharts);
    });
  }).catch(function () {
    $('#curve').innerHTML = '<p class="empty-note">' + TEXT.loadError + '</p>';
  });
})();
