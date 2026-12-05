/* Aula 1 – Conjuntos: laboratórios */
(function () {
  const C = Lab.cor, f = Lab.fmt;
  const ops = [['uniao', 'A ∪ B'], ['inter', 'A ∩ B'], ['AmB', 'A − B'], ['BmA', 'B − A'], ['Ac', 'Aᶜ'], ['uc', '(A ∪ B)ᶜ'], ['dif', 'exatamente um (A Δ B)']];
  // geometria comum do diagrama de duas regiões
  function geo(P) { const W = P.W, H = P.H; const r = Math.min(W * 0.2, H * 0.36); const cx = W / 2, cy = H / 2 + 6;
    return { U: [W * 0.06, 34, W * 0.88, H - 50], A: [cx - r * 0.62, cy, r], B: [cx + r * 0.62, cy, r], r }; }
  function circ(g, c) { g.moveTo(c[0] + c[2], c[1]); g.arc(c[0], c[1], c[2], 0, 2 * Math.PI); }
  function regiao(g, G, op, cor, alpha) {
    const full = () => { g.rect(...G.U); };
    g.save(); g.globalAlpha = alpha; g.fillStyle = cor;
    const fillC = c => { g.beginPath(); circ(g, c); g.fill(); };
    const clipC = c => { g.beginPath(); circ(g, c); g.clip(); };
    const clipFora = c => { g.beginPath(); full(); circ(g, c); g.clip('evenodd'); };
    if (op === 'uniao') { g.beginPath(); circ(g, G.A); circ(g, G.B); g.fill('nonzero'); }
    else if (op === 'inter') { clipC(G.A); fillC(G.B); }
    else if (op === 'AmB') { clipFora(G.B); fillC(G.A); }
    else if (op === 'BmA') { clipFora(G.A); fillC(G.B); }
    else if (op === 'Ac') { clipFora(G.A); g.fillRect(...G.U); }
    else if (op === 'uc') { clipFora(G.A); clipFora(G.B); g.fillRect(...G.U); }
    else if (op === 'dif') { g.save(); clipFora(G.B); fillC(G.A); g.restore(); clipFora(G.A); fillC(G.B); }
    g.restore();
  }
  function moldura(P, G) { const g = P.ctx; g.lineWidth = 2; g.strokeStyle = '#4A4F66'; g.strokeRect(...G.U);
    g.strokeStyle = C.azul; g.beginPath(); circ(g, G.A); g.stroke(); g.strokeStyle = C.verde; g.beginPath(); circ(g, G.B); g.stroke();
    P.text(G.U[0] + G.U[2] - 22, G.U[1] + 8, 'U', { font: '700 16px Inter' });
    P.text(G.A[0] - G.r * 0.75, G.A[1] - G.r - 2, 'A', { font: '700 17px Inter', color: C.azul, base: 'bottom' });
    P.text(G.B[0] + G.r * 0.6, G.B[1] - G.r - 2, 'B', { font: '700 17px Inter', color: C.verde, base: 'bottom' }); }

  /* LAB 1 – cardinalidade de dois conjuntos */
  Lab.make({
    title: 'Diagrama de Venn e cardinalidade (dois conjuntos)', raw: true, crosshair: false, height: 340,
    intro: 'Escolha o tamanho do universo, de \\(A\\), de \\(B\\) e da interseção. O diagrama é preenchido <b>de dentro para fora</b> e a operação escolhida é destacada.',
    params: [{ k: 'U', label: 'n(U) – total pesquisado', min: 10, max: 1000, step: 10, value: 500 },
      { k: 'A', label: 'n(A)', min: 0, max: 600, step: 5, value: 280 }, { k: 'B', label: 'n(B)', min: 0, max: 600, step: 5, value: 250 },
      { k: 'AB', label: 'n(A ∩ B)', min: 0, max: 400, step: 5, value: 100 }, { type: 'select', k: 'op', label: 'Destacar a operação', options: ops, value: 'uniao' }],
    presets: [{ label: 'Exemplo 3 (marcas)', values: { U: 500, A: 280, B: 250, AB: 100, op: 'uc' } },
      { label: 'Ex. resolvido 3 (idiomas)', values: { U: 120, A: 70, B: 45, AB: 15, op: 'AmB' } },
      { label: 'Proposto 4 (banco)', values: { U: 800, A: 450, B: 380, AB: 160, op: 'uniao' } }],
    random: () => { const U = Lab.rand(100, 1000, 10); const A = Lab.rand(U * 0.2, U * 0.6, 5); const B = Lab.rand(U * 0.2, U * 0.6, 5);
      const minI = Math.max(0, A + B - U); const AB = Lab.rand(minI, Math.min(A, B) * 0.7, 5); return { U, A, B, AB: Math.max(AB, minI), op: Lab.pick(ops)[0] }; },
    draw(P, p, t) {
      const g = P.ctx, G = geo(P); const ok = p.AB <= Math.min(p.A, p.B) && p.A + p.B - p.AB <= p.U;
      regiao(g, G, p.op, C.amarelo, 0.65 * t); moldura(P, G);
      if (!ok) { P.text(P.W / 2, P.H - 30, 'Dados incompatíveis: verifique n(A∩B) ≤ n(A), n(B) e n(A∪B) ≤ n(U)', { align: 'center', color: C.vermelho }); return; }
      const nums = [[G.A[0] - G.r * 0.45, G.A[1], p.A - p.AB, 0.15], [(G.A[0] + G.B[0]) / 2, G.A[1], p.AB, 0], [G.B[0] + G.r * 0.45, G.B[1], p.B - p.AB, 0.15], [G.U[0] + 26, G.U[1] + G.U[3] - 24, p.U - p.A - p.B + p.AB, 0.3]];
      nums.forEach(([x, y, v, d]) => { if (t > d) { const g2 = P.ctx; g2.save(); g2.globalAlpha = Math.min(1, (t - d) * 3); P.text(x, y, f(v), { align: 'center', base: 'middle', font: '800 20px Inter' }); g2.restore(); } });
      P.text(P.W / 2, P.H - 30, 'Destacado: ' + ops.find(o => o[0] === p.op)[1], { align: 'center', color: C.roxo });
    },
    info(p) {
      if (p.AB > Math.min(p.A, p.B) || p.A + p.B - p.AB > p.U) return '<span class="mau">Combinação impossível.</span>';
      const un = p.A + p.B - p.AB;
      const val = { uniao: un, inter: p.AB, AmB: p.A - p.AB, BmA: p.B - p.AB, Ac: p.U - p.A, uc: p.U - un, dif: un - p.AB }[p.op];
      return `\\(n(A\\cup B)=n(A)+n(B)-n(A\\cap B)=${p.A}+${p.B}-${p.AB}=\\mathbf{${un}}\\)<br>Só \\(A\\): ${p.A - p.AB} · só \\(B\\): ${p.B - p.AB} · nenhum: ${p.U - un} · exatamente um: ${un - p.AB}<br>Região destacada: <b>${f(val)}</b> elementos (${f(100 * val / p.U, 1)}% de \\(U\\)).`;
    },
    desafio(p) { const un = p.A + p.B - p.AB; const qs = [['quantos não pertencem a nenhum dos dois conjuntos', p.U - un], ['quantos pertencem a exatamente um dos conjuntos', un - p.AB], ['quantos pertencem apenas a \\(B\\)', p.B - p.AB], ['qual a porcentagem (em %) de \\(U\\) que pertence a \\(A\\cup B\\)', 100 * un / p.U]];
      const [q, a] = Lab.pick(qs); return { q: `Com n(U) = ${p.U}, n(A) = ${p.A}, n(B) = ${p.B} e n(A∩B) = ${p.AB}, ${q}?`, ans: a }; }
  });

  /* LAB 2 – três conjuntos */
  Lab.make({
    title: 'Pesquisa com três produtos: preenchendo o diagrama de dentro para fora', raw: true, crosshair: false, height: 380, duration: 2600,
    intro: 'Informe os totais da pesquisa. A animação preenche primeiro a interseção tripla, depois as interseções duplas, depois as regiões “só um” e por fim os que não usam nenhum.',
    params: [{ k: 'N', label: 'Total de entrevistados', min: 50, max: 2000, step: 10, value: 200 },
      { k: 'a', label: 'n(A)', min: 0, max: 1000, step: 5, value: 90 }, { k: 'b', label: 'n(B)', min: 0, max: 1000, step: 5, value: 80 }, { k: 'c', label: 'n(C)', min: 0, max: 1000, step: 5, value: 70 },
      { k: 'ab', label: 'n(A∩B)', min: 0, max: 500, step: 5, value: 30 }, { k: 'ac', label: 'n(A∩C)', min: 0, max: 500, step: 5, value: 25 }, { k: 'bc', label: 'n(B∩C)', min: 0, max: 500, step: 5, value: 20 },
      { k: 'abc', label: 'n(A∩B∩C)', min: 0, max: 300, step: 5, value: 10 }],
    presets: [{ label: 'Ex. resolvido 4 (jornais)', values: { N: 200, a: 90, b: 80, c: 70, ab: 30, ac: 25, bc: 20, abc: 10 } },
      { label: 'Proposto 5 (produtos)', values: { N: 1000, a: 410, b: 360, c: 320, ab: 120, ac: 100, bc: 90, abc: 40 } },
      { label: 'Proposto 9 (investidores)', values: { N: 100, a: 60, b: 50, c: 30, ab: 20, ac: 15, bc: 10, abc: 5 } }],
    random: () => { const abc = Lab.rand(5, 30, 5); const ab0 = Lab.rand(5, 40, 5), ac0 = Lab.rand(5, 40, 5), bc0 = Lab.rand(5, 40, 5); const a0 = Lab.rand(20, 120, 5), b0 = Lab.rand(20, 120, 5), c0 = Lab.rand(20, 120, 5); const nn = Lab.rand(5, 80, 5);
      return { abc, ab: ab0 + abc, ac: ac0 + abc, bc: bc0 + abc, a: a0 + ab0 + ac0 + abc, b: b0 + ab0 + bc0 + abc, c: c0 + ac0 + bc0 + abc, N: a0 + b0 + c0 + ab0 + ac0 + bc0 + abc + nn }; },
    draw(P, p, t) {
      const g = P.ctx, W = P.W, H = P.H; const r = Math.min(W * 0.17, H * 0.27); const cx = W / 2, cy = H / 2 + 4;
      const A = [cx - r * 0.6, cy - r * 0.42, r], B = [cx + r * 0.6, cy - r * 0.42, r], Cc = [cx, cy + r * 0.55, r];
      const R = { abc: p.abc, ab: p.ab - p.abc, ac: p.ac - p.abc, bc: p.bc - p.abc };
      R.a = p.a - R.ab - R.ac - p.abc; R.b = p.b - R.ab - R.bc - p.abc; R.c = p.c - R.ac - R.bc - p.abc;
      const uni = p.a + p.b + p.c - p.ab - p.ac - p.bc + p.abc; R.n = p.N - uni;
      g.lineWidth = 2; g.strokeStyle = '#4A4F66'; g.strokeRect(W * 0.08, 26, W * 0.84, H - 46); P.text(W * 0.92 - 22, 32, 'U', { font: '700 16px Inter' });
      [[A, C.azul, 'A'], [B, C.verde, 'B'], [Cc, C.laranja, 'C']].forEach(([c, cor, s], i) => { g.save(); g.globalAlpha = 0.13; g.fillStyle = cor; g.beginPath(); circ(g, c); g.fill(); g.restore();
        g.strokeStyle = cor; g.beginPath(); circ(g, c); g.stroke(); const dx = i === 0 ? -r * 0.9 : i === 1 ? r * 0.8 : r * 0.85; const dy = i === 2 ? r * 0.75 : -r * 0.85;
        P.text(c[0] + dx, c[1] + dy, s, { font: '700 17px Inter', color: cor, align: 'center', base: 'middle' }); });
      const pos = [['abc', cx, cy - r * 0.08, 0], ['ab', cx, cy - r * 0.78, 0.2], ['ac', cx - r * 0.62, cy + r * 0.3, 0.2], ['bc', cx + r * 0.62, cy + r * 0.3, 0.2],
        ['a', cx - r * 1.05, cy - r * 0.6, 0.45], ['b', cx + r * 1.05, cy - r * 0.6, 0.45], ['c', cx, cy + r * 1.05, 0.45], ['n', W * 0.08 + 30, H - 40, 0.7]];
      pos.forEach(([k, x, y, d]) => { if (t <= d) return; const al = Math.min(1, (t - d) * 4); g.save(); g.globalAlpha = al;
        if (al < 1) { g.fillStyle = C.amarelo; g.beginPath(); g.arc(x, y, 22 * (1 + (1 - al)), 0, 7); g.fill(); }
        P.text(x, y, f(R[k]), { align: 'center', base: 'middle', font: '800 18px Inter', color: R[k] < 0 ? C.vermelho : '#1E2235' }); g.restore(); });
    },
    info(p) {
      const R = { abc: p.abc, ab: p.ab - p.abc, ac: p.ac - p.abc, bc: p.bc - p.abc }; R.a = p.a - R.ab - R.ac - p.abc; R.b = p.b - R.ab - R.bc - p.abc; R.c = p.c - R.ac - R.bc - p.abc;
      const uni = p.a + p.b + p.c - p.ab - p.ac - p.bc + p.abc; const neg = Object.values(R).some(v => v < 0) || uni > p.N;
      return (neg ? '<span class="mau">Atenção: alguma região ficou negativa – os dados são incompatíveis.</span><br>' : '') +
        `\\(n(A\\cup B\\cup C)=${p.a}+${p.b}+${p.c}-${p.ab}-${p.ac}-${p.bc}+${p.abc}=\\mathbf{${uni}}\\)<br>Nenhum: <b>${p.N - uni}</b> · apenas um: <b>${R.a + R.b + R.c}</b> · exatamente dois: <b>${R.ab + R.ac + R.bc}</b> · os três: <b>${p.abc}</b>`;
    },
    desafio(p) { const R = { ab: p.ab - p.abc, ac: p.ac - p.abc }; const sa = p.a - R.ab - R.ac - p.abc; const uni = p.a + p.b + p.c - p.ab - p.ac - p.bc + p.abc;
      const [q, a] = Lab.pick([['quantos usam apenas \\(A\\)', sa], ['quantos não usam nenhum dos três', p.N - uni], ['quantos usam \\(A\\) e \\(B\\), mas não \\(C\\)', R.ab]]);
      return { q: `Com os dados atuais, ${q}?`, ans: a }; }
  });

  /* LAB 3 – operações com elementos */
  const parse = s => [...new Set(s.split(/[ ,;]+/).map(x => parseInt(x)).filter(x => !isNaN(x)))].sort((a, b) => a - b);
  const conj = a => a.length ? `\\{${a.join(',\\,')}\\}` : '\\varnothing';
  Lab.make({
    title: 'Operações com conjuntos: onde fica cada elemento?', raw: true, crosshair: false, height: 340,
    intro: 'Digite os elementos de \\(A\\) e de \\(B\\) (separados por vírgula) e o tamanho do universo \\(U=\\{1,\\dots,N\\}\\). Cada elemento é colocado na sua região do diagrama.',
    params: [{ type: 'text', k: 'A', label: 'A =', value: '1, 2, 3, 4, 5' }, { type: 'text', k: 'B', label: 'B =', value: '4, 5, 6, 7' },
      { k: 'N', label: 'N (universo 1..N)', min: 5, max: 20, step: 1, value: 10 }, { type: 'select', k: 'op', label: 'Destacar', options: ops, value: 'inter' }],
    presets: [{ label: 'Exemplo 2', values: { A: '1,2,3,4,5', B: '4,5,6,7', N: 10, op: 'AmB' } },
      { label: 'Proposto 2', values: { A: '1,2,3,4', B: '3,4,5,6', N: 8, op: 'uc' } }],
    random: () => { const N = Lab.rand(8, 16); const sub = () => Array.from({ length: N }, (_, i) => i + 1).filter(() => Math.random() < 0.4).join(', ');
      return { N, A: sub(), B: sub(), op: Lab.pick(ops)[0] }; },
    draw(P, p, t) {
      const g = P.ctx, G = geo(P); const A = parse(p.A).filter(x => x >= 1 && x <= p.N), B = parse(p.B).filter(x => x >= 1 && x <= p.N);
      regiao(g, G, p.op, C.amarelo, 0.6 * t); moldura(P, G);
      const zonas = { a: [], ab: [], b: [], n: [] };
      for (let x = 1; x <= p.N; x++) { const ia = A.includes(x), ib = B.includes(x); zonas[ia && ib ? 'ab' : ia ? 'a' : ib ? 'b' : 'n'].push(x); }
      const centros = { a: [G.A[0] - G.r * 0.45, G.A[1]], ab: [(G.A[0] + G.B[0]) / 2, G.A[1]], b: [G.B[0] + G.r * 0.45, G.B[1]] };
      let k = 0; const tot = p.N;
      for (const z of ['a', 'ab', 'b']) zonas[z].forEach((x, i, arr) => { k++; if (t * tot * 1.1 < k) return; const [cx, cy] = centros[z]; const rows = Math.ceil(arr.length / 2);
        const col = i % 2, row = Math.floor(i / 2); const X = cx + (arr.length > 1 ? (col - 0.5) * 30 : 0) * (z === 'ab' ? 0.8 : 1), Y = cy + (row - (rows - 1) / 2) * 26;
        P.text(X, Y, String(x), { align: 'center', base: 'middle', font: '700 15px Inter' }); });
      zonas.n.forEach((x, i) => { k++; if (t * tot * 1.1 < k) return; P.text(G.U[0] + 16 + i * 24, G.U[1] + G.U[3] - 20, String(x), { font: '700 14px Inter', color: C.cinza }); });
    },
    info(p) {
      const A = parse(p.A).filter(x => x >= 1 && x <= p.N), B = parse(p.B).filter(x => x >= 1 && x <= p.N), U = Array.from({ length: p.N }, (_, i) => i + 1);
      const un = U.filter(x => A.includes(x) || B.includes(x)), it = A.filter(x => B.includes(x));
      const Ac = U.filter(x => !A.includes(x)), Bc = U.filter(x => !B.includes(x));
      return `\\(A\\cup B=${conj(un)}\\), \\(A\\cap B=${conj(it)}\\)<br>\\(A-B=${conj(A.filter(x => !B.includes(x)))}\\), \\(B-A=${conj(B.filter(x => !A.includes(x)))}\\)<br>\\(A^c=${conj(Ac)}\\)<br>De Morgan: \\((A\\cup B)^c=${conj(U.filter(x => !un.includes(x)))}\\) e \\(A^c\\cap B^c=${conj(Ac.filter(x => Bc.includes(x)))}\\) ✓`;
    },
    desafio(p) { const A = parse(p.A).filter(x => x >= 1 && x <= p.N), B = parse(p.B).filter(x => x >= 1 && x <= p.N);
      const un = new Set([...A, ...B]).size; const [q, a] = Lab.pick([['\\(n\\big((A\\cup B)^c\\big)\\)', p.N - un], ['\\(n(A-B)\\)', A.filter(x => !B.includes(x)).length], ['o número de subconjuntos de \\(A\\cap B\\)', Math.pow(2, A.filter(x => B.includes(x)).length)]]);
      return { q: `Calcule ${q}.`, ans: a }; }
  });
})();
