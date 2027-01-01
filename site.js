{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, mouse = matchMedia('(hover: hover)').matches;
  const entre = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
  const suave = t => t * t * (3 - 2 * t);
  const poupa = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType ?? ''); // economia de dados ou sinal muito fraco: sem vídeo
  /* cada foto grande tem um corte menor para o celular: -q é quadrado, -m é a foto inteira */
  const MENOR = { q: ['concha', 'resende', 'tiririca', 'ribeira', 'prainha', 'jeribucacu', 'engenhoca', 'havaizinho', 'camboinha', 'itacarezinho', 'centro'], m: ['pag-guia', 'pag-estrada', 'pag-comida', 'tijuipe', 'farol'] };
  const foto = (f, resto = 'alt=""') => { const t = Object.keys(MENOR).find(k => MENOR[k].includes(f)), img = `<img src="midia/${f}.jpg" ${resto}>`; return t ? `<picture><source media="(max-width: 760px)" srcset="midia/${f}-${t}.jpg">${img}</picture>` : img; };

  /* o painel: números vivos, calculados em paginas.js */
  mostra();

  /* a casa */
  const casa = $('#casa'), somaT = x => x[1] + x[2], maior = Math.max(...CASA.tempos.map(somaT));
  $('.frase', casa).textContent = CASA.fala;
  $('.numeros', casa).innerHTML = CASA.numeros.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('');
  $('.trilho', casa).innerHTML = CASA.fotos.map(([f, l, p], i) => `<figure style="--p:${p}"><button type="button" data-foto="${i}" aria-label="Ampliar: ${l}"><img src="midia/${f}.jpg" alt="${l}" loading="lazy"></button><figcaption>${l}</figcaption></figure>`).join('');
  /* as fotos ficam paradas: passa quem quiser, com as setas ou com o dedo */
  const fita = $('.janelao', casa), lados = $$('.setas button', casa); $('.setas span', casa).textContent = `${CASA.fotos.length} fotos. Toquem para ampliar.`;
  const quadros = $$('figure', fita), comodos = [...new Set(CASA.fotos.map(f => f[3]))], partes = $('.partes', casa), ate = i => quadros[i].getBoundingClientRect().left - parseFloat(getComputedStyle(fita.firstChild).paddingLeft);
  partes.innerHTML = comodos.map(c => `<button type="button">${c}</button>`).join('');
  partes.addEventListener('click', e => { const k = [...partes.children].indexOf(e.target); if (k >= 0) fita.scrollBy({ left: ate(CASA.fotos.findIndex(f => f[3] === comodos[k])), behavior: 'instant' }); });
  const lupa = criaLupa(CASA.fotos, { nome: 'Fotos do chalé em tela cheia', aoFechar: i => { trava(); fita.scrollBy({ left: ate(i), behavior: 'instant' }); $('button', quadros[i]).focus({ preventScroll: true }); } });
  fita.addEventListener('click', e => { const b = e.target.closest('[data-foto]'); if (b) { lupa.abre(+b.dataset.foto); trava(); } });
  const pontas = () => { const fim = fita.scrollWidth - fita.clientWidth; lados[0].disabled = fita.scrollLeft < 8; lados[1].disabled = fita.scrollLeft > fim - 8;
    let n = quadros.findIndex((q, i) => ate(i) > -q.offsetWidth / 2); if (fita.scrollLeft > fim - 8) n = quadros.length - 1; [...partes.children].forEach((b, k) => b.toggleAttribute('aria-current', comodos[k] === CASA.fotos[n]?.[3])); };
  for (const b of lados) b.addEventListener('click', () => fita.scrollBy({ left: b.dataset.lado * fita.clientWidth * .8, behavior: calmo ? 'auto' : 'smooth' }));
  fita.addEventListener('scroll', pontas, { passive: true }); addEventListener('resize', pontas); pontas();
  $('.tempos', casa).innerHTML = CASA.tempos.map(([n, c, p, km], i) => `<div class="tempo" style="--c:${(c / maior * 100).toFixed(1)}%;--a:${(p / maior * 100).toFixed(1)}%;--espera:${(i * .06).toFixed(2)}s"><span>${n}</span><span>${p ? `${c} + ${p} a pé` : `${c} min`}<small>${numero(km)} km</small></span><i></i></div>`).join('');
  new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { $('.tempos', casa).classList.add('on'); o.disconnect(); } }, { threshold: .2 }).observe($('.tempos', casa));

  /* onde fica tudo: o mapa e a sequência das praias */
  const onde = $('#onde'), MAR = PRAIAS.filter(p => !p.rio), seta = $('.painel .seta').outerHTML, largoTela = () => innerWidth > 760;
  const mapaCasa = criaMapa($('.chapa', onde), { nomes: ['casa', 'centro', ...MAR.map(p => p.id), 'costa', 'saojose', 'tijuipe'], tempo: true, grupos: true });
  const enquadra = () => mapaCasa.vai({ ver: largoTela() ? ['concha', 'ribeira', 'tijuipe'] : ['concha', 'ribeira', 'casa', 'itacarezinho'], largo: true, folga: largoTela() ? .92 : 1.06 }, true);
  enquadra(); addEventListener('resize', enquadra);
  $('.correntes', onde).innerHTML = VIZINHAS.map(g => `<div class="corrente"><div><h3>${g.t}</h3><p>${g.x}</p></div><ol style="--n:${g.l.length}">${g.l.map((x, i) => i % 2 ? '' : `<li>${g.l[i + 1] ? `<small>${g.l[i + 1]}</small>` : ''}${PRAIAS.some(p => p.id === x) ? `<a href="#praia-${x}">${LUGAR[x]}</a>` : `<span>${LUGAR[x]}</span>`}</li>`).join('')}</ol></div>`).join('');

  /* textos que entram palavra por palavra */
  for (const el of $$('[data-palavras]')) {
    const frase = el.textContent.trim();
    el.innerHTML = `<span class="so-leitor">${frase}</span><span aria-hidden="true">${frase.split(' ').map((p, i) => `<span class="pal" style="--i:${i}"><i>${p}</i></span>`).join(' ')}</span>`;
  }
  const olhoTexto = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('entrou'); olhoTexto.unobserve(e.target); } }, { threshold: .15 });
  $$('p[data-palavras]').forEach(p => olhoTexto.observe(p));

  /* vídeos: se o arquivo não tocar direto, baixa inteiro e tenta de novo */
  const toca = v => { const p = v.play(); if (p) p.catch(() => {}); };
  const reserva = v => v.addEventListener('error', async () => {
    if (v.dataset.tentou) return; v.dataset.tentou = 1;
    try { v.src = URL.createObjectURL(await (await fetch(v.getAttribute('src'))).blob()); toca(v); } catch { /* fica a foto */ }
  });

  /* roteiro */
  $('.ida').innerHTML = `<div class="corrente"><div><h3>A ida</h3><p>Dois carros, saindo na quinta, dia 4. <a href="#estrada">Ver a estrada</a></p></div><ol>${ESTRADA.ida.map((x, i, l) => i % 2 ? '' : `<li>${l[i + 1] ? `<small>${l[i + 1]}</small>` : ''}${x}</li>`).join('')}</ol></div>`;
  $('.dias').innerHTML = DIAS.map(d => `
    <button class="dia" data-dia="${d.n}">
      <span class="foto">${foto(d.foto, 'alt="" loading="lazy"')}<video data-src="midia/${d.clipe}.mp4" muted loop playsinline preload="none" tabindex="-1"></video></span>
      <span class="pe"><span class="nome">${d.sem}, ${d.n}</span><span class="vai">Ver o dia${seta}</span></span>
      <small>${d.resumo}</small>
    </button>`).join('');
  const previa = (cartao, sim) => {
    const v = $('video', cartao);
    if (!sim || calmo || poupa) { $('.foto', cartao).classList.remove('toca'); v.pause(); return; }
    if (!v.getAttribute('src')) { reserva(v); v.src = v.dataset.src; v.addEventListener('playing', () => $('.foto', cartao).classList.add('toca')); }
    else $('.foto', cartao).classList.add('toca');
    toca(v);
  };
  const olhoCartao = new IntersectionObserver(es => es.forEach(e => previa(e.target, e.intersectionRatio > .6)), { threshold: [0, .6] });
  for (const c of $$('.dia')) {
    if (mouse) { c.addEventListener('pointerenter', () => previa(c, true)); c.addEventListener('pointerleave', () => previa(c, false)); }
    else olhoCartao.observe(c);
    c.addEventListener('click', () => abre('dia-' + c.dataset.dia, true));
  }

  /* páginas de tela cheia: um dia (#dia-7) ou estrada, comida, guia */
  const folha = $('#folha'), indice = $('#indice'), X = '<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m2 2 16 16M18 2 2 18"/></svg>';
  const nomeDoSite = document.title;
  let fundo = 0, aberta = '', aoRolar = null, direto = ''; // fundo: quantas páginas foram abertas uma depois da outra
  const voltaDe = c => c.startsWith('dia-') ? 'roteiro' : PAGINAS[c].volta ?? 'painel';
  const trava = () => {
    const p = document.body.classList.toggle('preso', folha.open || indice.open || $('#lupa').open), v = $('.janela video');
    if (p) v.pause(); else if (!calmo && v.getAttribute('src')) toca(v);
  };
  const ehPagina = c => c in PAGINAS || DIAS.some(d => 'dia-' + d.n === c);
  const htmlDia = d => {
    const i = DIAS.indexOf(d), p = DIAS[(i + 1) % DIAS.length];
    return `<div class="alto">${foto(d.foto)}${calmo || poupa ? '' : `<video src="midia/${d.clipe}.mp4" muted loop playsinline autoplay tabindex="-1"></video>`}<h2><span>${d.sem}, ${d.n} de fevereiro</span>${d.titulo}</h2></div>
      <div class="mare"><div><b>${d.baixa[0]}</b>maré baixa, ${d.baixa[1]} m</div><div><b>${d.cheia[0]}</b>maré cheia, ${d.cheia[1]} m</div><div><b>${d.sol}</b>pôr do sol</div><div><b>${d.carro}</b>de carro no dia</div></div>
      <ol>${d.passos.map(([h, t, x]) => `<li><span>${h}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>
      <p class="elos doDia">${PRAIAS.filter(p => p.dia === d.n || (d.n === 11 && p.id === 'concha')).map(p => `<a href="#praia-${p.id}">${p.nome}</a>`).join('')}<a href="#mapa">O mapa</a></p>
      <div class="notas"><span></span>${d.notas.map(([t, x]) => `<div><h3>${t}</h3><p>${x}</p></div>`).join('')}</div>
      <button class="prox" data-prox="dia-${p.n}"><span>${p.sem}, ${p.n}</span><small>${i === DIAS.length - 1 ? 'Voltar ao primeiro dia' : 'Próximo dia'}</small></button>`;
  };
  const htmlPagina = p => `<div class="alto${p.semFoto ? ' baixo' : ''}">${p.semFoto ? '' : foto(p.foto)}<h2><span>${p.sobre}</span>${p.titulo}</h2></div>${p.corpo()}<button class="prox" data-prox="${p.prox}"><span>${PAGINAS[p.prox].titulo}</span><small>Próxima página</small></button>`;
  function abre(chave, nova) {
    if (!ehPagina(chave)) return;
    const pag = PAGINAS[chave], dia = DIAS.find(d => 'dia-' + d.n === chave);
    folha.innerHTML = `<button class="x" aria-label="Fechar">${X}</button><button class="m" data-indice aria-haspopup="dialog">Menu</button>` + (pag ? htmlPagina(pag) : htmlDia(dia));
    folha.setAttribute('aria-label', pag ? pag.titulo : dia.titulo); aberta = chave; aoRolar = null;
    const v = $('.alto video', folha); if (pag) mostra(); else if (v) reserva(v);
    if (!folha.open) folha.showModal(); folha.focus({ preventScroll: true });
    folha.scrollTop = 0; trava(); if (pag?.liga) { aoRolar = pag.liga(folha) ?? null; aoRolar?.(); }
    try { if (nova) history.pushState({ fundo: ++fundo }, '', '#' + chave); } catch { /* sem histórico */ }
    document.title = `${pag ? pag.titulo : `${dia.sem}, ${dia.n}: ${dia.titulo}`} | ${nomeDoSite}`;
  }
  const fechaDia = () => { if (folha.open) folha.close(); folha.innerHTML = ''; aoRolar = null; document.title = nomeDoSite; trava(); };
  const assenta = () => { if (direto) { document.getElementById(direto)?.scrollIntoView(); direto = ''; } }; // quem chegou por um link direto sai na seção certa
  const sai = () => { const n = fundo, c = aberta; fundo = 0; fechaDia(); if (n) history.go(-n); else { try { history.replaceState(null, '', '#' + voltaDe(c)); } catch { /* */ } } assenta(); };
  folha.addEventListener('scroll', () => { const x = $('.x', folha), t = $('.alto h2', folha); if (x) x.classList.toggle('escuro', t.getBoundingClientRect().top < 62); aoRolar?.(); }, { passive: true });
  addEventListener('resize', () => aoRolar?.());
  folha.addEventListener('cancel', e => { e.preventDefault(); sai(); });
  folha.addEventListener('click', e => { if (e.target.closest('[data-indice]')) { indice.showModal(); trava(); return; } const p = e.target.closest('[data-prox]'); if (p) abre(p.dataset.prox, true); else if (e.target.closest('.x')) sai(); });
  const rota = () => { const c = location.hash.slice(1); if (c === 'contas') { location.replace('gastos.html'); return; } fundo = history.state?.fundo ?? 0; if (ehPagina(c)) abre(c); else if (folha.open) { fechaDia(); requestAnimationFrame(assenta); } };
  addEventListener('popstate', rota);

  /* menu do celular */
  const fechaMenu = () => { if (indice.open) indice.close(); trava(); };
  $('.menu').addEventListener('click', () => { indice.showModal(); trava(); });
  $('.x', indice).addEventListener('click', fechaMenu); indice.addEventListener('close', trava);

  /* navegação */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const chave = a.getAttribute('href').slice(1), alvo = document.getElementById(chave); fechaMenu();
    if (ehPagina(chave)) { e.preventDefault(); abre(chave, true); return; }
    if (!alvo) return;
    e.preventDefault(); const veio = folha.open; if (veio) { fundo = 0; fechaDia(); }
    try { history.replaceState(null, '', '#' + chave); } catch { /* */ }
    alvo.scrollIntoView({ behavior: calmo || veio ? 'auto' : 'smooth' });
    const t = alvo.querySelector('h1, h2') ?? alvo; t.tabIndex = -1; t.focus({ preventScroll: true }); // o teclado e o leitor de tela vão junto
  });

  /* as praias (08): as fotos vêm do fundo e passam pela câmera */
  const mais = $('.mais'), palco = $('div', mais), conta = $('sup span', mais);
  const soltas = MAR.map((p, i) => { const im = new Image(); im.src = `midia/${p.foto}-p.jpg`; im.alt = ''; im.className = 'solta'; im.loading = 'lazy'; palco.append(im); const a = i * 2.399 + .6; return { im, x: Math.cos(a) * (.34 + (i % 3) * .05), y: Math.sin(a) * (.3 + (i % 2) * .06), i }; });

  /* praias em tela cheia */
  const sec = $('.praias'), telaP = $('.tela', sec), N = MAR.length;
  sec.style.height = `calc(${N * (largoTela() ? 85 : 55)}vh + 15vh)`;
  telaP.insertAdjacentHTML('afterbegin', MAR.map(p => `<figure>${foto(p.foto, `alt="${p.nome}" loading="lazy"`)}</figure>`).join(''));
  telaP.insertAdjacentHTML('beforeend', MAR.map(p => `<div class="fala"><p>${p.fala}</p><div><h3>${p.nome}<span>${p.como}</span></h3><a href="#praia-${p.id}">Tudo sobre a praia${seta}</a></div></div>`).join(''));
  $('.lista', sec).innerHTML = MAR.map((p, i) => `<button data-i="${i}">${p.curto}</button>`).join('');
  const figs = $$('figure', sec), falas = $$('.fala', sec), botoes = $$('.lista button', sec);
  $('.lista', sec).addEventListener('click', e => { const b = e.target.closest('button'); if (b) scrollTo({ top: sec.offsetTop + (sec.offsetHeight - innerHeight) * (+b.dataset.i + .02) / (N - 1), behavior: 'auto' }); });

  /* tudo que depende da rolagem */
  const escuros = $$('.capa, .janela div, .viva, .praias, .noite'), jan = $('.janela'), cx = $('div', jan), topo = $('.topo'); let antes = scrollY, pedido = 0, ativa = -1;
  const rola = () => {
    pedido = 0; const y = scrollY, H = innerHeight, W = document.documentElement.clientWidth, b = parseFloat(getComputedStyle(topo).paddingLeft);
    topo.classList.toggle('some', y > 80 && y > antes); if (Math.abs(y - antes) > 3) antes = y;
    const w0 = entre(W * .165, 132, 330), h0 = w0 * .74, p = entre(y / (H * .98));
    jan.style.marginTop = -(h0 + b) + 'px'; cx.style.width = mix(w0, W - 2 * b, p) + 'px'; cx.style.height = mix(h0, H - 2 * b, p) + 'px';
    topo.classList.toggle('claro', escuros.some(s => { const c = s.getBoundingClientRect(); return c.top < 34 && c.bottom > 34; }));
    const n = $('.noite').getBoundingClientRect(); topo.classList.toggle('noturno', n.top < 34 && n.bottom > 34);
    const m = mais.getBoundingClientRect();
    if (m.top < H && m.bottom > 0) {
      const q = entre((H * .75 - m.top) / (m.height - H * .25)); conta.textContent = String(Math.min(N, Math.round(q * N * 1.5))).padStart(2, '0');
      for (const s of soltas) {
        const k = calmo ? .62 : entre((q - s.i * .055) / .6), z = mix(-1700, 760, k);
        s.im.style.opacity = entre(k * 6) * entre((1 - k) * 7); s.im.style.transform = `translate(-50%,-50%) translate3d(${s.x * W * 1.05}px,${s.y * H * 1.15}px,${z}px)`;
      }
    }
    const r = sec.getBoundingClientRect();
    if (r.top < H && r.bottom > 0) {
      const f = entre(-r.top / (r.height - H)) * (N - 1);
      figs.forEach((g, i) => { const k = i ? suave(entre((f - i + .55) / .5)) : 1; g.style.clipPath = `inset(${(1 - k) * 100}% 0 0 0)`; g.querySelector('img').style.transform = calmo ? 'none' : `translateY(${(1 - k) * 14}%) scale(${1.12 - .1 * entre(f - i + .5)})`; g.style.visibility = k > 0 && (i === N - 1 || f - i < 1.1) ? 'visible' : 'hidden'; });
      const at = entre(Math.floor(f + .3), 0, N - 1);
      if (at !== ativa) { ativa = at; falas.forEach((x, i) => { x.classList.toggle('on', i === at); x.inert = i !== at; }); botoes.forEach((x, i) => x.classList.toggle('on', i === at)); $('.conta', sec).textContent = `${String(at + 1).padStart(2, '0')}/${String(N).padStart(2, '0')}`; }
    }
  };
  const pede = () => { if (!pedido) pedido = requestAnimationFrame(rola); };
  addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede); rola();
  const vj = $('.janela video'); reserva(vj); // o vídeo da janelinha só vem depois do resto, e mais leve no celular
  if (!calmo && !poupa) { const poe = () => { vj.src = largoTela() ? 'midia/janela.mp4' : 'midia/janela-p.mp4'; if (!document.body.classList.contains('preso')) toca(vj); }; if (document.readyState === 'complete') poe(); else addEventListener('load', poe); }

  /* relógios de maré, 24 horas, meia-noite no alto */
  const hora = s => { const [h, m] = s.split(':').map(Number); return h + m / 60; };
  const pt = (h, r) => { const a = h / 24 * 2 * Math.PI; return [100 + Math.sin(a) * r, 100 - Math.cos(a) * r].map(v => v.toFixed(2)); };
  const mostrador = (h, txt, extra = '') => {
    const riscos = Array.from({ length: 24 }, (_, i) => { const a = pt(i, 78), c = pt(i, 86); return `<path d="M${a}L${c}" stroke="#5c5c5c" stroke-width="1"/>`; }).join('');
    const nums = [0, 6, 12, 18].map(n => { const [x, y] = pt(n, 67); return `<text x="${x}" y="${y}" fill="#8f8f8f" font-size="9" text-anchor="middle" dominant-baseline="central">${n}</text>`; }).join('');
    const a = pt(h, 40), c = pt(h, 90), [tx, ty] = pt(h, 27);
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${txt}"><circle cx="100" cy="100" r="100" fill="#151515"/>${riscos}${nums}${extra}<path d="M${a}L${c}" stroke="#fff" stroke-width="1.6"/><text x="${tx}" y="${ty}" fill="#fff" font-size="12" text-anchor="middle" dominant-baseline="central">${txt.match(/\d+:\d+/)?.[0] ?? ''}</text></svg>`;
  };
  const relogios = $('#mares .relogios');
  relogios.innerHTML = DIAS.map(d => {
    const b = hora(d.baixa[0]), [x1, y1] = pt(b - 1, 94), [x2, y2] = pt(b + 1, 94), c1 = hora(d.cheia[0]);
    const extra = `<path d="M${x1} ${y1}A94 94 0 0 1 ${x2} ${y2}" fill="none" stroke="#43c7d6" stroke-width="5"/>` + [c1, c1 - 12.07].map(h => { const [x, y] = pt((h + 24) % 24, 94); return `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`; }).join('');
    return `<div class="relogio"><h3>${d.sem}, ${d.n}</h3><p>Baixa às ${d.baixa[0]}, ${d.baixa[1]} m<br>Cheia às ${d.cheia[0]}, ${d.cheia[1]} m<br>Sol se põe às ${d.sol}</p>${mostrador(b, `Maré baixa às ${d.baixa[0]}`, extra)}</div>`;
  }).join('') + '<div class="relogio" id="agora"></div>';
  const agora = () => {
    const f = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bahia', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]));
    const falta = Math.round((Date.UTC(2027, 1, 7) - Date.UTC(+f.year, f.month - 1, +f.day)) / 864e5), hm = `${f.hour}:${f.minute}`;
    const saida = falta - 3, frase = saida > 1 ? `Faltam ${saida} dias<br>para a saída` : saida === 1 ? 'A saída é amanhã,<br>às 17h' : saida === 0 ? 'A saída é hoje,<br>às 17h' : falta === 2 ? 'Dia de estrada' : falta === 1 ? 'Descanso em Jequié' : falta > -5 ? `Dia ${1 - falta} de 5` : 'Já deu saudade';
    $('#agora').innerHTML = `<h3>Agora em Itacaré</h3><p>${frase}</p>${mostrador(hora(hm), `Agora são ${hm}`)}`;
  };
  agora(); setInterval(agora, 20000);

  /* abertura */
  const abertura = $('#abre'), capa = $('.capa h1');
  const comeca = () => { abertura.remove(); capa.classList.add('entrou'); };
  let viu = false; try { viu = sessionStorage.getItem('itacare-abriu'); sessionStorage.setItem('itacare-abriu', '1'); } catch { /* */ }
  if (calmo || viu || location.hash || poupa || performance.now() > 2500) comeca();
  else (async () => {
    const pilha = $('.pilha', abertura), cheia = $('.cheia', abertura), fotos = ['capa', 'tiririca', 'engenhoca', 'porsol', 'concha', 'farol', 'vila'];
    const seguro = setTimeout(comeca, 6000);
    pilha.innerHTML = fotos.map((f, i) => `<img src="midia/${f}-p.jpg" alt="" style="transform:translateZ(${-i * 9}px)">`).join('');
    const espera = Promise.all([...$$('img', pilha), $('img', cheia)].map(i => i.decode().catch(() => {})));
    const chegou = await Promise.race([espera.then(() => true), new Promise(r => setTimeout(r, 1500))]);
    if (!chegou) { clearTimeout(seguro); comeca(); return; } // sinal fraco: direto para a página
    await pilha.animate([{ transform: 'rotateX(-12deg) rotateY(-78deg) rotateZ(-10deg) scale(.55)', opacity: 0 }, { opacity: 1, offset: .12 }, { transform: 'rotateX(0) rotateY(360deg) rotateZ(0) scale(1)', opacity: 1 }], { duration: 1750, easing: 'cubic-bezier(.45,0,.15,1)', fill: 'forwards' }).finished;
    const w = pilha.offsetWidth, h = pilha.offsetHeight; cheia.style.visibility = 'visible'; pilha.style.visibility = 'hidden';
    await cheia.animate([{ width: w + 'px', height: h + 'px' }, { width: innerWidth + 'px', height: innerHeight + 'px' }], { duration: 1050, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'forwards' }).finished;
    clearTimeout(seguro); if (abertura.isConnected) comeca();
  })();

  const inicio = location.hash.slice(1);
  if (inicio === 'contas') rota();
  else if (ehPagina(inicio)) {
    if (history.state?.fundo) { fundo = history.state.fundo; abre(inicio); } // recarregou a página
    else { direto = voltaDe(inicio); try { history.replaceState(null, '', '#' + direto); } catch { /* */ } abre(inicio, true); }
  } else if (inicio) document.getElementById(inicio)?.scrollIntoView();
}
