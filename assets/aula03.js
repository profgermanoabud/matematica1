/* Aula 3 – Equações e inequações de 1.º e 2.º graus */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – break-even */
  Lab.make({
    title: 'Ponto de equilíbrio (break-even): onde a receita encontra o custo', height: 360,
    intro: 'Custo \\(C(q)=C_F+c_v\\,q\\), receita \\(R(q)=p\\,q\\) e lucro \\(L=R-C\\). A região verde indica lucro; a vermelha, prejuízo.',
    params: [{ k: 'CF', label: 'Custo fixo C_F (R$)', min: 0, max: 10000, step: 100, value: 1800 }, { k: 'cv', label: 'Custo variável c_v (R$/un.)', min: 1, max: 50, step: 0.5, value: 12 },
      { k: 'p', label: 'Preço de venda p (R$/un.)', min: 2, max: 80, step: 0.5, value: 30 }],
    presets: [{ label: 'Ex. resolvido 2', values: { CF: 1800, cv: 12, p: 30 } }, { label: 'Proposto 3', values: { CF: 2400, cv: 5, p: 13 } }, { label: 'Murolo (C = 3q + 90, R = 5q)', values: { CF: 90, cv: 3, p: 5 } }],
    random: () => { const cv = Lab.rand(2, 30, 1); return { CF: Lab.rand(500, 8000, 100), cv, p: cv + Lab.rand(2, 25, 1) }; },
    view: p => { const qe = p.p > p.cv ? p.CF / (p.p - p.cv) : 100; const xm = Math.max(10, qe * 2); return { xmin: 0, xmax: xm, ymin: Math.min(-p.CF * 1.1, -10), ymax: Math.max(p.p, p.cv) * xm + p.CF * 0.2 }; },
    draw(P, p, t) {
      const qe = p.p > p.cv ? p.CF / (p.p - p.cv) : null; const R = q => p.p * q, Cc = q => p.CF + p.cv * q, Lq = q => R(q) - Cc(q);
      if (qe) { P.fillBetween(R, Cc, 0, qe, C.vermelho, 0.12 * t); P.fillBetween(R, Cc, qe, P.v.xmax, C.verde, 0.15 * t); }
      P.axes({ xlabel: 'q', ylabel: 'R$', fy: y => f(y, 0) });
      P.fn(Cc, { color: C.laranja, t }); P.fn(R, { color: C.azul, t }); P.fn(Lq, { color: C.verde, dash: [6, 4], t, w: 2 });
      P.legend([[C.azul, 'Receita R = ' + f(p.p) + 'q'], [C.laranja, 'Custo C = ' + f(p.CF) + ' + ' + f(p.cv) + 'q'], [C.verde, 'Lucro L', [6, 4]]]);
      if (qe && t >= 1) { P.vline(qe, { color: C.roxo }); P.pt(qe, R(qe), { color: C.roxo, label: 'break-even: q = ' + f(qe, 1), dx: 10, dy: 14 }); P.pt(qe, 0, { color: C.verde }); }
    },
    info(p) { if (p.p <= p.cv) return '<span class="mau">Com preço menor ou igual ao custo variável não há ponto de equilíbrio: cada unidade vendida dá prejuízo.</span>';
      const qe = p.CF / (p.p - p.cv); return `\\(L(q)=(${tx(p.p)}-${tx(p.cv)})q-${tx(p.CF, 0)}=${tx(p.p - p.cv)}q-${tx(p.CF, 0)}\\)<br>Break-even: \\(q=\\dfrac{C_F}{p-c_v}=\\dfrac{${tx(p.CF, 0)}}{${tx(p.p - p.cv)}}\\approx${tx(qe, 2)}\\) unidades (margem de contribuição \\(${tx(p.p - p.cv)}\\) por unidade).`; },
    desafio(p) { if (p.p <= p.cv) return { q: 'Ajuste o preço acima do custo variável para gerar um desafio.', ans: 0 }; const meta = Lab.rand(1, 5) * 1000;
      return { q: `Quantas unidades devem ser vendidas para um lucro de R$ ${f(meta)}?`, ans: (meta + p.CF) / (p.p - p.cv), tol: 0.5 }; }
  });

  /* LAB 2 – inequação de 2.º grau */
  const sinais = [['gt', '> 0'], ['ge', '≥ 0'], ['lt', '< 0'], ['le', '≤ 0']];
  function sol2(a, b, c, s) {
    const r = Lab.raizes2(a, b, c); const pos = s === 'gt' || s === 'ge', inc = s === 'ge' || s === 'le';
    const fora = (a > 0) === pos; // solução fora das raízes?
    if (r.length === 0) return (a > 0) === pos ? '\\mathbb{R}' : '\\varnothing';
    if (r.length === 1) { if ((a > 0) === pos) return inc ? '\\mathbb{R}' : `\\mathbb{R}-\\{${tx(r[0])}\\}`; return inc ? `\\{${tx(r[0])}\\}` : '\\varnothing'; }
    const [x1, x2] = r.map(v => tx(v));
    return fora ? `(-\\infty,\\ ${x1}${inc ? ']' : ')'}\\cup${inc ? '[' : '('}${x2},\\ +\\infty)` : `${inc ? '[' : '('}${x1},\\ ${x2}${inc ? ']' : ')'}`;
  }
  Lab.make({
    title: 'Estudo do sinal da parábola e inequações do 2.º grau', height: 360,
    intro: 'Escolha \\(a\\), \\(b\\), \\(c\\) e o sinal desejado. As partes do eixo \\(x\\) que satisfazem a inequação ficam destacadas em amarelo.',
    params: [{ k: 'a', label: 'a', min: -3, max: 3, step: 0.5, value: 1 }, { k: 'b', label: 'b', min: -10, max: 10, step: 0.5, value: -1 }, { k: 'c', label: 'c', min: -15, max: 15, step: 0.5, value: -6 },
      { type: 'select', k: 's', label: 'Inequação ax² + bx + c', options: sinais, value: 'lt' }],
    presets: [{ label: 'Ex. resolvido 8a', values: { a: 1, b: -1, c: -6, s: 'lt' } }, { label: 'Ex. resolvido 8b', values: { a: -1, b: 4, c: 0, s: 'ge' } }, { label: 'Proposto 8c', values: { a: 1, b: -6, c: 9, s: 'le' } }, { label: 'Proposto 8d', values: { a: 1, b: 1, c: 1, s: 'gt' } }],
    random: () => { const a = Lab.pick([-2, -1, 1, 2]), r1 = Lab.rand(-5, 2), r2 = r1 + Lab.rand(1, 6); return { a, b: -a * (r1 + r2), c: a * r1 * r2, s: Lab.pick(sinais)[0] }; },
    view: p => { const a = p.a || 0.5; const xv = -p.b / (2 * a); const yv = p.c - p.b * p.b / (4 * a); const w = Math.max(4, Math.abs(xv) + 4);
      return { xmin: xv - w, xmax: xv + w, ymin: Math.min(yv, 0) - 4, ymax: Math.max(yv, 0) + 8 }; },
    draw(P, p, t) {
      const a = p.a || 0.5; const F = x => a * x * x + p.b * x + p.c; const pos = p.s === 'gt' || p.s === 'ge';
      P.axes(); P.fn(F, { t });
      if (t >= 1) { const n = 300; const g = P.ctx; for (let i = 0; i < n; i++) { const x = P.v.xmin + (P.v.xmax - P.v.xmin) * (i + 0.5) / n; const y = F(x);
          if (pos ? y > 0 : y < 0) { g.fillStyle = 'rgba(243,180,30,.9)'; g.fillRect(P.X(x) - 1, P.Y(0) - 4, (P.W - 70) / n + 2, 8); } }
        P.fillBetween(F, () => 0, P.v.xmin, P.v.xmax, pos ? C.verde : C.vermelho, 0.06);
        Lab.raizes2(a, p.b, p.c).forEach(r => P.pt(r, 0, { color: C.vermelho, hollow: !(p.s === 'ge' || p.s === 'le'), label: 'x = ' + f(r, 2) })); }
    },
    info(p) { const a = p.a || 0.5, D = p.b * p.b - 4 * a * p.c; const r = Lab.raizes2(a, p.b, p.c); const s = sinais.find(x => x[0] === p.s)[1].replace('≥', '\\ge').replace('≤', '\\le');
      return `\\(\\Delta=${tx(p.b)}^2-4(${tx(a)})(${tx(p.c)})=${tx(D)}\\) · raízes: ${r.length ? r.map(v => '\\(' + tx(v, 3) + '\\)').join(' e ') : 'não há'} · concavidade ${a > 0 ? 'para cima' : 'para baixo'}<br>\\(${tx(a)}x^2 ${Lab.sgn(p.b)}x ${Lab.sgn(p.c)} ${s}\\ \\Rightarrow\\ S=${sol2(a, p.b, p.c, p.s)}\\)`; },
    desafio(p) { const r = Lab.raizes2(p.a || 0.5, p.b, p.c); return r.length ? { q: 'Qual a soma das raízes da equação \\(ax^2+bx+c=0\\) atual?', ans: r.length === 2 ? r[0] + r[1] : r[0] } : { q: 'A equação atual não tem raízes reais. Quanto vale \\(\\Delta\\)?', ans: p.b * p.b - 4 * (p.a || 0.5) * p.c }; }
  });

  /* LAB 3 – inequação de 1.º grau como comparação de retas */
  Lab.make({
    title: 'Inequação do 1.º grau: comparando duas retas (planos de telefonia)', height: 340,
    intro: 'Resolver \\(a_1x+b_1 < a_2x+b_2\\) é descobrir onde a reta azul fica <b>abaixo</b> da laranja. Exemplo prático: dois planos com taxa fixa e preço por minuto.',
    params: [{ k: 'b1', label: 'Plano A: taxa fixa (R$)', min: 0, max: 100, step: 1, value: 40 }, { k: 'a1', label: 'Plano A: preço por minuto', min: 0, max: 1, step: 0.01, value: 0.1 },
      { k: 'b2', label: 'Plano B: taxa fixa (R$)', min: 0, max: 100, step: 1, value: 25 }, { k: 'a2', label: 'Plano B: preço por minuto', min: 0, max: 1, step: 0.01, value: 0.15 }],
    presets: [{ label: 'Proposto 10 (operadoras)', values: { b1: 40, a1: 0.1, b2: 25, a2: 0.15 } }, { label: 'Locadoras (Aula 7)', values: { b1: 100, a1: 0.8, b2: 100 + 50, a2: 0.5 } }],
    view: p => { const xe = p.a1 !== p.a2 ? (p.b2 - p.b1) / (p.a1 - p.a2) : 300; const xm = Math.max(100, Math.min(3000, (xe > 0 ? xe : 100) * 2)); return { xmin: 0, xmax: xm, ymin: 0, ymax: Math.max(p.b1 + p.a1 * xm, p.b2 + p.a2 * xm) * 1.1 + 1 }; },
    draw(P, p, t) { const A = x => p.b1 + p.a1 * x, B = x => p.b2 + p.a2 * x; P.axes({ xlabel: 'minutos', ylabel: 'R$' });
      const xe = p.a1 !== p.a2 ? (p.b2 - p.b1) / (p.a1 - p.a2) : null;
      if (t >= 1) { const n = 200; for (let i = 0; i < n; i++) { const x0 = P.v.xmax * i / n, x1 = P.v.xmax * (i + 1) / n; if (A((x0 + x1) / 2) < B((x0 + x1) / 2)) P.rect(x0, 0, x1, P.v.ymax, C.azul, 0.06); } }
      P.fn(A, { color: C.azul, t }); P.fn(B, { color: C.laranja, t }); P.legend([[C.azul, 'Plano A'], [C.laranja, 'Plano B']]);
      if (xe !== null && xe > 0 && xe < P.v.xmax && t >= 1) P.pt(xe, A(xe), { color: C.roxo, label: 'iguais em x = ' + f(xe, 1) + ' min' }); },
    info(p) { const d = p.a1 - p.a2, e = p.b2 - p.b1; if (Math.abs(d) < 1e-9) return 'Retas paralelas: ' + (p.b1 < p.b2 ? 'A é sempre mais barato.' : p.b1 > p.b2 ? 'B é sempre mais barato.' : 'planos idênticos.');
      const xe = e / d; return `\\(${tx(p.b1)}+${tx(p.a1)}x<${tx(p.b2)}+${tx(p.a2)}x\\iff ${tx(d)}x<${tx(e)}\\)` + (d < 0 ? ' (dividindo por número <b>negativo</b>, a desigualdade inverte!)' : '') +
        ` \\(\\iff x${d > 0 ? '<' : '>'}${tx(xe, 2)}\\)<br>O plano A é mais vantajoso para \\(x${d > 0 ? '<' : '>'}${tx(xe, 1)}\\) minutos.`; },
    desafio(p) { return { q: 'Quanto custa o plano B para 500 minutos?', ans: p.b2 + 500 * p.a2 }; }
  });
})();
