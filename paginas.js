// Contas, estrada, comida, guia da casa, mapa e praias. Os números vêm de dados.js e as contas de contas.js; aqui só se desenha.

const PAGINAS = (() => {
  const { b, campo, cor, faixa, parte, porCarro, iguais, topo, notas } = Pecas;
  const elo = id => `<a href="#praia-${id}">${PRAIAS.find(p => p.id === id).nome}</a>`, fora = (t, x, y) => `<a href="${noGoogle(x, y)}" target="_blank" rel="noopener">${t}</a>`;

  return {
    estrada: {
      foto: 'pag-estrada', sobre: '4 a 7 de fevereiro', titulo: 'A estrada', prox: 'levar', volta: 'roteiro',
      corpo: () => faixa([[numero(ESTRADA.ate) + ' km', 'de Goiânia a Jequié, direto'], ['17h de quinta', 'saída de Goiânia, no dia 4'], ['7h de domingo', `saída de Jequié, para ${ESTRADA.mar} km`], [b('gc0'), `de gasolina por adulto no Ka. Na Duster, ${b('gc1')}`]])
        + `<div class="rota"><p class="elos"><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=Jequi%C3%A9%2C+BA&waypoints=Santa+Maria+da+Vit%C3%B3ria%2C+BA%7CBom+Jesus+da+Lapa%2C+BA%7CVit%C3%B3ria+da+Conquista%2C+BA&travelmode=driving">Rota até Jequié, no Google Maps</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=Itacar%C3%A9%2C+BA&waypoints=Ilh%C3%A9us%2C+BA&travelmode=driving">De Jequié a Itacaré, por Ilhéus</a></p><p class="miudo">A rota parte de onde o celular estiver. Abram a segunda já em Jequié.</p></div>`
        + `<section class="historia"><div class="quadro"><div class="mapa"></div></div><ol>${ESTRADA.passos.map(([d, h, c, t, x]) => `<li data-cidade="${c}"><span>${d ? `<b>${d}</b>` : ''}${h}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></section>`
        + parte('Como estão as estradas', `<p class="grande">O trecho que pede mais cuidado é a BR-349, na Bahia. Foram dois acidentes graves em dezembro. Confirmem com a PRF, no 191, se a pista está livre.</p><ol class="estado">${ESTRADA.situacao.map(([t, r, s, x, f, u]) => `<li><span>${t}<small>${r}</small></span><div><h3>${s}</h3><p>${x}</p><p class="elos"><a href="${u}" target="_blank" rel="noopener">${f}</a></p></div></li>`).join('')}</ol>`)
        + parte('A gasolina', `<p class="grande">De Goiânia até a casa, os dois carros gastam ${b('gasIda')}: são ${b('gasAte')} até Jequié e ${b('gasMar')} de Jequié a Itacaré. Cada carro divide a sua parte só entre os adultos que vão nele.</p>
          <table class="soma gas">${topo()}<tbody>${porCarro('Adultos no carro', (i, c) => c[3].length ? c[3].join(', ') : campo('vao.' + i, c[2], 'Adultos no ' + c[0]))}${porCarro('Km por litro', (i, c) => campo('kml.' + i, c[1], 'Quilômetros por litro, ' + c[0]))}
          ${porCarro('Goiânia a Jequié', i => b('ga' + i), numero(ESTRADA.ate) + ' km')}${porCarro('Jequié a Itacaré', i => b('gm' + i), ESTRADA.mar + ' km')}${porCarro('Rodando em Itacaré', i => b('gl' + i), 'Os quatro dias')}</tbody>
          <tfoot>${porCarro('O carro', i => b('gt' + i), 'Sem a viagem de volta')}${porCarro('Cada adulto', i => b('gc' + i))}</tfoot></table>
          <p class="grande depois">Um litro a R$ ${campo('litro', ESTRADA.litro, 'Preço do litro de gasolina')} e ${campo('passeios', ESTRADA.passeios, 'Quilômetros rodados em Itacaré')} km rodados em Itacaré, por carro.</p>
          <p class="miudo">Troquem os números sublinhados e a conta se refaz na hora, só na tela de quem mudou. Cabem cinco em cada carro, contando as crianças, então vão de 3 a 5 adultos em cada um. O litro parte da pesquisa da ANP de 13 a 19 de dezembro, R$ 6,58 em Goiânia e R$ 6,54 em Jequié, mais os R$ 0,07 de imposto que voltaram em 1º de janeiro. O consumo é de estrada, com o carro cheio: confirmem com quem dirige cada um.</p>`)
        + parte('O pedágio', `<p class="grande">O caminho tem quatro praças, mas só duas estão cobrando, entre Goiânia e Brasília. Cada carro paga ${b('pedIda')} na ida.</p>
          <table class="soma pracas"><thead><tr><th>Praça</th><th>Hoje</th><th>Por passagem</th></tr></thead><tbody>${ESTRADA.pracas.map(([p, r, v, s]) => `<tr><th>${p}<small>${r}</small></th><td>${s}</td><td>${v ? dinheiro(v) : 'R$\u00a00'}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th>Um carro</th><td></td><td>${b('pedIda')}</td></tr><tr><th>Os dois carros</th><td></td><td>${b('pedTudo')}</td></tr>${ESTRADA.carros.map((c, i) => `<tr><th>Cada adulto, ${c[0]}</th><td></td><td>${b('pc' + i)}</td></tr>`).join('')}</tfoot></table>
          <p class="miudo">De Brasília a Vitória da Conquista e de Jequié a Itacaré, não há pedágio no mapa. Na BR-116, a cobrança parou em maio de 2025 e deve voltar no segundo semestre de 2027. Se voltasse antes, pelo preço antigo de R$ 6,10 em cada praça, seriam mais R$ 12,20 por carro na ida. Levem dinheiro trocado.</p>`)
        + notas(ESTRADA.notas),
      liga: historia,
    },
    comida: {
      foto: 'pag-comida', sobre: 'Por adulto, por dia', titulo: 'A comida', prox: 'mapa',
      corpo: () => faixa([[b('dia0'), 'cozinhando em casa'], [b('dia1'), 'só com o almoço fora'], [b('dia2'), 'comendo fora'], [b('economia'), 'de economia para o grupo, cozinhando os quatro dias']])
        + parte('Lado a lado', COMIDA.modos.map((m, i) => `<div class="modo"><span>${m}</span><span>${b('dia' + i)} por dia</span><i data-barra="${i}"></i></div>`).join(''))
        + parte('A conta por refeição', `<table class="soma refeicao"><thead><tr><th>Por adulto, em reais</th><th>Em casa</th><th>Almoço fora</th><th>Tudo fora</th></tr></thead><tbody>${COMIDA.refeicoes.map((r, i) => `<tr><th>${r[0]}</th>${r.slice(1).map((v, m) => `<td>${campo(`refeicao.${i}.${m}`, v, `${r[0]}, ${COMIDA.modos[m].toLowerCase()}`)}</td>`).join('')}</tr>`).join('')}</tbody>
          <tfoot><tr><th>Um adulto, por dia</th>${[0, 1, 2].map(m => `<td>${b('dia' + m)}</td>`).join('')}</tr><tr><th>O grupo, por dia</th>${[0, 1, 2].map(m => `<td>${b('gd' + m)}</td>`).join('')}</tr><tr><th>O grupo, quatro dias</th>${[0, 1, 2].map(m => `<td>${b('gr' + m)}</td>`).join('')}</tr><tr><th>Cada adulto, na viagem</th>${[0, 1, 2].map(m => `<td>${b('co' + m)}</td>`).join('')}</tr></tfoot></table>
          <p class="miudo">São estimativas. Troquem qualquer preço sublinhado e a conta se refaz na hora, só na tela de quem mudou. Quatro dias vão do jantar de domingo ao almoço de quinta.</p>`)
        + notas(COMIDA.notas),
    },
    guia: {
      foto: 'pag-guia', sobre: 'Marambaia, Itacaré', titulo: 'Guia da casa', prox: 'comida', volta: 'casa',
      corpo: () => faixa(CASA.numeros) + `<ol>${CASA.guia.map(([a, t, x]) => `<li><span>${a}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>`
        + notas([...CASA.perguntar]),
    },
    levar: {
      foto: 'porsol', sobre: 'Para conferir ao fazer a mala', titulo: 'O que levar', prox: 'guia', volta: 'antes',
      corpo: () => `<ol>${LEVAR.map(([a, t, x]) => `<li><span>${a}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol><div class="folga"></div>`,
    },
    mapa: {
      foto: 'relevo', sobre: 'Da casa até cada praia', titulo: 'O mapa', prox: 'comparar', volta: 'onde', semFoto: true,
      corpo: () => `<section class="historia percurso"><div class="quadro"><div class="chapa"></div></div><ol>${CAMINHOS.map(c => `<li><span>${c.h}</span><h3>${c.t}</h3><p>${c.x}</p>${c.praias ? `<p class="elos">${c.praias.map(elo).join('')}</p>` : ''}${c.ir ? `<p class="elos">${c.ir.map(([n, x, y]) => fora(n + ' no Google Maps', x, y)).join('')}</p>` : ''}</li>`).join('')}</ol></section>`,
      liga: percurso,
    },
    comparar: {
      foto: 'farol', sobre: 'Onze lugares, lado a lado', titulo: 'Qual praia escolher', prox: 'praia-concha', volta: 'praias',
      corpo: () => `<ol class="escolha">${ESCOLHA.map(([t, x, l]) => `<li><h3>${t}</h3><p>${x}</p><p class="elos">${l.map(elo).join('')}</p></li>`).join('')}</ol>`
        + parte('Lado a lado', `<table class="lados"><thead><tr><th>Praia</th><th>Da casa</th><th>Mar</th><th>Criança pequena</th><th>Comida</th><th>Custo</th></tr></thead><tbody>${Object.entries(COMPARA).map(([id, l]) => { const p = PRAIAS.find(x => x.id === id); return `<tr><th><a href="#praia-${id}">${p.curto}</a></th><td data-t="Da casa">${p.carro} min${p.pe ? ` + ${p.pe} a pé` : ''}</td>${['Mar', 'Criança', 'Comida', 'Custo'].map((t, i) => `<td data-t="${t}">${l[i]}</td>`).join('')}</tr>`; }).join('')}</tbody></table><p class="miudo">O custo não inclui a gasolina. Nas praias não se paga para entrar. Preços de estacionamento são aproximados e podem subir no Carnaval.</p>`),
    },
    ...Object.fromEntries(PRAIAS.map((p, i) => ['praia-' + p.id, {
      foto: p.foto, sobre: `Da casa, ${p.carro} minutos de carro${p.pe ? ` e ${p.pe} a pé` : ''}`, titulo: p.nome, prox: i < PRAIAS.length - 1 ? 'praia-' + PRAIAS[i + 1].id : 'comparar', volta: p.rio ? 'onde' : 'praias',
      corpo: () => `<div class="mare fatos">${p.fatos.map(([x, y]) => `<div><b>${x}</b>${y}</div>`).join('')}</div>` + `<p class="grande abre">${p.abre}</p><ol class="ficha">${p.itens.map(([a, t, x]) => `<li><span>${a}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>`
        + `<section class="onde"><div><h3>Onde fica</h3><p>${p.lado.length ? 'Uma do lado da outra:' : 'É a mais isolada: não tem praia vizinha por caminho fácil.'}</p>${p.lado.map(([id, x]) => `<p class="vizinha"><a href="#praia-${id}">${LUGAR[id]}</a>${x}</p>`).join('')}<p class="elos">${fora(p.pe && !p.rio ? 'Onde parar, no Google Maps' : 'Abrir no Google Maps', ...p.parar)}<a href="#mapa">Ver o mapa todo</a><a href="#dia-${p.dia}">${p.id === 'jeribucacu' ? 'A troca, na ' : 'No roteiro, '}${DIAS.find(d => d.n === p.dia).sem.toLowerCase()}</a></p></div><div class="chapa"></div></section>`,
      liga: folha => {
        const pe = { resende: ['pituba-resende'], prainha: ['ribeira-prainha'], jeribucacu: ['p_jeri-jeribucacu'], engenhoca: ['p_enge-engenhoca'], havaizinho: ['p_enge-havaizinho'], camboinha: ['p_enge-havaizinho', 'havaizinho-camboinha'], itacarezinho: ['p_itac-itacarezinho'], tijuipe: ['p_tiju-tijuipe'] }[p.id], rota = { resende: 'centro', prainha: 'ribeira', havaizinho: 'engenhoca', camboinha: 'engenhoca' }[p.id] ?? p.id;
        criaMapa(folha.querySelector('.chapa'), { nomes: [...new Set(['casa', p.id, ...p.lado.map(x => x[0])])], descricao: `Caminho da casa até ${p.nome}` }).vai({ ver: ['casa', p.id], rota, pe });
      },
    }])),
  };
})();

// O mapa de Itacaré: a câmera vai de um grupo de praias a outro conforme a pessoa rola.
function percurso(folha) {
  const passos = [...folha.querySelectorAll('.percurso li')], caixa = folha.querySelector('.chapa'), m = criaMapa(caixa, { nomes: Object.keys(LUGAR) }); let at = -1;
  return () => {
    const alvo = innerWidth > 760 ? folha.clientHeight * .46 : caixa.clientHeight + (folha.clientHeight - caixa.clientHeight) * .36;
    const k = passos.reduce((n, p, i) => p.getBoundingClientRect().top - 40 < alvo ? i : n, 0); if (k === at) return;
    at = k; passos.forEach((p, i) => p.classList.toggle('agora', i === k)); m.vai(CAMINHOS[k]);
  };
}

// O mapa da estrada: o carro anda e a câmera acompanha conforme a pessoa rola os passos.
function historia(folha) {
  const caixa = folha.querySelector('.mapa'), passos = [...folha.querySelectorAll('.historia li')], M = MAPA;
  const lado = { 'Goiânia': ['start', 12, 18], 'Brasília': ['end', -12, -8], 'Posse': ['end', -12, -4], 'Correntina': ['end', -6, -14], 'Santa Maria da Vitória': ['middle', 10, 26], 'Bom Jesus da Lapa': ['start', 6, -12], 'Caetité': ['end', -10, 16], 'Brumado': ['middle', 4, -14], 'Vitória da Conquista': ['middle', 0, 26], 'Jequié': ['middle', -4, -14], 'Ilhéus': ['start', 12, 12], 'Itacaré': ['start', 12, -4] };
  const estados = [['GOIÁS', 90, 300], ['BAHIA', 800, 70], ['MINAS GERAIS', 560, 430]];
  caixa.innerHTML = `<svg role="img" aria-label="Mapa do caminho: Goiânia, Brasília, Posse, Santa Maria da Vitória, Bom Jesus da Lapa, Brumado, Vitória da Conquista, Jequié, Ilhéus e Itacaré">
    ${M.estados.map(d => `<path class="uf" d="${d}"/>`).join('')}${estados.map(([n, x, y]) => `<text class="sigla" x="${x}" y="${y}">${n}</text>`).join('')}
    <path class="atalho" d="${M.atalho}"/><path class="via" d="${M.ida}${M.mar.replace('M', 'L')}"/><path class="feito" d="${M.ida}${M.mar.replace('M', 'L')}"/>
    ${Object.entries(M.cidades).filter(([n]) => lado[n]).map(([n, [x, y]]) => `<g class="cidade" transform="translate(${x} ${y})"><circle/><g><text text-anchor="${lado[n][0]}" x="${lado[n][1]}" y="${lado[n][2]}">${n}</text></g></g>`).join('')}
    <circle class="carro"/></svg>`;
  const svg = caixa.firstChild, via = svg.querySelector('.feito'), carro = svg.querySelector('.carro'), total = via.getTotalLength();
  const amostra = Array.from({ length: 500 }, (_, i) => via.getPointAtLength(total * i / 499));
  const fracao = Object.fromEntries(Object.entries(M.cidades).map(([n, [x, y]]) => { let m = 1e9, k = 0; amostra.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < m) { m = d; k = i; } }); return [n, k / 499]; }));
  fracao['Goiânia'] = 0; fracao['Itacaré'] = 1;
  const marcas = [...svg.querySelectorAll('.cidade')].map(g => [g, fracao[g.textContent]]); via.style.strokeDasharray = total;
  return () => {
    if (!svg.isConnected) return;
    const W = caixa.clientWidth, H = caixa.clientHeight, deitado = innerWidth > 760, alvo = deitado ? folha.clientHeight * .46 : H + (folha.clientHeight - H) * .3;
    const ys = passos.map(p => { const r = p.getBoundingClientRect(); return r.top + Math.min(r.height / 2, 80); }), fs = passos.map(p => fracao[p.dataset.cidade]);
    let i = ys.findIndex(y => y > alvo); if (i < 0) i = ys.length;
    const f = i === 0 ? 0 : i === ys.length ? 1 : fs[i - 1] + (fs[i] - fs[i - 1]) * Math.min(1, Math.max(0, (alvo - ys[i - 1]) / (ys[i] - ys[i - 1])));
    const p = via.getPointAtLength(total * f), w = deitado ? 560 : 400, h = w * H / W, u = w / W;
    svg.setAttribute('viewBox', `${(p.x - w / 2).toFixed(1)} ${(p.y - h / 2).toFixed(1)} ${w} ${h.toFixed(1)}`); svg.style.setProperty('--u', u.toFixed(4));
    via.style.strokeDashoffset = total * (1 - f); carro.setAttribute('cx', p.x); carro.setAttribute('cy', p.y);
    for (const [g, k] of marcas) g.classList.toggle('passou', k <= f + .004);
    const perto = ys.reduce((m, y, j) => Math.abs(y - alvo) < Math.abs(ys[m] - alvo) ? j : m, 0); passos.forEach((x, j) => x.classList.toggle('agora', j === perto));
  };
}
