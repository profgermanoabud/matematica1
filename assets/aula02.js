/* Aula 2 – Números reais, potências, produtos notáveis e fatoração */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  const tipos = [['cc', '[a, b]'], ['co', '[a, b)'], ['oc', '(a, b]'], ['oo', '(a, b)']];
  const mem = (x, a, b, t) => (t[0] === 'c' ? x >= a : x > a) && (t[1] === 'c' ? x <= b : x < b);
  function opInt(p) {
    const A = x => mem(x, p.a1, p.b1, p.tA), B = x => mem(x, p.a2, p.b2, p.tB);
    const F = { uni: x => A(x) || B(x), int: x => A(x) && B(x), AmB: x => A(x) && !B(x), BmA: x => B(x) && !A(x) }[p.op];
    const pts = [...new Set([p.a1, p.b1, p.a2, p.b2])].sort((a, b) => a - b);
    const it = [{ seg: true, l: -Infinity, r: pts[0], m: F(pts[0] - 1) }];
    pts.forEach((q, i) => { it.push({ pt: q, m: F(q) }); it.push({ seg: true, l: q, r: i + 1 < pts.length ? pts[i + 1] : Infinity, m: F(i + 1 < pts.length ? (q + pts[i + 1]) / 2 : q + 1) }); });
    const res = []; let cur = null;
    it.forEach(e => { if (e.m) { if (!cur) cur = e.seg ? { a: e.l, fa: false } : { a: e.pt, fa: true }; cur.b = e.seg ? e.r : e.pt; cur.fb = !e.seg; }
      else if (cur) { res.push(cur); cur = null; } });
    if (cur) res.push(cur); return res;
  }
  const itex = I => I.a === I.b ? `\\{${tx(I.a)}\\}` : Lab.intervalo(I.a, I.fa, I.b, I.fb);
  function faixa(P, y, a, fa, b, fb, cor, t) {
    const xa = Math.max(a, P.v.xmin), xb0 = Math.min(b, P.v.xmax); const xb = xa + (xb0 - xa) * t;
    P.seg(xa, y, xb, y, { color: cor, w: 7 });
    if (t >= 1) { if (isFinite(a)) P.pt(a, y, { color: cor, hollow: !fa, r: 6 }); if (isFinite(b)) P.pt(b, y, { color: cor, hollow: !fb, r: 6 }); }
  }
  Lab.make({
    title: 'Operações com intervalos na reta real', height: 300, crosshair: false,
    intro: 'Defina os intervalos \\(A\\) e \\(B\\) (extremos e tipo de colchete) e escolha a operação. O resultado aparece na terceira reta.',
    params: [{ k: 'a1', label: 'A: extremo esquerdo', min: -8, max: 8, step: 0.5, value: -2 }, { k: 'b1', label: 'A: extremo direito', min: -8, max: 8, step: 0.5, value: 5 },
      { type: 'select', k: 'tA', label: 'Tipo de A', options: tipos, value: 'co' },
      { k: 'a2', label: 'B: extremo esquerdo', min: -8, max: 8, step: 0.5, value: 1 }, { k: 'b2', label: 'B: extremo direito', min: -8, max: 8, step: 0.5, value: 7 },
      { type: 'select', k: 'tB', label: 'Tipo de B', options: tipos, value: 'oc' },
      { type: 'select', k: 'op', label: 'Operação', options: [['uni', 'A ∪ B'], ['int', 'A ∩ B'], ['AmB', 'A − B'], ['BmA', 'B − A']], value: 'int' }],
    presets: [{ label: 'Ex. resolvido 2', values: { a1: -2, b1: 5, tA: 'co', a2: 1, b2: 7, tB: 'oc', op: 'AmB' } },
      { label: 'Proposto 3 (A ∩ B)', values: { a1: -3, b1: 4, tA: 'cc', a2: 0, b2: 6, tB: 'oo', op: 'int' } }],
    random: () => { const a = [Lab.rand(-7, 3, 0.5), Lab.rand(-5, 5, 0.5)]; return { a1: a[0], b1: a[0] + Lab.rand(1, 6, 0.5), a2: a[1], b2: a[1] + Lab.rand(1, 6, 0.5), tA: Lab.pick(tipos)[0], tB: Lab.pick(tipos)[0], op: Lab.pick(['uni', 'int', 'AmB', 'BmA']) }; },
    view: { xmin: -10, xmax: 10, ymin: -0.8, ymax: 3 },
    draw(P, p, t) {
      P.axes({ noY: true, grid: false, xticks: [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10] });
      [2.3, 1.4, 0.5].forEach(y => P.seg(-10, y, 10, y, { color: '#C9CDDA', w: 1 }));
      const g = P.ctx; P.text(8, P.Y(2.3) - 8, 'A', { font: '700 15px Inter', color: C.azul, base: 'middle' }); P.text(8, P.Y(1.4) - 8, 'B', { font: '700 15px Inter', color: C.verde, base: 'middle' });
      P.text(8, P.Y(0.5) - 8, 'Res.', { font: '700 13px Inter', color: C.laranja, base: 'middle' });
      if (p.b1 < p.a1 || p.b2 < p.a2) { P.text(P.W / 2, 10, 'Atenção: extremo direito menor que o esquerdo!', { align: 'center', color: C.vermelho }); return; }
      faixa(P, 2.3, p.a1, p.tA[0] === 'c', p.b1, p.tA[1] === 'c', C.azul, Math.min(1, t * 2));
      faixa(P, 1.4, p.a2, p.tB[0] === 'c', p.b2, p.tB[1] === 'c', C.verde, Math.min(1, t * 2));
      if (t > 0.5) opInt(p).forEach(I => { if (I.a === I.b) P.pt(I.a, 0.5, { color: C.laranja }); else faixa(P, 0.5, I.a, I.fa, I.b, I.fb, C.laranja, (t - 0.5) * 2); });
    },
    info(p) { if (p.b1 < p.a1 || p.b2 < p.a2) return '—'; const r = opInt(p); const nm = { uni: 'A\\cup B', int: 'A\\cap B', AmB: 'A-B', BmA: 'B-A' }[p.op];
      const A = { a: p.a1, fa: p.tA[0] === 'c', b: p.b1, fb: p.tA[1] === 'c' }, B = { a: p.a2, fa: p.tB[0] === 'c', b: p.b2, fb: p.tB[1] === 'c' };
      return `\\(A=${itex(A)}\\), \\(B=${itex(B)}\\)<br>\\(${nm}=${r.length ? r.map(itex).join('\\cup') : '\\varnothing'}\\)`; },
    desafio(p) { const r = opInt(Object.assign({}, p, { op: 'int' })); const comp = r.reduce((s, I) => s + (I.b - I.a), 0);
      const A = { a: p.a1, fa: p.tA[0] === 'c', b: p.b1, fb: p.tA[1] === 'c' }, B = { a: p.a2, fa: p.tB[0] === 'c', b: p.b2, fb: p.tB[1] === 'c' };
      const res = r.length ? r.map(itex).join('\\cup') : '\\varnothing';
      return { q: `Com \\(A=${itex(A)}\\) e \\(B=${itex(B)}\\), determine \\(A\\cap B\\) e responda: qual é o <b>comprimento</b> desse intervalo, isto é, extremo direito menos extremo esquerdo? <small>(Se a interseção for vazia, o comprimento é 0.)</small>`,
        ans: comp, show: `\\(A\\cap B=${res}\\), comprimento \\(=${Lab.tx(comp,3)}\\)` }; }
  });

  /* LAB 2 – porcentagens sucessivas */
  Lab.make({
    title: 'Variações percentuais sucessivas: multiplicam-se os fatores', height: 330, crosshair: false,
    intro: 'Um valor inicial sofre até três variações sucessivas. Observe que as porcentagens <b>não se somam</b>: o resultado é o produto dos fatores \\((1\\pm i)\\).',
    params: [{ k: 'v', label: 'Valor inicial (R$)', min: 50, max: 1000, step: 10, value: 100 },
      { k: 'i1', label: '1.ª variação (%)', min: -50, max: 50, step: 1, value: 20 }, { k: 'i2', label: '2.ª variação (%)', min: -50, max: 50, step: 1, value: -20 },
      { k: 'i3', label: '3.ª variação (%)', min: -50, max: 50, step: 1, value: 0 }],
    presets: [{ label: 'Ex. resolvido 3 (+20% e −20%)', values: { v: 100, i1: 20, i2: -20, i3: 0 } }, { label: 'Proposto 4a (+10% e +15%)', values: { v: 100, i1: 10, i2: 15, i3: 0 } },
      { label: 'Proposto 4c (queda de 30%)', values: { v: 100, i1: -30, i2: 43, i3: 0 } }],
    view: p => { const vals = [p.v]; [p.i1, p.i2, p.i3].forEach(i => vals.push(vals[vals.length - 1] * (1 + i / 100))); return { xmin: -0.6, xmax: 3.6, ymin: 0, ymax: Math.max(...vals) * 1.2 }; },
    draw(P, p, t) {
      P.axes({ xticks: [0, 1, 2, 3], fx: x => ['inicial', '1.ª', '2.ª', '3.ª'][x] || '', fy: y => f(y, 0) });
      const vals = [p.v]; [p.i1, p.i2, p.i3].forEach(i => vals.push(vals[vals.length - 1] * (1 + i / 100)));
      vals.forEach((v, k) => { const tk = Math.max(0, Math.min(1, t * 4 - k)); if (tk <= 0) return;
        const cor = k === 0 ? C.navy : vals[k] >= vals[k - 1] ? C.verde : C.vermelho; P.rect(k - 0.3, 0, k + 0.3, v * tk, cor, 0.75);
        if (tk >= 1) P.label(k, v, Lab.money(v), { dx: 0, dy: -12, align: 'center', color: cor });
        if (k > 0 && tk >= 1) P.label(k - 0.5, (vals[k - 1] + v) / 2, '×' + f(1 + [p.i1, p.i2, p.i3][k - 1] / 100, 2), { dx: 0, dy: 0, align: 'center', color: C.roxo }); });
      P.hline(p.v, { color: C.navy });
    },
    info(p) { const fat = [p.i1, p.i2, p.i3].map(i => 1 + i / 100); const tot = fat.reduce((a, b) => a * b, 1);
      return `Fator total: \\(${fat.map(x => tx(x, 2)).join('\\times')}=${tx(tot, 4)}\\) &nbsp;⇒&nbsp; variação de <b>${f((tot - 1) * 100, 2)}%</b> (e não ${f(p.i1 + p.i2 + p.i3, 0)}%).<br>Valor final: <b>${Lab.money(p.v * tot)}</b>.`; },
    desafio(p) { const tot = (1 + p.i1 / 100) * (1 + p.i2 / 100) * (1 + p.i3 / 100); return { q: `Qual a variação percentual total (em %) após as variações de ${p.i1}%, ${p.i2}% e ${p.i3}%?`, ans: (tot - 1) * 100, tol: 0.05 }; }
  });

  /* LAB 3 – produtos notáveis geométricos */
  Lab.make({
    title: 'Produtos notáveis vistos como áreas', raw: true, crosshair: false, height: 340,
    intro: 'O quadrado de lado \\(a+b\\) é decomposto em \\(a^2\\), dois retângulos \\(ab\\) e \\(b^2\\). Mude \\(a\\) e \\(b\\) e veja a animação montar a figura.',
    params: [{ k: 'a', label: 'a', min: 1, max: 12, step: 1, value: 7 }, { k: 'b', label: 'b', min: 1, max: 8, step: 1, value: 3 },
      { type: 'select', k: 'tipo', label: 'Produto notável', options: [['soma', '(a + b)²'], ['dif', '(a − b)²'], ['sd', '(a + b)(a − b)']], value: 'soma' }],
    presets: [{ label: '101² = (100+1)²', values: { a: 10, b: 1, tipo: 'soma' } }, { label: '49·51 = (50−1)(50+1)', values: { a: 5, b: 1, tipo: 'sd' } }],
    draw(P, p, t) {
      const g = P.ctx; const a = p.a, b = p.tipo === 'soma' ? p.b : Math.min(p.b, p.a - 1); const L = p.tipo === 'soma' ? a + b : a; const s = Math.min((P.H - 70) / L, (P.W * 0.5) / L);
      const x0 = 40, y0 = 30; const ph = k => Math.max(0, Math.min(1, t * 4 - k));
      const R = (x, y, w, h, cor, txt, k) => { const e = ph(k); if (!e) return; g.globalAlpha = e; g.fillStyle = cor; g.fillRect(x0 + x * s, y0 + y * s, w * s * e, h * s); g.globalAlpha = 1; g.strokeStyle = '#333'; g.strokeRect(x0 + x * s, y0 + y * s, w * s, h * s);
        if (e >= 1) P.text(x0 + (x + w / 2) * s, y0 + (y + h / 2) * s, txt, { align: 'center', base: 'middle', font: '700 15px Inter' }); };
      if (p.tipo === 'soma') { R(0, b, a, a, 'rgba(31,95,168,.35)', 'a² = ' + a * a, 0); R(a, b, b, a, 'rgba(30,154,46,.35)', 'ab = ' + a * b, 1); R(0, 0, a, b, 'rgba(30,154,46,.35)', 'ab = ' + a * b, 2); R(a, 0, b, b, 'rgba(243,180,30,.6)', 'b² = ' + b * b, 3); }
      else if (p.tipo === 'dif') { R(0, 0, a, a, 'rgba(200,200,210,.3)', '', 0); R(0, b, a - b, a - b, 'rgba(31,95,168,.4)', '(a−b)² = ' + (a - b) ** 2, 1); R(a - b, 0, b, a, 'rgba(198,40,40,.25)', 'ab', 2); R(0, 0, a - b, b, 'rgba(198,40,40,.25)', '', 3); }
      else { R(0, 0, a, a - b, 'rgba(31,95,168,.35)', 'a(a−b)', 0); R(0, a - b, a - b, b, 'rgba(30,154,46,.35)', '', 1); R(a - b, a - b, b, b, 'rgba(198,40,40,.3)', 'b² (retirado)', 2); }
      P.text(x0 + L * s + 30, 40, p.tipo === 'soma' ? `(a + b)² = a² + 2ab + b²` : p.tipo === 'dif' ? '(a − b)² = a² − 2ab + b²' : '(a + b)(a − b) = a² − b²', { font: '700 17px Inter', color: C.roxo });
      const v = p.tipo === 'soma' ? `(${a}+${b})² = ${a * a} + ${2 * a * b} + ${b * b} = ${(a + b) ** 2}` : p.tipo === 'dif' ? `(${a}−${b})² = ${a * a} − ${2 * a * b} + ${b * b} = ${(a - b) ** 2}` : `(${a}+${b})(${a}−${b}) = ${a * a} − ${b * b} = ${a * a - b * b}`;
      if (t >= 1) P.text(x0 + L * s + 30, 74, v, { font: '600 15px Inter' });
    },
    info(p) { const a = p.a, b = p.b; return p.tipo === 'soma' ? `\\((${a}+${b})^2=${a}^2+2\\cdot${a}\\cdot${b}+${b}^2=${(a + b) ** 2}\\)` : p.tipo === 'dif' ? `\\((${a}-${b})^2=${a}^2-2\\cdot${a}\\cdot${b}+${b}^2=${(a - b) ** 2}\\)` : `\\((${a}+${b})(${a}-${b})=${a}^2-${b}^2=${a * a - b * b}\\)`; },
    desafio(p) { const n = Lab.rand(21, 99), k = Lab.rand(1, 3); return { q: `Use produtos notáveis para calcular mentalmente \\(${n * 10 + k}\\cdot${n * 10 - k}\\).`, ans: (n * 10) ** 2 - k * k, tol: 0.5 }; }
  });

  /* LAB 4 – fatoração do trinômio e lucro */
  Lab.make({
    title: 'Fatoração do trinômio: ax² + bx + c = a(x − x₁)(x − x₂)', height: 340,
    intro: 'Escolha o coeficiente \\(a\\) e as raízes \\(x_1\\) e \\(x_2\\). A forma desenvolvida e a fatorada descrevem a mesma parábola; as raízes são os pontos de equilíbrio quando a função é um lucro.',
    params: [{ k: 'a', label: 'a', min: -3, max: 3, step: 0.5, value: -2 }, { k: 'x1', label: 'x₁', min: -10, max: 40, step: 1, value: 10 }, { k: 'x2', label: 'x₂', min: -10, max: 40, step: 1, value: 30 }],
    presets: [{ label: 'Ex. resolvido 8 (lucro)', values: { a: -2, x1: 10, x2: 30 } }, { label: 'Proposto 10 (lucro)', values: { a: -1, x1: 10, x2: 40 } }, { label: 'x² − 5x + 6', values: { a: 1, x1: 2, x2: 3 } }],
    random: () => ({ a: Lab.pick([-2, -1, 1, 2, 3, -3]), x1: Lab.rand(-6, 10), x2: Lab.rand(2, 20) }),
    view: p => { const lo = Math.min(p.x1, p.x2) - 6, hi = Math.max(p.x1, p.x2) + 6; const xv = (p.x1 + p.x2) / 2; const yv = p.a * (xv - p.x1) * (xv - p.x2);
      const ye = p.a * (lo - p.x1) * (lo - p.x2); const ymin = Math.min(yv, ye, 0), ymax = Math.max(yv, ye, 0); const pad = (ymax - ymin) * 0.12 || 1; return { xmin: lo, xmax: hi, ymin: ymin - pad, ymax: ymax + pad }; },
    draw(P, p, t) { if (p.a === 0) p.a = 0.5; P.axes(); const F = x => p.a * (x - p.x1) * (x - p.x2); P.fn(F, { t, color: C.navy });
      if (t >= 1) { P.pt(p.x1, 0, { color: C.vermelho, label: 'x₁ = ' + f(p.x1) }); P.pt(p.x2, 0, { color: C.vermelho, label: 'x₂ = ' + f(p.x2), dy: 14 }); P.pt(0, F(0), { color: C.laranja, label: 'c = ' + f(F(0)) }); } },
    info(p) { const a = p.a || 0.5, b = -a * (p.x1 + p.x2), c = a * p.x1 * p.x2;
      return `Desenvolvida: \\(${tx(a)}x^2 ${Lab.sgn(b)}x ${Lab.sgn(c)}\\)<br>Fatorada: \\(${tx(a)}\\,(x ${Lab.sgn(-p.x1)})(x ${Lab.sgn(-p.x2)})\\)<br>Soma das raízes \\(=-\\tfrac ba=${tx(p.x1 + p.x2)}\\), produto \\(=\\tfrac ca=${tx(p.x1 * p.x2)}\\)`; },
    desafio(p) { const a = Lab.pick([1, 2, -1]), r1 = Lab.rand(-5, 5), r2 = Lab.rand(-5, 9); const b = -a * (r1 + r2), c = a * r1 * r2;
      return { q: `Fatore \\(${a === 1 ? '' : a === -1 ? '-' : a}x^2 ${Lab.sgn(b)}x ${Lab.sgn(c)}\\). Qual é a <b>maior</b> raiz?`, ans: Math.max(r1, r2) }; }
  });
})();
