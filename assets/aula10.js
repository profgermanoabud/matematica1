/* Aula 10 – Limites I */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  const FN = {
    buraco: { nome: '(x² − 1)/(x − 1)', tex: '\\frac{x^2-1}{x-1}', f: x => (x * x - 1) / (x - 1), a: 1, view: [-2, 4, -1, 5] },
    buraco2: { nome: '(x² + x − 6)/(x − 2)', tex: '\\frac{x^2+x-6}{x-2}', f: x => (x * x + x - 6) / (x - 2), a: 2, view: [-1, 5, 0, 8] },
    salto: { nome: 'x + 1 (x < 2) e x − 1 (x ≥ 2)', tex: 'g(x)', f: x => x < 2 ? x + 1 : x - 1, a: 2, view: [-1, 5, -1, 5] },
    raiz: { nome: '(√(x + 4) − 2)/x', tex: '\\frac{\\sqrt{x+4}-2}{x}', f: x => (Math.sqrt(x + 4) - 2) / x, a: 0, view: [-3, 3, 0, 0.5] },
    sinal: { nome: '|x|/x', tex: '\\frac{|x|}{x}', f: x => Math.abs(x) / x, a: 0, view: [-3, 3, -2, 2] },
    cubo: { nome: '(x³ − 1)/(x − 1)', tex: '\\frac{x^3-1}{x-1}', f: x => (x ** 3 - 1) / (x - 1), a: 1, view: [-1, 3, -1, 8] } };
  /* LAB 1 – aproximação */
  Lab.make({
    title: 'Aproximando-se de x = a pelos dois lados', height: 360, duration: 3500,
    intro: 'Dois pontos se aproximam de \\(x=a\\): um pela esquerda (azul) e outro pela direita (verde). A tabela mostra os valores de \\(f(x)\\). Se os dois lados tendem ao mesmo número, o limite existe.',
    params: [{ type: 'select', k: 'fn', label: 'Função', options: Object.keys(FN).map(k => [k, FN[k].nome]), value: 'buraco' }],
    presets: [{ label: 'Figura 1 (buraco)', values: { fn: 'buraco' } }, { label: 'Ex. resolvido 1', values: { fn: 'buraco2' } }, { label: 'Figura 1 (salto)', values: { fn: 'salto' } }, { label: 'Ex. resolvido 6', values: { fn: 'raiz' } }, { label: 'Proposto 5c: |x|/x', values: { fn: 'sinal' } }],
    view: p => { const v = FN[p.fn].view; return { xmin: v[0], xmax: v[1], ymin: v[2], ymax: v[3] }; },
    draw(P, p, t) { const F = FN[p.fn]; const a = F.a; P.axes(); P.vline(a, { color: C.cinza });
      P.fn(F.f, { color: C.navy, n: 800, b: a - 1e-6 }); P.fn(F.f, { color: C.navy, n: 800, a: a + 1e-6 });
      const h = Math.pow(10, -3 * t) * (P.v.xmax - P.v.xmin) * 0.4; const xl = a - h, xr = a + h;
      P.pt(xl, F.f(xl), { color: C.azul }); P.pt(xr, F.f(xr), { color: C.verde });
      P.seg(xl, 0, xl, F.f(xl), { color: C.azul, dash: [3, 3] }); P.seg(xr, 0, xr, F.f(xr), { color: C.verde, dash: [3, 3] });
      const Le = F.f(a - 1e-7), Ld = F.f(a + 1e-7);
      if (t >= 1) { P.pt(a, Le, { hollow: true, color: C.azul }); P.pt(a, Ld, { hollow: true, color: C.verde }); } },
    info(p) { const F = FN[p.fn], a = F.a; const hs = [0.1, 0.01, 0.001];
      const Le = F.f(a - 1e-7), Ld = F.f(a + 1e-7); const iguais = Math.abs(Le - Ld) < 1e-4;
      let h = '<table><tr><th>x</th>' + hs.map(e => `<th>${f(a - e, 3)}</th>`).join('') + '<th>→ a ←</th>' + hs.slice().reverse().map(e => `<th>${f(a + e, 3)}</th>`).join('') + '</tr>';
      h += '<tr><td>f(x)</td>' + hs.map(e => `<td style="color:#1F5FA8">${f(F.f(a - e), 4)}</td>`).join('') + `<td>?</td>` + hs.slice().reverse().map(e => `<td style="color:#1E9A2E">${f(F.f(a + e), 4)}</td>`).join('') + '</tr></table>';
      return h + `\\(\\lim_{x\\to${a}^-}=${tx(Le, 3)}\\), \\(\\lim_{x\\to${a}^+}=${tx(Ld, 3)}\\) ⇒ ` + (iguais ? `<span class="ok">\\(\\lim_{x\\to${a}}=${tx(Le, 3)}\\)</span>` : '<span class="mau">o limite não existe</span>'); },
    desafio(p) { const F = FN[p.fn]; return { q: `Quanto vale \\(f(${F.a}+0{,}001)\\) (com 3 casas)?`, ans: F.f(F.a + 0.001), tol: 0.002 }; }
  });

  /* LAB 2 – secante -> tangente */
  Lab.make({
    title: 'Da taxa média à taxa instantânea: custo, receita e lucro marginais', height: 380, duration: 3200,
    intro: 'A reta secante liga \\((q_0, F(q_0))\\) a \\((q_0+h, F(q_0+h))\\); sua inclinação é a taxa média \\(\\frac{F(q_0+h)-F(q_0)}{h}\\). Quando \\(h\\to0\\) ela vira a tangente: a <b>taxa marginal</b>. Clique em ▶ Animar.',
    params: [{ k: 'al', label: 'α (termo q²)', min: -3, max: 3, step: 0.1, value: 1 }, { k: 'be', label: 'β (termo q)', min: -50, max: 500, step: 1, value: 10 },
      { k: 'ga', label: 'γ (termo constante)', min: 0, max: 5000, step: 10, value: 50 }, { k: 'q0', label: 'ponto q₀', min: 0, max: 150, step: 1, value: 5 }, { k: 'h', label: 'h inicial', min: 0.5, max: 20, step: 0.5, value: 4 }],
    presets: [{ label: 'Ex. resolvido 7: C = q² + 10q + 50', values: { al: 1, be: 10, ga: 50, q0: 5, h: 4 } }, { label: 'Ex. resolvido 8: R = −2q² + 400q', values: { al: -2, be: 400, ga: 0, q0: 50, h: 20 } }, { label: 'Proposto 8: C = 0,5q² + 10q + 100', values: { al: 0.5, be: 10, ga: 100, q0: 10, h: 5 } }],
    view: p => { const lo = Math.max(0, p.q0 - p.h * 2 - 2), hi = p.q0 + p.h * 2 + 2; const F = q => p.al * q * q + p.be * q + p.ga; let m = -Infinity, M = Infinity; const ys = []; for (let i = 0; i <= 50; i++) ys.push(F(lo + (hi - lo) * i / 50));
      const ymin = Math.min(...ys), ymax = Math.max(...ys); const pad = (ymax - ymin) * 0.15 + 1; return { xmin: lo, xmax: hi, ymin: ymin - pad, ymax: ymax + pad }; },
    draw(P, p, t) { const F = q => p.al * q * q + p.be * q + p.ga; const h = p.h * (1 - t) + 1e-6; const m = (F(p.q0 + h) - F(p.q0)) / h, mg = 2 * p.al * p.q0 + p.be;
      P.axes({ xlabel: 'q' }); P.fn(F, { color: C.navy }); P.fn(q => F(p.q0) + mg * (q - p.q0), { color: C.verde, dash: [6, 4], w: 1.6 });
      P.fn(q => F(p.q0) + m * (q - p.q0), { color: C.laranja, w: 2.4 }); P.pt(p.q0, F(p.q0), { color: C.roxo }); P.pt(p.q0 + h, F(p.q0 + h), { color: C.laranja, label: 'h = ' + f(h, 3) });
      P.text(P.W - 18, P.pad.t + 8, 'taxa média = ' + f(m, 4), { align: 'right', color: C.laranja, font: '700 15px Inter' }); P.text(P.W - 18, P.pad.t + 30, 'marginal = ' + f(mg, 4), { align: 'right', color: C.verde, font: '700 15px Inter' }); },
    info(p) { const q = p.q0; const F = x => p.al * x * x + p.be * x + p.ga; const mg = 2 * p.al * q + p.be;
      return `\\(\\dfrac{F(${q}+h)-F(${q})}{h}=\\dfrac{${tx(p.al)}(${2 * q}h+h^2)+${tx(p.be)}h}{h}=${tx(mg)}${Lab.sgn(p.al)}h\\ \\xrightarrow[h\\to0]{}\\ ${tx(mg)}\\)<br>Interpretação: perto de \\(q=${q}\\), uma unidade a mais altera \\(F\\) em cerca de \\(${tx(mg)}\\) (de fato, \\(F(${q + 1})-F(${q})=${tx(F(q + 1) - F(q), 3)}\\)).`; },
    desafio(p) { const q = Lab.rand(1, 40); return { q: `Qual a taxa marginal de \\(F\\) em \\(q=${q}\\)?`, ans: 2 * p.al * q + p.be }; }
  });

  /* LAB 3 – saltos em regras comerciais */
  Lab.make({
    title: 'Limites laterais em regras comerciais: desconto sobre o total × sobre o excedente', height: 340,
    intro: 'Preço \\(p_1\\) por unidade até \\(Q\\) unidades e \\(p_2\\) acima. Aplicado ao <b>total</b>, o valor do pedido dá um salto (limites laterais diferentes); aplicado só ao <b>excedente</b>, não há salto.',
    params: [{ k: 'Q', label: 'quantidade-limite Q', min: 10, max: 500, step: 10, value: 100 }, { k: 'p1', label: 'preço até Q (p₁)', min: 1, max: 50, step: 0.5, value: 10 },
      { k: 'p2', label: 'preço acima de Q (p₂)', min: 1, max: 50, step: 0.5, value: 8 }, { type: 'select', k: 'regra', label: 'Regra', options: [['total', 'p₂ sobre o total'], ['exc', 'p₂ só no excedente']], value: 'total' }],
    presets: [{ label: 'Ex. resolvido 3 (desconto)', values: { Q: 100, p1: 10, p2: 8, regra: 'total' } }, { label: 'Proposto 7 (comissão 3%→5%)', values: { Q: 200, p1: 3, p2: 5, regra: 'total' } }, { label: 'Regra justa (excedente)', values: { Q: 100, p1: 10, p2: 8, regra: 'exc' } }],
    view: p => ({ xmin: 0, xmax: p.Q * 2, ymin: 0, ymax: Math.max(p.p1, p.p2) * p.Q * 2 * 1.1 }),
    draw(P, p, t) { const V = q => q <= p.Q ? p.p1 * q : p.regra === 'total' ? p.p2 * q : p.p1 * p.Q + p.p2 * (q - p.Q); P.axes({ xlabel: 'q', fy: y => f(y, 0) });
      P.fn(V, { a: 0, b: p.Q, color: C.navy, t: Math.min(1, t * 2) }); if (t > 0.5) P.fn(V, { a: p.Q + 1e-9, b: P.v.xmax, color: C.navy, t: (t - 0.5) * 2 });
      if (t >= 1) { const L = p.p1 * p.Q, R = p.regra === 'total' ? p.p2 * p.Q : L; P.pt(p.Q, L, { color: C.navy, label: 'lim⁻ = ' + f(L) });
        if (Math.abs(R - L) > 1e-9) { P.pt(p.Q, R, { hollow: true, color: C.vermelho, label: 'lim⁺ = ' + f(R), dy: 14 }); P.seg(p.Q, L, p.Q, R, { color: C.vermelho, dash: [3, 3] }); } } },
    info(p) { const L = p.p1 * p.Q, R = p.regra === 'total' ? p.p2 * p.Q : L;
      return `\\(\\lim_{q\\to${p.Q}^-}V=${tx(L)}\\), \\(\\lim_{q\\to${p.Q}^+}V=${tx(R)}\\) ⇒ ` + (Math.abs(L - R) < 1e-9 ? '<span class="ok">limite existe: não há salto.</span>' : `<span class="mau">limite não existe: salto de ${tx(R - L)}.</span>` + (R < L ? ` Comprar \\(${p.Q}\\) unidades custa menos que comprar \\(${p.Q - 1}\\)!` : '')); },
    desafio(p) { return { q: `Qual o valor do pedido para \\(q=${Math.round(p.Q * 1.5)}\\)?`, ans: (q => q <= p.Q ? p.p1 * q : p.regra === 'total' ? p.p2 * q : p.p1 * p.Q + p.p2 * (q - p.Q))(Math.round(p.Q * 1.5)) }; }
  });
})();
