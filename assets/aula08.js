/* Aula 8 – Funções exponencial e logarítmica */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – família exponencial */
  Lab.make({
    title: 'A família y = b·aˣ e a sua inversa logarítmica', height: 360,
    intro: '\\(b\\) é o valor inicial e \\(a\\) o fator multiplicativo. Para \\(a>1\\) há crescimento; para \\(0<a<1\\), decrescimento. Ative a inversa para ver \\(y=\\log_a(x/b)\\).',
    params: [{ k: 'b', label: 'valor inicial b', min: 0.5, max: 5, step: 0.25, value: 1 }, { k: 'a', label: 'fator a', min: 0.1, max: 4, step: 0.05, value: 2 },
      { type: 'select', k: 'inv', label: 'Mostrar inversa?', options: [['0', 'não'], ['1', 'sim']], value: '1' }],
    presets: [{ label: 'y = 2ˣ', values: { b: 1, a: 2 } }, { label: 'y = (1/2)ˣ', values: { b: 1, a: 0.5 } }, { label: 'Proposto 1a: 3·2ˣ', values: { b: 3, a: 2 } }, { label: 'Proposto 1b: 5·0,8ˣ', values: { b: 5, a: 0.8 } }],
    view: { xmin: -4, xmax: 8, ymin: -4, ymax: 8 },
    draw(P, p, t) { if (Math.abs(p.a - 1) < 0.02) p.a = 1.05; const F = x => p.b * Math.pow(p.a, x); P.axes(); P.fn(x => x, { color: C.cinza, dash: [4, 4], w: 1 });
      P.fn(F, { t, color: C.azul }); P.hline(0, { color: C.cinza });
      if (+p.inv) P.fn(x => Math.log(x / p.b) / Math.log(p.a), { a: 0.005, t, color: C.verde, n: 900 });
      if (t >= 1) { P.pt(0, p.b, { color: C.laranja, label: 'b = ' + f(p.b) }); P.pt(1, p.b * p.a, { color: C.roxo, label: '×a → ' + f(p.b * p.a, 2) }); P.pt(2, p.b * p.a * p.a, { color: C.roxo, label: '×a → ' + f(p.b * p.a * p.a, 2) }); }
      P.legend([[C.azul, 'y = b·aˣ']].concat(+p.inv ? [[C.verde, 'inversa: y = logₐ(x/b)']] : [])); },
    info(p) { const v = (p.a - 1) * 100; return `\\(y=${tx(p.b)}\\cdot${tx(p.a)}^x\\): ${p.a > 1 ? 'crescimento' : 'decrescimento'} de <b>${f(Math.abs(v), 2)}%</b> por unidade de \\(x\\). \\(\\mathrm{Dom}=\\mathbb R\\), \\(\\mathrm{Im}=(0,+\\infty)\\), assíntota \\(y=0\\).`; },
    desafio(p) { return { q: 'Para que valor de \\(x\\) temos \\(y=10\\)?', ans: Math.log(10 / p.b) / Math.log(p.a) }; }
  });

  /* LAB 2 – linear x exponencial */
  Lab.make({
    title: 'Corrida: crescimento linear × crescimento exponencial', height: 360, duration: 3000,
    intro: 'Um valor inicial cresce somando \\(d\\) reais por período (linear) ou multiplicando por \\((1+i)\\) (exponencial). No começo o linear pode vencer, mas o exponencial sempre ultrapassa!',
    params: [{ k: 'V0', label: 'valor inicial', min: 10, max: 1000, step: 10, value: 100 }, { k: 'd', label: 'acréscimo linear d (R$/período)', min: 0, max: 100, step: 1, value: 20 },
      { k: 'i', label: 'taxa exponencial i (%)', min: 1, max: 30, step: 0.5, value: 8 }, { k: 'T', label: 'horizonte (períodos)', min: 5, max: 60, step: 1, value: 40 }],
    presets: [{ label: 'Proposto 10 (+R$2 × +2%)', values: { V0: 100, d: 2, i: 2, T: 60 } }, { label: 'Linear forte no início', values: { V0: 100, d: 40, i: 10, T: 40 } }],
    view: p => ({ xmin: 0, xmax: p.T, ymin: 0, ymax: Math.max(p.V0 + p.d * p.T, p.V0 * Math.pow(1 + p.i / 100, p.T)) * 1.05 }),
    draw(P, p, t) { const Lf = x => p.V0 + p.d * x, E = x => p.V0 * Math.pow(1 + p.i / 100, x); P.axes({ xlabel: 't', ylabel: 'valor', fy: y => f(y, 0) });
      P.fn(Lf, { t, color: C.laranja, a: 0 }); P.fn(E, { t, color: C.azul, a: 0 }); const x = p.T * t; P.pt(x, Lf(x), { color: C.laranja }); P.pt(x, E(x), { color: C.azul });
      let cruz = null; for (let k = 1; k <= p.T * 10; k++) { const z = k / 10; if (E(z) >= Lf(z) && E(z - 0.1) < Lf(z - 0.1)) { cruz = z; break; } }
      if (cruz && t >= 1) P.pt(cruz, E(cruz), { color: C.roxo, label: 'ultrapassagem em t ≈ ' + f(cruz, 1) });
      P.legend([[C.laranja, 'linear: V₀ + d·t'], [C.azul, 'exponencial: V₀(1 + i)ᵗ']]); },
    info(p) { const T = p.T; return `Após ${T} períodos: linear \\(=${tx(p.V0 + p.d * T, 2)}\\); exponencial \\(=${tx(p.V0 * Math.pow(1 + p.i / 100, T), 2)}\\).<br>Linear: <b>diferenças</b> constantes (\\(${tx(p.d)}\\)); exponencial: <b>razões</b> constantes (\\(${tx(1 + p.i / 100, 3)}\\)).`; },
    desafio(p) { return { q: 'Qual o valor exponencial após 10 períodos?', ans: p.V0 * Math.pow(1 + p.i / 100, 10) }; }
  });

  /* LAB 3 – montante e depreciação */
  Lab.make({
    title: 'Juros compostos e depreciação exponencial', height: 340,
    intro: 'Com taxa positiva, \\(M(t)=C_0(1+i)^t\\) (juros compostos); com taxa negativa, \\(V(t)=V_0(1-i)^t\\) (depreciação). A linha roxa marca o tempo para dobrar (ou cair à metade).',
    params: [{ k: 'C0', label: 'valor inicial (R$)', min: 1000, max: 100000, step: 1000, value: 50000 }, { k: 'i', label: 'taxa por período (%)', min: -30, max: 30, step: 0.5, value: -12 },
      { k: 'T', label: 'período analisado', min: 2, max: 60, step: 1, value: 15 }],
    presets: [{ label: 'Ex. resolvido 2 (máquina −12%)', values: { C0: 50000, i: -12, T: 15 } }, { label: 'Ex. resolvido 4 (1,5% a.m.)', values: { C0: 10000, i: 1.5, T: 24 } }, { label: 'Proposto 4 (carro −15%)', values: { C0: 60000, i: -15, T: 12 } }, { label: 'Proposto 3 (população +2,5%)', values: { C0: 50000, i: 2.5, T: 30 } }],
    view: p => ({ xmin: 0, xmax: p.T, ymin: 0, ymax: Math.max(p.C0, p.C0 * Math.pow(1 + p.i / 100, p.T)) * 1.15 }),
    draw(P, p, t) { const F = x => p.C0 * Math.pow(1 + p.i / 100, x); P.axes({ xlabel: 't', ylabel: 'R$', fy: y => f(y, 0) });
      for (let k = 0; k <= p.T * t; k++) P.rect(k - 0.25, 0, k + 0.25, F(k), p.i >= 0 ? C.verde : C.vermelho, 0.3); P.fn(F, { t, color: C.navy, a: 0 });
      if (p.i !== 0 && t >= 1) { const td = Math.log(p.i > 0 ? 2 : 0.5) / Math.log(1 + p.i / 100); if (td <= p.T) { P.vline(td, { color: C.roxo }); P.pt(td, F(td), { color: C.roxo, label: (p.i > 0 ? 'dobra' : 'metade') + ' em t ≈ ' + f(td, 2) }); } } },
    info(p) { const T = p.T; const td = p.i ? Math.log(p.i > 0 ? 2 : 0.5) / Math.log(1 + p.i / 100) : Infinity;
      return `\\(${p.i >= 0 ? 'M' : 'V'}(t)=${tx(p.C0, 0)}\\cdot(${tx(1 + p.i / 100, 3)})^t\\); \\(${p.i >= 0 ? 'M' : 'V'}(${T})\\approx${tx(p.C0 * Math.pow(1 + p.i / 100, T), 2)}\\)<br>Tempo para ${p.i >= 0 ? 'dobrar' : 'cair à metade'}: \\(t=\\dfrac{\\ln ${p.i >= 0 ? 2 : '0{,}5'}}{\\ln ${tx(1 + p.i / 100, 3)}}\\approx${tx(td, 2)}\\)`; },
    desafio(p) { return { q: 'Qual o valor após 3 períodos (R$)?', ans: p.C0 * Math.pow(1 + p.i / 100, 3), tol: 1 }; }
  });

  /* LAB 4 – exponencial por dois pontos */
  Lab.make({
    title: 'Obtendo a exponencial que passa por dois pontos', height: 330,
    intro: 'Dividindo as equações: \\(\\frac{y_2}{y_1}=a^{x_2-x_1}\\), logo \\(a=\\left(\\frac{y_2}{y_1}\\right)^{1/(x_2-x_1)}\\) e \\(b=y_1/a^{x_1}\\).',
    params: [{ k: 'x1', label: 'x₁', min: 0, max: 8, step: 1, value: 1 }, { k: 'y1', label: 'y₁', min: 10, max: 2000, step: 1, value: 600 },
      { k: 'x2', label: 'x₂', min: 1, max: 10, step: 1, value: 3 }, { k: 'y2', label: 'y₂', min: 10, max: 2000, step: 1, value: 864 }],
    presets: [{ label: 'Ex. resolvido 3', values: { x1: 1, y1: 600, x2: 3, y2: 864 } }, { label: 'Proposto 5a', values: { x1: 0, y1: 400, x2: 2, y2: 576 } }, { label: 'Proposto 5b', values: { x1: 2, y1: 45, x2: 4, y2: 405 } }],
    view: p => ({ xmin: 0, xmax: Math.max(p.x1, p.x2) + 2, ymin: 0, ymax: Math.max(p.y1, p.y2) * 1.6 }),
    draw(P, p, t) { P.axes(); if (p.x1 !== p.x2) { const a = Math.pow(p.y2 / p.y1, 1 / (p.x2 - p.x1)), b = p.y1 / Math.pow(a, p.x1); P.fn(x => b * Math.pow(a, x), { t, color: C.navy }); }
      P.pt(p.x1, p.y1, { color: C.laranja, label: `(${p.x1} ; ${p.y1})` }); P.pt(p.x2, p.y2, { color: C.verde, label: `(${p.x2} ; ${p.y2})` }); },
    info(p) { if (p.x1 === p.x2) return 'Escolha \\(x_1\\ne x_2\\).'; const a = Math.pow(p.y2 / p.y1, 1 / (p.x2 - p.x1)), b = p.y1 / Math.pow(a, p.x1);
      return `\\(a=\\left(\\frac{${p.y2}}{${p.y1}}\\right)^{1/${p.x2 - p.x1}}\\approx${tx(a, 4)}\\), \\(b\\approx${tx(b, 3)}\\) ⇒ \\(y\\approx${tx(b, 3)}\\cdot${tx(a, 4)}^x\\)`; },
    desafio(p) { if (p.x1 === p.x2) return { q: 'Escolha dois pontos com abscissas \\(x_1\\neq x_2\\) para gerar um desafio.', ans: 0 }; const a = Math.pow(p.y2 / p.y1, 1 / (p.x2 - p.x1)); return { q: 'Qual o fator multiplicativo \\(a\\)?', ans: a, tol: 0.005 }; }
  });
})();
