/* Aula 12 – Matrizes e determinantes */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx;
  const mult = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
  const DIMS = { '22': [2, 2, 2], '23': [2, 3, 2], '33': [3, 3, 3], '231': [2, 3, 1], '32': [3, 2, 3] };
  const rnd = (m, n) => Array.from({ length: m }, () => Array.from({ length: n }, () => Lab.rand(-4, 6)));
  /* LAB 1 – produto animado */
  Lab.make({
    title: 'Produto de matrizes: linha × coluna, passo a passo', crosshair: false, duration: 6000,
    intro: 'Edite os elementos de \\(A\\) e \\(B\\). A animação percorre cada elemento \\(c_{ij}\\) de \\(AB\\): destaca a <b>linha \\(i\\)</b> de \\(A\\) (amarelo) e a <b>coluna \\(j\\)</b> de \\(B\\) (roxo) e mostra a conta.',
    params: [{ type: 'select', k: 'dims', label: 'Tipos de A e B', options: [['22', 'A 2×2 · B 2×2'], ['23', 'A 2×3 · B 3×2'], ['231', 'A 2×3 · B 3×1'], ['32', 'A 3×2 · B 2×3'], ['33', 'A 3×3 · B 3×3']], value: '22' },
      { type: 'text', k: 'A', label: 'A (linhas separadas por ;)', value: '1,2;3,4' }, { type: 'text', k: 'B', label: 'B', value: '0,-1;2,5' }],
    presets: [{ label: 'Ex. resolvido 3 (AB)', values: { dims: '22', A: '1,2;3,4', B: '0,-1;2,5' } }, { label: 'Ex. resolvido 3 (BA)', values: { dims: '22', A: '0,-1;2,5', B: '1,2;3,4' } },
      { label: 'Ex. resolvido 4 (receita)', values: { dims: '231', A: '10,20,15;8,25,10', B: '50;30;40' } }, { label: 'Lista 1/2015 (AB)', values: { dims: '33', A: '2,3,5;4,6,1;3,3,7', B: '-1,3,-4;9,-5,2;-2,5,4' } }],
    random: p => { const [m, n, q] = DIMS[p.dims]; return { A: Lab.strM(rnd(m, n)), B: Lab.strM(rnd(n, q)) }; },
    html(area, p, t) {
      const [m, n, q] = DIMS[p.dims]; let A = Lab.parseM(p.A), B = Lab.parseM(p.B);
      const ok = A.length === m && A.every(r => r.length === n) && B.length === n && B.every(r => r.length === q);
      if (!ok) { A = rnd(m, n); B = rnd(n, q); p.A = Lab.strM(A); p.B = Lab.strM(B); }
      if (area._key !== p.A + '|' + p.B + '|' + p.dims) { area._key = p.A + '|' + p.B + '|' + p.dims; area.innerHTML = '';
        const lin = Lab.el('div', { class: 'mat-wrap' }); area.appendChild(lin);
        area._ca = Lab.gradeMatriz(lin, A, M => { p.A = Lab.strM(M); area._key = p.A + '|' + p.B + '|' + p.dims; atual(1); }, 'A');
        lin.appendChild(Lab.el('span', { class: 'br' }, '·'));
        area._cb = Lab.gradeMatriz(lin, B, M => { p.B = Lab.strM(M); area._key = p.A + '|' + p.B + '|' + p.dims; atual(1); }, 'B');
        lin.appendChild(Lab.el('span', { class: 'br' }, '='));
        const res = Lab.el('div', { class: 'mat-wrap' }); lin.appendChild(res); area._res = res; area._conta = Lab.el('div', { style: 'margin-top:10px;font-size:1.05rem' }); area.appendChild(area._conta); }
      const atual = tt => { const A2 = Lab.parseM(p.A), B2 = Lab.parseM(p.B), P = mult(A2, B2); const tot = m * q; const k = Math.min(tot - 1, Math.floor(tt * tot)); const i = Math.floor(k / q), j = k % q;
        area._ca.forEach((r, a) => r.forEach((c, b) => c.classList.toggle('celula-dest', a === i && tt < 1)));
        area._cb.forEach((r, a) => r.forEach((c, b) => c.classList.toggle('celula-dest2', b === j && tt < 1)));
        let h = '<span class="br">[</span><div class="mat-input" style="grid-template-columns:repeat(' + q + ',auto)">';
        P.forEach((r, a) => r.forEach((v, b) => { const idx = a * q + b; h += `<input readonly value="${idx <= k || tt >= 1 ? f(v) : ''}" class="${idx === k && tt < 1 ? 'celula-dest' : ''}">`; }));
        area._res.innerHTML = h + '</div><span class="br">]</span>';
        const termos = A2[i].map((v, s) => `${v}\\cdot${B2[s][j] < 0 ? '(' + B2[s][j] + ')' : B2[s][j]}`).join('+');
        area._conta.innerHTML = tt < 1 ? `\\(c_{${i + 1}${j + 1}}=${termos}=${f(P[i][j])}\\)` : `\\(AB\\) é ${m}×${q}: ` + `\\(${Lab.mtex(P)}\\)`; Lab.render(area._conta); };
      atual(t);
    },
    info(p) { const [m, n, q] = DIMS[p.dims]; return `\\(A_{${m}\\times${n}}\\cdot B_{${n}\\times${q}}=C_{${m}\\times${q}}\\): o número de <b>colunas de A</b> deve ser igual ao de <b>linhas de B</b>. ` + (m === n && n === q ? 'Experimente trocar A e B: em geral \\(AB\\neq BA\\).' : (q !== m ? ' Aqui \\(BA\\) nem existe!' : '')); },
    desafio(p) { const A = Lab.parseM(p.A), B = Lab.parseM(p.B); const P = mult(A, B); const i = Lab.rand(0, P.length - 1), j = Lab.rand(0, P[0].length - 1); return { q: `Calcule o elemento \\(c_{${i + 1}${j + 1}}\\) de \\(AB\\).`, ans: P[i][j] }; }
  });

  /* LAB 2 – determinante (Sarrus animado) */
  Lab.make({
    title: 'Determinante 3×3 pela regra de Sarrus, diagonal por diagonal', raw: true, crosshair: false, height: 300, duration: 6000,
    intro: 'Repetimos as duas primeiras colunas à direita. Somamos os produtos das três diagonais “descendo” (azul) e subtraímos os das três “subindo” (laranja).',
    params: [{ type: 'text', k: 'M', label: 'Matriz 3×3 (linhas separadas por ;)', value: '1,2,3;0,1,4;5,6,0' }],
    presets: [{ label: 'Ex. resolvido 5', values: { M: '1,2,3;0,1,4;5,6,0' } }, { label: 'Proposto 8b', values: { M: '1,0,2;3,1,-1;2,4,1' } }, { label: 'Linhas proporcionais', values: { M: '2,1,3;4,2,6;1,0,5' } }, { label: 'Triangular', values: { M: '3,1,7;0,-2,5;0,0,4' } }],
    random: () => ({ M: Lab.strM(rnd(3, 3)) }),
    draw(P, p, t) {
      let M = Lab.parseM(p.M); if (M.length !== 3 || M.some(r => r.length !== 3)) { P.text(20, 20, 'Digite 3 linhas com 3 números cada.', { color: C.vermelho }); return; }
      const g = P.ctx; const cw = Math.min(64, P.W / 11), ch = 46, x0 = 30, y0 = 40; const ext = M.map(r => r.concat(r.slice(0, 2)));
      ext.forEach((r, i) => r.forEach((v, j) => P.text(x0 + j * cw + cw / 2, y0 + i * ch + ch / 2, f(v), { align: 'center', base: 'middle', font: '700 19px Inter', color: j > 2 ? C.cinza : '#1E2235' })));
      g.strokeStyle = '#333'; g.lineWidth = 2; [x0, x0 + 3 * cw].forEach(x => { g.beginPath(); g.moveTo(x, y0 - 4); g.lineTo(x, y0 + 3 * ch + 4); g.stroke(); });
      const termos = []; for (let d = 0; d < 3; d++) termos.push({ s: 1, c: [[0, d], [1, d + 1], [2, d + 2]] }); for (let d = 0; d < 3; d++) termos.push({ s: -1, c: [[0, d + 2], [1, d + 1], [2, d]] });
      const k = Math.min(6, Math.floor(t * 6.99)); let soma = 0; let txt = [];
      termos.forEach((T, idx) => { if (idx > k) return; const prod = T.c.reduce((s, [i, j]) => s * ext[i][j], 1); soma += T.s * prod; txt.push((T.s > 0 ? '+' : '−') + '(' + T.c.map(([i, j]) => ext[i][j]).join('·') + ')');
        g.save(); g.globalAlpha = idx === k && t < 1 ? 0.9 : 0.35; g.strokeStyle = T.s > 0 ? C.azul : C.laranja; g.lineWidth = idx === k && t < 1 ? 6 : 3; g.lineCap = 'round'; g.beginPath();
        T.c.forEach(([i, j], z) => { const X = x0 + j * cw + cw / 2, Y = y0 + i * ch + ch / 2; z ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); g.restore(); });
      const xt = x0 + 5 * cw + 30; P.text(xt, y0, 'det =', { font: '700 17px Inter', color: C.roxo });
      for (let r = 0; r < Math.ceil(txt.length / 3); r++) P.text(xt, y0 + 28 + r * 26, txt.slice(r * 3, r * 3 + 3).join('  '), { font: '600 15px Inter' });
      P.text(xt, y0 + 100, '= ' + f(soma), { font: '800 24px Inter', color: t >= 1 ? C.verde : C.roxo });
    },
    info(p) { const M = Lab.parseM(p.M); if (M.length !== 3 || M.some(r => r.length !== 3)) return '—'; const d = Lab.det3(M);
      return `\\(\\det ${Lab.mtex(M)}=${f(d)}\\)` + (d === 0 ? ' — determinante nulo: a matriz não é invertível (Aula 14).' : ''); },
    desafio(p) { const M = Lab.parseM(p.M); return { q: 'Quanto vale \\(\\det(2A)\\) para a matriz atual (use a propriedade \\(\\det(kA)=k^n\\det A\\))?', ans: 8 * Lab.det3(M) }; }
  });

  /* LAB 3 – receita das filiais */
  Lab.make({
    title: 'Aplicação: matriz de vendas × vetor de preços = receita de cada filial', height: 260,
    intro: 'Edite as vendas \\(Q\\) (filiais × produtos) e ajuste os preços. A receita é o produto \\(Q\\cdot P\\); com os custos unitários, \\(Q\\cdot(P-C)\\) dá o lucro bruto.',
    params: [{ k: 'p1', label: 'preço do produto 1', min: 0, max: 100, step: 1, value: 50 }, { k: 'p2', label: 'preço do produto 2', min: 0, max: 100, step: 1, value: 30 }, { k: 'p3', label: 'preço do produto 3', min: 0, max: 100, step: 1, value: 40 },
      { k: 'cu', label: 'custo unitário (% do preço)', min: 0, max: 100, step: 5, value: 60 }, { type: 'text', k: 'Q', label: 'Vendas Q (2 filiais × 3 produtos)', value: '10,20,15;8,25,10' }],
    presets: [{ label: 'Ex. resolvido 4', values: { p1: 50, p2: 30, p3: 40, Q: '10,20,15;8,25,10' } }],
    html(area, p, t, api) { if (area._k === p.Q) return; area._k = p.Q; area.innerHTML = ''; const Q = Lab.parseM(p.Q); Lab.gradeMatriz(area, Q, M => { p.Q = Lab.strM(M); area._k = p.Q; api.redraw(); }, 'Q'); },
    view: { xmin: 0, xmax: 2, ymin: 0, ymax: 3000 },
    draw(P, p, t) { const Q = Lab.parseM(p.Q); const pr = [p.p1, p.p2, p.p3]; const R = Q.map(r => r.reduce((s, v, k) => s + v * pr[k], 0)); const L = R.map(x => x * (1 - p.cu / 100));
      P.view({ ymax: Math.max(...R, 10) * 1.25 }); P.axes({ xticks: [0.5, 1.5], fx: x => 'Filial ' + (x + 0.5), fy: y => f(y, 0) });
      R.forEach((v, k0) => { const k = k0 + 0.5; P.rect(k - 0.3, 0, k, v * t, C.azul, 0.7); P.rect(k, 0, k + 0.3, L[k0] * t, C.verde, 0.7); if (t >= 1) { P.label(k - 0.15, v, f(v), { dx: 0, align: 'center', color: C.azul }); P.label(k + 0.15, L[k0], f(L[k0]), { dx: 0, align: 'center', color: C.verde }); } });
      P.legend([[C.azul, 'receita Q·P'], [C.verde, 'lucro bruto']], { right: true }); },
    info(p) { const Q = Lab.parseM(p.Q); const pr = [p.p1, p.p2, p.p3]; const R = Q.map(r => [r.reduce((s, v, k) => s + v * pr[k], 0)]);
      return `\\(Q\\cdot P=${Lab.mtex(Q)}${Lab.mtex(pr.map(x => [x]))}=${Lab.mtex(R)}\\)`; },
    desafio(p) { const Q = Lab.parseM(p.Q); return { q: 'Qual a receita total das duas filiais juntas?', ans: Q.flat().reduce((s, v, i) => s + v * [p.p1, p.p2, p.p3][i % 3], 0) }; }
  });
})();
