// Contas, estrada, comida, guia da casa, mapa e praias. Os números vêm de dados.js; aqui só se calcula e desenha.
const dinheiro = v => 'R$\u00a0' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const redondo = v => 'R$\u00a0' + Math.round(v).toLocaleString('pt-BR');
const numero = v => v.toLocaleString('pt-BR', { maximumFractionDigits: 2 });

// Faz todas as contas da viagem de uma vez. A da casa é em centavos, para fechar exata.
function calcula() {
  const c = CONTAS, e = ESTRADA, k = COMIDA, n = c.gente.length, cent = v => Math.round(v * 100);
  const pago = c.pago.reduce((s, x) => s + cent(x[2]), 0), falta = cent(c.falta[2]), total = pago + falta;
  const cota = Math.ceil(total / n), deQuemPagou = total - cota * (n - 1), ja = c.acertaram.filter(x => x !== c.quemPagou).length;
  const ida = e.ate + e.mar, tudo = ida + e.passeios, gas = km => e.carros.map(x => km / x[1] * e.litro), soma = l => l.reduce((a, b) => a + b, 0);
  const gIda = gas(ida), gTudo = gas(tudo), pedCarro = soma(e.pracas.map(x => x[2])), pedagio = pedCarro * e.carros.length;
  const vao = e.carros.map(x => x[3].length || x[2]), gasCada = gTudo.map((v, i) => v / vao[i]), pedCada = vao.map(q => pedCarro / q); // cada carro divide só entre quem vai nele
  const dia = k.modos.map((_, m) => soma(k.refeicoes.map(r => r[m + 1]))), bocas = n + c.criancas * k.crianca;
  const hotel = e.hotel.quartos * e.hotel.diaria * e.hotel.noites / n, prato = e.prato.dia * e.prato.dias * bocas / n, lazer = soma(PASSEIOS.filter(x => x[4]).map(x => x[2] * x[3]));
  const grupoDia = dia.map(x => x * bocas), grupo = grupoDia.map(x => x * k.dias), comida = grupo.map(x => x / n);
  const r = { n, total: total / 100, pago: pago / 100, falta: falta / 100, cota: cota / 100, deQuemPagou: deQuemPagou / 100, recebe: cota * (n - 1 - ja) / 100, ida, tudo, gIda, gTudo, pedagio, dia, grupoDia, grupo, comida, gAte: gas(e.ate), gMar: gas(e.mar), gLa: gas(e.passeios), gasIda: soma(gIda), vao, gasCada, pedCada, pedCarro, hotel, prato, lazer, lazerPessoa: lazer / n };
  r.porAdulto = vao.map((_, i) => comida.map(x => r.cota + gasCada[i] + pedCada[i] + r.hotel + r.prato + r.lazerPessoa + x)); // [carro][modo de comer]
  return r;
}
// Cada <b data-o="nome"> da página recebe o valor daqui, e muda na hora quando alguém troca um número.
function valores() {
  const r = calcula(), o = {
    total: dinheiro(r.total), pago: dinheiro(r.pago), falta: dinheiro(r.falta), cota: dinheiro(r.cota), ida: numero(r.ida), gasIda: redondo(r.gasIda), gasAte: redondo(r.gasIda - r.gMar[0] - r.gMar[1]), gasMar: redondo(r.gMar[0] + r.gMar[1]),
    pedIda: dinheiro(r.pedCarro), pedTudo: dinheiro(r.pedagio), hotel: redondo(r.hotel), prato: redondo(r.prato), lazer: redondo(r.lazer), lazerPessoa: redondo(r.lazerPessoa), economia: redondo(r.grupo[2] - r.grupo[0]),
    passeios: numero(ESTRADA.passeios),
  };
  ESTRADA.carros.forEach((c, i) => { o['ga' + i] = redondo(r.gAte[i]); o['gm' + i] = redondo(r.gMar[i]); o['gl' + i] = redondo(r.gLa[i]); o['gt' + i] = redondo(r.gTudo[i]); o['li' + i] = Math.round(r.tudo / c[1]) + ' litros'; o['gc' + i] = redondo(r.gasCada[i]); o['pc' + i] = dinheiro(r.pedCada[i]); });
  COMIDA.modos.forEach((_, m) => { o['dia' + m] = redondo(r.dia[m]); o['gd' + m] = redondo(r.grupoDia[m]); o['gr' + m] = redondo(r.grupo[m]); o['co' + m] = redondo(r.comida[m]); r.porAdulto.forEach((l, i) => { o[`pa${i}${m}`] = redondo(l[m]); o[`perto${i}${m}`] = redondo(Math.round(l[m] / 10) * 10); }); });
  return { o, r };
}
function mostra() {
  const { o, r } = valores(), maior = Math.max(...r.dia, 1);
  for (const x of document.querySelectorAll('[data-o]')) x.textContent = o[x.dataset.o];
  for (const x of document.querySelectorAll('[data-v^="vao."]')) if (x !== document.activeElement) { x.value = ESTRADA.carros[x.dataset.v.slice(4)][2]; x.removeAttribute('aria-invalid'); }
  for (const x of document.querySelectorAll('[data-barra]')) x.style.setProperty('--w', r.dia[+x.dataset.barra] / maior * 100 + '%');
}
document.addEventListener('input', ev => {
  const c = ev.target.closest('[data-v]'); if (!c) return;
  const v = parseFloat(c.value.replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')), [q, i, m] = c.dataset.v.split('.');
  const n = CONTAS.gente.length, ok = Number.isFinite(v) && (q === 'vao' ? Number.isInteger(v) && v <= 5 && n - v <= 5 : q === 'litro' || q === 'kml' ? v > 0 : v >= 0); // cabem cinco em cada carro
  c.setAttribute('aria-invalid', !ok); if (!ok) return;
  if (q === 'litro') ESTRADA.litro = v; else if (q === 'passeios') ESTRADA.passeios = v; else if (q === 'kml') ESTRADA.carros[i][1] = v; else if (q === 'vao') { ESTRADA.carros[i][2] = v; ESTRADA.carros[1 - i][2] = n - v; } else if (q === 'hotel' || q === 'prato') ESTRADA[q][i] = v; else COMIDA.refeicoes[i][+m + 1] = v;
  mostra();
});

document.addEventListener('change', ev => { const c = ev.target.closest('[data-passeio]'); if (c) { PASSEIOS[c.dataset.passeio][4] = c.checked; mostra(); } });

document.addEventListener('click', ev => {
  const c = ev.target.closest('[data-recibo]'); if (!c) return;
  const abre = c.getAttribute('aria-expanded') !== 'true'; c.setAttribute('aria-expanded', abre); c.parentNode.classList.toggle('aberto', abre); c.scrollLeft = 0;
});

const PAGINAS = (() => {
  const b = (k, tag = 'span') => `<${tag} data-o="${k}"></${tag}>`;
  const campo = (v, valor, nome) => `<input data-v="${v}" value="${numero(valor)}" inputmode="decimal" autocomplete="off" aria-label="${nome}">`;
  const cor = (c, x) => `<span class="${c}">${x}</span>`, menos = x => '\u2212\u00a0' + x;
  const faixa = l => `<div class="mare">${l.map(([x, y]) => `<div><b>${x}</b>${y}</div>`).join('')}</div>`;
  const parte = (t, x) => `<section class="parte"><h3>${t}</h3><div>${x}</div></section>`;
  const elo = id => `<a href="#praia-${id}">${PRAIAS.find(p => p.id === id).nome}</a>`, fora = (t, x, y) => `<a href="${noGoogle(x, y)}" target="_blank" rel="noopener">${t}</a>`;
  const porCarro = (t, f, nota = '') => `<tr><th>${t}${nota ? `<small>${nota}</small>` : ''}</th>${ESTRADA.carros.map((c, i) => `<td>${f(i, c)}</td>`).join('')}</tr>`, iguais = k => () => b(k);
  const topo = () => `<thead><tr><th></th>${ESTRADA.carros.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead>`;
  const notas = l => `<div class="notas"><span></span>${l.map(([t, x]) => `<div><h3>${t}</h3><p>${x}</p></div>`).join('')}</div>`;

  const quem = () => {
    const r = calcula(), c = CONTAS, mandou = x => c.acertaram.includes(x), ordem = [c.quemPagou, ...c.gente.filter(x => x !== c.quemPagou)];
    return `<table class="gente"><thead><tr><th>Quem</th><th>Parte</th><th>Já pagou</th><th>Agora</th></tr></thead><tbody>${ordem.map(x => x === c.quemPagou
      ? `<tr><th class="entra">${x}</th><td>${dinheiro(r.deQuemPagou)}</td><td class="entra">${dinheiro(r.pago)}</td><td>${r.recebe ? `<span class="entra">Recebe ${dinheiro(r.recebe)}</span> e ` : ''}<span class="sai">entrega ${dinheiro(r.falta)} à Val</span></td></tr>`
      : `<tr><th class="${mandou(x) ? 'entra' : 'sai'}">${x}</th><td>${dinheiro(r.cota)}</td><td class="${mandou(x) ? 'entra' : 'sai'}">${mandou(x) ? dinheiro(r.cota) : 'Nada ainda'}</td><td class="${mandou(x) ? 'entra' : 'sai'}">${mandou(x) ? 'Pago, tudo certo' : `Falta mandar ${dinheiro(r.cota)} para ${c.quemPagou}`}</td></tr>`).join('')}</tbody></table>`;
  };

  return {
    contas: {
      foto: 'pag-contas', sobre: 'Casa Jeribucaçu, 7 a 11 de fevereiro', titulo: 'As contas', prox: 'estrada',
      corpo: () => faixa([[b('total'), 'total da casa'], [cor('entra', b('pago')), `já pago por ${CONTAS.quemPagou}`], [cor('sai', b('falta')), 'falta pagar na chegada'], [b('cota'), 'para cada adulto']])
        + parte('Quem paga o quê', `<p class="grande">${CONTAS.quemPagou} pagou tudo até aqui. Cada um manda a sua parte para ${CONTAS.quemPagou}, e é desse dinheiro que saem os R$ 701 da chegada.</p>${quem()}<p class="miudo"><span class="entra">Verde</span>: pago ou a receber. <span class="sai">Vermelho</span>: saída ou quem ainda falta.</p>`)
        + parte('O dinheiro da casa', `<div class="tira paga" role="img" aria-label="80% da casa já está pago"><i style="--w:${(calcula().pago / calcula().total * 100).toFixed(1)}%"></i></div>
          <table class="extrato"><tbody>${CONTAS.pago.map(([d, t, v]) => `<tr><td>${d}</td><th>${t}</th><td class="entra">Pago por ${CONTAS.quemPagou}</td><td class="sai">${menos(dinheiro(v))}</td></tr>`).join('')}<tr><td>${CONTAS.falta[0]}</td><th>${CONTAS.falta[1]}</th><td class="sai">Falta pagar</td><td class="sai">${menos(dinheiro(CONTAS.falta[2]))}</td></tr></tbody></table>`)
        + parte('Os recibos', `<div class="recibos">${CONTAS.recibos.map(([f, w, h, t, v, d, m]) => `<figure style="--p:${(w / h).toFixed(3)}"><button type="button" data-recibo aria-expanded="false" aria-label="Ampliar o recibo: ${t}"><img src="midia/${f}.png" width="${w}" height="${h}" alt="Recibo de ${dinheiro(v)}, ${t}, com os dados pessoais cobertos"></button>
          <figcaption><b>${t}</b><span class="entra">Pago, ${dinheiro(v)}</span><span>${d}</span><span>${m}</span></figcaption></figure>`).join('')}</div>
          <p class="miudo">Toquem no recibo para ampliar. Sobrenomes, CPF, chave Pix, códigos e número do cartão estão cobertos. <span class="sai">Falta o recibo dos ${dinheiro(CONTAS.falta[2])}</span>, que a Val dá na chegada.</p>`)
        + parte('Tudo somado, por adulto', `<table class="soma saidas">${topo()}<tbody>${[
          porCarro('Casa, quatro noites', iguais('cota')), porCarro('Gasolina', i => b('gc' + i), 'A ida e os passeios de carro'), porCarro('Pedágio, só a ida', i => b('pc' + i)), porCarro('Hotel, se dormirem no caminho', iguais('hotel')), porCarro('Comida na estrada', iguais('prato'), ESTRADA.prato.dia ? '' : 'Vai de casa'),
          porCarro('Passeios marcados abaixo', iguais('lazerPessoa')), porCarro('Comida em Itacaré', iguais('co0'), `Cozinhando. Comendo fora, ${b('co2')}`)].join('')}</tbody>
          <tfoot>${porCarro('Total, cozinhando', i => b(`pa${i}0`))}${porCarro('Total, comendo fora', i => b(`pa${i}2`))}</tfoot></table><p class="miudo">A casa e o pedágio são valores conferidos. O resto é estimativa. Não entram a viagem de volta, as duas noites e a comida em Jequié, a noite de Carnaval e as compras de cada um.</p>`)
        + parte('Hotel e comida na estrada', `<p class="grande">${campo('hotel.quartos', ESTRADA.hotel.quartos, 'Quartos de hotel')} quartos a R$ ${campo('hotel.diaria', ESTRADA.hotel.diaria, 'Diária do quarto')}. Noites de hotel: ${campo('hotel.noites', ESTRADA.hotel.noites, 'Noites de hotel')}. Mais R$ ${campo('prato.dia', ESTRADA.prato.dia, 'Comida por adulto, por dia de estrada')} de comida por adulto, em ${campo('prato.dias', ESTRADA.prato.dias, 'Dias de estrada')} dias de estrada.</p><p class="miudo">As noites estão em zero porque a ida é direta até Jequié. Se dormirem no caminho, ponham 1. Se em Jequié também for hotel, somem 2. A diária é a média do Kayak em Santa Maria da Vitória, de R$ 266 em dia de semana. A comida da estrada vai de casa, por isso está em zero. Para dividir a compra do mercado, ponham o valor ali; cada criança entra como meia porção. Troquem os números sublinhados e a conta refaz na hora, só na tela de quem mudou.</p>`)
        + parte('Os passeios', `<div class="marcas">${PASSEIOS.map(([t, d, v, q, s], i) => `<label><input type="checkbox" data-passeio="${i}"${s ? ' checked' : ''}><span>${t}<small>${d}</small></span><b>${redondo(v * q)}</b></label>`).join('')}</div><p class="soma-passeio"><span>Marcados, para o grupo</span>${b('lazer')}</p><p class="miudo">Marquem o que quiserem fazer e o total refaz. Nas praias não se paga para entrar. O barco de quinta se combina direto com o barqueiro, e não achei preço publicado.</p>`)
        + notas([['As crianças', 'A casa foi dividida só entre os oito adultos.'], ['A gasolina', 'Quem abastecer guarda as notas. No fim, cada carro soma as suas e divide entre os adultos que foram nele.'], ['Os comprovantes', 'Os dois já pagos estão nesta página. Peçam à Val o recibo dos R$ 701.']]),
    },
    estrada: {
      foto: 'pag-estrada', sobre: '4 a 7 de fevereiro', titulo: 'A estrada', prox: 'comida',
      corpo: () => faixa([[numero(ESTRADA.ate) + ' km', 'de Goiânia a Jequié, direto'], ['17h de quinta', 'saída de Goiânia, no dia 4'], ['7h de domingo', `saída de Jequié, para ${ESTRADA.mar} km`], [b('gc0'), `de gasolina por adulto no Ka. Na Duster, ${b('gc1')}`]])
        + `<section class="historia"><div class="quadro"><div class="mapa"></div></div><ol>${ESTRADA.passos.map(([d, h, c, t, x]) => `<li data-cidade="${c}"><span>${d ? `<b>${d}</b>` : ''}${h}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol></section>`
        + parte('Como estão as estradas', `<p class="grande">O ponto mais delicado é a BR-349. Foram dois acidentes graves em dezembro, e não achei a confirmação de que a pista reabriu depois do dia 27.</p><ol class="estado">${ESTRADA.situacao.map(([t, r, s, x, f, u]) => `<li><span>${t}<small>${r}</small></span><div><h3>${s}</h3><p>${x}</p><p class="elos"><a href="${u}" target="_blank" rel="noopener">${f}</a></p></div></li>`).join('')}</ol>`)
        + parte('A gasolina', `<p class="grande">De Goiânia até a casa, os dois carros gastam ${b('gasIda')}: são ${b('gasAte')} até Jequié e ${b('gasMar')} de Jequié a Itacaré. Cada carro divide a sua parte só entre os adultos que vão nele.</p>
          <table class="soma gas">${topo()}<tbody>${porCarro('Adultos no carro', (i, c) => c[3].length ? c[3].join(', ') : campo('vao.' + i, c[2], 'Adultos no ' + c[0]))}${porCarro('Km por litro', (i, c) => campo('kml.' + i, c[1], 'Quilômetros por litro, ' + c[0]))}
          ${porCarro('Goiânia a Jequié', i => b('ga' + i), numero(ESTRADA.ate) + ' km')}${porCarro('Jequié a Itacaré', i => b('gm' + i), ESTRADA.mar + ' km')}${porCarro('Rodando em Itacaré', i => b('gl' + i), 'Os quatro dias')}</tbody>
          <tfoot>${porCarro('O carro', i => b('gt' + i), 'Sem a viagem de volta')}${porCarro('Cada adulto', i => b('gc' + i))}</tfoot></table>
          <p class="grande depois">Um litro a R$ ${campo('litro', ESTRADA.litro, 'Preço do litro de gasolina')} e ${campo('passeios', ESTRADA.passeios, 'Quilômetros rodados em Itacaré')} km rodados em Itacaré, por carro.</p>
          <p class="miudo">Troquem os números sublinhados e a conta refaz na hora, só na tela de quem mudou. Cabem cinco em cada carro, contando as crianças, então vão de 3 a 5 adultos em cada um. O litro parte da pesquisa da ANP de 13 a 19 de dezembro, R$ 6,58 em Goiânia e R$ 6,54 em Jequié, mais os R$ 0,07 de imposto que voltaram em 1º de janeiro. O consumo é de estrada, com o carro cheio: confirmem com quem dirige cada um.</p>`)
        + parte('O pedágio', `<p class="grande">São duas praças em todo o caminho, entre Goiânia e Brasília. Cada carro paga ${b('pedIda')} na ida.</p>
          <table class="soma pracas"><thead><tr><th>Praça</th><th>Hoje</th><th>Por passagem</th></tr></thead><tbody>${ESTRADA.pracas.map(([p, r, v, s]) => `<tr><th>${p}<small>${r}</small></th><td>${s}</td><td>${v ? dinheiro(v) : 'R$\u00a00'}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th>Um carro</th><td></td><td>${b('pedIda')}</td></tr><tr><th>Os dois carros</th><td></td><td>${b('pedTudo')}</td></tr>${ESTRADA.carros.map((c, i) => `<tr><th>Cada adulto, ${c[0]}</th><td></td><td>${b('pc' + i)}</td></tr>`).join('')}</tfoot></table>
          <p class="miudo">De Brasília a Vitória da Conquista e de Jequié a Itacaré, o mapa aberto não mostra nenhuma praça. Na BR-116, a cobrança parou em maio de 2025 e deve voltar no segundo semestre de 2027. Se voltasse antes, pelo preço antigo de R$ 6,10 em cada praça, seriam mais R$ 12,20 por carro na ida. Levem dinheiro trocado.</p>`)
        + notas(ESTRADA.notas),
      liga: historia,
    },
    comida: {
      foto: 'pag-comida', sobre: 'Por adulto, por dia', titulo: 'A comida', prox: 'guia',
      corpo: () => faixa([[b('dia0'), 'cozinhando em casa'], [b('dia1'), 'só com o almoço fora'], [b('dia2'), 'comendo fora'], [b('economia'), 'de economia para o grupo, cozinhando os quatro dias']])
        + parte('Lado a lado', COMIDA.modos.map((m, i) => `<div class="modo"><span>${m}</span><span>${b('dia' + i)} por dia</span><i data-barra="${i}"></i></div>`).join(''))
        + parte('A conta por refeição', `<table class="soma refeicao"><thead><tr><th>Por adulto, em reais</th><th>Em casa</th><th>Almoço fora</th><th>Tudo fora</th></tr></thead><tbody>${COMIDA.refeicoes.map((r, i) => `<tr><th>${r[0]}</th>${r.slice(1).map((v, m) => `<td>${campo(`refeicao.${i}.${m}`, v, `${r[0]}, ${COMIDA.modos[m].toLowerCase()}`)}</td>`).join('')}</tr>`).join('')}</tbody>
          <tfoot><tr><th>Um adulto, por dia</th>${[0, 1, 2].map(m => `<td>${b('dia' + m)}</td>`).join('')}</tr><tr><th>O grupo, por dia</th>${[0, 1, 2].map(m => `<td>${b('gd' + m)}</td>`).join('')}</tr><tr><th>O grupo, quatro dias</th>${[0, 1, 2].map(m => `<td>${b('gr' + m)}</td>`).join('')}</tr><tr><th>Cada adulto, na viagem</th>${[0, 1, 2].map(m => `<td>${b('co' + m)}</td>`).join('')}</tr></tfoot></table>
          <p class="miudo">São estimativas. Troquem qualquer preço sublinhado e a conta refaz na hora, só na tela de quem mudou. Quatro dias vão do jantar de domingo ao almoço de quinta.</p>`)
        + notas(COMIDA.notas),
    },
    guia: {
      foto: 'pag-guia', sobre: 'Marambaia, Itacaré', titulo: 'Guia da casa', prox: 'contas',
      corpo: () => faixa(CASA.numeros) + `<ol>${CASA.guia.map(([a, t, x]) => `<li><span>${a}</span><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>`
        + notas([...CASA.perguntar]),
    },
    mapa: {
      foto: 'relevo', sobre: 'Da casa até cada praia', titulo: 'O mapa', prox: 'comparar', volta: 'onde', semFoto: true,
      corpo: () => `<section class="historia percurso"><div class="quadro"><div class="chapa"></div></div><ol>${CAMINHOS.map(c => `<li><span>${c.h}</span><h3>${c.t}</h3><p>${c.x}</p>${c.praias ? `<p class="elos">${c.praias.map(elo).join('')}</p>` : ''}${c.ir ? `<p class="elos">${c.ir.map(([n, x, y]) => fora(n + ' no Google Maps', x, y)).join('')}</p>` : ''}</li>`).join('')}</ol></section>`,
      liga: percurso,
    },
    comparar: {
      foto: 'vila', sobre: 'Onze lugares, lado a lado', titulo: 'Qual praia escolher', prox: 'praia-concha', volta: 'praias',
      corpo: () => `<ol class="escolha">${ESCOLHA.map(([t, x, l]) => `<li><h3>${t}</h3><p>${x}</p><p class="elos">${l.map(elo).join('')}</p></li>`).join('')}</ol>`
        + parte('Lado a lado', `<table class="lados"><thead><tr><th>Praia</th><th>Da casa</th><th>Mar</th><th>Criança pequena</th><th>Comida</th><th>Custo</th></tr></thead><tbody>${Object.entries(COMPARA).map(([id, l]) => { const p = PRAIAS.find(x => x.id === id); return `<tr><th><a href="#praia-${id}">${p.curto}</a></th><td data-t="Da casa">${p.carro} min${p.pe ? ` + ${p.pe} a pé` : ''}</td>${['Mar', 'Criança', 'Comida', 'Custo'].map((t, i) => `<td data-t="${t}">${l[i]}</td>`).join('')}</tr>`; }).join('')}</tbody></table><p class="miudo">Custo é além da gasolina. Nas praias não se paga para entrar. Preços de estacionamento são de relatos e podem subir no Carnaval.</p>`),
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
