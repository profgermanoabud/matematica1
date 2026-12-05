/* Aula 11 – Limites infinitos e no infinito */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – custo médio no longo prazo (zoom-out) */
  Lab.make({
    title: 'Custo médio no curto e no longo prazo (a câmera se afasta: q → +∞)', height: 370, duration: 3000,
    intro: 'Com \\(C(q)=\\alpha q^2+c_vq+C_F\\), temos \\(C_{me}=\\alpha q+c_v+\\frac{C_F}{q}\\). Com \\(\\alpha=0\\) o custo médio tende a \\(c_v\\) (assíntota horizontal); com \\(\\alpha>0\\) ele volta a crescer. A animação aumenta a janela até \\(q\\) muito grande.',
    params: [{ k: 'cv', label: 'custo variável c_v', min: 1, max: 50, step: 1, value: 5 }, { k: 'CF', label: 'custo fixo C_F', min: 100, max: 50000, step: 100, value: 2000 },
      { k: 'al', label: 'α (deseconomia de escala)', min: 0, max: 1, step: 0.01, value: 0 }, { k: 'Q', label: 'janela final (q máx.)', min: 100, max: 20000, step: 100, value: 4000 }],
    presets: [{ label: 'Ex. resolvido 4 (5q + 2000)', values: { cv: 5, CF: 2000, al: 0, Q: 4000 } }, { label: 'Ex. resolvido 4 (q² + 20q + 900)', values: { cv: 20, CF: 900, al: 1, Q: 150 } }, { label: 'Proposto 4 (4q + 3600)', values: { cv: 4, CF: 3600, al: 0, Q: 10000 } }, { label: 'Lista 2 (12q + 48000)', values: { cv: 12, CF: 48000, al: 0, Q: 20000 } }],
    view: p => ({ xmin: 0, xmax: p.Q, ymin: 0, ymax: p.cv * 4 + 10 }),
    draw(P, p, t) { const xm = 20 + (p.Q - 20) * t; P.view({ xmin: 0, xmax: xm, ymin: 0, ymax: Math.max(p.cv * 4, p.al ? 2 * Math.sqrt(p.al * p.CF) + p.cv : 0) * 1.3 + 5 });
      const F = q => p.al * q + p.cv + p.CF / q; P.axes({ xlabel: 'q', ylabel: 'C_me', fx: x => f(x, 0) }); P.hline(p.cv, { color: C.laranja, w: 2 }); P.label(xm * 0.98, p.cv, 'y = c_v = ' + f(p.cv), { align: 'right', dx: 0, dy: 14, color: C.laranja });
      P.fn(F, { a: xm / 2000, color: C.navy, n: 1500 }); const q = xm * 0.9; P.pt(q, F(q), { color: C.roxo, label: 'C_me(' + f(q, 0) + ') = ' + f(F(q), 3) }); },
    info(p) { return `\\(C_{me}(q)=${p.al ? tx(p.al) + 'q+' : ''}${tx(p.cv)}+\\dfrac{${tx(p.CF)}}{q}\\)<br>\\(\\lim_{q\\to0^+}C_{me}=+\\infty\\) (custo fixo mal diluído) · \\(\\lim_{q\\to+\\infty}C_{me}=${p.al ? '+\\infty' : tx(p.cv)}\\)` + (p.al ? ` · mínimo em \\(q=\\sqrt{C_F/\\alpha}\\approx${tx(Math.sqrt(p.CF / p.al), 2)}\\)` : ' (o custo médio nunca fica abaixo do custo variável).'); },
    desafio(p) { const q = Lab.rand(1, 10) * 1000; return { q: `Quanto vale \\(C_{me}(${q})\\)?`, ans: p.al * q + p.cv + p.CF / q }; }
  });

  /* LAB 2 – assíntotas de uma racional */
  Lab.make({
    title: 'Assíntotas de f(x) = (ax + b)/(cx + d)', height: 370, duration: 2200,
    intro: 'Assíntota vertical onde o denominador zera (\\(x=-d/c\\)); assíntota horizontal \\(y=a/c\\) (razão dos coeficientes líderes). Os pontos se afastam pelas quatro “pontas” do gráfico.',
    params: [{ k: 'a', label: 'a', min: -6, max: 6, step: 0.5, value: 2 }, { k: 'b', label: 'b', min: -10, max: 10, step: 0.5, value: 1 }, { k: 'c', label: 'c', min: -3, max: 3, step: 0.5, value: 1 }, { k: 'd', label: 'd', min: -10, max: 10, step: 0.5, value: -3 }],
    presets: [{ label: 'Ex. resolvido 3: (2x + 1)/(x − 3)', values: { a: 2, b: 1, c: 1, d: -3 } }, { label: 'Proposto 3a: (3x − 2)/(x + 1)', values: { a: 3, b: -2, c: 1, d: 1 } }, { label: 'Lista 2: (4x − 1)/(2x + 6)', values: { a: 4, b: -1, c: 2, d: 6 } }],
    view: p => { const xv = p.c ? -p.d / p.c : 0, yh = p.c ? p.a / p.c : 0; return { xmin: xv - 10, xmax: xv + 10, ymin: yh - 10, ymax: yh + 10 }; },
    draw(P, p, t) { if (!p.c) { P.axes(); P.text(P.W / 2, 20, 'c = 0: a função é afim (sem assíntotas).', { align: 'center', color: C.vermelho }); P.fn(x => (p.a * x + p.b) / p.d); return; }
      const F = x => (p.a * x + p.b) / (p.c * x + p.d), xv = -p.d / p.c, yh = p.a / p.c; P.axes(); P.vline(xv, { color: C.laranja, w: 2 }); P.hline(yh, { color: C.laranja, w: 2 });
      P.fn(F, { b: xv - 1e-6, color: C.navy, n: 800 }); P.fn(F, { a: xv + 1e-6, color: C.navy, n: 800 });
      const e = 0.05 + 8 * (1 - t) + 0.0; const far = xv + 9.5 * t + 0.3; [[xv - 9.5 * t - 0.3, C.azul], [far, C.verde], [xv - 0.02 - e * 0.1, C.vermelho], [xv + 0.02 + e * 0.1, C.vermelho]].forEach(([x, cor]) => P.pt(x, F(x), { color: cor, r: 5 }));
      P.label(xv, P.v.ymax - 0.5, 'x = ' + f(xv, 2), { color: C.laranja }); P.label(P.v.xmin + 0.3, yh, 'y = ' + f(yh, 2), { color: C.laranja, dy: -12 }); },
    info(p) { if (!p.c) return '—'; const xv = -p.d / p.c, yh = p.a / p.c; const num = p.a * xv + p.b;
      if (Math.abs(num) < 1e-9) return `O numerador também zera em \\(x=${tx(xv)}\\): a função é constante \\(=${tx(yh)}\\) (com um “buraco”), sem assíntota vertical.`;
      return `\\(\\lim_{x\\to${tx(xv)}^{\\pm}}f(x)=\\dfrac{${tx(num)}}{0^{\\pm}}=\\pm\\infty\\) ⇒ assíntota vertical \\(x=${tx(xv, 3)}\\)<br>\\(\\lim_{x\\to\\pm\\infty}f(x)=\\dfrac{${tx(p.a)}}{${tx(p.c)}}=${tx(yh, 3)}\\) ⇒ assíntota horizontal \\(y=${tx(yh, 3)}\\)`; },
    desafio(p) { return p.c ? { q: 'Quanto vale \\(f(1000)\\)? (compare com a assíntota horizontal)', ans: (1000 * p.a + p.b) / (1000 * p.c + p.d), tol: 0.001 } : { q: 'Quanto vale \\(f(0)\\)?', ans: p.b / p.d }; }
  });

  /* LAB 3 – despoluição */
  Lab.make({
    title: 'Custo de despoluição: por que remover 100% é inviável', height: 360, duration: 2600,
    intro: '\\(C(p)=\\dfrac{k\\,p}{100-p}\\) (mil reais) para remover \\(p\\%\\) dos poluentes. Quando \\(p\\to100^-\\), o custo cresce sem limite: \\(x=100\\) é assíntota vertical.',
    params: [{ k: 'k', label: 'constante k', min: 500, max: 20000, step: 500, value: 8000 }, { k: 'p0', label: 'percentual desejado p (%)', min: 10, max: 99.9, step: 0.1, value: 90 }],
    presets: [{ label: 'Ex. resolvido 5 (k = 8000)', values: { k: 8000, p0: 90 } }, { label: 'Proposto 6 (k = 5000)', values: { k: 5000, p0: 99 } }, { label: 'Lista 2 (k = 2000)', values: { k: 2000, p0: 80 } }],
    view: p => ({ xmin: 0, xmax: 105, ymin: 0, ymax: p.k * 19 }),
    draw(P, p, t) { const F = x => p.k * x / (100 - x); P.axes({ xlabel: 'p (%)', ylabel: 'C', fy: y => f(y, 0) }); P.vline(100, { color: C.laranja, w: 2 });
      P.fn(F, { a: 0, b: 99.99, color: C.navy, n: 1500 }); const x = 50 + (p.p0 - 50) * t; P.pt(x, F(x), { color: C.vermelho, label: `p = ${f(x, 1)}% → C ≈ ${f(F(x), 0)}` }); },
    info(p) { const F = x => p.k * x / (100 - x); return `\\(C(50)=${tx(F(50), 0)}\\), \\(C(90)=${tx(F(90), 0)}\\), \\(C(99)=${tx(F(99), 0)}\\), \\(C(99{,}9)=${tx(F(99.9), 0)}\\)<br>Passar de 90% para 99% multiplica o custo por \\(${tx(F(99) / F(90), 1)}\\). \\(\\lim_{p\\to100^-}C(p)=+\\infty\\).`; },
    desafio(p) { return { q: `Qual o custo para remover \\(${tx(p.p0)}\\%\\)?`, ans: p.k * p.p0 / (100 - p.p0) }; }
  });

  /* LAB 4 – capitalização contínua */
  Lab.make({
    title: 'Do juro composto ao juro contínuo: (1 + r/n)ⁿ → eʳ', height: 340, duration: 3000,
    intro: 'Dividindo a taxa anual \\(r\\) em \\(n\\) capitalizações, o fator anual é \\((1+r/n)^n\\). Quando \\(n\\to+\\infty\\), ele tende a \\(e^r\\): é a <b>capitalização contínua</b>. Os pontos usam \\(n=1,2,3,\\dots\\)',
    params: [{ k: 'r', label: 'taxa anual r (%)', min: 1, max: 100, step: 1, value: 100 }, { k: 'N', label: 'n máximo', min: 5, max: 365, step: 5, value: 60 }, { k: 'C0', label: 'capital (R$)', min: 100, max: 10000, step: 100, value: 1000 }],
    presets: [{ label: 'Ex. resolvido 8: r = 100% (número e)', values: { r: 100, N: 60, C0: 1 } }, { label: 'Ex. resolvido 8: R$ 1.000 a 12%', values: { r: 12, N: 365, C0: 1000 } }, { label: 'Proposto 9 (10% a.a.)', values: { r: 10, N: 120, C0: 5000 } }],
    view: p => ({ xmin: 0, xmax: p.N, ymin: p.C0 * (1 + p.r / 100) * 0.98, ymax: p.C0 * Math.exp(p.r / 100) * 1.02 }),
    draw(P, p, t) { const F = n => p.C0 * Math.pow(1 + p.r / 100 / n, n); P.axes({ xlabel: 'n', fy: y => f(y, p.C0 < 10 ? 3 : 0) }); P.hline(p.C0 * Math.exp(p.r / 100), { color: C.laranja, w: 2 });
      P.label(p.N, p.C0 * Math.exp(p.r / 100), 'C₀eʳ = ' + f(p.C0 * Math.exp(p.r / 100), 4), { align: 'right', dx: 0, dy: 12, color: C.laranja });
      const k = Math.max(1, Math.floor(p.N * t)); for (let n = 1; n <= k; n += Math.max(1, Math.floor(p.N / 120))) P.pt(n, F(n), { color: C.azul, r: 3 }); P.pt(k, F(k), { color: C.roxo, label: 'n = ' + k + ': ' + f(F(k), 4) }); },
    info(p) { const F = n => p.C0 * Math.pow(1 + p.r / 100 / n, n); return `Anual (\\(n=1\\)): \\(${tx(F(1), 2)}\\) · mensal (\\(n=12\\)): \\(${tx(F(12), 2)}\\) · diária (\\(n=365\\)): \\(${tx(F(365), 2)}\\) · contínua: \\(C_0e^{r}=${tx(p.C0 * Math.exp(p.r / 100), 2)}\\)`; },
    desafio(p) { return { q: 'Qual o montante com capitalização mensal (\\(n=12\\))?', ans: p.C0 * Math.pow(1 + p.r / 1200, 12), tol: 0.01 }; }
  });

  /* LAB 5 – saturação */
  Lab.make({
    title: 'Saturação de mercado: a curva logística e sua assíntota horizontal', height: 340,
    intro: '\\(N(t)=\\dfrac{K}{1+A\\,e^{-rt}}\\) clientes após \\(t\\) meses. Como \\(e^{-rt}\\to0\\), temos \\(N(t)\\to K\\): o mercado satura.',
    params: [{ k: 'K', label: 'capacidade K', min: 1000, max: 20000, step: 500, value: 5000 }, { k: 'A', label: 'A', min: 0.5, max: 20, step: 0.5, value: 4 }, { k: 'r', label: 'velocidade r', min: 0.05, max: 1.5, step: 0.05, value: 0.3 }],
    presets: [{ label: 'Ex. resolvido 7 (aplicativo)', values: { K: 5000, A: 4, r: 0.3 } }],
    view: p => ({ xmin: 0, xmax: Math.max(10, 3 * Math.log(p.A * 20) / p.r), ymin: 0, ymax: p.K * 1.15 }),
    draw(P, p, t) { const F = x => p.K / (1 + p.A * Math.exp(-p.r * x)); P.axes({ xlabel: 't (meses)', fy: y => f(y, 0) }); P.hline(p.K, { color: C.laranja, w: 2 }); P.fn(F, { t, color: C.navy, a: 0 });
      const ti = Math.log(p.A) / p.r; if (t >= 1 && ti > 0) P.pt(ti, p.K / 2, { color: C.roxo, label: 'metade do mercado em t ≈ ' + f(ti, 1) }); },
    info(p) { return `\\(N(0)=\\dfrac{${tx(p.K)}}{1+${tx(p.A)}}=${tx(p.K / (1 + p.A), 0)}\\) · \\(\\lim_{t\\to+\\infty}N(t)=${tx(p.K)}\\) · crescimento mais rápido em \\(t=\\frac{\\ln A}{r}\\approx${tx(Math.log(p.A) / p.r, 2)}\\)`; },
    desafio(p) { return { q: 'Quantos clientes após 10 meses?', ans: p.K / (1 + p.A * Math.exp(-p.r * 10)), tol: 1 }; }
  });
})();
