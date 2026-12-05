/* Aula 10 – Continuidade e funções por partes */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  /* LAB 1 – imposto */
  Lab.make({
    title: 'Imposto de renda: alíquota sobre o total (com saltos) × alíquota marginal (contínua)', height: 380,
    intro: 'Três faixas: isento até \\(L_1\\), alíquota \\(t_1\\) entre \\(L_1\\) e \\(L_2\\), alíquota \\(t_2\\) acima de \\(L_2\\). Compare o modelo que aplica a alíquota <b>sobre o total</b> com o <b>progressivo</b> (sobre cada parcela).',
    params: [{ k: 'L1', label: 'limite de isenção L₁ (R$)', min: 0, max: 4000, step: 100, value: 2000 }, { k: 'L2', label: 'segundo limite L₂ (R$)', min: 1000, max: 10000, step: 100, value: 5000 },
      { k: 't1', label: 'alíquota t₁ (%)', min: 0, max: 30, step: 0.5, value: 10 }, { k: 't2', label: 'alíquota t₂ (%)', min: 0, max: 40, step: 0.5, value: 20 },
      { k: 'r0', label: 'renda analisada (R$)', min: 0, max: 12000, step: 100, value: 5100 }],
    presets: [{ label: 'Ex. resolvido 4', values: { L1: 2000, L2: 5000, t1: 10, t2: 20, r0: 5100 } }, { label: 'Proposto 5 (r = 8.000)', values: { L1: 2000, L2: 5000, t1: 10, t2: 20, r0: 8000 } }],
    view: p => ({ xmin: 0, xmax: Math.max(p.L2 * 1.8, p.r0 * 1.1), ymin: 0, ymax: Math.max(p.L2 * 1.8, p.r0 * 1.1) * p.t2 / 100 * 1.1 + 1 }),
    draw(P, p, t) { const IA = r => r <= p.L1 ? 0 : r <= p.L2 ? p.t1 / 100 * r : p.t2 / 100 * r; const IB = r => r <= p.L1 ? 0 : r <= p.L2 ? p.t1 / 100 * (r - p.L1) : p.t1 / 100 * (p.L2 - p.L1) + p.t2 / 100 * (r - p.L2);
      P.axes({ xlabel: 'renda r', ylabel: 'imposto I', fx: x => f(x, 0), fy: y => f(y, 0) });
      [[0, p.L1], [p.L1 + 1e-6, p.L2], [p.L2 + 1e-6, P.v.xmax]].forEach(([a, b]) => P.fn(IA, { a, b, color: C.laranja, t, w: 2.8 }));
      P.fn(IB, { color: C.azul, t, w: 2.8 });
      if (t >= 1) { [p.L1, p.L2].forEach(L => { const lo = IA(L), hi = IA(L + 1e-6); if (Math.abs(hi - lo) > 1e-6) { P.pt(L, lo, { color: C.laranja }); P.pt(L, hi, { color: C.laranja, hollow: true }); P.seg(L, lo, L, hi, { color: C.vermelho, dash: [3, 3] }); P.label(L, (lo + hi) / 2, 'salto: ' + Lab.money(hi - lo, 0), { color: C.vermelho }); } });
        P.vline(p.r0, { color: C.roxo }); P.pt(p.r0, IA(p.r0), { color: C.laranja }); P.pt(p.r0, IB(p.r0), { color: C.azul }); }
      P.legend([[C.laranja, 'sobre o total (descontínuo)'], [C.azul, 'progressivo (contínuo)']]); },
    info(p) { const IA = r => r <= p.L1 ? 0 : r <= p.L2 ? p.t1 / 100 * r : p.t2 / 100 * r; const IB = r => r <= p.L1 ? 0 : r <= p.L2 ? p.t1 / 100 * (r - p.L1) : p.t1 / 100 * (p.L2 - p.L1) + p.t2 / 100 * (r - p.L2); const r = p.r0;
      return `Para \\(r=${tx(r, 0)}\\): sobre o total \\(I=${tx(IA(r))}\\) (líquido ${Lab.money(r - IA(r))}); progressivo \\(I=${tx(IB(r))}\\) (líquido ${Lab.money(r - IB(r))}, alíquota efetiva ${f(r ? 100 * IB(r) / r : 0, 2)}%).<br>No modelo progressivo, os limites laterais em \\(L_1\\) e \\(L_2\\) coincidem com o valor da função: <b>contínuo</b>.`; },
    desafio(p) { const IB = r => r <= p.L1 ? 0 : r <= p.L2 ? p.t1 / 100 * (r - p.L1) : p.t1 / 100 * (p.L2 - p.L1) + p.t2 / 100 * (r - p.L2); const r = Lab.rand(1, 12) * 1000; return { q: `No modelo progressivo, quanto paga quem ganha R$ ${f(r)}?`, ans: IB(r) }; }
  });

  /* LAB 2 – ajustar parâmetro */
  Lab.make({
    title: 'Ajuste o parâmetro até a função ficar contínua', height: 340,
    intro: 'Salário \\(S(v)=s_0+c_1v\\) para \\(v\\le V\\) e \\(S(v)=a+c_2v\\) para \\(v>V\\). Mova \\(a\\) até o salto desaparecer (a reta da direita “encaixa” na da esquerda).',
    params: [{ k: 's0', label: 'fixo s₀ (R$)', min: 0, max: 3000, step: 100, value: 1500 }, { k: 'c1', label: 'comissão c₁ (%)', min: 0, max: 15, step: 0.5, value: 5 },
      { k: 'c2', label: 'comissão c₂ (%)', min: 0, max: 15, step: 0.5, value: 8 }, { k: 'V', label: 'limite V (R$)', min: 5000, max: 40000, step: 1000, value: 20000 },
      { k: 'a', label: 'parâmetro a (R$)', min: -2000, max: 4000, step: 50, value: 1500 }],
    presets: [{ label: 'Ex. resolvido 6 (a = ?)', values: { s0: 1500, c1: 5, c2: 8, V: 20000, a: 1500 } }],
    random: () => ({ s0: Lab.rand(5, 25) * 100, c1: Lab.rand(1, 6, 0.5), c2: Lab.rand(6, 12, 0.5), V: Lab.rand(10, 30) * 1000, a: Lab.rand(-10, 30) * 100 }),
    view: p => ({ xmin: 0, xmax: p.V * 2, ymin: 0, ymax: Math.max(p.s0 + p.c1 / 100 * p.V, p.a + p.c2 / 100 * p.V * 2) * 1.2 }),
    draw(P, p, t) { const E = v => p.s0 + p.c1 / 100 * v, D = v => p.a + p.c2 / 100 * v; P.axes({ xlabel: 'v', fx: x => f(x, 0), fy: y => f(y, 0) });
      P.fn(E, { a: 0, b: p.V, color: C.azul, t }); P.fn(D, { a: p.V, b: P.v.xmax, color: C.laranja, t });
      const salto = D(p.V) - E(p.V); P.pt(p.V, E(p.V), { color: C.azul }); P.pt(p.V, D(p.V), { color: C.laranja, hollow: Math.abs(salto) > 1e-6 });
      if (Math.abs(salto) > 1e-6) P.label(p.V, (E(p.V) + D(p.V)) / 2, 'salto = ' + Lab.money(salto, 0), { color: C.vermelho });
      else P.text(P.W / 2, P.pad.t + 6, '✔ CONTÍNUA!', { align: 'center', color: C.verde, font: '800 20px Inter' }); },
    info(p) { const need = p.s0 + p.c1 / 100 * p.V - p.c2 / 100 * p.V; const salto = p.a + p.c2 / 100 * p.V - (p.s0 + p.c1 / 100 * p.V);
      return `\\(S(V)=${tx(p.s0 + p.c1 / 100 * p.V)}\\) e \\(\\lim_{v\\to V^+}S=a+${tx(p.c2 / 100 * p.V)}\\). Contínua \\(\\iff a=${tx(need)}\\). Salto atual: <b>${Lab.money(salto, 0)}</b>.`; },
    desafio(p) { return { q: 'Que valor de \\(a\\) torna \\(S\\) contínua?', ans: p.s0 + p.c1 / 100 * p.V - p.c2 / 100 * p.V }; }
  });

  /* LAB 3 – TVI e bisseção */
  const LUC = { quad: { nome: 'L = −q² + 50q − 400', f: q => -q * q + 50 * q - 400, a: 5, b: 15, view: [0, 45, -500, 300] }, cub: { nome: 'L = q³ − 12q² + 44q − 48', f: q => q ** 3 - 12 * q * q + 44 * q - 48, a: 3, b: 5, view: [0, 8, -20, 20] },
    tvi: { nome: 'L = q³ − 6q² + 9q − 2', f: q => q ** 3 - 6 * q * q + 9 * q - 2, a: 0, b: 1, view: [-0.5, 4.5, -4, 4] } };
  Lab.make({
    title: 'Teorema do Valor Intermediário: encontrando o break-even por bisseção', height: 360, duration: 5000,
    intro: 'Se \\(L\\) é contínua e muda de sinal em \\([a,b]\\), há um zero ali dentro. A <b>bisseção</b> divide o intervalo ao meio repetidamente, sempre mantendo a metade onde ocorre a troca de sinal.',
    params: [{ type: 'select', k: 'fn', label: 'Função lucro', options: Object.keys(LUC).map(k => [k, LUC[k].nome]), value: 'quad' }, { k: 'pa', label: 'a', min: -1, max: 40, step: 0.5, value: 5 }, { k: 'pb', label: 'b', min: 0, max: 45, step: 0.5, value: 15 }],
    presets: [{ label: 'Ex. resolvido 3', values: { fn: 'quad', pa: 5, pb: 15 } }, { label: 'Proposto 7 (cúbica)', values: { fn: 'cub', pa: 3, pb: 5 } }, { label: 'Lista 2, ex. 25', values: { fn: 'tvi', pa: 0, pb: 1 } }],
    view: p => { const v = LUC[p.fn].view; return { xmin: v[0], xmax: v[1], ymin: v[2], ymax: v[3] }; },
    draw(P, p, t) { const F = LUC[p.fn].f; P.axes({ xlabel: 'q', ylabel: 'L' }); P.fn(F, { color: C.navy });
      let a = p.pa, b = p.pb; if (F(a) * F(b) > 0) { P.text(P.W / 2, P.pad.t + 4, 'L(a) e L(b) têm o mesmo sinal: o TVI não garante zero.', { align: 'center', color: C.vermelho }); return; }
      const passos = Math.floor(t * 8); for (let k = 0; k < passos; k++) { const m = (a + b) / 2; if (F(a) * F(m) <= 0) b = m; else a = m; }
      P.rect(a, P.v.ymin, b, P.v.ymax, C.amarelo, 0.25); P.pt(a, F(a), { color: F(a) < 0 ? C.vermelho : C.verde }); P.pt(b, F(b), { color: F(b) < 0 ? C.vermelho : C.verde });
      P.text(P.W - 18, P.pad.t + 6, `passo ${passos}: [${f(a, 4)} ; ${f(b, 4)}]`, { align: 'right', color: C.roxo, font: '700 14px Inter' }); },
    info(p) { const F = LUC[p.fn].f; let a = p.pa, b = p.pb; if (F(a) * F(b) > 0) return `\\(L(${tx(a)})=${tx(F(a))}\\) e \\(L(${tx(b)})=${tx(F(b))}\\): mesmo sinal.`;
      for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (F(a) * F(m) <= 0) b = m; else a = m; }
      return `\\(L(${tx(p.pa)})=${tx(F(p.pa))}\\) e \\(L(${tx(p.pb)})=${tx(F(p.pb))}\\) têm sinais contrários ⇒ existe \\(q\\in(${tx(p.pa)},${tx(p.pb)})\\) com \\(L(q)=0\\). A bisseção converge para \\(q\\approx${tx((a + b) / 2, 5)}\\).`; },
    desafio(p) { const F = LUC[p.fn].f; return { q: `Calcule \\(L(${tx((p.pa + p.pb) / 2)})\\) (o primeiro ponto médio).`, ans: F((p.pa + p.pb) / 2) }; }
  });

  /* LAB 4 – custo com degrau */
  Lab.make({
    title: 'Custo com degrau: abrir um segundo turno (ou alugar um galpão)', height: 360,
    intro: 'Até a capacidade \\(K\\), \\(C(q)=C_F+c_vq\\); acima dela soma-se um custo fixo extra \\(E\\). Veja o salto em \\(C\\) e o que acontece com o custo médio.',
    params: [{ k: 'CF', label: 'custo fixo C_F', min: 0, max: 10000, step: 100, value: 2000 }, { k: 'cv', label: 'custo variável c_v', min: 1, max: 50, step: 1, value: 15 },
      { k: 'K', label: 'capacidade K', min: 100, max: 2000, step: 50, value: 500 }, { k: 'E', label: 'custo extra E', min: 0, max: 8000, step: 100, value: 1500 },
      { type: 'select', k: 'g', label: 'Gráfico', options: [['C', 'custo total C(q)'], ['Cme', 'custo médio C(q)/q']], value: 'Cme' }],
    presets: [{ label: 'Ex. resolvido 5 (2.º turno)', values: { CF: 2000, cv: 15, K: 500, E: 1500, g: 'Cme' } }, { label: 'Proposto 8 (galpão)', values: { CF: 3000, cv: 20, K: 1000, E: 4000, g: 'Cme' } }],
    view: p => { const C2 = q => (q <= p.K ? p.CF : p.CF + p.E) + p.cv * q; return p.g === 'C' ? { xmin: 0, xmax: p.K * 3, ymin: 0, ymax: C2(p.K * 3) * 1.1 } : { xmin: 0, xmax: p.K * 3, ymin: 0, ymax: (p.cv + (p.CF + p.E) / p.K) * 2 }; },
    draw(P, p, t) { const Cc = q => (q <= p.K ? p.CF : p.CF + p.E) + p.cv * q; const F = p.g === 'C' ? Cc : q => Cc(q) / q; P.axes({ xlabel: 'q', fy: y => f(y, p.g === 'C' ? 0 : 1) });
      P.fn(F, { a: P.v.xmax / 300, b: p.K, color: C.navy, t }); P.fn(F, { a: p.K + 1e-6, b: P.v.xmax, color: C.laranja, t });
      if (t >= 1) { P.pt(p.K, F(p.K), { color: C.navy, label: f(F(p.K), 2) }); P.pt(p.K, F(p.K + 1e-6), { hollow: true, color: C.laranja, label: f(F(p.K + 1e-6), 2), dy: -12 });
        if (p.g === 'Cme') { const alvo = p.CF / p.K; const qq = p.E ? (p.CF + p.E) / alvo : p.K; P.hline(F(p.K), { color: C.cinza }); if (qq < P.v.xmax) P.pt(qq, F(qq), { color: C.verde, label: 'volta ao C_me(K) em q ≈ ' + f(qq, 0), dy: 16 }); } } },
    info(p) { const ck = (p.CF + p.cv * p.K) / p.K; const qq = (p.CF + p.E) / (p.CF / p.K);
      return `Salto em \\(q=${p.K}\\): \\(\\lim_{q\\to K^+}C-\\lim_{q\\to K^-}C=${tx(p.E)}\\) ⇒ descontínua.<br>\\(C_{me}(${p.K})=${tx(ck, 2)}\\); com o custo extra, o custo médio só volta a esse nível para \\(q>${tx(qq, 0)}\\).`; },
    desafio(p) { return { q: `Qual o custo médio em \\(q=${p.K + 1}\\)?`, ans: (p.CF + p.E + p.cv * (p.K + 1)) / (p.K + 1) }; }
  });
})();
