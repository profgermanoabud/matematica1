/* Aula 4 – Equações e inequações polinomiais e racionais */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  const sinais = [['ge', '≥ 0'], ['gt', '> 0'], ['le', '≤ 0'], ['lt', '< 0']];
  const okS = (v, s) => s === 'gt' ? v > 0 : s === 'ge' ? v >= 0 : s === 'lt' ? v < 0 : v <= 0;
  // quadro de sinais em HTML
  function quadro(fatores, pts, F, s, polos = []) {
    const ps = [...new Set(pts)].sort((a, b) => a - b);
    const cols = []; cols.push(ps.length ? ps[0] - 1 : 0); ps.forEach((x, i) => cols.push(i + 1 < ps.length ? (x + ps[i + 1]) / 2 : x + 1));
    const hdr = ['x < ' + f(ps[0])].concat(ps.slice(1).map((x, i) => f(ps[i]) + ' < x < ' + f(x))).concat(ps.length > 1 ? ['x > ' + f(ps[ps.length - 1])] : ['x > ' + f(ps[0])]);
    const sg = v => v > 0 ? '<b style="color:#1E9A2E">+</b>' : '<b style="color:#C62828">−</b>';
    let h = '<table><tr><th></th>' + hdr.map(x => `<th style="font-size:.8rem">${x}</th>`).join('') + '</tr>';
    fatores.forEach(([nome, fn]) => { h += `<tr><td>\\(${nome}\\)</td>` + cols.map(x => `<td style="text-align:center">${sg(fn(x))}</td>`).join('') + '</tr>'; });
    h += '<tr><td><b>resultado</b></td>' + cols.map(x => `<td style="text-align:center;background:${okS(F(x), s) ? 'rgba(243,180,30,.35)' : 'transparent'}">${sg(F(x))}</td>`).join('') + '</tr></table>';
    return h;
  }
  function solucao(F, pts, s, polos = []) {
    const ps = [...new Set(pts)].sort((a, b) => a - b); const it = [];
    it.push({ seg: [-Infinity, ps[0]], m: okS(F(ps[0] - 1), s) });
    ps.forEach((x, i) => { it.push({ pt: x, m: !polos.includes(x) && okS(F(x), s) }); const r = i + 1 < ps.length ? ps[i + 1] : Infinity; it.push({ seg: [x, r], m: okS(F(isFinite(r) ? (x + r) / 2 : x + 1), s) }); });
    const out = []; let cur = null;
    it.forEach(e => { if (e.m) { if (!cur) cur = e.seg ? { a: e.seg[0], fa: false } : { a: e.pt, fa: true }; cur.b = e.seg ? e.seg[1] : e.pt; cur.fb = !e.seg; } else if (cur) { out.push(cur); cur = null; } });
    if (cur) out.push(cur);
    return out.length ? out.map(I => I.a === I.b ? `\\{${tx(I.a)}\\}` : Lab.intervalo(I.a, I.fa, I.b, I.fb)).join('\\cup') : '\\varnothing';
  }
  const fat = r => `(x ${Lab.sgn(-r)})`;

  /* LAB 1 – polinômio de grau 3 pelas raízes */
  Lab.make({
    title: 'Polinômio de grau 3: raízes, gráfico e quadro de sinais', height: 340,
    intro: 'O polinômio \\(P(x)=a(x-r_1)(x-r_2)(x-r_3)\\) é montado a partir das raízes. O quadro de sinais e a solução da inequação são gerados automaticamente.',
    params: [{ k: 'a', label: 'coeficiente a', min: -2, max: 2, step: 0.5, value: 1 }, { k: 'r1', label: 'r₁', min: -6, max: 6, step: 0.5, value: -2 },
      { k: 'r2', label: 'r₂', min: -6, max: 6, step: 0.5, value: 1 }, { k: 'r3', label: 'r₃', min: -6, max: 6, step: 0.5, value: 4 },
      { type: 'select', k: 's', label: 'Inequação P(x)', options: sinais, value: 'ge' }],
    presets: [{ label: 'Exemplo (x−1)(x+2)(x−4) ≥ 0', values: { a: 1, r1: -2, r2: 1, r3: 4, s: 'ge' } }, { label: 'Ex. resolvido 3', values: { a: 1, r1: -1, r2: 3, r3: 4, s: 'gt' } },
      { label: 'Proposto 4a', values: { a: 1, r1: -3, r2: 2, r3: 5, s: 'lt' } }, { label: 'Raiz dupla x(x−4)²', values: { a: 1, r1: 0, r2: 4, r3: 4, s: 'gt' } }],
    random: () => ({ a: Lab.pick([-1, 1, 2, 0.5]), r1: Lab.rand(-5, 0), r2: Lab.rand(-2, 3), r3: Lab.rand(1, 6), s: Lab.pick(sinais)[0] }),
    view: p => { const lo = Math.min(p.r1, p.r2, p.r3) - 1.5, hi = Math.max(p.r1, p.r2, p.r3) + 1.5; const F = x => (p.a || 1) * (x - p.r1) * (x - p.r2) * (x - p.r3);
      let m = 1; for (let i = 0; i <= 100; i++) m = Math.max(m, Math.abs(F(lo + (hi - lo) * i / 100))); return { xmin: lo, xmax: hi, ymin: -m * 0.7, ymax: m * 0.7 }; },
    draw(P, p, t) { const a = p.a || 1; const F = x => a * (x - p.r1) * (x - p.r2) * (x - p.r3); P.axes();
      if (t >= 1) { const n = 300; for (let i = 0; i < n; i++) { const x = P.v.xmin + (P.v.xmax - P.v.xmin) * (i + .5) / n; if (okS(F(x), p.s)) P.ctx.fillStyle = 'rgba(243,180,30,.9)', P.ctx.fillRect(P.X(x) - 1, P.Y(0) - 4, (P.W - 70) / n + 2, 8); } }
      P.fn(F, { t, color: C.navy }); if (t >= 1) [p.r1, p.r2, p.r3].forEach(r => P.pt(r, 0, { color: C.vermelho, hollow: p.s === 'gt' || p.s === 'lt' })); },
    info(p) { const a = p.a || 1; const F = x => a * (x - p.r1) * (x - p.r2) * (x - p.r3); const b = -a * (p.r1 + p.r2 + p.r3), c = a * (p.r1 * p.r2 + p.r1 * p.r3 + p.r2 * p.r3), d = -a * p.r1 * p.r2 * p.r3;
      const fs = []; if (a < 0) fs.push([tx(a), () => a]); [p.r1, p.r2, p.r3].forEach(r => fs.push([fat(r), x => x - r]));
      return `\\(P(x)=${tx(a)}${fat(p.r1)}${fat(p.r2)}${fat(p.r3)}=${tx(a)}x^3 ${Lab.sgn(b)}x^2 ${Lab.sgn(c)}x ${Lab.sgn(d)}\\)<br>` + quadro(fs, [p.r1, p.r2, p.r3], F, p.s) + `<br>\\(S=${solucao(F, [p.r1, p.r2, p.r3], p.s)}\\)`; },
    desafio(p) { return { q: 'Quanto vale \\(P(0)\\), o termo independente do polinômio atual?', ans: -(p.a || 1) * p.r1 * p.r2 * p.r3 }; }
  });

  /* LAB 2 – inequação quociente */
  Lab.make({
    title: 'Inequação quociente (x − p)/(x − q): o polo nunca entra na solução', height: 320,
    intro: 'O zero do numerador (\\(x=p\\)) pode entrar na solução (se houver “=”); o zero do denominador (\\(x=q\\)) nunca entra, e ali o gráfico tem uma assíntota vertical.',
    params: [{ k: 'pp', label: 'p (zero do numerador)', min: -6, max: 6, step: 0.5, value: 3 }, { k: 'q', label: 'q (zero do denominador)', min: -6, max: 6, step: 0.5, value: -1 },
      { type: 'select', k: 's', label: 'Inequação', options: sinais, value: 'le' }],
    presets: [{ label: 'Ex. resolvido 5: (x−3)/(x+1) ≤ 0', values: { pp: 3, q: -1, s: 'le' } }, { label: 'Ex. resolvido 6: (x+2)/(x−3) ≥ 0', values: { pp: -2, q: 3, s: 'ge' } }, { label: 'Proposto 6a: (x+4)/(x−2) > 0', values: { pp: -4, q: 2, s: 'gt' } }],
    view: { xmin: -8, xmax: 8, ymin: -6, ymax: 6 },
    draw(P, p, t) { const F = x => (x - p.pp) / (x - p.q); P.axes();
      if (p.pp === p.q) { P.text(P.W / 2, 20, 'p = q: a fração vale 1 (com x ≠ q)', { align: 'center', color: C.vermelho }); }
      if (t >= 1) { const n = 300; for (let i = 0; i < n; i++) { const x = -8 + 16 * (i + .5) / n; if (Math.abs(x - p.q) > 0.03 && okS(F(x), p.s)) P.ctx.fillStyle = 'rgba(243,180,30,.9)', P.ctx.fillRect(P.X(x) - 1, P.Y(0) - 4, (P.W - 70) / n + 2, 8); } }
      P.vline(p.q, { color: C.laranja }); P.hline(1, { color: C.cinza }); P.fn(F, { t, n: 900 });
      if (t >= 1) { P.pt(p.pp, 0, { color: C.verde, hollow: p.s === 'gt' || p.s === 'lt', label: 'zero: x = ' + f(p.pp) }); P.pt(p.q, 0, { color: C.laranja, hollow: true, label: 'polo: x = ' + f(p.q), dy: 14 }); } },
    info(p) { if (p.pp === p.q) return 'Escolha \\(p\\ne q\\).'; const F = x => (x - p.pp) / (x - p.q);
      return quadro([[fat(p.pp), x => x - p.pp], [fat(p.q), x => x - p.q]], [p.pp, p.q], F, p.s) + `<br>\\(S=${solucao(F, [p.pp, p.q], p.s, [p.q])}\\)`; },
    desafio(p) { return { q: 'Quanto vale a fração em \\(x=10\\)?', ans: (10 - p.pp) / (10 - p.q) }; }
  });

  /* LAB 3 – custo médio limitado */
  Lab.make({
    title: 'Para que produções o custo médio fica abaixo de uma meta?', height: 340,
    intro: 'Com \\(C(q)=\\alpha q^2+\\beta q+C_F\\), o custo médio é \\(C_{me}=\\alpha q+\\beta+\\frac{C_F}{q}\\). A condição \\(C_{me}\\le k\\) é uma inequação racional que vira \\(\\alpha q^2+(\\beta-k)q+C_F\\le0\\) (pois \\(q>0\\)).',
    params: [{ k: 'al', label: 'α (termo q²)', min: 0, max: 2, step: 0.1, value: 1 }, { k: 'be', label: 'β (custo variável)', min: 0, max: 60, step: 1, value: 20 },
      { k: 'CF', label: 'Custo fixo C_F', min: 100, max: 3000, step: 50, value: 900 }, { k: 'k', label: 'Meta k para o custo médio', min: 1, max: 200, step: 1, value: 85 }],
    presets: [{ label: 'Proposto 7 (k = 85)', values: { al: 1, be: 20, CF: 900, k: 85 } }, { label: 'Ex. resolvido 8 (C = 2q + 800, k = 6)', values: { al: 0, be: 2, CF: 800, k: 6 } }, { label: 'Lista 1, ex. 21', values: { al: 1, be: 10, CF: 1200, k: 80 } }],
    view: p => { const qm = p.al > 0 ? Math.sqrt(p.CF / p.al) : p.CF / Math.max(1, p.k - p.be); const xm = Math.max(10, qm * 3); return { xmin: 0, xmax: xm, ymin: 0, ymax: Math.max(p.k * 2, p.al * qm + p.be + p.CF / qm) * 1.6 }; },
    draw(P, p, t) { const F = q => p.al * q + p.be + p.CF / q; P.axes({ xlabel: 'q', ylabel: 'C_me' });
      if (t >= 1) { const n = 400; for (let i = 0; i < n; i++) { const q = P.v.xmax * (i + .5) / n; if (F(q) <= p.k) P.rect(P.v.xmax * i / n, 0, P.v.xmax * (i + 1) / n, F(q), C.verde, 0.18); } }
      P.fn(F, { a: P.v.xmax / 400, t, color: C.navy }); P.hline(p.k, { color: C.laranja, w: 2 }); P.label(P.v.xmax * 0.85, p.k, 'meta k = ' + f(p.k), { color: C.laranja, dy: -12 });
      if (p.al > 0 && t >= 1) { const qm = Math.sqrt(p.CF / p.al); P.pt(qm, F(qm), { color: C.roxo, label: 'mínimo: q = ' + f(qm, 1) + ', C_me = ' + f(F(qm), 2) }); } },
    info(p) { const A = p.al, B = p.be - p.k, Cc = p.CF; let s;
      if (A === 0) s = B >= 0 ? '\\varnothing' : `q\\ge${tx(Cc / -B, 2)}`;
      else { const r = Lab.raizes2(A, B, Cc).filter(x => x > 0); s = r.length === 2 ? `${tx(r[0], 2)}\\le q\\le${tx(r[1], 2)}` : r.length === 1 ? `q=${tx(r[0], 2)}` : '\\varnothing'; }
      return `\\(${tx(A)}q^2 ${Lab.sgn(B)}q ${Lab.sgn(Cc)}\\le0\\ \\Rightarrow\\ ${s}\\)` + (s === '\\varnothing' ? ' — a meta é inatingível!' : ''); },
    desafio(p) { const q = Lab.rand(10, 100, 5); return { q: `Qual o custo médio para \\(q=${q}\\)?`, ans: p.al * q + p.be + p.CF / q }; }
  });

  /* LAB 4 – Briot-Ruffini animado */
  Lab.make({
    title: 'Dispositivo de Briot-Ruffini passo a passo', crosshair: false, duration: 3200,
    intro: 'Digite os coeficientes do polinômio (do maior para o menor grau) e escolha um candidato a raiz \\(r\\). A animação faz “baixa, multiplica, soma”; se o resto for zero, \\(r\\) é raiz.',
    params: [{ type: 'text', k: 'coef', label: 'Coeficientes', value: '1, -6, 11, -6' }, { k: 'r', label: 'candidato r', min: -6, max: 6, step: 1, value: 1 }],
    presets: [{ label: 'Exemplo da nota (r = 1)', values: { coef: '1, -6, 11, -6', r: 1 } }, { label: 'Ex. resolvido 3 (r = −1)', values: { coef: '1, -6, 5, 12', r: -1 } }, { label: 'Proposto 2 (r = 2)', values: { coef: '1, 0, -7, 6', r: 2 } }],
    random: () => { const r = [Lab.rand(-3, 3), Lab.rand(-3, 3), Lab.rand(-3, 3)]; const c = [1, -(r[0] + r[1] + r[2]), r[0] * r[1] + r[0] * r[2] + r[1] * r[2], -r[0] * r[1] * r[2]]; return { coef: c.join(', '), r: Lab.rand(-3, 3) }; },
    html(area, p, t) {
      const c = p.coef.split(/[ ,;]+/).map(Number).filter(x => !isNaN(x)); const n = c.length; const b = [c[0]]; for (let i = 1; i < n; i++) b.push(c[i] + p.r * b[i - 1]);
      const k = Math.floor(t * (n + 0.999)); // quantos já calculados
      let h = '<table style="font-size:1.15rem;margin:10px 0"><tr><td style="border-right:2px solid #333;padding-right:14px"><b>' + p.r + '</b></td>' + c.map(x => `<td style="text-align:center;min-width:52px">${x}</td>`).join('') + '</tr>';
      h += '<tr><td style="border-right:2px solid #333"></td>' + c.map((_, i) => `<td style="text-align:center;color:#888;font-size:.9rem">${i > 0 && i < k ? (p.r * b[i - 1] >= 0 ? '+' : '') + p.r * b[i - 1] : ''}</td>`).join('') + '</tr>';
      h += '<tr style="border-top:2px solid #333"><td style="border-right:2px solid #333"></td>' + b.map((x, i) => `<td style="text-align:center;font-weight:800;${i === n - 1 ? 'border:2px solid ' + (x === 0 ? '#1E9A2E' : '#C62828') + ';border-radius:6px' : ''}" class="${i === k - 1 ? 'celula-dest' : ''}">${i < k ? x : ''}</td>`).join('') + '</tr></table>';
      area.innerHTML = h;
    },
    info(p) { const c = p.coef.split(/[ ,;]+/).map(Number).filter(x => !isNaN(x)); const b = [c[0]]; for (let i = 1; i < c.length; i++) b.push(c[i] + p.r * b[i - 1]); const resto = b.pop();
      const q = b.map((x, i) => { const g = b.length - 1 - i; return (i ? (x >= 0 ? '+' : '-') : (x < 0 ? '-' : '')) + (Math.abs(x) === 1 && g > 0 ? '' : Math.abs(x)) + (g > 1 ? `x^{${g}}` : g === 1 ? 'x' : ''); }).join('');
      return `Resto \\(=${resto}\\) ⇒ ${resto === 0 ? `<span class="ok">\\(x=${p.r}\\) é raiz!</span> \\(P(x)=(x ${Lab.sgn(-p.r, 0)})(${q})\\)` : `<span class="mau">\\(x=${p.r}\\) não é raiz</span> (\\(P(${p.r})=${resto}\\)).`}`; },
    desafio(p) { const c = p.coef.split(/[ ,;]+/).map(Number).filter(x => !isNaN(x)); let v = 0; c.forEach(x => v = v * 2 + x); return { q: 'Use Briot-Ruffini (com \\(r=2\\)) para calcular \\(P(2)\\).', ans: v }; }
  });
})();
