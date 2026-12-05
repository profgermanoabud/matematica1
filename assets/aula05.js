/* Aula 5 – Valor absoluto e logaritmos */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  const sinais = [['lt', '<'], ['le', '≤'], ['gt', '>'], ['ge', '≥']];
  /* LAB 1 – |x − a| comparado a r */
  Lab.make({
    title: 'Módulo como distância: |x − a| comparado com r', height: 340,
    intro: '\\(|x-a|\\) é a distância entre \\(x\\) e \\(a\\). Assim, \\(|x-a|<r\\) são os pontos a menos de \\(r\\) unidades de \\(a\\); \\(|x-a|>r\\), os que estão mais longe.',
    params: [{ k: 'a', label: 'centro a', min: -8, max: 8, step: 0.5, value: 4 }, { k: 'r', label: 'raio r', min: 0, max: 8, step: 0.5, value: 3 },
      { type: 'select', k: 's', label: 'Condição |x − a| … r', options: sinais, value: 'lt' }],
    presets: [{ label: 'Ex. resolvido 3a: |x − 4| < 3', values: { a: 4, r: 3, s: 'lt' } }, { label: 'Proposto 3c: |2x − 5| ≥ 3 ⇔ |x − 2,5| ≥ 1,5', values: { a: 2.5, r: 1.5, s: 'ge' } }, { label: 'Proposto 3b: |x − 3| < 2', values: { a: 3, r: 2, s: 'lt' } }],
    view: p => ({ xmin: p.a - Math.max(6, p.r * 2), xmax: p.a + Math.max(6, p.r * 2), ymin: -1.5, ymax: Math.max(6, p.r * 2) }),
    draw(P, p, t) { const F = x => Math.abs(x - p.a); P.axes();
      const dentro = p.s === 'lt' || p.s === 'le', inc = p.s === 'le' || p.s === 'ge';
      if (t >= 1) { if (dentro) P.rect(p.a - p.r, P.v.ymin, p.a + p.r, P.v.ymax, C.amarelo, 0.18); else { P.rect(P.v.xmin, P.v.ymin, p.a - p.r, P.v.ymax, C.amarelo, 0.18); P.rect(p.a + p.r, P.v.ymin, P.v.xmax, P.v.ymax, C.amarelo, 0.18); } }
      P.fn(F, { t, color: C.navy }); P.hline(p.r, { color: C.laranja, w: 2 }); P.label(P.v.xmax - 0.5, p.r, 'y = r = ' + f(p.r), { align: 'right', dx: 0, color: C.laranja });
      const e = p.r * t; P.seg(p.a, -0.7, p.a - e, -0.7, { color: C.roxo, w: 3, arrow: true }); P.seg(p.a, -0.7, p.a + e, -0.7, { color: C.roxo, w: 3, arrow: true });
      P.pt(p.a, 0, { color: C.roxo, label: 'a = ' + f(p.a), dy: -14 });
      if (t >= 1) { P.pt(p.a - p.r, 0, { color: C.vermelho, hollow: !inc }); P.pt(p.a + p.r, 0, { color: C.vermelho, hollow: !inc }); } },
    info(p) { const sm = { lt: '<', le: '\\le', gt: '>', ge: '\\ge' }[p.s]; const A = tx(p.a - p.r), B = tx(p.a + p.r); const inc = p.s === 'le' || p.s === 'ge';
      const S = (p.s === 'lt' || p.s === 'le') ? (p.r === 0 ? (inc ? `\\{${tx(p.a)}\\}` : '\\varnothing') : `${inc ? '[' : '('}${A},\\ ${B}${inc ? ']' : ')'}`) : `(-\\infty,\\ ${A}${inc ? ']' : ')'}\\cup${inc ? '[' : '('}${B},\\ +\\infty)`;
      return `\\(|x ${Lab.sgn(-p.a)}| ${sm} ${tx(p.r)}\\iff ` + ((p.s === 'lt' || p.s === 'le') ? `${A} ${sm} x ${sm} ${B}` : `x ${p.s === 'gt' ? '<' : '\\le'} ${A}\\ \\text{ou}\\ x ${sm} ${B}`) + `\\)<br>\\(S=${S}\\)`; },
    desafio(p) { return { q: `Quantos números <b>inteiros</b> satisfazem \\(|x ${Lab.sgn(-p.a)}|\\le ${tx(p.r)}\\)?`, ans: Math.floor(p.a + p.r + 1e-9) - Math.ceil(p.a - p.r - 1e-9) + 1 }; }
  });

  /* LAB 2 – logaritmo como inversa da exponencial */
  Lab.make({
    title: 'Logaritmo: o expoente que procuramos', height: 360,
    intro: '\\(\\log_b k=x\\iff b^x=k\\). Escolha a base e o número \\(k\\): o ponto se move na curva exponencial e é refletido na curva logarítmica (simetria em relação a \\(y=x\\)).',
    params: [{ k: 'b', label: 'base b', min: 0.2, max: 10, step: 0.1, value: 2 }, { k: 'k', label: 'número k', min: 0.1, max: 16, step: 0.1, value: 8 }],
    presets: [{ label: 'log₂ 8 = 3', values: { b: 2, k: 8 } }, { label: 'log₂ 16 = 4', values: { b: 2, k: 16 } }, { label: 'log 10 = 1 (base 10)', values: { b: 10, k: 10 } }, { label: 'ln e = 1', values: { b: 2.7, k: 2.7 } }, { label: 'base 1/2', values: { b: 0.5, k: 4 } }],
    view: { xmin: -4, xmax: 10, ymin: -4, ymax: 10 },
    draw(P, p, t) { if (Math.abs(p.b - 1) < 0.05) { P.axes(); P.text(P.W / 2, 20, 'A base não pode ser 1!', { align: 'center', color: C.vermelho }); return; }
      P.axes(); P.fn(x => x, { color: C.cinza, dash: [4, 4], w: 1.2 }); P.fn(x => Math.pow(p.b, x), { color: C.azul, t }); P.fn(x => Math.log(x) / Math.log(p.b), { a: 0.01, color: C.verde, t, n: 800 });
      const L = Math.log(p.k) / Math.log(p.b); const xx = L * t;
      if (t > 0.2) { P.pt(L, p.k, { color: C.azul, label: `(${f(L, 3)} ; ${f(p.k, 2)})` }); P.pt(p.k, L, { color: C.verde, label: `(${f(p.k, 2)} ; ${f(L, 3)})`, dy: 14 });
        P.seg(L, p.k, p.k, L, { color: C.roxo, dash: [3, 3] }); P.seg(0, p.k, L * Math.min(1, t * 1.3), p.k, { color: C.azul, dash: [5, 3] }); P.seg(p.k, 0, p.k, xx, { color: C.verde, dash: [5, 3] }); }
      P.legend([[C.azul, `y = ${f(p.b, 2)}^x`], [C.verde, `y = log_${f(p.b, 2)} x`]]); },
    info(p) { if (Math.abs(p.b - 1) < 0.05) return '—'; const L = Math.log(p.k) / Math.log(p.b);
      return `\\(\\log_{${tx(p.b)}}${tx(p.k)}=\\dfrac{\\ln ${tx(p.k)}}{\\ln ${tx(p.b)}}=\\dfrac{${tx(Math.log(p.k), 4)}}{${tx(Math.log(p.b), 4)}}\\approx${tx(L, 4)}\\)<br>Conferência: \\(${tx(p.b)}^{${tx(L, 4)}}\\approx${tx(Math.pow(p.b, L), 3)}\\)`; },
    desafio() { const b = Lab.pick([2, 3, 4, 5, 10]); const e = Lab.rand(-3, 4); return { q: `Calcule \\(\\log_{${b}} ${e >= 0 ? Math.pow(b, e) : '\\frac{1}{' + Math.pow(b, -e) + '}'}\\).`, ans: e }; }
  });

  /* LAB 3 – tempo em juros compostos */
  Lab.make({
    title: 'Quanto tempo até a meta? Equação exponencial e juros compostos', height: 340,
    intro: 'O montante \\(M(t)=C_0(1+i)^t\\) atinge a meta \\(M\\) quando \\(t=\\dfrac{\\ln(M/C_0)}{\\ln(1+i)}\\). A animação mostra o capital crescendo mês a mês.',
    params: [{ k: 'C0', label: 'Capital inicial C₀ (R$)', min: 100, max: 20000, step: 100, value: 5000 }, { k: 'i', label: 'Taxa i (% por período)', min: 0.1, max: 10, step: 0.1, value: 2 },
      { k: 'M', label: 'Meta M (R$)', min: 200, max: 60000, step: 100, value: 8000 }],
    presets: [{ label: 'Ex. resolvido 7 (dobrar a 1% a.m.)', values: { C0: 1000, i: 1, M: 2000 } }, { label: 'Proposto 10 (R$ 5.000 → R$ 8.000)', values: { C0: 5000, i: 2, M: 8000 } }, { label: 'Proposto 11 (população +3% a.a.)', values: { C0: 1000, i: 3, M: 2000 } }],
    random: () => { const C0 = Lab.rand(1, 20) * 500; return { C0, i: Lab.rand(0.5, 6, 0.5), M: C0 * Lab.rand(1.2, 3, 0.1) }; },
    view: p => { const T = p.M > p.C0 ? Math.log(p.M / p.C0) / Math.log(1 + p.i / 100) : 10; return { xmin: 0, xmax: Math.max(5, T * 1.3), ymin: 0, ymax: Math.max(p.M, p.C0) * 1.3 }; },
    draw(P, p, t) { const F = x => p.C0 * Math.pow(1 + p.i / 100, x); const T = p.M > p.C0 ? Math.log(p.M / p.C0) / Math.log(1 + p.i / 100) : 0;
      P.axes({ xlabel: 't', ylabel: 'M (R$)', fy: y => f(y, 0) }); P.hline(p.M, { color: C.laranja, w: 2 });
      const n = Math.floor(P.v.xmax); for (let k = 0; k <= n * t; k++) P.rect(k - 0.3, 0, k + 0.3, F(k), F(k) >= p.M ? C.verde : C.azul, 0.35);
      P.fn(F, { t, color: C.navy });
      if (t >= 1 && T > 0) { P.vline(T, { color: C.roxo }); P.pt(T, p.M, { color: C.roxo, label: 't ≈ ' + f(T, 2) }); } },
    info(p) { if (p.M <= p.C0) return 'A meta já foi atingida (M ≤ C₀).'; const T = Math.log(p.M / p.C0) / Math.log(1 + p.i / 100);
      return `\\(${tx(p.C0, 0)}\\,(${tx(1 + p.i / 100, 4)})^t=${tx(p.M, 0)}\\ \\Rightarrow\\ t=\\dfrac{\\ln(${tx(p.M / p.C0, 4)})}{\\ln(${tx(1 + p.i / 100, 4)})}\\approx${tx(T, 2)}\\)<br>São necessários <b>${Math.ceil(T - 1e-9)}</b> períodos completos.`; },
    desafio(p) { return { q: `Qual o montante após 12 períodos (em R$)?`, ans: p.C0 * Math.pow(1 + p.i / 100, 12), tol: 1 }; }
  });
})();
