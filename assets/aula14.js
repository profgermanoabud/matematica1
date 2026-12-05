/* Aula 14 – Matriz inversa e sistemas lineares */
(function () {
  const C = Lab.cor, f = Lab.fmt, tx = Lab.tx, fr = x => Lab.frac(x, 60);
  const eps = 1e-10;
  function gj(M0, nv) { // Gauss-Jordan registrando passos
    const M = M0.map(r => r.slice()); const passos = [{ M: M.map(r => r.slice()), op: '\\text{matriz inicial}', lin: -1 }]; let r = 0;
    for (let c = 0; c < nv && r < M.length; c++) {
      let p = -1; for (let i = r; i < M.length; i++) if (Math.abs(M[i][c]) > eps) { p = i; break; } if (p < 0) continue;
      if (p !== r) { [M[p], M[r]] = [M[r], M[p]]; passos.push({ M: M.map(x => x.slice()), op: `L_${r + 1}\\leftrightarrow L_${p + 1}`, lin: r }); }
      const pv = M[r][c]; if (Math.abs(pv - 1) > eps) { M[r] = M[r].map(v => v / pv); passos.push({ M: M.map(x => x.slice()), op: `L_${r + 1}\\leftarrow \\tfrac{1}{${fr(pv)}}L_${r + 1}`, lin: r }); }
      for (let i = 0; i < M.length; i++) { if (i === r || Math.abs(M[i][c]) < eps) continue; const k = M[i][c]; M[i] = M[i].map((v, j) => v - k * M[r][j]);
        passos.push({ M: M.map(x => x.slice()), op: `L_${i + 1}\\leftarrow L_${i + 1}${k > 0 ? '-' : '+'}${Math.abs(k - 1) < eps || Math.abs(k + 1) < eps ? '' : fr(Math.abs(k))}L_${r + 1}`, lin: i }); }
      r++; }
    return { passos, R: M, posto: r };
  }
  const mtexA = (M, nv, lin) => '\\left[\\begin{array}{' + 'c'.repeat(nv) + '|' + 'c'.repeat(M[0].length - nv) + '}' + M.map((r, i) => (i === lin ? '\\color{#D66E00}' : '') + r.map((v, j) => (i === lin && j ? '\\color{#D66E00}' : '') + fr(Math.abs(v) < eps ? 0 : v)).join('&')).join('\\\\') + '\\end{array}\\right]';
  function classifica(R, nv) { const SI = R.some(r => r.slice(0, nv).every(v => Math.abs(v) < eps) && r.slice(nv).some(v => Math.abs(v) > eps)); if (SI) return 'SI';
    const posto = R.filter(r => r.some(v => Math.abs(v) > eps)).length; return posto < nv ? 'SPI' : 'SPD'; }

  /* LAB 1 – sistema 2×2 */
  Lab.make({
    title: 'Sistema 2×2: duas retas, três possibilidades', height: 370,
    intro: 'Cada equação \\(a_ix+b_iy=c_i\\) é uma reta. Concorrentes: SPD; coincidentes: SPI; paralelas distintas: SI. A regra de Cramer é calculada ao lado.',
    params: [{ k: 'a1', label: 'a₁', min: -6, max: 6, step: 0.5, value: 2 }, { k: 'b1', label: 'b₁', min: -6, max: 6, step: 0.5, value: 3 }, { k: 'c1', label: 'c₁', min: -40, max: 40, step: 0.5, value: 12 },
      { k: 'a2', label: 'a₂', min: -6, max: 6, step: 0.5, value: 1 }, { k: 'b2', label: 'b₂', min: -6, max: 6, step: 0.5, value: -1 }, { k: 'c2', label: 'c₂', min: -40, max: 40, step: 0.5, value: 1 }],
    presets: [{ label: 'Ex. resolvido 3 (Cramer)', values: { a1: 2, b1: 3, c1: 12, a2: 1, b2: -1, c2: 1 } }, { label: 'Ex. resolvido 6 (SI)', values: { a1: 1, b1: 1, c1: 2, a2: 2, b2: 2, c2: 5 } }, { label: 'Proposto 4b (SPI)', values: { a1: 3, b1: -2, c1: 4, a2: 6, b2: -4, c2: 8 } }, { label: 'Proposto 8 (lanchonete)', values: { a1: 2, b1: 1, c1: 31, a2: 1, b2: 2, c2: 26 } }],
    view: p => { const D = p.a1 * p.b2 - p.a2 * p.b1; if (Math.abs(D) < 1e-10) return { xmin: -10, xmax: 10, ymin: -10, ymax: 10 }; const x = (p.c1 * p.b2 - p.c2 * p.b1) / D, y = (p.a1 * p.c2 - p.a2 * p.c1) / D; const cx = Math.abs(x) > 8 ? x : 0, cy = Math.abs(y) > 8 ? y : 0; return { xmin: cx - 10, xmax: cx + 10, ymin: cy - 10, ymax: cy + 10 }; },
    draw(P, p, t) { P.axes();
      const reta = (a, b, c, cor) => { if (Math.abs(b) > eps) P.fn(x => (c - a * x) / b, { color: cor, t }); else if (Math.abs(a) > eps) P.seg(c / a, P.v.ymin, c / a, P.v.ymin + (P.v.ymax - P.v.ymin) * t, { color: cor, w: 2.6 }); };
      reta(p.a1, p.b1, p.c1, C.azul); reta(p.a2, p.b2, p.c2, C.laranja);
      const D = p.a1 * p.b2 - p.a2 * p.b1; if (Math.abs(D) > eps && t >= 1) { const x = (p.c1 * p.b2 - p.c2 * p.b1) / D, y = (p.a1 * p.c2 - p.a2 * p.c1) / D; P.pt(x, y, { color: C.roxo, label: `(${f(x, 3)} ; ${f(y, 3)})` }); }
      P.legend([[C.azul, 'equação 1'], [C.laranja, 'equação 2']]); },
    info(p) { const D = p.a1 * p.b2 - p.a2 * p.b1, Dx = p.c1 * p.b2 - p.c2 * p.b1, Dy = p.a1 * p.c2 - p.a2 * p.c1;
      const cl = classifica(gj([[p.a1, p.b1, p.c1], [p.a2, p.b2, p.c2]], 2).R, 2);
      return `\\(D=\\begin{vmatrix}${tx(p.a1)}&${tx(p.b1)}\\\\${tx(p.a2)}&${tx(p.b2)}\\end{vmatrix}=${tx(D)}\\), \\(D_x=${tx(Dx)}\\), \\(D_y=${tx(Dy)}\\)<br>` +
        (cl === 'SPD' ? `<span class="ok">SPD</span>: \\(x=\\frac{D_x}{D}=${fr(Dx / D)}\\), \\(y=\\frac{D_y}{D}=${fr(Dy / D)}\\) (retas concorrentes)` : cl === 'SPI' ? '<b>SPI</b>: as equações são proporcionais (retas coincidentes) — infinitas soluções.' : '<span class="mau">SI</span>: retas paralelas distintas — nenhuma solução.'); },
    desafio(p) { const D = p.a1 * p.b2 - p.a2 * p.b1; return Math.abs(D) > eps ? { q: 'Qual o valor de \\(x+y\\) na solução?', ans: (p.c1 * p.b2 - p.c2 * p.b1) / D + (p.a1 * p.c2 - p.a2 * p.c1) / D } : { q: 'Quanto vale o determinante \\(D\\)?', ans: 0 }; }
  });

  /* LAB 2 – escalonamento passo a passo */
  Lab.make({
    title: 'Escalonamento passo a passo (Gauss-Jordan) de um sistema 3×3', crosshair: false, duration: 9000,
    intro: 'Digite a matriz ampliada \\([A\\,|\\,B]\\) (4 números por linha). A animação aplica as operações elementares uma a uma — a linha alterada aparece em laranja — até a forma escalonada reduzida, de onde se lê a solução.',
    params: [{ type: 'text', k: 'M', label: 'Matriz ampliada (linhas separadas por ;)', value: '1,1,1,6;2,-1,1,3;1,2,-1,2' }],
    presets: [{ label: 'Ex. resolvido 4 (SPD)', values: { M: '1,1,1,6;2,-1,1,3;1,2,-1,2' } }, { label: 'Ex. resolvido 5 (SPI)', values: { M: '1,1,1,3;2,1,-1,1;3,2,0,4' } }, { label: 'Proposto 9 (produção)', values: { M: '1,2,1,80;2,1,1,70;1,1,2,90' } },
      { label: 'Lista 3: restaurante', values: { M: '2,1,1,95;1,2,2,100;1,1,3,95' } }, { label: 'SI', values: { M: '1,1,2,4;2,-1,1,2;4,1,5,11' } }],
    random: () => { const s = [Lab.rand(-3, 5), Lab.rand(-3, 5), Lab.rand(-3, 5)]; const A = [0, 1, 2].map(() => [Lab.rand(-3, 4), Lab.rand(-3, 4), Lab.rand(-3, 4)]); if (Math.abs(Lab.det3(A)) < 1) A[0][0] += 2;
      return { M: A.map(r => r.concat([r[0] * s[0] + r[1] * s[1] + r[2] * s[2]]).join(',')).join(';') }; },
    html(area, p, t) { const M = Lab.parseM(p.M); if (M.length !== 3 || M.some(r => r.length !== 4)) { area.innerHTML = '<span class="mau">Digite 3 linhas com 4 números.</span>'; return; }
      const { passos, R } = gj(M, 3); const k = Math.min(passos.length - 1, Math.floor(t * passos.length)); const P = passos[k]; if (area._k === k + p.M) return; area._k = k + p.M;
      area.innerHTML = `<div style="font-size:1.15rem;padding:10px 0">Passo ${k} de ${passos.length - 1}: \\(${P.op}\\)<div style="margin-top:8px">\\[${mtexA(P.M, 3, P.lin)}\\]</div></div>`; Lab.render(area); },
    info(p) { const M = Lab.parseM(p.M); if (M.length !== 3 || M.some(r => r.length !== 4)) return '—'; const { R } = gj(M, 3); const cl = classifica(R, 3); const d = Lab.det3(M.map(r => r.slice(0, 3)));
      if (cl === 'SPD') return `<span class="ok">SPD</span> (\\(\\det A=${fr(d)}\\neq0\\)): \\(x=${fr(R[0][3])}\\), \\(y=${fr(R[1][3])}\\), \\(z=${fr(R[2][3])}\\)`;
      return cl === 'SI' ? '<span class="mau">SI</span>: aparece uma linha \\(0=k\\) com \\(k\\neq0\\).' : `<b>SPI</b> (\\(\\det A=0\\)): uma linha virou \\(0=0\\); há variável livre e infinitas soluções.`; },
    desafio(p) { const M = Lab.parseM(p.M); const { R } = gj(M, 3); return classifica(R, 3) === 'SPD' ? { q: 'Qual o valor de \\(z\\) na solução?', ans: R[2][3] } : { q: 'Quanto vale \\(\\det A\\)?', ans: Lab.det3(M.map(r => r.slice(0, 3))) }; }
  });

  /* LAB 3 – inversa por Gauss-Jordan */
  Lab.make({
    title: 'Matriz inversa por Gauss-Jordan: [A | I] → [I | A⁻¹]', crosshair: false, duration: 9000,
    intro: 'Escreva \\(A\\) (2×2 ou 3×3). Ao lado colocamos a identidade e escalonamos: quando a esquerda vira \\(I\\), a direita é \\(A^{-1}\\). Se aparecer uma linha nula à esquerda, \\(\\det A=0\\) e não há inversa.',
    params: [{ type: 'text', k: 'A', label: 'Matriz A (linhas separadas por ;)', value: '1,0,1;0,1,1;1,1,1' }],
    presets: [{ label: 'Ex. resolvido 2', values: { A: '1,0,1;0,1,1;1,1,1' } }, { label: 'Ex. resolvido 1 (2×2)', values: { A: '3,5;1,2' } }, { label: 'Proposto 3', values: { A: '1,2,3;0,1,4;5,6,0' } }, { label: 'Proposto 1b (sem inversa)', values: { A: '4,2;6,3' } }],
    random: () => { let A; do { A = [0, 1, 2].map(() => [Lab.rand(-2, 3), Lab.rand(-2, 3), Lab.rand(-2, 3)]); } while (Math.abs(Math.abs(Lab.det3(A)) - 1) > 0.5 && Math.abs(Math.abs(Lab.det3(A)) - 2) > 0.5); return { A: Lab.strM(A) }; },
    html(area, p, t) { const A = Lab.parseM(p.A); const n = A.length; if (!(n === 2 || n === 3) || A.some(r => r.length !== n)) { area.innerHTML = '<span class="mau">Use uma matriz 2×2 ou 3×3.</span>'; return; }
      const M = A.map((r, i) => r.concat(A.map((_, j) => i === j ? 1 : 0))); const { passos } = gj(M, n); const k = Math.min(passos.length - 1, Math.floor(t * passos.length)); const P = passos[k]; if (area._k === k + p.A) return; area._k = k + p.A;
      area.innerHTML = `<div style="font-size:1.1rem;padding:10px 0">Passo ${k} de ${passos.length - 1}: \\(${P.op}\\)<div>\\[${mtexA(P.M, n, P.lin)}\\]</div></div>`; Lab.render(area); },
    info(p) { const A = Lab.parseM(p.A); const n = A.length; if (!(n === 2 || n === 3) || A.some(r => r.length !== n)) return '—'; const d = n === 2 ? Lab.det2(A) : Lab.det3(A);
      if (Math.abs(d) < eps) return `\\(\\det A=0\\): <span class="mau">A não é invertível</span>.`;
      const { R } = gj(A.map((r, i) => r.concat(A.map((_, j) => i === j ? 1 : 0))), n); const inv = R.map(r => r.slice(n));
      return `\\(\\det A=${fr(d)}\\neq0\\) ⇒ \\(A^{-1}=${Lab.mtex(inv, fr)}\\). Confira: \\(A\\cdot A^{-1}=I\\).`; },
    desafio(p) { const A = Lab.parseM(p.A); const n = A.length; const d = n === 2 ? Lab.det2(A) : Lab.det3(A); return { q: 'Quanto vale \\(\\det(A^{-1})\\)?', ans: Math.abs(d) < eps ? 0 : 1 / d }; }
  });

  /* LAB 4 – mix de produção */
  Lab.make({
    title: 'Mix de produção: usando toda a capacidade de dois setores', height: 360,
    intro: 'Mesas (\\(x\\)) e cadeiras (\\(y\\)) usam horas de montagem e de acabamento. Usar toda a capacidade é resolver o sistema; a solução só faz sentido se \\(x\\ge0\\) e \\(y\\ge0\\).',
    params: [{ k: 'm1', label: 'montagem: h por mesa', min: 0.5, max: 6, step: 0.5, value: 3 }, { k: 'm2', label: 'montagem: h por cadeira', min: 0.5, max: 6, step: 0.5, value: 1 }, { k: 'M', label: 'montagem disponível (h)', min: 10, max: 300, step: 5, value: 90 },
      { k: 'a1', label: 'acabamento: h por mesa', min: 0.5, max: 6, step: 0.5, value: 2 }, { k: 'a2', label: 'acabamento: h por cadeira', min: 0.5, max: 6, step: 0.5, value: 1 }, { k: 'A', label: 'acabamento disponível (h)', min: 10, max: 300, step: 5, value: 70 }],
    presets: [{ label: 'Ex. resolvido 7', values: { m1: 3, m2: 1, M: 90, a1: 2, a2: 1, A: 70 } }],
    view: p => ({ xmin: 0, xmax: Math.max(p.M / p.m1, p.A / p.a1) * 1.15, ymin: 0, ymax: Math.max(p.M / p.m2, p.A / p.a2) * 1.15 }),
    draw(P, p, t) { P.axes({ xlabel: 'mesas x', ylabel: 'cadeiras y' }); const r1 = x => (p.M - p.m1 * x) / p.m2, r2 = x => (p.A - p.a1 * x) / p.a2;
      P.fn(r1, { t, color: C.azul, a: 0, b: p.M / p.m1 }); P.fn(r2, { t, color: C.laranja, a: 0, b: p.A / p.a1 });
      const D = p.m1 * p.a2 - p.a1 * p.m2; if (Math.abs(D) > eps && t >= 1) { const x = (p.M * p.a2 - p.A * p.m2) / D, y = (p.m1 * p.A - p.a1 * p.M) / D; P.pt(x, y, { color: x >= 0 && y >= 0 ? C.verde : C.vermelho, label: `(${f(x, 2)} ; ${f(y, 2)})` }); }
      P.legend([[C.azul, 'montagem esgotada'], [C.laranja, 'acabamento esgotado']]); },
    info(p) { const D = p.m1 * p.a2 - p.a1 * p.m2; if (Math.abs(D) < eps) return 'Retas paralelas: não há combinação que esgote os dois setores ao mesmo tempo (ou há infinitas).';
      const x = (p.M * p.a2 - p.A * p.m2) / D, y = (p.m1 * p.A - p.a1 * p.M) / D;
      return `\\(\\begin{cases}${tx(p.m1)}x+${tx(p.m2)}y=${tx(p.M)}\\\\${tx(p.a1)}x+${tx(p.a2)}y=${tx(p.A)}\\end{cases}\\Rightarrow x=${tx(x, 2)},\\ y=${tx(y, 2)}\\)` + (x < 0 || y < 0 ? '<br><span class="mau">Solução negativa: não é possível esgotar os dois setores.</span>' : ''); },
    desafio(p) { const D = p.m1 * p.a2 - p.a1 * p.m2; return { q: 'Quantas cadeiras devem ser produzidas?', ans: Math.abs(D) < eps ? 0 : (p.m1 * p.A - p.a1 * p.M) / D }; }
  });
})();
