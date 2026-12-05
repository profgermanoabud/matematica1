/* Aula 7 – Função afim */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – coeficientes */
  Lab.make({
    title: 'Os coeficientes da função afim: inclinação e valor inicial', height: 360,
    intro: '\\(b\\) é onde a reta corta o eixo \\(y\\); \\(a\\) é a <b>taxa de variação</b>: quanto \\(y\\) varia quando \\(x\\) aumenta 1. O triângulo mostra \\(\\Delta y = a\\,\\Delta x\\).',
    params: [{ k: 'a', label: 'a (coeficiente angular)', min: -4, max: 4, step: 0.25, value: 1.5 }, { k: 'b', label: 'b (coeficiente linear)', min: -8, max: 10, step: 0.5, value: 2 },
      { k: 'x0', label: 'início do triângulo x₀', min: -6, max: 4, step: 0.5, value: 1 }, { k: 'dx', label: 'Δx', min: 0.5, max: 5, step: 0.5, value: 2 }],
    presets: [{ label: 'Proposto 1a: y = 2x − 6', values: { a: 2, b: -6 } }, { label: 'Proposto 1b: y = −3x + 9', values: { a: -3, b: 9 } }, { label: 'Proposto 1c: y = x/2 + 1', values: { a: 0.5, b: 1 } }],
    view: { xmin: -8, xmax: 8, ymin: -8, ymax: 10 },
    draw(P, p, t) { const F = x => p.a * x + p.b; P.axes(); P.fn(F, { t, color: C.navy });
      if (t >= 1) { const x1 = p.x0 + p.dx; P.seg(p.x0, F(p.x0), x1, F(p.x0), { color: C.laranja, w: 2.5 }); P.seg(x1, F(p.x0), x1, F(x1), { color: C.verde, w: 2.5 });
        P.label((p.x0 + x1) / 2, F(p.x0), 'Δx = ' + f(p.dx), { dx: 0, dy: p.a >= 0 ? 14 : -14, align: 'center', color: C.laranja });
        P.label(x1, (F(p.x0) + F(x1)) / 2, 'Δy = ' + f(p.a * p.dx), { color: C.verde });
        P.pt(0, p.b, { color: C.roxo, label: 'b = ' + f(p.b), dx: -8, align: 'right' }); if (p.a !== 0) P.pt(-p.b / p.a, 0, { color: C.vermelho, label: 'zero: ' + f(-p.b / p.a, 2), dy: 14 }); } },
    info(p) { return `\\(y=${tx(p.a)}x ${Lab.sgn(p.b)}\\) · \\(a=\\dfrac{\\Delta y}{\\Delta x}=\\dfrac{${tx(p.a * p.dx)}}{${tx(p.dx)}}=${tx(p.a)}\\) · função <b>${p.a > 0 ? 'crescente' : p.a < 0 ? 'decrescente' : 'constante'}</b>` + (p.a ? ` · zero em \\(x=-\\frac ba=${tx(-p.b / p.a, 3)}\\)` : ''); },
    desafio(p) { return { q: `Qual o valor de \\(y\\) quando \\(x=${p.x0 + p.dx}\\)?`, ans: p.a * (p.x0 + p.dx) + p.b }; }
  });

  /* LAB 2 – reta por dois pontos */
  Lab.make({
    title: 'Obtendo a função afim a partir de dois pontos (ou de uma tabela)', height: 340,
    intro: 'Com dois pontos, \\(a=\\frac{y_2-y_1}{x_2-x_1}\\) e \\(b=y_1-a\\,x_1\\). Clique no gráfico para mover o ponto mais próximo.',
    params: [{ k: 'x1', label: 'x₁', min: -10, max: 20, step: 1, value: 1 }, { k: 'y1', label: 'y₁', min: -20, max: 50, step: 1, value: 15 },
      { k: 'x2', label: 'x₂', min: -10, max: 20, step: 1, value: 4 }, { k: 'y2', label: 'y₂', min: -20, max: 50, step: 1, value: 30 }],
    presets: [{ label: 'Ex. resolvido 1', values: { x1: 1, y1: 15, x2: 4, y2: 30 } }, { label: 'Proposto 2a', values: { x1: 2, y1: 18, x2: 6, y2: 6 } }, { label: 'Tabela preço×demanda', values: { x1: 3, y1: 43, x2: 15, y2: 25 } }],
    view: { xmin: -10, xmax: 20, ymin: -20, ymax: 50 },
    onclick(x, y, p) { const d1 = (x - p.x1) ** 2 + (y - p.y1) ** 2, d2 = (x - p.x2) ** 2 + (y - p.y2) ** 2; const k = d1 < d2 ? 1 : 2; p['x' + k] = Math.round(x); p['y' + k] = Math.round(y); },
    draw(P, p, t) { P.axes(); if (p.x1 !== p.x2) { const a = (p.y2 - p.y1) / (p.x2 - p.x1), b = p.y1 - a * p.x1; P.fn(x => a * x + b, { t, color: C.navy }); }
      P.pt(p.x1, p.y1, { color: C.laranja, label: `(${p.x1} ; ${p.y1})` }); P.pt(p.x2, p.y2, { color: C.verde, label: `(${p.x2} ; ${p.y2})` });
      if (t >= 1) { P.seg(p.x1, p.y1, p.x2, p.y1, { color: C.cinza, dash: [4, 3] }); P.seg(p.x2, p.y1, p.x2, p.y2, { color: C.cinza, dash: [4, 3] }); } },
    info(p) { if (p.x1 === p.x2) return '<span class="mau">\\(x_1=x_2\\): reta vertical, não é função de \\(x\\).</span>'; const a = (p.y2 - p.y1) / (p.x2 - p.x1), b = p.y1 - a * p.x1;
      return `\\(a=\\dfrac{${p.y2}-(${p.y1})}{${p.x2}-(${p.x1})}=${tx(a, 3)}\\), \\(b=${p.y1}-(${tx(a, 3)})(${p.x1})=${tx(b, 3)}\\)<br>\\(y=${tx(a, 3)}x ${Lab.sgn(b, 3)}\\)`; },
    desafio(p) { return { q: 'Para a reta atual, quanto vale \\(y\\) em \\(x=10\\)?', ans: p.x1 === p.x2 ? 0 : p.y1 + (p.y2 - p.y1) / (p.x2 - p.x1) * (10 - p.x1) }; }
  });

  /* LAB 3 – oferta e demanda */
  Lab.make({
    title: 'Equilíbrio de mercado: oferta × demanda', height: 360,
    intro: 'Demanda \\(q_d=n-m\\,p\\) (decrescente) e oferta \\(q_o=r\\,p-s\\) (crescente). Mova o preço \\(p_0\\) para ver o <b>excesso de demanda</b> (escassez) ou de <b>oferta</b> (sobra).',
    params: [{ k: 'n', label: 'demanda: n', min: 10, max: 600, step: 5, value: 20 }, { k: 'm', label: 'demanda: m', min: 0.5, max: 10, step: 0.5, value: 1 },
      { k: 'r', label: 'oferta: r', min: 0.5, max: 15, step: 0.5, value: 1.5 }, { k: 's', label: 'oferta: s', min: -50, max: 300, step: 1, value: 5 },
      { k: 'p0', label: 'preço praticado p₀', min: 0, max: 100, step: 0.5, value: 8 }],
    presets: [{ label: 'Ex. resolvido 6 (D = 20 − p, S = −20/3 + 5p/3)', values: { n: 20, m: 1, r: 5 / 3, s: 20 / 3, p0: 8 } }, { label: 'Proposto 6', values: { n: 500, m: 5, r: 10, s: 250, p0: 40 } }, { label: 'Lista 2, ex. 8', values: { n: 200, m: 5, r: 3, s: 40, p0: 25 } }],
    view: p => { const pe = (p.n + p.s) / (p.m + p.r); const pm = Math.max(p.n / p.m, pe * 1.6); return { xmin: 0, xmax: pm, ymin: 0, ymax: p.n * 1.1 }; },
    draw(P, p, t) { const D = x => p.n - p.m * x, S = x => p.r * x - p.s; const pe = (p.n + p.s) / (p.m + p.r), qe = D(pe);
      P.axes({ xlabel: 'preço p', ylabel: 'quantidade q' }); P.fn(D, { t, color: C.azul, a: 0, b: p.n / p.m }); P.fn(S, { t, color: C.laranja, a: Math.max(0, p.s / p.r) });
      if (t >= 1) { if (p.p0 <= P.v.xmax) { const d = D(p.p0), s = S(p.p0); P.vline(p.p0, { color: C.cinza }); P.seg(p.p0, Math.max(0, d), p.p0, Math.max(0, s), { color: d > s ? C.vermelho : C.verde, w: 6 });
          P.label(p.p0, (Math.max(0, d) + Math.max(0, s)) / 2, (d > s ? 'excesso de demanda: ' : 'excesso de oferta: ') + f(Math.abs(d - s), 1), { color: d > s ? C.vermelho : C.verde }); }
        if (pe > 0 && qe > 0) P.pt(pe, qe, { color: C.roxo, label: `equilíbrio (${f(pe, 2)} ; ${f(qe, 2)})`, dy: -16 }); }
      P.legend([[C.azul, 'demanda'], [C.laranja, 'oferta']]); },
    info(p) { const pe = (p.n + p.s) / (p.m + p.r), qe = p.n - p.m * pe;
      return `\\(${tx(p.n)}-${tx(p.m)}p=${tx(p.r, 3)}p-${tx(p.s, 3)}\\ \\Rightarrow\\ p_e=\\dfrac{${tx(p.n + p.s, 3)}}{${tx(p.m + p.r, 3)}}\\approx${tx(pe, 2)}\\), \\(q_e\\approx${tx(qe, 2)}\\)`; },
    desafio(p) { return { q: `Ao preço \\(p_0=${tx(p.p0)}\\), qual a diferença \\(q_d-q_o\\)?`, ans: (p.n - p.m * p.p0) - (p.r * p.p0 - p.s), tol: 0.05 }; }
  });

  /* LAB 4 – juros simples e depreciação linear */
  Lab.make({
    title: 'Modelos lineares no tempo: juros simples e depreciação', height: 330,
    intro: 'Juros simples: \\(M(t)=P(1+it)\\) (cresce sempre o mesmo valor por período). Depreciação linear: \\(V(t)=V_0-d\\,t\\).',
    params: [{ type: 'select', k: 'mod', label: 'Modelo', options: [['js', 'Juros simples'], ['dep', 'Depreciação linear']], value: 'js' },
      { k: 'P', label: 'Capital P ou valor inicial V₀ (R$)', min: 1000, max: 100000, step: 1000, value: 4000 }, { k: 'i', label: 'Taxa i (% por período) ou depreciação d (% de V₀)', min: 0.5, max: 20, step: 0.5, value: 1.5 }],
    presets: [{ label: 'Ex. resolvido 3 (juros simples)', values: { mod: 'js', P: 4000, i: 1.5 } }, { label: 'Ex. resolvido 7 (carro)', values: { mod: 'dep', P: 20000, i: 6.25 } }, { label: 'Proposto 8 (máquina)', values: { mod: 'dep', P: 50000, i: 9 } }],
    view: p => p.mod === 'js' ? { xmin: 0, xmax: 24, ymin: 0, ymax: p.P * (1 + p.i / 100 * 24) * 1.1 } : { xmin: 0, xmax: 100 / p.i * 1.15, ymin: 0, ymax: p.P * 1.15 },
    draw(P, p, t) { const F = p.mod === 'js' ? x => p.P * (1 + p.i / 100 * x) : x => p.P * (1 - p.i / 100 * x); P.axes({ xlabel: 't', ylabel: 'R$', fy: y => f(y, 0) });
      P.fn(F, { t, color: p.mod === 'js' ? C.verde : C.vermelho, a: 0, b: p.mod === 'js' ? 24 : 100 / p.i });
      if (t >= 1) { const T = p.mod === 'js' ? 10 : 100 / p.i / 2; P.pt(T, F(T), { color: C.roxo, label: `t = ${f(T, 2)}: ${Lab.money(F(T))}` }); } },
    info(p) { if (p.mod === 'js') return `\\(J(t)=${tx(p.P, 0)}\\cdot${tx(p.i / 100, 4)}\\,t=${tx(p.P * p.i / 100, 2)}\\,t\\) e \\(M(t)=${tx(p.P, 0)}+${tx(p.P * p.i / 100, 2)}\\,t\\). O capital dobra em \\(t=\\frac{1}{i}=${tx(100 / p.i, 2)}\\) períodos.`;
      return `\\(V(t)=${tx(p.P, 0)}-${tx(p.P * p.i / 100, 2)}\\,t\\). Vale a metade em \\(t=${tx(50 / p.i, 2)}\\) e zero em \\(t=${tx(100 / p.i, 2)}\\).`; },
    desafio(p) { return p.mod === 'js' ? { q: 'Qual o montante após 12 períodos?', ans: p.P * (1 + p.i / 100 * 12) } : { q: 'Qual o valor após 4 períodos?', ans: p.P * (1 - p.i / 100 * 4) }; }
  });
})();
/* Aula 7 (parte 2) – Função quadrática e polinomiais */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – anatomia da parábola */
  Lab.make({
    title: 'Anatomia da parábola: concavidade, raízes, vértice e imagem', height: 370, duration: 2200,
    intro: 'A animação segue o roteiro de esboço: (1) traça a curva, (2) marca o corte no eixo \\(y\\), (3) as raízes, (4) o vértice e o eixo de simetria.',
    params: [{ k: 'a', label: 'a', min: -3, max: 3, step: 0.25, value: 1 }, { k: 'b', label: 'b', min: -10, max: 10, step: 0.5, value: -4 }, { k: 'c', label: 'c', min: -12, max: 12, step: 0.5, value: -5 }],
    presets: [{ label: 'Figura: x² − 4x − 5', values: { a: 1, b: -4, c: -5 } }, { label: 'Ex. resolvido 8: −3x² + 6x + 9', values: { a: -3, b: 6, c: 9 } }, { label: 'Proposto 10a: x² − 8x + 16', values: { a: 1, b: -8, c: 16 } }, { label: 'Proposto 10b: −x² + 4x − 6', values: { a: -1, b: 4, c: -6 } }],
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
    presets: [{ label: 'Ex. resolvido 9 (vinho)', values: { n: 400, m: 2, cv: 240, CF: 2400 } }, { label: 'Proposto 11', values: { n: 1000, m: 2, cv: 200, CF: 35000 } }, { label: 'Lista 2, ex. 12', values: { n: 120, m: 2, cv: 20, CF: 800 } }],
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
    presets: [{ label: 'Ex. resolvido 11a: 0,25q⁴', values: { k: 0.25, n: 4, passos: 4 } }, { label: 'Ex. resolvido 11b: 0,25q^0,5', values: { k: 0.25, n: 0.5, passos: 4 } }, { label: 'Linear (n = 1)', values: { k: 3, n: 1, passos: 5 } }],
    view: p => ({ xmin: 0, xmax: p.passos, ymin: 0, ymax: p.k * Math.pow(p.passos, p.n) * 1.15 }),
    draw(P, p, t) { const F = q => p.k * Math.pow(q, p.n); P.axes({ xlabel: 'q', ylabel: 'P' }); P.fn(F, { a: 0, t: Math.min(1, t * 1.5), color: C.navy });
      for (let i = 0; i < p.passos; i++) { const e = Math.max(0, Math.min(1, t * (p.passos + 1) - i - 0.5)); if (!e) continue; const d = F(i + 1) - F(i);
        P.rect(i + 0.15, F(i), i + 0.85, F(i) + d * e, i && d > F(i) - F(i - 1) ? C.verde : i ? C.laranja : C.azul, 0.45, '#555');
        if (e >= 1) P.label(i + 0.5, F(i + 1), 'ΔP = ' + f(d, 2), { dx: 0, align: 'center', dy: -10 }); } },
    info(p) { return `\\(P=${tx(p.k)}\\,q^{${tx(p.n)}}\\): ` + (p.n > 1 ? 'acréscimos cada vez <b>maiores</b>: cresce a <b>taxas crescentes</b> (concavidade para cima).' : p.n < 1 ? 'acréscimos cada vez <b>menores</b>: cresce a <b>taxas decrescentes</b> (rendimentos decrescentes).' : 'acréscimos iguais: taxa constante (reta).'); },
    desafio(p) { return { q: 'Quanto vale \\(P\\) para \\(q=4\\)?', ans: p.k * Math.pow(4, p.n) }; }
  });
})();
