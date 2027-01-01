// A página dos gastos, com as contas da casa e os recibos. Quem abre o site anota o que pagou, a lista fica na planilha da família e o acerto se refaz sozinho.
// Não pede senha nem código (escolha da família). Sem internet, o gasto espera no celular e vai depois.
const Gastos = (() => {
  const CHAVE = 'itacare-gastos', gente = CONTAS.gente, todos = gente.length, carros = ESTRADA.carros, OUTRA = GASTOS.tipos.at(-1);
  const posto = carros.map(c => GASTOS.tipos.find(t => t.startsWith('Gasolina') && t.endsWith(c[0]))); // o tipo de gasto que é a gasolina de cada carro
  const e = { quem: '', lista: [], fila: [], visto: 0 };
  let aviso = '', confirma = '', tipo = 'gasto', antes = '', indo = false, semSinal = false, deNovo = false, anexo = null, lendo = 0, paraQual = '';
  const vistas = new Map(); // comprovantes já abertos nesta visita
  try { Object.assign(e, JSON.parse(localStorage.getItem(CHAVE)) ?? {}); } catch { /* sem memória no navegador */ }
  const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(e)); return true; } catch { return false; } };
  const limpa = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), reais = c => dinheiro(c / 100), soma = l => l.reduce((a, b) => a + b, 0);
  const novoId = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2, 12);

  /* ---- as contas, sempre em centavos ---- */
  function reparte(valor, entre) { // divide sem perder centavo: a sobra vai de um em um para os primeiros da lista
    const base = Math.floor(valor / entre.length), sobra = valor - base * entre.length, r = {};
    gente.filter(x => entre.includes(x)).forEach((x, i) => { r[x] = base + (i < sobra ? 1 : 0); }); return r;
  }
  function acerto(lista) {
    const pagou = Object.fromEntries(gente.map(x => [x, 0])), parte = { ...pagou }, saldo = { ...pagou }, enviou = { ...pagou }, recebeu = { ...pagou }, casa = calcula(), dona = CONTAS.quemPagou;
    for (const x of gente) saldo[x] -= Math.round((x === dona ? casa.deQuemPagou : casa.cota) * 100);
    saldo[dona] += Math.round(casa.total * 100); // a casa toda entra como paga por quem reservou, já com o que se entrega na chegada
    for (const x of CONTAS.acertaram) if (x !== dona) { const c = Math.round(casa.cota * 100); saldo[x] += c; saldo[dona] -= c; enviou[x] += c; recebeu[dona] += c; }
    let grupo = 0;
    for (const g of lista) {
      const r = reparte(g.valor, g.entre); saldo[g.quem] += g.valor;
      for (const x in r) { saldo[x] -= r[x]; if (g.tipo === 'gasto') parte[x] += r[x]; else { enviou[g.quem] += r[x]; recebeu[x] += r[x]; } }
      if (g.tipo === 'gasto') { pagou[g.quem] += g.valor; grupo += g.valor; }
    }
    // quem deve mais manda para quem tem mais a receber, até zerar: no máximo sete envios entre oito pessoas
    const s = { ...saldo }, envios = [];
    for (let i = 0; i < todos * 2; i++) {
      const [de] = gente.filter(x => s[x] < 0).sort((a, b) => s[a] - s[b]), [para] = gente.filter(x => s[x] > 0).sort((a, b) => s[b] - s[a]);
      if (!de || !para) break;
      const v = Math.min(-s[de], s[para]); envios.push({ de, para, valor: v }); s[de] += v; s[para] -= v;
    }
    return { pagou, parte, saldo, enviou, recebeu, grupo, envios };
  }
  const centavos = t => { const s = t.trim().replace(/^r\$\s*/i, ''); return /^\d{1,3}(\.\d{3})*(,\d{1,2})?$|^\d+([.,]\d{1,2})?$/.test(s) ? Math.round(parseFloat(s.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) * 100) : 0; };
  const classe = g => GASTOS.tipos.find(t => g.que === t || g.que.startsWith(t + ':')) ?? OUTRA;
  // o que já está na planilha, mais o que ainda espera internet neste celular
  function agora() {
    const fora = new Set(e.fila.filter(x => x.acao === 'apaga').map(x => x.id)), tem = new Set(e.lista.map(x => x.id)), indoFoto = new Set(e.fila.filter(x => x.acao === 'foto').map(x => x.id));
    return [...e.fila.filter(x => x.acao === 'grava' && !tem.has(x.gasto.id)).map(x => ({ ...x.gasto, espera: true })).reverse(), ...e.lista].filter(x => !fora.has(x.id)).map(x => indoFoto.has(x.id) ? { ...x, subindo: true } : x);
  }

  /* ---- a conversa com a planilha ---- */
  const ligada = () => !!GASTOS.endereco;
  async function pede(pedido) {
    const r = await fetch(GASTOS.endereco, { method: 'POST', body: JSON.stringify(pedido), signal: AbortSignal.timeout(pedido.foto ? 90000 : 25000) }), j = await r.json();
    if (!j.ok) throw Object.assign(new Error(j.erro), { recusou: j.erro }); return j;
  }
  async function chama(pedido) {
    const j = await pede(pedido);
    return j.lista.filter(g => gente.includes(g.quem) && g.valor > 0 && g.entre.length && g.entre.every(x => gente.includes(x)));
  }
  async function sincroniza() {
    if (!ligada()) return; if (indo) { deNovo = true; return; }
    indo = true;
    try {
      do {
        deNovo = false; let lista = null;
        while (e.fila.length) {
          const f = e.fila[0];
          try { lista = await chama(f); semSinal = false; if (f.acao === 'grava') aviso = 'Anotado. Já entrou na conta de todo mundo.'; } catch (erro) { if (!erro.recusou || erro.recusou === 'ocupado') throw erro; aviso = f.acao === 'foto' ? 'O comprovante não entrou. Tentem com outra foto.' : 'Um gasto não foi aceito pela planilha e saiu da lista. Anotem de novo.'; lista = null; }
          const k = e.fila.indexOf(f); if (k >= 0) e.fila.splice(k, 1); if (lista) e.lista = lista; salva(); desenha();
        }
        e.lista = lista ?? await chama({ acao: 'lista' }); semSinal = false; e.visto = Date.now(); salva();
      } while (deNovo);
      if (aviso.startsWith('Sem internet')) aviso = '';
    } catch { semSinal = true; aviso = `Sem internet agora. ${e.fila.length ? 'O que foi anotado está guardado neste celular e vai sozinho quando o sinal voltar.' : e.visto ? 'Os números são da última vez que abriu.' : 'A lista aparece quando o sinal voltar.'}`; } finally { indo = false; }
    desenha();
  }
  function manda(...itens) { e.fila.push(...itens); if (!salva()) aviso = 'Este celular está sem espaço. Deixem a página aberta até o comprovante ir.'; desenha(); sincroniza(); }

  /* ---- o comprovante: a foto é diminuída no próprio celular, o que também apaga o local guardado nela ---- */
  async function prepara(arquivo) {
    if (arquivo.type === 'application/pdf') {
      if (arquivo.size > 750000) throw new Error('O PDF passou de 750 KB. Mandem um print da tela.');
      return new Promise((r, x) => { const l = new FileReader(); l.onload = () => r(l.result); l.onerror = () => x(new Error('Não consegui ler esse PDF.')); l.readAsDataURL(arquivo); });
    }
    let img; try { img = await createImageBitmap(arquivo); } catch { throw new Error('Não consegui ler essa foto. Mandem um print da tela.'); }
    for (const [lado, q] of [[1700, .7], [1500, .55], [1200, .5], [900, .45]]) {
      const k = Math.min(1, lado / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      const p = c.getContext('2d'); p.fillStyle = '#fff'; p.fillRect(0, 0, c.width, c.height); p.drawImage(img, 0, 0, c.width, c.height);
      const d = c.toDataURL('image/jpeg', q); if (d.length < 480000 || lado === 900) return d;
    }
  }
  async function escolheAnexo(campo) {
    const a = campo.files[0], vez = ++lendo; anexo = null; if (!a) { mostraAnexo(); return; }
    mostraAnexo('Preparando a foto');
    try { const d = await prepara(a); if (vez !== lendo) return; anexo = d; aviso = ''; mostraAnexo(a.name); desenha(); } catch (erro) { if (vez !== lendo) return; campo.value = ''; aviso = erro.message; mostraAnexo(); desenha(); }
  }
  function mostraAnexo(nome = '') { $('[data-anexo]').textContent = nome || 'Escolher foto ou PDF'; $('[data-tira]').hidden = !nome; }
  function tiraAnexo() { lendo++; anexo = null; $('form').foto.value = ''; mostraAnexo(); }
  async function abreFoto(id) {
    const d = document.querySelector('#comprovante'), folha = d.querySelector('[data-folha]'); folha.innerHTML = '<p>Abrindo o comprovante.</p>'; d.showModal();
    try {
      const f = e.fila.find(x => x.acao === 'foto' && x.id === id)?.foto ?? vistas.get(id) ?? (await pede({ acao: 'ver', id })).foto; vistas.set(id, f);
      if (/^data:image\/jpeg;base64,[\w+/=]+$/.test(f)) { const i = new Image(); i.alt = 'Comprovante'; i.src = f; folha.replaceChildren(i); }
      else if (/^data:application\/pdf;base64,[\w+/=]+$/.test(f)) { const a = document.createElement('a'); a.href = URL.createObjectURL(await (await fetch(f)).blob()); a.target = '_blank'; a.textContent = 'Abrir o PDF'; folha.replaceChildren(a); }
      else throw new Error('formato');
    } catch { folha.innerHTML = '<p>Não consegui abrir agora. Tentem de novo quando o sinal melhorar.</p>'; }
  }

  /* ---- a página ---- */
  const { b, campo, cor, menos, parte, porCarro, iguais, topo, notas } = Pecas, secao = (id, t, x) => parte(t, x).replace('<section ', `<section id="${id}" `);
  const $ = s => document.querySelector('#gastos ' + s), poe = (s, h) => { const x = $(s); if (x && x.innerHTML !== h) x.innerHTML = h; };
  const nomes = (nome, marcado, pede) => `<select name="${nome}" required><option value="">${pede}</option>${gente.map(x => `<option${x === marcado ? ' selected' : ''}>${x}</option>`).join('')}</select>`;
  const quando = g => { const d = new Date(g.quando); return isNaN(d) ? '' : d.toLocaleDateString('pt-BR', { timeZone: 'America/Bahia', day: 'numeric', month: 'long' }); };
  const entre = l => l.length === todos ? 'todos' : l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l.at(-1) : l[0];
  const toque = (chave, primeiro, depois) => `<button type="button" class="liga" data-toque="${chave}">${confirma === chave ? depois : primeiro}</button>`;
  const marca = l => { for (const x of document.querySelectorAll('#gastos [name=entre]')) x.checked = l.includes(x.value); };

  const formulario = () => `<form novalidate>
      <div class="troca" role="radiogroup" aria-label="O que anotar"><label><input type="radio" name="tipo" value="gasto" checked><span>Paguei uma despesa</span></label><label><input type="radio" name="tipo" value="pix"><span>Mandei dinheiro para alguém</span></label></div>
      <label>Quanto, em reais<input name="valor" inputmode="decimal" autocomplete="off" placeholder="0,00" required></label><label><span data-rotulo>Quem pagou</span>${nomes('quem', e.quem, 'Escolham o nome')}</label>
      <label data-so="gasto">O que foi<select name="que" required><option value="">Escolham</option>${GASTOS.tipos.map(x => `<option>${x}</option>`).join('')}</select></label><label data-so="gasto">Detalhe, se quiserem<input name="detalhe" maxlength="50" autocomplete="off"></label><label data-so="pix" hidden>Para quem${nomes('para', CONTAS.quemPagou, 'Escolham o nome')}</label>
      <fieldset data-so="gasto"><legend>Dividir entre</legend><button type="button" class="liga" data-todos>Desmarcar todos</button><div class="nomes">${gente.map(x => `<label><input type="checkbox" name="entre" value="${x}" checked><span>${x}</span></label>`).join('')}</div><p class="cada" data-cada></p></fieldset>
      <div class="anexo"><label>Comprovante, se tiverem<input type="file" name="foto" accept="image/*,application/pdf"><span data-anexo>Escolher foto ou PDF</span></label><button type="button" class="liga" data-tira hidden>Tirar</button><p class="miudo">Quem tem o link do site consegue ver. Cubram CPF e chave Pix antes.</p></div>
      <button class="botao">Anotar</button></form>`;

  const pagina = () => `<div class="mare" data-topo></div>`
    + secao('anotar', 'Anotar um gasto', `${formulario()}<p class="aviso" role="status" data-aviso></p>`)
    + secao('acerto', 'Quem paga o quê', `<p class="grande" data-frase></p><table class="acertos"><thead><tr><th>Quem</th><th>Parte na casa</th><th>Parte nos gastos</th><th>Já pagou</th><th>Agora</th></tr></thead><tbody data-pessoas></tbody></table><p class="miudo"><span class="entra">Verde</span>: pago ou a receber. <span class="sai">Vermelho</span>: saída ou quem ainda falta. Quando o dinheiro for, toquem em “Já mandou” e a conta se refaz.</p>`)
    + secao('lista', 'Tudo que foi anotado', `<div data-lista></div><ul class="barras" data-destino></ul>`)
    + secao('gasolina', 'A gasolina de cada carro', `<div class="carros" data-carros></div><p class="miudo" data-sobre-gasolina></p>`)
    + parte('O dinheiro da casa', `<div class="tira paga" role="img" aria-label="80% da casa já está pago"><i style="--w:${(calcula().pago / calcula().total * 100).toFixed(1)}%"></i></div>
      <table class="extrato"><tbody>${CONTAS.pago.map(([d, t, v]) => `<tr><td>${d}</td><th>${t}</th><td class="entra">Pago por ${CONTAS.quemPagou}</td><td class="sai">${menos(dinheiro(v))}</td></tr>`).join('')}<tr><td>${CONTAS.falta[0]}</td><th>${CONTAS.falta[1]}</th><td class="sai">Falta pagar</td><td class="sai">${menos(dinheiro(CONTAS.falta[2]))}</td></tr></tbody></table>`)
    + parte('Os recibos', `<div class="recibos">${CONTAS.recibos.map(([f, w, h, t, v, d, m]) => `<figure style="--p:${(w / h).toFixed(3)}"><button type="button" data-recibo aria-expanded="false" aria-label="Ampliar o recibo: ${t}"><img src="midia/${f}.png" width="${w}" height="${h}" alt="Recibo de ${dinheiro(v)}, ${t}, com os dados pessoais cobertos"></button>
      <figcaption><b>${t}</b><span class="entra">Pago, ${dinheiro(v)}</span><span>${d}</span><span>${m}</span></figcaption></figure>`).join('')}</div>
      <p class="miudo">Toquem no recibo para ampliar. Sobrenomes, CPF, chave Pix, códigos e número do cartão estão cobertos. <span class="sai">Falta o recibo dos ${dinheiro(CONTAS.falta[2])}</span>, que a Val dá na chegada.</p>`)
    + parte('A previsão, por adulto', `<table class="soma saidas">${topo()}<tbody>${[
      porCarro('Casa, quatro noites', iguais('cota')), porCarro('Gasolina', i => b('gc' + i), 'A ida e os passeios de carro'), porCarro('Pedágio, só a ida', i => b('pc' + i)), porCarro('Hotel, se dormirem no caminho', iguais('hotel')), porCarro('Comida na estrada', iguais('prato'), ESTRADA.prato.dia ? '' : 'Vai de casa'),
      porCarro('Passeios marcados abaixo', iguais('lazerPessoa')), porCarro('Comida em Itacaré', iguais('co0'), `Cozinhando. Comendo fora, ${b('co2')}`)].join('')}</tbody>
      <tfoot>${porCarro('Total, cozinhando', i => b(`pa${i}0`))}${porCarro('Total, comendo fora', i => b(`pa${i}2`))}</tfoot></table><p class="miudo">A casa e o pedágio são valores conferidos. O resto é estimativa. Não entram a viagem de volta, as duas noites e a comida em Jequié, a noite de Carnaval e as compras de cada um.</p>`)
    + parte('Hotel e comida na estrada', `<p class="grande">${campo('hotel.quartos', ESTRADA.hotel.quartos, 'Quartos de hotel')} quartos a R$ ${campo('hotel.diaria', ESTRADA.hotel.diaria, 'Diária do quarto')}. Noites de hotel: ${campo('hotel.noites', ESTRADA.hotel.noites, 'Noites de hotel')}. Mais R$ ${campo('prato.dia', ESTRADA.prato.dia, 'Comida por adulto, por dia de estrada')} de comida por adulto, em ${campo('prato.dias', ESTRADA.prato.dias, 'Dias de estrada')} dias de estrada.</p><p class="miudo">As noites estão em zero porque a ida é direta até Jequié. Se dormirem no caminho, ponham 1. Se em Jequié também for hotel, somem 2. A diária é a média do Kayak em Santa Maria da Vitória, de R$ 266 em dia de semana. A comida da estrada vai de casa, por isso está em zero. Para dividir a compra do mercado, ponham o valor ali; cada criança entra como meia porção. Troquem os números sublinhados e a conta refaz na hora, só na tela de quem mudou.</p>`)
    + parte('Os passeios', `<div class="marcas">${PASSEIOS.map(([t, d, v, q, s], i) => `<label><input type="checkbox" data-passeio="${i}"${s ? ' checked' : ''}><span>${t}<small>${d}</small></span><b>${redondo(v * q)}</b></label>`).join('')}</div><p class="soma-passeio"><span>Marcados, para o grupo</span>${b('lazer')}</p><p class="miudo">Marquem o que quiserem fazer e o total refaz. Nas praias não se paga para entrar. O barco de quinta se combina direto com o barqueiro, e não achei preço publicado.</p>`)
    + notas([['As crianças', 'A casa foi dividida só entre os oito adultos.'], ['A gasolina', 'Quem abastecer anota aqui e marca quem vai no carro. Só essas pessoas dividem.'], ['Os comprovantes', 'Os dois já pagos estão nesta página. Peçam à Val o recibo dos R$ 701.']]);

  function cada() {
    const f = $('form'); if (!f) return;
    const v = centavos(f.valor.value), q = f.querySelectorAll('[name=entre]:checked').length, carro = posto.indexOf(f.que.value);
    poe('[data-cada]', !q ? carro >= 0 ? `Marquem quem vai no carro: ${carros[carro][0]}.` : 'Marquem pelo menos uma pessoa.' : v > 0 ? `${reais(Math.ceil(v / q))} para cada um${q === 1 ? '' : `, entre ${q} pessoas`}.` : q === todos ? 'Dividido entre os oito adultos.' : `Dividido entre ${q} ${q === 1 ? 'pessoa' : 'pessoas'}.`);
    $('[data-todos]').textContent = q === todos ? 'Desmarcar todos' : 'Marcar todos';
  }
  // a gasolina divide só entre quem vai no carro: repete as pessoas da última vez ou pede para marcar
  function escolheu(que) {
    const carro = posto.indexOf(que);
    if (carro >= 0) marca(agora().find(g => g.tipo === 'gasto' && classe(g) === que)?.entre ?? carros[carro][3]); else if (posto.includes(antes)) marca(gente);
    antes = que; cada();
  }

  function desenha() {
    const lista = agora(), a = acerto(lista), c = calcula(), falta = soma(a.envios.map(x => x.valor)), classes = {};
    for (const g of lista) if (g.tipo === 'gasto') { const k = classe(g); classes[k] = (classes[k] ?? 0) + g.valor; }
    poe('[data-aviso]', limpa(aviso));
    poe('[data-topo]', [[dinheiro(c.total), 'total da casa'], [cor('entra', dinheiro(c.pago)), `já pago por ${CONTAS.quemPagou}`], [cor('sai', dinheiro(c.falta)), 'falta pagar na chegada'], [reais(a.grupo), 'gasto na viagem até agora']].map(([x, y]) => `<div><b>${x}</b>${y}</div>`).join(''));
    poe('[data-frase]', !falta ? 'Tudo acertado. Ninguém deve nada a ninguém.' : !lista.length ? `${CONTAS.quemPagou} pagou tudo até aqui. Cada um manda a sua parte para ${CONTAS.quemPagou}, e é desse dinheiro que saem os R$ 701 da chegada.` : `Faltam ${cor('sai', reais(falta))} para fechar. A conta junta a casa e os gastos anotados, e já desconta o que cada um pagou.`);
    const dona = CONTAS.quemPagou;
    poe('[data-pessoas]', [dona, ...gente.filter(x => x !== dona)].map(x => {
      const s = a.saldo[x], ja = a.pagou[x] + a.enviou[x] + (x === dona ? Math.round(c.pago * 100) : 0), cl = s < 0 ? 'sai' : 'entra';
      const falta = a.envios.filter(y => y.de === x).map(y => `<span class="linha"><span class="sai">Falta mandar ${reais(y.valor)} para ${y.para}</span>${toque(`pago|${y.de}|${y.para}|${y.valor}`, 'Já mandou', 'Confirmar')}</span>`).join('');
      const agoraDele = (s > 0 ? cor('entra', `Recebe ${reais(s)}`) : s < 0 ? falta : cor('entra', 'Pago, tudo certo')) + (x === dona ? ` e ${cor('sai', `entrega ${dinheiro(c.falta)} à Val`)}` : '') + (a.recebeu[x] ? `<small>Já recebeu ${reais(a.recebeu[x])}</small>` : '');
      return `<tr><th class="${cl}">${x}</th><td data-t="Casa">${dinheiro(x === dona ? c.deQuemPagou : c.cota)}</td><td data-t="Gastos">${reais(a.parte[x])}</td><td data-t="Já pagou" class="${ja ? 'entra' : 'sai'}">${ja ? reais(ja) : 'Nada ainda'}</td><td>${agoraDele}</td></tr>`;
    }).join(''));
    poe('[data-carros]', carros.map((x, i) => {
      const pos = classes[posto[i]] ?? 0, prev = c.gTudo[i] * 100, passou = pos - Math.round(prev);
      return `<div><h3>${x[0]}</h3><b>${redondo(c.gTudo[i])}</b><p>O carro inteiro, sem a viagem de volta</p><span class="tira"><i style="--w:${Math.min(100, pos / prev * 100).toFixed(1)}%"></i></span><p>${pos ? `${reais(pos)} já abastecidos${passou > 0 ? `, <span class="sai">${reais(passou)} acima da previsão</span>` : ''}` : 'Nada abastecido ainda'}</p>
        <dl>${[['Goiânia a Jequié', redondo(c.gAte[i])], ['Jequié a Itacaré', redondo(c.gMar[i])], ['Rodando em Itacaré', redondo(c.gLa[i])], ['Litros', Math.round(c.tudo / x[1])], [`Cada adulto, com ${c.vao[i]} no carro`, redondo(c.gasCada[i])]].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
    }).join(''));
    poe('[data-sobre-gasolina]', `Previsão com o litro a ${dinheiro(ESTRADA.litro)}. Ela não entra no acerto: só conta o que vocês anotarem quando abastecerem, dividido entre quem vai no carro.`);
    const ordem = Object.entries(classes).sort((x, y) => y[1] - x[1]);
    poe('[data-destino]', ordem.length < 2 ? '' : ordem.map(([t, v]) => `<li><span>${t}</span><b>${reais(v)}</b><span class="tira"><i style="--w:${(v / ordem[0][1] * 100).toFixed(1)}%"></i></span></li>`).join(''));
    poe('[data-lista]', lista.length ? `<ul class="linhas">${lista.map(g => `<li><span>${g.tipo === 'pix' ? `${g.quem} mandou para ${g.entre[0]}` : limpa(g.que.startsWith(OUTRA + ': ') ? g.que.slice(OUTRA.length + 2) : g.que || 'Gasto')}<small>${g.espera ? ligada() ? semSinal ? 'Esperando internet' : 'Enviando' : 'Por enquanto só neste celular' : quando(g)}${g.tipo === 'pix' ? '' : `. ${g.quem} pagou, para ${entre(g.entre)}`}</small>${g.subindo && ligada() ? '<small>Enviando o comprovante</small>' : ''}${g.foto || g.subindo ? `<button type="button" class="liga" data-ver="${limpa(g.id)}">Ver comprovante</button>` : `<button type="button" class="liga" data-por="${limpa(g.id)}">Pôr comprovante</button>`}</span><b>${reais(g.valor)}</b>${toque('apaga|' + limpa(g.id), 'Apagar', 'Confirmar')}</li>`).join('')}</ul>` : `<p class="frase">${ligada() && !e.visto ? 'Abrindo a lista.' : 'Nada ainda. O primeiro gasto aparece aqui para todo mundo.'}</p>`);
  }

  function envia(f) {
    const v = centavos(f.valor.value), quem = f.quem.value, pix = tipo === 'pix', l = pix ? [f.para.value].filter(Boolean) : [...f.querySelectorAll('[name=entre]:checked')].map(x => x.value), d = f.detalhe.value.trim();
    aviso = v <= 0 ? 'Escrevam o valor em reais, como 45,90.' : v > 2000000 ? 'O valor passou de R$ 20.000. Confiram a vírgula.' : !quem ? `Escolham quem ${pix ? 'mandou' : 'pagou'}.` : !pix && !f.que.value ? 'Escolham o que foi.' : !l.length ? pix ? 'Escolham para quem foi.' : 'Marquem entre quem dividir.' : pix && quem === l[0] ? 'Quem mandou e quem recebeu são a mesma pessoa.' : f.foto.files.length && !anexo ? 'A foto ainda está sendo preparada. Toquem em Anotar de novo.' : '';
    if (aviso) { desenha(); return; }
    const gasto = { id: novoId(), quando: new Date().toISOString(), tipo, quem, valor: v, que: pix ? '' : f.que.value + (d ? ': ' + d : ''), entre: l };
    aviso = !ligada() ? 'Guardado neste celular. Vai para a lista de todos assim que ela for ligada.' : 'Enviando.'; e.quem = quem;
    f.valor.value = ''; f.que.value = ''; f.detalhe.value = ''; antes = ''; marca(gente); cada(); const foto = anexo; tiraAnexo();
    manda({ acao: 'grava', gasto }, ...(foto ? [{ acao: 'foto', id: gasto.id, foto }] : []));
  }

  const raiz = document.querySelector('#gastos');
  raiz.addEventListener('submit', ev => { ev.preventDefault(); envia(ev.target); });
  raiz.addEventListener('input', ev => { if (ev.target.closest('form')) cada(); });
  raiz.addEventListener('change', ev => {
    if (ev.target.name === 'foto') { escolheAnexo(ev.target); return; }
    if (ev.target.name === 'que') escolheu(ev.target.value); if (ev.target.name !== 'tipo') return; tipo = ev.target.value;
    for (const x of raiz.querySelectorAll('[data-so]')) x.hidden = x.dataset.so !== tipo;
    $('[data-rotulo]').textContent = tipo === 'pix' ? 'Quem mandou' : 'Quem pagou';
  });
  document.addEventListener('click', ev => {
    if (ev.target.closest('[data-todos]')) { marca([...raiz.querySelectorAll('[name=entre]')].every(x => x.checked) ? [] : gente); cada(); return; }
    if (ev.target.closest('[data-tira]')) { tiraAnexo(); return; }
    const ver = ev.target.closest('[data-ver]'), por = ev.target.closest('[data-por]');
    if (ver) { abreFoto(ver.dataset.ver); return; } if (por) { paraQual = por.dataset.por; depois.value = ''; depois.click(); return; }
    const t = ev.target.closest('[data-toque]'); if (!t) { if (confirma) { confirma = ''; desenha(); } return; }
    const c = t.dataset.toque; if (confirma !== c) { confirma = c; desenha(); raiz.querySelector(`[data-toque="${CSS.escape(c)}"]`)?.focus({ preventScroll: true }); return; }
    confirma = ''; const [acao, x, y, v] = c.split('|');
    if (acao === 'pago') manda({ acao: 'grava', gasto: { id: novoId(), quando: new Date().toISOString(), tipo: 'pix', quem: x, valor: +v, que: '', entre: [y] } });
    else { e.fila = e.fila.filter(f => !(f.acao === 'foto' && f.id === x)); const n = e.fila.findIndex((f, i) => f.acao === 'grava' && f.gasto.id === x && !(indo && i === 0)); if (n >= 0) { e.fila.splice(n, 1); salva(); desenha(); } else manda({ acao: 'apaga', id: x }); }
  });
  const depois = document.querySelector('[data-depois]'), janela = document.querySelector('#comprovante');
  depois.addEventListener('change', async () => { // comprovante posto depois, direto na lista
    const a = depois.files[0], id = paraQual; if (!a) return;
    try { const foto = await prepara(a); aviso = ''; manda({ acao: 'foto', id, foto }); } catch (erro) { aviso = erro.message; desenha(); $('[data-aviso]').scrollIntoView({ block: 'center' }); }
  });
  janela.addEventListener('click', ev => { if (ev.target === janela || ev.target.closest('[data-fecha]')) janela.close(); });
  setInterval(() => { if (!document.hidden) sincroniza(); }, 20000);
  addEventListener('online', sincroniza);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sincroniza(); });

  function comeca() { raiz.innerHTML = pagina(); mostra(); cada(); desenha(); sincroniza(); }
  comeca();
  document.getElementById(location.hash.slice(1))?.scrollIntoView(); // gastos.html#anotar abre já no formulário
  const topoDoSite = document.querySelector('.topo'), foto = document.querySelector('#folha .alto'), pintaTopo = () => topoDoSite.classList.toggle('claro', scrollY < foto.offsetHeight - 60);
  addEventListener('scroll', pintaTopo, { passive: true }); addEventListener('resize', pintaTopo); pintaTopo();
  return { acerto, reparte, centavos, comeca };
})();
