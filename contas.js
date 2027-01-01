// As contas da viagem, usadas pela página principal e pela dos gastos. Os números vêm de dados.js.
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
  for (const x of document.querySelectorAll('.saidas td [data-o]')) x.parentNode.classList.toggle('zero', x.textContent === 'R$\u00a00'); // zero não é saída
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

// Pedaços de página usados nas folhas e nos gastos.
const Pecas = (() => {
  const b = (k, tag = 'span') => `<${tag} data-o="${k}"></${tag}>`;
  const campo = (v, valor, nome) => `<input data-v="${v}" value="${numero(valor)}" inputmode="decimal" autocomplete="off" aria-label="${nome}">`;
  const cor = (c, x) => `<span class="${c}">${x}</span>`, menos = x => '\u2212\u00a0' + x;
  const faixa = l => `<div class="mare">${l.map(([x, y]) => `<div><b>${x}</b>${y}</div>`).join('')}</div>`;
  const parte = (t, x, n = 'h3') => `<section class="parte"><${n}>${t}</${n}><div>${x}</div></section>`;
  const porCarro = (t, f, nota = '') => `<tr><th>${t}${nota ? `<small>${nota}</small>` : ''}</th>${ESTRADA.carros.map((c, i) => `<td>${f(i, c)}</td>`).join('')}</tr>`, iguais = k => () => b(k);
  const topo = () => `<thead><tr><th><span class="so-leitor">Item</span></th>${ESTRADA.carros.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead>`;
  const notas = l => `<div class="notas"><span></span>${l.map(([t, x]) => `<div><h3>${t}</h3><p>${x}</p></div>`).join('')}</div>`;
  return { b, campo, cor, menos, faixa, parte, porCarro, iguais, topo, notas };
})();
