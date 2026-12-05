/* Biblioteca de laboratórios interativos – Matemática 1 (FAMAT39101) – Prof. Germano Abud – 2027/1 */
(function () {
  const L = (window.Lab = {});
  L.cor = { navy: '#003366', roxo: '#3E3173', amarelo: '#F3B41E', verde: '#1E9A2E', laranja: '#D66E00',
    vermelho: '#C62828', azul: '#1F5FA8', cinza: '#8A90A6', ciano: '#0E8C8C', rosa: '#C2185B' };
  const C = L.cor;

  /* ---------- formatação ---------- */
  L.fmt = (x, d = 2) => {
    if (x === Infinity) return '+∞'; if (x === -Infinity) return '−∞';
    if (x === null || x === undefined || Number.isNaN(x)) return '—';
    const r = Math.abs(x) < 1e-12 ? 0 : x;
    return Number(r).toLocaleString('pt-BR', { maximumFractionDigits: d });
  };
  L.tx = (x, d = 2) => L.fmt(x, d).replace(/,/g, '{,}').replace(/−/g, '-').replace('+∞', '+\\infty').replace('-∞', '-\\infty');
  L.money = (x, d = 2) => 'R$ ' + Number(x).toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  L.sgn = (x, d = 2) => (x >= 0 ? '+ ' + L.tx(x, d) : '- ' + L.tx(-x, d));
  L.round = (x, s) => Math.round(x / s) * s;
  L.rand = (a, b, s = 1) => L.round(a + Math.random() * (b - a), s);
  L.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  L.ease = t => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  L.render = el => {
    if (window.renderMathInElement) renderMathInElement(el, { delimiters: [
      { left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false });
  };
  L.el = (tag, attrs = {}, html = '') => {
    const e = document.createElement(tag);
    for (const k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html) e.innerHTML = html; return e;
  };

  /* ---------- gráfico em canvas ---------- */
  class Plot {
    constructor(canvas, h) { this.c = canvas; this.ctx = canvas.getContext('2d'); this.h = h || 360;
      this.v = { xmin: -5, xmax: 5, ymin: -5, ymax: 5 }; this.pad = { l: 52, r: 16, t: 16, b: 36 }; this.size(); }
    size() {
      const dpr = window.devicePixelRatio || 1; const w = Math.max(260, this.c.clientWidth || this.c.parentNode.clientWidth || 600);
      const h = window.innerWidth < 640 ? Math.min(this.h, 300) : this.h;
      if (this.c.width !== Math.round(w * dpr) || this.c.height !== Math.round(h * dpr)) {
        this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr); this.c.style.height = h + 'px'; }
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0); this.W = w; this.H = h;
    }
    view(v) { Object.assign(this.v, v); return this; }
    X(x) { const { xmin, xmax } = this.v; return this.pad.l + (x - xmin) / (xmax - xmin) * (this.W - this.pad.l - this.pad.r); }
    Y(y) { const { ymin, ymax } = this.v; return this.H - this.pad.b - (y - ymin) / (ymax - ymin) * (this.H - this.pad.t - this.pad.b); }
    iX(px) { const { xmin, xmax } = this.v; return xmin + (px - this.pad.l) / (this.W - this.pad.l - this.pad.r) * (xmax - xmin); }
    iY(py) { const { ymin, ymax } = this.v; return ymin + (this.H - this.pad.b - py) / (this.H - this.pad.t - this.pad.b) * (ymax - ymin); }
    clear() { this.size(); const g = this.ctx; g.clearRect(0, 0, this.W, this.H); g.fillStyle = '#fff'; g.fillRect(0, 0, this.W, this.H); return this; }
    clip(on) { const g = this.ctx; if (on) { g.save(); g.beginPath(); g.rect(this.pad.l, this.pad.t, this.W - this.pad.l - this.pad.r, this.H - this.pad.t - this.pad.b); g.clip(); } else g.restore(); }
    ticks(a, b, n) {
      const span = b - a; let step = Math.pow(10, Math.floor(Math.log10(span / n))); const e = span / n / step;
      if (e >= 5) step *= 5; else if (e >= 2) step *= 2;
      const out = []; for (let x = Math.ceil(a / step) * step; x <= b + 1e-9; x += step) out.push(Math.abs(x) < step / 1e6 ? 0 : x);
      return out;
    }
    axes(o = {}) {
      const g = this.ctx, v = this.v; g.save(); g.font = '12px Inter, sans-serif'; g.lineWidth = 1;
      const fx = o.fx || (t => L.fmt(t, 3)), fy = o.fy || (t => L.fmt(t, 3));
      const lw = Math.max(fx(v.xmin).length, fx(v.xmax).length, fx((v.xmin + v.xmax) / 2).length) * 7.5 + 22;
      const xt = o.xticks || this.ticks(v.xmin, v.xmax, Math.max(3, Math.min(10, Math.floor((this.W - 70) / lw)))), yt = o.yticks || this.ticks(v.ymin, v.ymax, this.H > 300 ? 7 : 5);
      if (o.grid !== false) { g.strokeStyle = '#EEF0F6';
        xt.forEach(x => { g.beginPath(); g.moveTo(this.X(x), this.pad.t); g.lineTo(this.X(x), this.H - this.pad.b); g.stroke(); });
        yt.forEach(y => { g.beginPath(); g.moveTo(this.pad.l, this.Y(y)); g.lineTo(this.W - this.pad.r, this.Y(y)); g.stroke(); }); }
      const y0 = v.ymin <= 0 && v.ymax >= 0 ? this.Y(0) : this.H - this.pad.b;
      const x0 = v.xmin <= 0 && v.xmax >= 0 ? this.X(0) : this.pad.l;
      g.strokeStyle = '#4A4F66'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(this.pad.l, y0); g.lineTo(this.W - this.pad.r, y0); g.stroke();
      if (!o.noY) { g.beginPath(); g.moveTo(x0, this.pad.t); g.lineTo(x0, this.H - this.pad.b); g.stroke(); }
      g.fillStyle = '#4A4F66'; g.textAlign = 'center'; g.textBaseline = 'top';
      xt.forEach(x => { if (Math.abs(this.X(x) - x0) < 2 && !o.noY && v.xmin < 0) return; g.fillText(fx(x), this.X(x), Math.min(y0 + 4, this.H - 16)); });
      if (!o.noY) { g.textAlign = 'right'; g.textBaseline = 'middle';
        yt.forEach(y => { if (Math.abs(this.Y(y) - y0) < 2) return; g.fillText(fy(y), Math.max(x0 - 5, 40), this.Y(y)); }); }
      g.font = '600 13px Inter, sans-serif'; g.fillStyle = C.roxo;
      if (o.xlabel) { g.textAlign = 'right'; g.textBaseline = 'bottom'; g.fillText(o.xlabel, this.W - this.pad.r, y0 - 4); }
      if (o.ylabel) { g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(o.ylabel, x0 + 6, this.pad.t); }
      g.restore(); return this;
    }
    fn(f, o = {}) {
      const g = this.ctx, v = this.v; const a = o.a ?? v.xmin, b0 = o.b ?? v.xmax; const t = o.t ?? 1; const b = a + (b0 - a) * t;
      const n = o.n || 500; const lim = (v.ymax - v.ymin) * 4; this.clip(true);
      g.strokeStyle = o.color || C.navy; g.lineWidth = o.w || 2.6; g.setLineDash(o.dash || []); g.lineJoin = 'round';
      g.beginPath(); let pen = false, py = null;
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const y = f(x);
        if (!isFinite(y) || (py !== null && Math.abs(y - py) > lim)) { pen = false; py = isFinite(y) ? y : null; continue; }
        if (!pen) { g.moveTo(this.X(x), this.Y(y)); pen = true; } else g.lineTo(this.X(x), this.Y(y)); py = y; }
      g.stroke(); g.setLineDash([]); this.clip(false); return this;
    }
    param(fx, fy, a, b, o = {}) { const g = this.ctx; const n = o.n || 300; const t = o.t ?? 1; this.clip(true);
      g.strokeStyle = o.color || C.navy; g.lineWidth = o.w || 2.4; g.beginPath();
      for (let i = 0; i <= n * t; i++) { const s = a + (b - a) * i / n; const X = this.X(fx(s)), Y = this.Y(fy(s)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }
      g.stroke(); this.clip(false); return this; }
    fillBetween(f, g2, a, b, color, alpha = 0.25) {
      const g = this.ctx; const n = 200; this.clip(true); g.fillStyle = color; g.globalAlpha = alpha; g.beginPath();
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const y = f(x); i ? g.lineTo(this.X(x), this.Y(y)) : g.moveTo(this.X(x), this.Y(y)); }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; g.lineTo(this.X(x), this.Y(g2(x))); }
      g.closePath(); g.fill(); g.globalAlpha = 1; this.clip(false); return this;
    }
    rect(x1, y1, x2, y2, color, alpha = 0.2, stroke) { const g = this.ctx; this.clip(true); g.globalAlpha = alpha; g.fillStyle = color;
      g.fillRect(this.X(x1), this.Y(y2), this.X(x2) - this.X(x1), this.Y(y1) - this.Y(y2)); g.globalAlpha = 1;
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1.5; g.strokeRect(this.X(x1), this.Y(y2), this.X(x2) - this.X(x1), this.Y(y1) - this.Y(y2)); }
      this.clip(false); return this; }
    seg(x1, y1, x2, y2, o = {}) { const g = this.ctx; this.clip(true); g.strokeStyle = o.color || C.cinza; g.lineWidth = o.w || 1.5; g.setLineDash(o.dash || []);
      g.beginPath(); g.moveTo(this.X(x1), this.Y(y1)); g.lineTo(this.X(x2), this.Y(y2)); g.stroke(); g.setLineDash([]);
      if (o.arrow) { const ang = Math.atan2(this.Y(y2) - this.Y(y1), this.X(x2) - this.X(x1)); const X = this.X(x2), Y = this.Y(y2);
        g.fillStyle = o.color || C.cinza; g.beginPath(); g.moveTo(X, Y); g.lineTo(X - 10 * Math.cos(ang - 0.4), Y - 10 * Math.sin(ang - 0.4));
        g.lineTo(X - 10 * Math.cos(ang + 0.4), Y - 10 * Math.sin(ang + 0.4)); g.closePath(); g.fill(); }
      this.clip(false); return this; }
    vline(x, o = {}) { return this.seg(x, this.v.ymin, x, this.v.ymax, Object.assign({ dash: [5, 4] }, o)); }
    hline(y, o = {}) { return this.seg(this.v.xmin, y, this.v.xmax, y, Object.assign({ dash: [5, 4] }, o)); }
    pt(x, y, o = {}) { if (!isFinite(x) || !isFinite(y)) return this; const g = this.ctx; const X = this.X(x), Y = this.Y(y);
      if (X < this.pad.l - 2 || X > this.W - this.pad.r + 2 || Y < this.pad.t - 2 || Y > this.H - this.pad.b + 2) return this;
      g.beginPath(); g.arc(X, Y, o.r || 5.5, 0, 2 * Math.PI);
      if (o.hollow) { g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = o.color || C.navy; g.stroke(); }
      else { g.fillStyle = o.color || C.navy; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); }
      if (o.label) this.label(x, y, o.label, o); return this; }
    label(x, y, s, o = {}) { const g = this.ctx; g.save(); g.font = (o.font || '600 12.5px Inter, sans-serif');
      const X = this.X(x) + (o.dx ?? 8), Y = this.Y(y) + (o.dy ?? -10); const w = g.measureText(s).width;
      g.textAlign = o.align || 'left'; g.textBaseline = 'middle'; const x0 = g.textAlign === 'left' ? X : g.textAlign === 'center' ? X - w / 2 : X - w;
      if (o.box !== false) { g.fillStyle = 'rgba(255,255,255,.88)'; g.fillRect(x0 - 3, Y - 9, w + 6, 18); }
      g.fillStyle = o.lcolor || o.color || C.texto || '#1E2235'; g.fillText(s, X, Y); g.restore(); return this; }
    text(px, py, s, o = {}) { const g = this.ctx; g.save(); g.font = o.font || '600 13px Inter, sans-serif'; g.fillStyle = o.color || '#1E2235';
      g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'top'; g.fillText(s, px, py); g.restore(); return this; }
    legend(items, o = {}) { const g = this.ctx; g.save(); g.font = '600 12.5px Inter, sans-serif'; let y = this.pad.t + 8;
      const w = Math.max(...items.map(i => g.measureText(i[1]).width)) + 40; const x = o.right ? this.W - this.pad.r - w - 6 : this.pad.l + 10;
      g.fillStyle = 'rgba(255,255,255,.9)'; g.strokeStyle = '#E2E5F0'; g.fillRect(x - 4, y - 6, w, items.length * 20 + 6); g.strokeRect(x - 4, y - 6, w, items.length * 20 + 6);
      items.forEach(([c, s, dash]) => { g.strokeStyle = c; g.lineWidth = 3; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x, y + 5); g.lineTo(x + 22, y + 5); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#1E2235'; g.textBaseline = 'middle'; g.fillText(s, x + 28, y + 5); y += 20; });
      g.restore(); return this; }
  }
  L.Plot = Plot;

  /* ---------- fábrica de laboratórios ---------- */
  let contador = 0; const todos = [];
  L.make = function (cfg) {
    contador++; const root = document.getElementById(cfg.mount || 'labs'); if (!root) return;
    const box = L.el('div', { class: 'lab', id: 'lab' + contador });
    box.innerHTML = `<div class="lab-head"><span class="tag">LAB ${contador}</span><h4>${cfg.title}</h4></div>` +
      (cfg.intro ? `<div class="lab-desc">${cfg.intro}</div>` : '') +
      `<div class="lab-grid"><div class="controles"></div><div class="palco"></div></div>`;
    root.appendChild(box);
    const ctl = box.querySelector('.controles'), palco = box.querySelector('.palco');
    const p = {}; const inputs = {};
    (cfg.params || []).forEach(q => {
      p[q.k] = q.value; const d = L.el('div', { class: 'ctl' });
      if (q.type === 'select') {
        d.innerHTML = `<label>${q.label}</label><select>${q.options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`;
        const s = d.querySelector('select'); s.value = q.value; s.onchange = () => { p[q.k] = isNaN(+s.value) ? s.value : +s.value; desenhar(1); };
        inputs[q.k] = { set: v => { s.value = v; p[q.k] = v; } };
      } else if (q.type === 'text') {
        d.innerHTML = `<label>${q.label}</label><input type="text" value="${q.value}">`;
        const s = d.querySelector('input'); s.onchange = () => { p[q.k] = s.value; desenhar(1); };
        inputs[q.k] = { set: v => { s.value = v; p[q.k] = v; } };
      } else {
        const fm = q.fmt || (v => L.fmt(v, 3));
        d.innerHTML = `<label><span>${q.label}</span><output>${fm(q.value)}</output></label><input type="range" min="${q.min}" max="${q.max}" step="${q.step || 1}" value="${q.value}">`;
        const r = d.querySelector('input'), o = d.querySelector('output');
        r.oninput = () => { p[q.k] = +r.value; o.textContent = fm(+r.value); parar(); desenhar(1); };
        inputs[q.k] = { set: v => { r.value = v; p[q.k] = +v; o.textContent = fm(+v); } };
      }
      ctl.appendChild(d);
    });
    const acoes = L.el('div', { class: 'acoes' });
    acoes.innerHTML = `<button class="btn verde">▶ Animar</button><button class="btn amarelo">🎲 Novo exemplo</button><button class="btn sec">↺ Padrão</button>`;
    ctl.appendChild(acoes);
    const [bAnim, bRand, bReset] = acoes.querySelectorAll('button');
    if (cfg.presets && cfg.presets.length) {
      const pr = L.el('div', { class: 'ctl' }); pr.innerHTML = '<label>Exemplos da nota de aula</label>';
      const w = L.el('div', { class: 'presets' }); cfg.presets.forEach(ps => { const b = L.el('button', { class: 'btn' }, ps.label); b.onclick = () => aplicar(ps.values); w.appendChild(b); });
      pr.appendChild(w); ctl.appendChild(pr);
    }
    const padrao = Object.assign({}, p);
    function aplicar(vals) { for (const k in vals) if (inputs[k]) inputs[k].set(vals[k]); else p[k] = vals[k]; animar(); }
    bReset.onclick = () => aplicar(padrao);
    bRand.onclick = () => {
      let v = {};
      if (cfg.random) v = cfg.random(p);
      else (cfg.params || []).forEach(q => { if (q.type === 'select') v[q.k] = L.pick(q.options)[0]; else if (q.type !== 'text') v[q.k] = L.rand(q.min, q.max, q.step || 1); });
      aplicar(v);
    };
    bAnim.onclick = () => animar();

    // palco
    let P = null, area = null;
    if (cfg.html) { area = L.el('div', { class: 'area-html' }); palco.appendChild(area); }
    if (cfg.draw) { const cv = L.el('canvas'); palco.appendChild(cv); P = new Plot(cv, cfg.height || 360); }
    const saida = L.el('div', { class: 'saida' }); if (cfg.info) palco.appendChild(saida);
    let mouse = null;
    if (P && cfg.crosshair !== false && !cfg.raw) {
      P.c.addEventListener('mousemove', e => { const r = P.c.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; if (!rodando) desenhar(1, true); });
      P.c.addEventListener('mouseleave', () => { mouse = null; if (!rodando) desenhar(1, true); });
    }
    if (cfg.onclick && P) P.c.addEventListener('click', e => { const r = P.c.getBoundingClientRect(); cfg.onclick(P.iX(e.clientX - r.left), P.iY(e.clientY - r.top), p); animar(); });
    let ultimoInfo = null;
    function desenhar(t, soCanvas) {
      if (P) { P.clear(); if (cfg.view) P.view(typeof cfg.view === 'function' ? cfg.view(p) : cfg.view);
        cfg.draw(P, p, L.ease(Math.min(1, t)), t);
        if (mouse && t >= 1 && !cfg.raw) { const x = P.iX(mouse[0]), y = P.iY(mouse[1]);
          if (mouse[0] > P.pad.l && mouse[0] < P.W - P.pad.r && mouse[1] > P.pad.t && mouse[1] < P.H - P.pad.b) {
            const g = P.ctx; g.save(); g.strokeStyle = 'rgba(62,49,115,.35)'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(mouse[0], P.pad.t); g.lineTo(mouse[0], P.H - P.pad.b);
            g.moveTo(P.pad.l, mouse[1]); g.lineTo(P.W - P.pad.r, mouse[1]); g.stroke(); g.restore();
            const s = cfg.hover ? cfg.hover(x, y, p) : `(${L.fmt(x, 2)} ; ${L.fmt(y, 2)})`;
            P.text(Math.min(mouse[0] + 10, P.W - 150), Math.max(mouse[1] - 24, 4), s, { color: C.roxo }); } } }
      if (cfg.html && !soCanvas) cfg.html(area, p, t, { redraw: () => desenhar(1) });
      if (cfg.info && !soCanvas && t >= 1) { const h = cfg.info(p); if (h !== ultimoInfo) { saida.innerHTML = h; L.render(saida); ultimoInfo = h; } }
    }
    let rodando = false, raf = null;
    function parar() { if (raf) cancelAnimationFrame(raf); rodando = false; }
    function animar() { parar(); const dur = cfg.duration || 1400; const t0 = performance.now(); rodando = true;
      const passo = now => { const t = Math.max(0, (now - t0) / dur); desenhar(Math.min(t, 1)); if (t < 1) raf = requestAnimationFrame(passo); else rodando = false; };
      raf = requestAnimationFrame(passo); }
    // desafio
    if (cfg.desafio) {
      const dz = L.el('div', { class: 'desafio' }); box.appendChild(dz);
      const novo = () => { const d = cfg.desafio(p); dz._d = d;
        dz.innerHTML = `<div class="q">🧠 <b>Desafio:</b> ${d.q}</div><input type="text" placeholder="sua resposta"> <button class="btn">Verificar</button> <button class="btn sec">Mostrar resposta</button> <span class="fb"></span>`;
        L.render(dz); const [inp] = dz.querySelectorAll('input'); const [bv, bm] = dz.querySelectorAll('button'); const fb = dz.querySelector('.fb');
        bv.onclick = () => { const v = parseFloat(inp.value.replace(/\./g, '').replace(',', '.').replace('−', '-'));
          const ok = Array.isArray(d.ans) ? d.ans.some(a => Math.abs(v - a) <= (d.tol ?? 0.01 * Math.max(1, Math.abs(a)))) : Math.abs(v - d.ans) <= (d.tol ?? 0.01 * Math.max(1, Math.abs(d.ans)));
          fb.innerHTML = ok ? ' <span class="ok" style="color:#1E9A2E;font-weight:700">✔ Correto!</span>' : ' <span style="color:#C62828;font-weight:700">✘ Ainda não. Tente de novo.</span>'; };
        bm.onclick = () => { fb.innerHTML = ' Resposta: ' + (d.show || L.fmt(Array.isArray(d.ans) ? d.ans[0] : d.ans, 3)); L.render(fb); };
      };
      box._novoDesafio = novo; novo();
      const old = bRand.onclick; bRand.onclick = () => { old(); setTimeout(novo, 50); };
      cfg.params && ctl.querySelectorAll('input[type=range],select').forEach(i => i.addEventListener('change', novo));
    }
    const api = { p, desenhar, animar, P, box };
    todos.push(api);
    // animação inicial quando o laboratório aparece na tela
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { animar(); io.disconnect(); } }), { threshold: 0.3 });
    desenhar(1); io.observe(box);
    return api;
  };
  window.addEventListener('resize', () => todos.forEach(a => a.desenhar(1)));


  /* ---------- editor de matrizes ---------- */
  L.parseM = s => s.split(';').map(r => r.split(/[ ,]+/).filter(x => x !== '').map(Number));
  L.strM = M => M.map(r => r.join(',')).join(';');
  // cria (ou atualiza) uma grade de inputs; onChange recebe a matriz
  L.gradeMatriz = (cont, M, onChange, rotulo) => {
    const w = L.el('div', { class: 'mat-wrap' }); if (rotulo) w.appendChild(L.el('span', {}, `<b>${rotulo}</b> =`));
    w.appendChild(L.el('span', { class: 'br' }, '['));
    const g = L.el('div', { class: 'mat-input' }); g.style.gridTemplateColumns = `repeat(${M[0].length}, auto)`;
    const cells = M.map((r, i) => r.map((v, j) => { const inp = L.el('input', { type: 'text', value: String(v) }); inp.oninput = () => { const x = parseFloat(inp.value.replace(',', '.')); if (!isNaN(x)) { M[i][j] = x; onChange && onChange(M); } }; g.appendChild(inp); return inp; }));
    w.appendChild(g); w.appendChild(L.el('span', { class: 'br' }, ']')); cont.appendChild(w); return cells;
  };

  /* ---------- utilitários matemáticos ---------- */
  L.raizes2 = (a, b, c) => { if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? [] : [-c / b]; const D = b * b - 4 * a * c;
    if (D < -1e-12) return []; if (Math.abs(D) <= 1e-12) return [-b / (2 * a)]; const s = Math.sqrt(D); return [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((x, y) => x - y); };
  L.det2 = m => m[0][0] * m[1][1] - m[0][1] * m[1][0];
  L.det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  L.frac = (x, maxDen = 60) => { if (!isFinite(x)) return L.fmt(x); if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    for (let d = 2; d <= maxDen; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return (n < 0 ? '-' : '') + `\\frac{${Math.abs(n)}}{${d}}`; } return L.tx(x, 3); };
  L.mtex = (m, f = L.frac) => '\\begin{bmatrix}' + m.map(r => r.map(v => f(v)).join('&')).join('\\\\') + '\\end{bmatrix}';
  L.intervalo = (a, fa, b, fb) => `${fa ? '[' : '('}${a === -Infinity ? '-\\infty' : L.tx(a)},\\ ${b === Infinity ? '+\\infty' : L.tx(b)}${fb ? ']' : ')'}`;
})();
