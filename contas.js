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
