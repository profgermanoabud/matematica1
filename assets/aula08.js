/* Aula 8 – Função quadrática e polinomiais */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – anatomia da parábola */
  Lab.make({
    title: 'Anatomia da parábola: concavidade, raízes, vértice e imagem', height: 370, duration: 2200,
    intro: 'A animação segue o roteiro de esboço: (1) traça a curva, (2) marca o corte no eixo \\(y\\), (3) as raízes, (4) o vértice e o eixo de simetria.',
    params: [{ k: 'a', label: 'a', min: -3, max: 3, step: 0.25, value: 1 }, { k: 'b', label: 'b', min: -10, max: 10, step: 0.5, value: -4 }, { k: 'c', label: 'c', min: -12, max: 12, step: 0.5, value: -5 }],
    presets: [{ label: 'Figura: x² − 4x − 5', values: { a: 1, b: -4, c: -5 } }, { label: 'Ex. resolvido 1: −3x² + 6x + 9', values: { a: -3, b: 6, c: 9 } }, { label: 'Proposto 1a: x² − 8x + 16', values: { a: 1, b: -8, c: 16 } }, { label: 'Proposto 1b: −x² + 4x − 6', values: { a: -1, b: 4, c: -6 } }],
    random: () => { const a = Lab.pick([-2, -1, -0.5, 0.5, 1, 2]); return { a, b: Lab.rand(-8, 8), c: Lab.rand(-10, 10) }; },
    view: p => { const a = p.a || 0.25, xv = -p.b / (2 * a), yv = p.c - p.b * p.b / (4 * a); const w = Math.max(4, Math.sqrt(Math.abs(20 / a)));
      const ys = [yv, p.c, 0, a * w * w + yv]; return { xmin: Math.min(xv - w, -1), xmax: Math.max(xv + w, 1), ymin: Math.min(...ys) - 2, ymax: Math.max(...ys) + 2 }; },
    draw(P, p, t, tr) { const a = p.a || 0.25; const F = x => a * x * x + p.b * x + p.c; const xv = -p.b / (2 * a), yv = F(xv); P.axes();
      P.fn(F, { t: Math.min(1, t * 1.8), color: C.navy });
      if (t > 0.55) P.pt(0, p.c, { color: C.laranja, label: '(0 ; ' + f(p.c, 2) + ')', dx: 8 });
      if (t > 0.7) Lab.raizes2(a, p.b, p.c).forEach(r => P.pt(r, 0, { color: C.vermelho, label: 'raiz ' + f(r, 3), dy: 14 }));
      if (t > 0.85) { P.vline(xv, { color: C.roxo }); P.pt(xv, yv, { color: C.roxo, label: `V(${f(xv, 2)} ; ${f(yv, 2)})`, dy: a > 0 ? 16 : -16 }); } },
    info(p) { const a = p.a || 0.25, D = p.b * p.b - 4 * a * p.c, xv = -p.b / (2 * a), yv = -D / (4 * a); const r = Lab.raizes2(a, p.b, p.c);
      return `\\(\\Delta=${tx(D, 3)}\\) · raízes: ${r.length ? r.map(x => '\\(' + tx(x, 3) + '\\)').join(' e ') : 'não há'} · \\(x_V=-\\frac{b}{2a}=${tx(xv, 3)}\\), \\(y_V=-\\frac{\\Delta}{4a}=${tx(yv, 3)}\\)<br>Concavidade ${a > 0 ? 'para cima: <b>mínimo</b>' : 'para baixo: <b>máximo</b>'} \\(${tx(yv, 3)}\\); \\(\\mathrm{Im}=${a > 0 ? `[${tx(yv, 3)},+\\infty)` : `(-\\infty,${tx(yv, 3)}]`}\\); ${a > 0 ? 'decresce' : 'cresce'} para \\(x\\le${tx(xv, 2)}\\) e ${a > 0 ? 'cresce' : 'decresce'} para \\(x\\ge${tx(xv, 2)}\\).`; },
    desafio(p) { const a = p.a || 0.25; return { q: 'Qual o valor de \\(y_V\\) (máximo ou mínimo) da parábola atual?', ans: p.c - p.b * p.b / (4 * a) }; }
  });

  /* LAB 2 – receita e lucro máximos */
  Lab.make({
    title: 'Receita e lucro máximos com preço que depende da quantidade', height: 380,
    intro: 'Preço \\(p=n-m\\,q\\) ⇒ receita \\(R=p\\,q=-mq^2+nq\\). Com custo \\(C=c_v q+C_F\\), o lucro \\(L=R-C\\) também é uma parábola. Compare os máximos de \\(R\\) e de \\(L\\).',
    params: [{ k: 'n', label: 'preço máximo n', min: 50, max: 1200, step: 10, value: 400 }, { k: 'm', label: 'queda de preço m por unidade', min: 0.5, max: 10, step: 0.5, value: 2 },
      { k: 'cv', label: 'custo variável c_v', min: 0, max: 600, step: 5, value: 240 }, { k: 'CF', label: 'custo fixo C_F', min: 0, max: 40000, step: 200, value: 2400 }],
    presets: [{ label: 'Ex. resolvido 2 (vinho)', values: { n: 400, m: 2, cv: 240, CF: 2400 } }, { label: 'Proposto 2', values: { n: 1000, m: 2, cv: 200, CF: 35000 } }, { label: 'Lista 2, ex. 12', values: { n: 120, m: 2, cv: 20, CF: 800 } }],
    view: p => ({ xmin: 0, xmax: p.n / p.m * 1.05, ymin: -p.CF * 1.2 - 10, ymax: p.n * p.n / (4 * p.m) * 1.15 }),
    draw(P, p, t) { const R = q => -p.m * q * q + p.n * q, Cc = q => p.cv * q + p.CF, L = q => R(q) - Cc(q); P.axes({ xlabel: 'q', ylabel: 'R$', fy: y => f(y, 0) });
      P.fn(R, { t, color: C.azul, a: 0, b: p.n / p.m }); P.fn(Cc, { t, color: C.laranja, a: 0 }); P.fn(L, { t, color: C.verde, a: 0, b: p.n / p.m, dash: [6, 4] });
      if (t >= 1) { const qR = p.n / (2 * p.m), qL = (p.n - p.cv) / (2 * p.m); P.pt(qR, R(qR), { color: C.azul, label: 'R máx: q = ' + f(qR, 1) });
        if (qL > 0) { P.pt(qL, L(qL), { color: C.verde, label: 'L máx: q = ' + f(qL, 1), dy: 16 }); P.seg(qL, Cc(qL), qL, R(qL), { color: C.verde, w: 2, dash: [2, 3] }); }
        Lab.raizes2(-p.m, p.n - p.cv, -p.CF).filter(x => x > 0).forEach(x => P.pt(x, R(x), { color: C.roxo })); }
      P.legend([[C.azul, 'Receita'], [C.laranja, 'Custo'], [C.verde, 'Lucro', [6, 4]]]); },
    info(p) { const qR = p.n / (2 * p.m), qL = (p.n - p.cv) / (2 * p.m); const L = q => -p.m * q * q + (p.n - p.cv) * q - p.CF; const be = Lab.raizes2(-p.m, p.n - p.cv, -p.CF).filter(x => x > 0);
      return `\\(R=-${tx(p.m)}q^2+${tx(p.n)}q\\): máxima em \\(q=${tx(qR, 2)}\\), \\(R=${tx(p.n * p.n / (4 * p.m), 2)}\\)<br>\\(L=-${tx(p.m)}q^2+${tx(p.n - p.cv)}q-${tx(p.CF)}\\): máximo em \\(q=${tx(qL, 2)}\\), \\(L=${tx(L(qL), 2)}\\)<br>Break-even: ${be.length ? be.map(x => '\\(q=' + tx(x, 2) + '\\)').join(' e ') : '<span class="mau">não há (lucro sempre negativo)</span>'}`; },
    desafio(p) { const qL = (p.n - p.cv) / (2 * p.m); return { q: 'Qual o preço \\(p=n-mq\\) cobrado na quantidade de lucro máximo?', ans: p.n - p.m * qL }; }
  });

  /* LAB 3 – função potência */
  Lab.make({
    title: 'Função potência: crescimento a taxas crescentes ou decrescentes', height: 340, duration: 2200,
    intro: 'Para \\(P=k\\,q^n\\), divida o eixo \\(q\\) em passos iguais e compare os acréscimos \\(\\Delta P\\) (barras): se aumentam, as taxas são <b>crescentes</b> (\\(n>1\\)); se diminuem, <b>decrescentes</b> (\\(0<n<1\\)).',
    params: [{ k: 'k', label: 'k', min: 0.25, max: 10, step: 0.25, value: 1 }, { k: 'n', label: 'expoente n', min: 0.2, max: 4, step: 0.05, value: 0.5 }, { k: 'passos', label: 'número de passos', min: 3, max: 10, step: 1, value: 5 }],
    presets: [{ label: 'Ex. resolvido 5a: 0,25q⁴', values: { k: 0.25, n: 4, passos: 4 } }, { label: 'Ex. resolvido 5b: 0,25q^0,5', values: { k: 0.25, n: 0.5, passos: 4 } }, { label: 'Linear (n = 1)', values: { k: 3, n: 1, passos: 5 } }],
    view: p => ({ xmin: 0, xmax: p.passos, ymin: 0, ymax: p.k * Math.pow(p.passos, p.n) * 1.15 }),
    draw(P, p, t) { const F = q => p.k * Math.pow(q, p.n); P.axes({ xlabel: 'q', ylabel: 'P' }); P.fn(F, { a: 0, t: Math.min(1, t * 1.5), color: C.navy });
      for (let i = 0; i < p.passos; i++) { const e = Math.max(0, Math.min(1, t * (p.passos + 1) - i - 0.5)); if (!e) continue; const d = F(i + 1) - F(i);
        P.rect(i + 0.15, F(i), i + 0.85, F(i) + d * e, i && d > F(i) - F(i - 1) ? C.verde : i ? C.laranja : C.azul, 0.45, '#555');
        if (e >= 1) P.label(i + 0.5, F(i + 1), 'ΔP = ' + f(d, 2), { dx: 0, align: 'center', dy: -10 }); } },
    info(p) { return `\\(P=${tx(p.k)}\\,q^{${tx(p.n)}}\\): ` + (p.n > 1 ? 'acréscimos cada vez <b>maiores</b>: cresce a <b>taxas crescentes</b> (concavidade para cima).' : p.n < 1 ? 'acréscimos cada vez <b>menores</b>: cresce a <b>taxas decrescentes</b> (rendimentos decrescentes).' : 'acréscimos iguais: taxa constante (reta).'); },
    desafio(p) { return { q: 'Quanto vale \\(P\\) para \\(q=4\\)?', ans: p.k * Math.pow(4, p.n) }; }
  });
})();
