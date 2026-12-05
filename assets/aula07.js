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
    presets: [{ label: 'Ex. resolvido 6 (D = 20 − p, S = −20/3 + 5p/3)', values: { n: 20, m: 1, r: 5 / 3, s: 20 / 3, p0: 8 } }, { label: 'Proposto 7', values: { n: 500, m: 5, r: 10, s: 250, p0: 40 } }, { label: 'Lista 2, ex. 8', values: { n: 200, m: 5, r: 3, s: 40, p0: 25 } }],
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
    presets: [{ label: 'Ex. resolvido 3 (juros simples)', values: { mod: 'js', P: 4000, i: 1.5 } }, { label: 'Ex. resolvido 7 (carro)', values: { mod: 'dep', P: 20000, i: 6.25 } }, { label: 'Proposto 10 (máquina)', values: { mod: 'dep', P: 50000, i: 9 } }],
    view: p => p.mod === 'js' ? { xmin: 0, xmax: 24, ymin: 0, ymax: p.P * (1 + p.i / 100 * 24) * 1.1 } : { xmin: 0, xmax: 100 / p.i * 1.15, ymin: 0, ymax: p.P * 1.15 },
    draw(P, p, t) { const F = p.mod === 'js' ? x => p.P * (1 + p.i / 100 * x) : x => p.P * (1 - p.i / 100 * x); P.axes({ xlabel: 't', ylabel: 'R$', fy: y => f(y, 0) });
      P.fn(F, { t, color: p.mod === 'js' ? C.verde : C.vermelho, a: 0, b: p.mod === 'js' ? 24 : 100 / p.i });
      if (t >= 1) { const T = p.mod === 'js' ? 10 : 100 / p.i / 2; P.pt(T, F(T), { color: C.roxo, label: `t = ${f(T, 2)}: ${Lab.money(F(T))}` }); } },
    info(p) { if (p.mod === 'js') return `\\(J(t)=${tx(p.P, 0)}\\cdot${tx(p.i / 100, 4)}\\,t=${tx(p.P * p.i / 100, 2)}\\,t\\) e \\(M(t)=${tx(p.P, 0)}+${tx(p.P * p.i / 100, 2)}\\,t\\). O capital dobra em \\(t=\\frac{1}{i}=${tx(100 / p.i, 2)}\\) períodos.`;
      return `\\(V(t)=${tx(p.P, 0)}-${tx(p.P * p.i / 100, 2)}\\,t\\). Vale a metade em \\(t=${tx(50 / p.i, 2)}\\) e zero em \\(t=${tx(100 / p.i, 2)}\\).`; },
    desafio(p) { return p.mod === 'js' ? { q: 'Qual o montante após 12 períodos?', ans: p.P * (1 + p.i / 100 * 12) } : { q: 'Qual o valor após 4 períodos?', ans: p.P * (1 - p.i / 100 * 4) }; }
  });
})();
