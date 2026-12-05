/* Navegação, sumário, modo escuro e renderização das fórmulas */
(function () {
  const main = document.getElementById('conteudo');
  if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [
    { left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false,
    ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'canvas'] });
  // sumário
  const nav = document.getElementById('sumario');
  if (nav && main) {
    const hs = main.querySelectorAll('h2[id], h3[id]'); let i = 0;
    hs.forEach(h => { if (!h.id) h.id = 'h' + (i++);
      const a = document.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent.replace(/^[0-9✓⚗]+/, '');
      a.className = h.tagName === 'H3' ? 'h3' : ''; if (h.id === 'laboratorio') a.className = 'lab'; nav.appendChild(a); });
    // laboratórios no sumário
    document.querySelectorAll('div.lab').forEach(l => { const a = document.createElement('a'); a.href = '#' + l.id; a.className = 'h3 lab';
      a.textContent = '⚗ ' + l.querySelector('h4').textContent; const ref = nav.querySelector('a.lab'); if (ref) { let r = ref; while (r.nextSibling && r.nextSibling.classList.contains('lab')) r = r.nextSibling; r.after(a); } });
    const links = [...nav.querySelectorAll('a')];
    const alvo = links.map(a => document.querySelector(a.getAttribute('href')));
    const spy = () => { let k = 0; alvo.forEach((el, j) => { if (el && el.getBoundingClientRect().top < 140) k = j; });
      links.forEach((a, j) => a.classList.toggle('ativo', j === k));
      const d = document.documentElement; document.getElementById('barra').style.width = (100 * d.scrollTop / (d.scrollHeight - d.clientHeight)) + '%'; };
    window.addEventListener('scroll', spy, { passive: true }); spy();
  }
  const b = document.getElementById('modo');
  if (b) b.onclick = () => { const on = document.documentElement.classList.toggle('escuro'); try { localStorage.setItem('mat1-escuro', on ? '1' : '0'); } catch (e) {} };
})();
