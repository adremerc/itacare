// O mapa de Itacaré: chão em relevo, caminhos por cima e nomes soltos no mar. Serve à página inicial, ao mapa grande e a cada praia.
const LUGAR = Object.fromEntries([...PRAIAS.map(p => [p.id, p.curto]), ...Object.entries(OUTRAS), ['casa', 'A casa'], ['centro', 'Centro'], ['pituba', 'Pituba'], ['xareu', 'Ponta do Xaréu'], ['hospital', 'Hospital'], ['mercado', 'Mercado e padaria'], ['posto', 'Posto']]);
const noGoogle = (a, b) => `https://www.google.com/maps/search/?api=1&query=${a},${b}`;

function criaMapa(caixa, { nomes, tempo = false, grupos = false, clica = true, descricao = 'Mapa de Itacaré com a casa e as praias' }) {
  const T = TERRA, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, emTerra = new Set(['casa', 'centro', 'pituba', 'hospital', 'mercado', 'posto', 'tijuipe']);
  const miudos = new Set(['pituba', 'hospital', 'mercado', 'posto', 'xareu']); // só aparecem de perto
  const praia = id => PRAIAS.find(p => p.id === id), minutos = id => { const p = praia(id); return p && tempo ? `<small>${p.carro + p.pe} min</small>` : ''; };
  caixa.classList.add('geo');
  caixa.innerHTML = `<svg class="chao" role="img" aria-label="${descricao}" preserveAspectRatio="none"><image href="midia/relevo.jpg" width="${T.w}" height="${T.h}" preserveAspectRatio="none"/>
    <path class="areia" d="${T.areia}"/><path class="rua" d="${T.rua}"/><path class="trilha" d="${T.trilha}"/><path class="rua larga" d="${T.via}"/><path class="ba" d="${T.ba}"/><path class="ba miolo" d="${T.ba}"/><path class="rota"/><path class="passo"/></svg>
    <svg class="fios" aria-hidden="true"><path/><g></g></svg>
    <div class="nomes">${nomes.map(id => clica && praia(id) ? `<a href="#praia-${id}" data-id="${id}">${LUGAR[id]}${minutos(id)}</a>` : `<span data-id="${id}">${LUGAR[id]}${minutos(id)}</span>`).join('')}${grupos ? VIZINHAS.filter(g => g.l.length > 1).map((g, i) => `<em data-g="${i}">${g.t}</em>`).join('') : ''}</div>`;
  const chao = caixa.querySelector('.chao'), fios = caixa.querySelector('.fios'), fio = fios.querySelector('path'), pts = fios.querySelector('g'), rota = chao.querySelector('.rota'), passo = chao.querySelector('.passo');
  const tags = [...caixa.querySelectorAll('[data-id]')].map(el => ({ el, id: el.dataset.id, p: T.lugar[el.dataset.id], terra: emTerra.has(el.dataset.id) })), chaves = [...caixa.querySelectorAll('[data-g]')];
  pts.innerHTML = tags.map(t => `<circle class="${t.id}" r="${t.id === 'casa' ? 8 : 4.5}"/>`).join('');
  let cam = null, alvo = null, quadro = 0, em = null;
  const medir = () => { for (const t of tags) { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; } for (const c of chaves) c.h = c.offsetHeight; };
  const desenha = () => {
    const W = caixa.clientWidth, H = caixa.clientHeight; if (!W || !H) return;
    const k = W / cam.w, x0 = cam.x - cam.w / 2, y0 = cam.y - H / k / 2, na = ([x, y]) => [(x - x0) * k, (y - y0) * k];
    chao.setAttribute('viewBox', `${x0.toFixed(2)} ${y0.toFixed(2)} ${cam.w.toFixed(2)} ${(H / k).toFixed(2)}`); chao.style.setProperty('--u', (1 / k).toFixed(5)); chao.style.setProperty('--rua', Math.min(1, Math.max(0, (k - 1.3) / 1.5)).toFixed(2));
    const vis = []; let d = '';
    tags.forEach((t, i) => { const [x, y] = na(t.p), fora = x < 4 || x > W - 4 || y < 4 || y > H - 4 || (miudos.has(t.id) && (k < 2.2 || (['mercado', 'posto'].includes(t.id) && !em[0].ver.includes(t.id)))) || (!t.terra && x > W - t.w - 32), c = pts.children[i]; t.x = x; t.y = y; t.fora = fora; t.el.style.visibility = c.style.visibility = fora ? 'hidden' : 'visible'; c.setAttribute('cx', x); c.setAttribute('cy', y); if (!fora) vis.push(t); });
    const mar = vis.filter(t => !t.terra).sort((a, b) => a.y - b.y);
    if (mar.length) {
      const col = Math.min(Math.max(...mar.map(t => t.x)) + Math.min(64, W * .09), W - Math.max(...mar.map(t => t.w)) - 8), passoY = mar[0].h + (W > 760 ? 4 : 1);
      mar.forEach(t => { t.ly = t.y; });
      for (let n = 0; n < 60; n++) for (let i = 1; i < mar.length; i++) { const f = passoY - (mar[i].ly - mar[i - 1].ly); if (f > 0) { mar[i].ly += f / 2; mar[i - 1].ly -= f / 2; } }
      const topo = passoY / 2 + 8; if (mar[0].ly < topo) { mar[0].ly = topo; for (let i = 1; i < mar.length; i++) mar[i].ly = Math.max(mar[i].ly, mar[i - 1].ly + passoY); }
      const pe = H - passoY / 2 - 8, u = mar.length - 1; if (mar[u].ly > pe) { mar[u].ly = pe; for (let i = u - 1; i >= 0; i--) mar[i].ly = Math.min(mar[i].ly, mar[i + 1].ly - passoY); }
      for (const t of mar) { if (t.x > col - 7 && !em[0].ver.includes(t.id)) { t.el.style.visibility = pts.children[tags.indexOf(t)].style.visibility = 'hidden'; continue; } t.el.style.transform = `translate(${col.toFixed(1)}px,${(t.ly - t.h / 2).toFixed(1)}px)`; d += `M${t.x.toFixed(1)} ${t.y.toFixed(1)}L${(col - 16).toFixed(1)} ${t.ly.toFixed(1)}H${(col - 7).toFixed(1)}`; }
      const larg = Math.max(...mar.map(t => t.w)); chaves.forEach((c, i) => {
        const g = mar.filter(t => VIZINHAS.filter(v => v.l.length > 1)[i].l.includes(t.id)), cabe = g.length > 1 && col + larg + 230 < W; c.style.visibility = cabe ? 'visible' : 'hidden'; if (!cabe) return;
        const a = g[0].ly, b = g[g.length - 1].ly, x = col + larg + 18; d += `M${x - 7} ${a}H${x}V${b}H${x - 7}`; c.style.transform = `translate(${x + 14}px,${(a + b) / 2 - c.h / 2}px)`;
      });
    }
    for (const t of vis.filter(t => t.terra)) { const dir = t.x - t.w - 16 < 4 || (t.id === 'casa' && em[0].rota); t.el.style.transform = `translate(${(dir ? t.x + 14 : t.x - t.w - 14).toFixed(1)}px,${(t.y - t.h / 2).toFixed(1)}px)`; }
    fios.setAttribute('viewBox', `0 0 ${W} ${H}`); fio.setAttribute('d', d);
  };
  const limita = c => { const W = caixa.clientWidth, H = caixa.clientHeight, w = Math.min(c.w, T.w, T.h * W / H), h = w * H / W; return { w, x: Math.min(T.w - w / 2, Math.max(w / 2, c.x)), y: Math.min(T.h - h / 2, Math.max(h / 2, c.y)) }; };
  const anda = () => {
    quadro = 0; if (!caixa.isConnected) return; const f = calmo ? 1 : .11;
    cam.w = Math.exp(Math.log(cam.w) + (Math.log(alvo.w) - Math.log(cam.w)) * f); cam.x += (alvo.x - cam.x) * f; cam.y += (alvo.y - cam.y) * f;
    const perto = Math.abs(cam.w / alvo.w - 1) < .002 && Math.hypot(cam.x - alvo.x, cam.y - alvo.y) < cam.w * .0006; if (perto) cam = { ...alvo }; desenha(); if (!perto) quadro = requestAnimationFrame(anda);
  };
  const eu = {
    // enquadra um grupo de lugares, deixando espaço no mar para os nomes
    vai({ ver, folga = 1, rota: r, pe = [], largo = false }, seco) {
      const W = caixa.clientWidth, H = caixa.clientHeight; em = [{ ver, folga, rota: r, pe, largo }]; if (!W || !H) return;
      const ps = ver.map(i => T.lugar[i]), xs = ps.map(p => p[0]), ys = ps.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), e = Math.max(...ys);
      const direita = W > 760 ? (largo ? .46 : .4) : .48, h = Math.max((e - c) * 1.28, 34) * folga, w = Math.max((b - a) / (1 - direita - .14), h * W / (H * .94), 60);
      alvo = limita({ w, x: largo ? b - w * (.5 - direita) : (a + b) / 2 + w * (direita - .14) / 2, y: (c + e) / 2 });
      rota.setAttribute('d', r ? T.rotas[r] : ''); passo.setAttribute('d', pe.map(i => T.pe[i]).join(''));
      if (!cam || seco) { cam = { ...alvo }; medir(); desenha(); } else if (!quadro) quadro = requestAnimationFrame(anda);
    },
    mede() { if (em) { cam = null; eu.vai(em[0], true); } },
  };
  let tam = ''; new ResizeObserver(() => { const t = caixa.clientWidth + 'x' + caixa.clientHeight; if (t !== tam) { tam = t; eu.mede(); } }).observe(caixa); document.fonts?.ready.then(eu.mede);
  return eu;
}
