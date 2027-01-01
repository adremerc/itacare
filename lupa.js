// Fotos em tela cheia. Passar: setas, dedo ou teclado. Zoom: botões, pinça, toque duplo, clique ou roda do mouse. Com zoom, arrastar anda pela foto.
function criaLupa(fotos, { nome, aoFechar }) {
  const MAX = 4, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, entre = (v, a, b) => Math.min(b, Math.max(a, v));
  const risco = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  const caixa = document.createElement('dialog'); caixa.id = 'lupa'; caixa.setAttribute('aria-label', nome);
  caixa.innerHTML = `<div class="palco"><img alt="" draggable="false"></div><p aria-live="polite"></p>
    <button type="button" class="fecha" aria-label="Fechar as fotos">${risco('M5 5l14 14M19 5 5 19')}</button>
    <button type="button" class="antes" aria-label="Foto anterior">${risco('M14.5 5.5 8 12l6.5 6.5')}</button><button type="button" class="depois" aria-label="Próxima foto">${risco('M9.5 5.5 16 12l-6.5 6.5')}</button>
    <button type="button" class="menos" aria-label="Diminuir o zoom">${risco('M6 12h12')}</button><button type="button" class="mais-zoom" aria-label="Aumentar o zoom">${risco('M6 12h12M12 6v12')}</button>`;
  document.body.append(caixa);
  const um = s => caixa.querySelector(s), palco = um('.palco'), img = um('img'), menos = um('.menos'), mais = um('.mais-zoom');
  let i = 0, z = 1, x = 0, y = 0, ini = null, moveu = false, pinca = false, noVazio = false, ultimo = 0, altura = 0; const dedos = new Map();

  const poe = anima => {
    const mx = Math.max(0, (img.offsetWidth * z - palco.clientWidth) / 2), my = Math.max(0, (img.offsetHeight * z - palco.clientHeight) / 2);
    x = entre(x, -mx, mx); y = entre(y, -my, my);
    img.style.transition = anima && !calmo ? 'transform .28s cubic-bezier(.2, .7, .2, 1)' : 'none'; img.style.transform = `translate(${x}px, ${y}px) scale(${z})`;
    caixa.classList.toggle('perto', z > 1.01); menos.disabled = z <= 1.01; mais.disabled = z >= MAX - .01;
  };
  // px e py são o ponto que fica parado, contado a partir do meio do palco
  const zoom = (novo, px = 0, py = 0, anima = false) => { novo = entre(novo, 1, MAX); const k = novo / z; x = px - (px - x) * k; y = py - (py - y) * k; z = novo; poe(anima); };
  const foto = n => {
    i = (n + fotos.length) % fotos.length; const [f, l] = fotos[i]; z = 1; x = y = 0;
    img.src = `midia/${f}-g.jpg`; img.alt = l; um('p').textContent = `${l}, ${i + 1} de ${fotos.length}`; poe();
    if (!calmo) img.animate([{ opacity: 0 }, { opacity: 1 }], 200);
    for (const k of [1, fotos.length - 1]) new Image().src = `midia/${fotos[(i + k) % fotos.length][0]}-g.jpg`;
  };

  const rel = e => { const r = palco.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
  const vao = p => Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1, meio = p => [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
  const marca = () => { const p = [...dedos.values()]; ini = { p: p[0], x, y, z, ...(p.length > 1 && { vao: vao(p), meio: meio(p) }) }; };
  palco.addEventListener('pointerdown', e => {
    if (e.button) return;
    if (!dedos.size) { moveu = pinca = false; noVazio = e.target === palco; }
    palco.setPointerCapture(e.pointerId); dedos.set(e.pointerId, rel(e)); if (dedos.size > 1) pinca = moveu = true; marca();
  });
  palco.addEventListener('pointermove', e => {
    if (!dedos.has(e.pointerId)) return;
    dedos.set(e.pointerId, rel(e)); const p = [...dedos.values()];
    if (p.length > 1) { const k = entre(ini.z * vao(p) / ini.vao, 1, MAX) / ini.z, c = meio(p); z = ini.z * k; x = c[0] - (ini.meio[0] - ini.x) * k; y = c[1] - (ini.meio[1] - ini.y) * k; poe(); return; }
    const dx = p[0][0] - ini.p[0], dy = p[0][1] - ini.p[1]; if (Math.hypot(dx, dy) > 6) moveu = true;
    if (!moveu) return;
    if (z > 1.01) { x = ini.x + dx; y = ini.y + dy; poe(); } else if (!pinca) { img.style.transition = 'none'; img.style.transform = `translateX(${dx}px)`; }
  });
  const solta = e => {
    if (!dedos.has(e.pointerId)) return;
    const p = rel(e), dx = p[0] - ini.p[0]; dedos.delete(e.pointerId);
    if (dedos.size) { marca(); return; }
    if (e.type === 'pointercancel') { poe(true); return; }
    if (moveu) { if (z <= 1.01 && !pinca && Math.abs(dx) > 50) foto(i + (dx < 0 ? 1 : -1)); else poe(true); return; }
    const mouse = e.pointerType === 'mouse', agora = performance.now();
    if (mouse && noVazio && z <= 1.01) { caixa.close(); return; }
    if (mouse || agora - ultimo < 320) { ultimo = 0; if (z > 1.01) zoom(1, 0, 0, true); else zoom(2.4, p[0], p[1], true); } else ultimo = agora;
  };
  palco.addEventListener('pointerup', solta); palco.addEventListener('pointercancel', solta);
  palco.addEventListener('wheel', e => { e.preventDefault(); zoom(z * Math.exp(-e.deltaY * .0022), ...rel(e)); }, { passive: false });

  um('.fecha').addEventListener('click', () => caixa.close());
  um('.antes').addEventListener('click', () => foto(i - 1)); um('.depois').addEventListener('click', () => foto(i + 1));
  menos.addEventListener('click', () => zoom(z / 1.6, 0, 0, true)); mais.addEventListener('click', () => zoom(z * 1.6, 0, 0, true));
  caixa.addEventListener('keydown', e => {
    const faz = { ArrowLeft: () => foto(i - 1), ArrowRight: () => foto(i + 1), '+': () => zoom(z * 1.6, 0, 0, true), '=': () => zoom(z * 1.6, 0, 0, true), '-': () => zoom(z / 1.6, 0, 0, true) }[e.key];
    if (faz) { e.preventDefault(); faz(); }
  });
  caixa.addEventListener('close', () => { dedos.clear(); aoFechar(i); scrollTo({ top: altura, behavior: 'instant' }); });
  img.addEventListener('load', () => poe()); addEventListener('resize', () => { if (caixa.open) poe(); });
  return { abre(n) { altura = scrollY; caixa.showModal(); foto(n); } };
}
