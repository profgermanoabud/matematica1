/* Aula 6 – Funções: operações, composta, inversa, injetividade */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  const FUN = {
    lin: { tex: '2x+1', s: 'x', f: x => 2 * x + 1 }, quad: { tex: 'x^2-1', f: x => x * x - 1 }, raiz: { tex: '\\sqrt{x}', f: x => x >= 0 ? Math.sqrt(x) : NaN },
    inv: { tex: '\\frac{1}{x}', f: x => 1 / x }, exp: { tex: '2^x', f: x => Math.pow(2, x) }, ln: { tex: '\\ln x', f: x => x > 0 ? Math.log(x) : NaN },
    abs: { tex: '|x-2|', f: x => Math.abs(x - 2) }, cub: { tex: 'x^3-3x', f: x => x ** 3 - 3 * x }, afim2: { tex: 'x-2', f: x => x - 2 }, quad4: { tex: 'x^2-4', f: x => x * x - 4 } };
  const opcoes = [['lin', '2x + 1'], ['afim2', 'x − 2'], ['quad', 'x² − 1'], ['quad4', 'x² − 4'], ['raiz', '√x'], ['inv', '1/x'], ['exp', '2ˣ'], ['ln', 'ln x'], ['abs', '|x − 2|'], ['cub', 'x³ − 3x']];
  const sub = (tex, inner) => tex.replace(/x/g, `(${inner})`).replace(/\\fr\(([^)]*)\)c/g, '\\frac').replace(/\\ln \(/g, '\\ln(');
  const ops = [['soma', 'f + g'], ['dif', 'f − g'], ['prod', 'f · g'], ['quoc', 'f / g'], ['fog', 'f ∘ g'], ['gof', 'g ∘ f']];
  /* LAB 1 – operações e composição */
  Lab.make({
    title: 'Operações com funções e função composta', height: 360,
    intro: 'Escolha \\(f\\), \\(g\\) e a operação. As funções originais aparecem tracejadas e o resultado é desenhado em destaque. Passe o mouse para ler valores.',
    params: [{ type: 'select', k: 'f', label: 'f(x)', options: opcoes, value: 'afim2' }, { type: 'select', k: 'g', label: 'g(x)', options: opcoes, value: 'quad4' },
      { type: 'select', k: 'op', label: 'Operação', options: ops, value: 'quoc' }],
    presets: [{ label: 'Proposto 5: g/f', values: { f: 'afim2', g: 'quad4', op: 'quoc' } }, { label: 'Ex. resolvido 7: f(g(x))', values: { f: 'quad', g: 'lin', op: 'fog' } }, { label: '√(x − 2): domínio', values: { f: 'raiz', g: 'afim2', op: 'fog' } }],
    view: { xmin: -5, xmax: 5, ymin: -6, ymax: 8 },
    draw(P, p, t) { const F = FUN[p.f].f, G = FUN[p.g].f; const H = { soma: x => F(x) + G(x), dif: x => F(x) - G(x), prod: x => F(x) * G(x), quoc: x => F(x) / G(x), fog: x => F(G(x)), gof: x => G(F(x)) }[p.op];
      P.axes(); P.fn(F, { color: C.azul, dash: [6, 4], w: 1.8, n: 900 }); P.fn(G, { color: C.verde, dash: [6, 4], w: 1.8, n: 900 }); P.fn(H, { color: C.laranja, w: 3.2, t, n: 1200 });
      P.legend([[C.azul, 'f', [6, 4]], [C.verde, 'g', [6, 4]], [C.laranja, ops.find(o => o[0] === p.op)[1]]]); },
    hover(x, y, p) { const F = FUN[p.f].f, G = FUN[p.g].f; return `x=${f(x, 2)}: f=${f(F(x), 2)}, g=${f(G(x), 2)}`; },
    info(p) { const a = FUN[p.f].tex, b = FUN[p.g].tex;
      const e = { soma: `(${a})+(${b})`, dif: `(${a})-(${b})`, prod: `(${a})\\cdot(${b})`, quoc: `\\dfrac{${a}}{${b}}`, fog: a.replace(/x/g, `(${b})`), gof: b.replace(/x/g, `(${a})`) }[p.op];
      const nome = { soma: '(f+g)(x)', dif: '(f-g)(x)', prod: '(f\\cdot g)(x)', quoc: '\\left(\\frac fg\\right)(x)', fog: 'f(g(x))', gof: 'g(f(x))' }[p.op];
      return `\\(f(x)=${a}\\), \\(g(x)=${b}\\)<br>\\(${nome}=${e}\\)` + (p.op === 'quoc' ? '<br>Domínio: exclua os zeros de \\(g\\) (onde aparecem assíntotas verticais).' : p.op === 'fog' ? '<br>Domínio: \\(x\\in\\mathrm{Dom}(g)\\) com \\(g(x)\\in\\mathrm{Dom}(f)\\).' : ''); },
    desafio(p) { const F = FUN[p.f].f, G = FUN[p.g].f; const x0 = Lab.pick([1, 2, 3, 4]); const v = F(G(x0)); return isFinite(v) ? { q: `Calcule \\(f(g(${x0}))\\).`, ans: v } : { q: `Calcule \\(g(${x0})\\).`, ans: G(x0) }; }
  });

  /* LAB 2 – inversa por reflexão */
  const INV = { afim: { nome: 'f(x) = m x + k', f: (x, p) => p.m * x + p.k, fi: (x, p) => (x - p.k) / p.m, tex: p => `${tx(p.m)}x ${Lab.sgn(p.k)}`, texi: p => `\\dfrac{x ${Lab.sgn(-p.k)}}{${tx(p.m)}}`, a: -6, b: 6 },
    cub: { nome: 'f(x) = x³ + k', f: (x, p) => x ** 3 + p.k, fi: (x, p) => Math.cbrt(x - p.k), tex: p => `x^3 ${Lab.sgn(p.k)}`, texi: p => `\\sqrt[3]{x ${Lab.sgn(-p.k)}}`, a: -2.2, b: 2.2 },
    quad: { nome: 'f(x) = x² + k, x ≥ 0', f: (x, p) => x * x + p.k, fi: (x, p) => Math.sqrt(x - p.k), tex: p => `x^2 ${Lab.sgn(p.k)},\\ x\\ge0`, texi: p => `\\sqrt{x ${Lab.sgn(-p.k)}}`, a: 0, b: 3 },
    exp: { nome: 'f(x) = 2ˣ + k', f: (x, p) => Math.pow(2, x) + p.k, fi: (x, p) => Math.log2(x - p.k), tex: p => `2^x ${Lab.sgn(p.k)}`, texi: p => `\\log_2(x ${Lab.sgn(-p.k)})`, a: -6, b: 3 } };
  Lab.make({
    title: 'Função inversa: refletindo o gráfico na reta y = x', height: 380, duration: 2000,
    intro: 'Cada ponto \\((x,y)\\) do gráfico de \\(f\\) vai para \\((y,x)\\) no gráfico de \\(f^{-1}\\). A animação mostra essa troca de coordenadas acontecendo.',
    params: [{ type: 'select', k: 'tipo', label: 'Tipo de função', options: Object.keys(INV).map(k => [k, INV[k].nome]), value: 'afim' },
      { k: 'm', label: 'm (só para a afim)', min: -3, max: 3, step: 0.5, value: 2 }, { k: 'k', label: 'k', min: -4, max: 4, step: 0.5, value: -4 }],
    presets: [{ label: 'f(x) = 2x − 4 (figura da nota)', values: { tipo: 'afim', m: 2, k: -4 } }, { label: 'f(x) = 3x − 4', values: { tipo: 'afim', m: 3, k: -4 } }, { label: 'Proposto 10b: x³ + 2', values: { tipo: 'cub', m: 1, k: 2 } }, { label: 'Proposto 10d: x² − 3', values: { tipo: 'quad', m: 1, k: -3 } }],
    view: { xmin: -6, xmax: 8, ymin: -6, ymax: 8 },
    draw(P, p, t) { const T = INV[p.tipo]; if (p.tipo === 'afim' && p.m === 0) p.m = 0.5;
      P.axes(); P.fn(x => x, { color: C.cinza, dash: [5, 4], w: 1.2 }); P.fn(x => T.f(x, p), { a: T.a, b: T.b, color: C.azul, n: 400 });
      const n = 220, g = P.ctx; g.save(); P.clip(true); g.strokeStyle = C.laranja; g.lineWidth = 3; g.beginPath(); let first = true;
      for (let i = 0; i <= n; i++) { const x = T.a + (T.b - T.a) * i / n, y = T.f(x, p); if (!isFinite(y)) { first = true; continue; }
        const X = x + (y - x) * t, Y = y + (x - y) * t; if (first) { g.moveTo(P.X(X), P.Y(Y)); first = false; } else g.lineTo(P.X(X), P.Y(Y)); }
      g.stroke(); P.clip(false); g.restore();
      [T.a + (T.b - T.a) * 0.3, T.a + (T.b - T.a) * 0.7].forEach(x => { const y = T.f(x, p); if (isFinite(y)) { P.seg(x, y, y, x, { color: C.roxo, dash: [3, 3] }); P.pt(x, y, { color: C.azul, r: 4 }); P.pt(y, x, { color: C.laranja, r: 4 }); } });
      P.legend([[C.azul, 'f'], [C.laranja, t < 1 ? 'refletindo…' : 'f⁻¹'], [C.cinza, 'y = x', [5, 4]]]); },
    info(p) { const T = INV[p.tipo]; return `\\(f(x)=${T.tex(p)}\\ \\Rightarrow\\ y=${T.tex(p).split(',')[0]}\\ \\Rightarrow\\) isolando \\(x\\): \\(f^{-1}(x)=${T.texi(p)}\\)`; },
    desafio(p) { const T = INV[p.tipo]; const y0 = T.f(1.5, p); return { q: `Para a função atual, calcule \\(f^{-1}(${tx(y0, 3)})\\).`, ans: 1.5 }; }
  });

  /* LAB 3 – injetora e sobrejetora */
  const TESTE = [['quad', 'x² − 1', x => x * x - 1, 'nem injetora nem sobrejetora (em ℝ → ℝ)'], ['cub', 'x³', x => x ** 3, 'bijetora'], ['abs', '|x|', x => Math.abs(x), 'nem injetora nem sobrejetora'],
    ['exp', '2ˣ', x => Math.pow(2, x), 'injetora; sobrejetora apenas se o contradomínio for (0, +∞)'], ['afim', '5 − 2x', x => 5 - 2 * x, 'bijetora'], ['cub3', 'x³ − 3x', x => x ** 3 - 3 * x, 'sobrejetora, não injetora']];
  Lab.make({
    title: 'Teste da reta horizontal: injetora? sobrejetora?', height: 340,
    intro: 'Mova a reta \\(y=k\\). Se alguma reta horizontal cortar o gráfico mais de uma vez, a função <b>não é injetora</b>; se alguma não cortar, ela <b>não é sobrejetora</b> sobre \\(\\mathbb R\\).',
    params: [{ type: 'select', k: 'fn', label: 'Função', options: TESTE.map(x => [x[0], x[1]]), value: 'quad' }, { k: 'k', label: 'altura k da reta horizontal', min: -6, max: 6, step: 0.1, value: 2 }],
    presets: TESTE.map(x => ({ label: x[1], values: { fn: x[0] } })),
    view: { xmin: -4, xmax: 4, ymin: -6, ymax: 6 },
    draw(P, p, t) { const T = TESTE.find(x => x[0] === p.fn); const F = T[2]; P.axes(); P.fn(F, { t, n: 800 });
      const k = p.k * t + (1 - t) * 6; P.hline(k, { color: C.laranja, w: 2.4, dash: [] });
      const xs = []; const n = 4000; for (let i = 0; i < n; i++) { const a = -4 + 8 * i / n, b = -4 + 8 * (i + 1) / n; const fa = F(a) - k, fb = F(b) - k; if (fa === 0) xs.push(a); else if (fa * fb < 0) xs.push((a + b) / 2); }
      xs.forEach(x => P.pt(x, k, { color: C.vermelho })); P.label(3.9, k, xs.length + ' interseção(ões)', { align: 'right', dx: 0, color: xs.length === 1 ? C.verde : C.vermelho }); },
    info(p) { const T = TESTE.find(x => x[0] === p.fn); return `\\(f(x)=\\) ${T[1]} : <b>${T[3]}</b>.`; },
    desafio(p) { const T = TESTE.find(x => x[0] === p.fn); return { q: `Para \\(f(x)=\\) ${T[1]}, quanto vale \\(f(2)\\)?`, ans: T[2](2) }; }
  });
})();
