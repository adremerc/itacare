// Todo o texto do roteiro fica aqui. Para mudar um horário ou passeio, edite só este arquivo.
// Marés: temperaturadomar.pt, previsão para Itacaré, consultada em 28/12/2026. Sol: cálculo astronômico para 14,28° S.
const DIAS = [
  {
    n: 7, sem: 'Domingo', titulo: 'Chegada e pôr do sol', foto: 'concha', clipe: 'dia7',
    resumo: 'Entrada na casa às 14h, primeiro banho na Concha e pôr do sol no mirante.',
    baixa: ['10:07', '0,5'], cheia: ['16:09', '2,2'], sol: '18:09', carro: '4 h 45',
    passos: [
      ['7:00', 'Saída de Jequié', 'Ou 7h30, no máximo. São umas 4 horas e meia por Ilhéus, com folga para almoçar lá.'],
      ['14:00', 'Entrada na Casa Jeribucaçu', 'A casa recebe das 14h às 17h. Cheguem de dia: o último quilômetro é de chão e a rua não tem luz. Entreguem os R$ 701 à Val e passem no mercado da entrada da vila.'],
      ['15:30', 'Primeiro banho na Praia da Concha', 'Fica a 12 minutos da casa. O mar quase não tem onda e há barracas, prancha a remo e caiaque para alugar.'],
      ['17:30', 'Pôr do sol na Ponta do Xaréu', 'O mirante fica no canto esquerdo da Concha, subindo pelas pedras. O sol se põe às 18:09. Enche todo fim de tarde, então cheguem antes.'],
      ['19:00', 'Jantar na Pituba', 'É a rua dos restaurantes, no centrinho. Em noite de Carnaval, reservem mesa para dez.'],
    ],
    notas: [['Se atrasar', 'Pulem a praia. O que não pode passar é a entrada na casa, que vai até as 17h. A Concha volta no último dia.'], ['Levar na mão', 'Roupa de banho e chinelo fora da mala, para trocar assim que chegarem.']],
  },
  {
    n: 8, sem: 'Segunda', titulo: 'As praias a pé', foto: 'tiririca', clipe: 'dia8',
    resumo: 'Piscinas naturais no Resende, surfe na Tiririca, almoço na Ribeira. Para quem quiser, trilha até a Prainha.',
    baixa: ['10:35', '0,4'], cheia: ['16:40', '2,2'], sol: '18:09', carro: '25 min',
    passos: [
      ['8:15', 'De carro até a Pituba', 'São 10 minutos. Estacionem cedo, porque é segunda de Carnaval. Se der vaga, deixem um carro na Ribeira: assim ninguém precisa voltar andando.'],
      ['9:00', 'Resende, com a maré descendo', 'Caminhada pelo Caminho das Praias, que continua a rua da Pituba. As piscinas entre as pedras ficam melhores perto das 10:35.'],
      ['11:30', 'Tiririca, para ver o surfe', 'Fica a 5 minutos do Resende pelas pedras. A onda é forte e a faixa de areia é curta. Banho de criança, melhor em outra praia.'],
      ['13:00', 'Almoço e riacho na Ribeira', 'Última praia da estrada, com quiosques e restaurantes. Um riacho de água doce deságua no mar.'],
      ['14:30', 'Trilha até a Prainha, para quem quiser', 'São 40 minutos de ida, com muitas bifurcações e sem placa. Vão com guia e comecem a volta até as 16:30, com luz de sobra.'],
    ],
    notas: [['Crianças e quem não for à trilha', 'Ficam na Ribeira, que tem sombra, comida, tirolesa e arvorismo.'], ['Atenção no mar', 'No caminho passa a Praia da Costa, apontada como a de mais afogamentos da cidade. Só para olhar.']],
  },
  {
    n: 9, sem: 'Terça', titulo: 'Itacarezinho e cachoeira', foto: 'itacarezinho', clipe: 'dia9',
    resumo: 'Longe da folia: 3,5 km de areia de manhã, almoço e banho na cachoeira do Tijuípe. À noite, quem quiser desce para a orla.',
    baixa: ['11:04', '0,4'], cheia: ['17:12', '2,1'], sol: '18:09', carro: '1 h',
    passos: [
      ['9:00', 'Saída de carro pela BA-001', 'Itacarezinho fica a 12 minutos da casa, no rumo de Ilhéus. O Tijuípe vem 7 minutos depois, na mesma estrada.'],
      ['9:30', 'Manhã em Itacarezinho', 'Deixem o carro de graça na estrada e desçam 15 minutos de ladeira. Levem água e lanche, porque na areia só há um restaurante.'],
      ['12:30', 'Almoço no Tijuípe', 'O restaurante da cachoeira fica 7 minutos adiante. O da praia cobra entrada de R$ 350 a R$ 480 por pessoa, caro para dez.'],
      ['14:00', 'Banho na cachoeira', 'A entrada é R$ 30 por pessoa, das 9h às 17h. Tem poço para banho. A descida é curta, com pedra: vão de tênis.'],
      ['20:00', 'Terça de Carnaval na orla', 'Em 2026 os shows foram gratuitos e começavam por volta das 20h. Confiram a programação de 2027 perto da data. Um carro pode voltar mais cedo com as crianças.'],
    ],
    notas: [['Se chover', 'Invertam: cachoeira primeiro e praia quando abrir.'], ['O almoço', 'O restaurante do Tijuípe tem fama de demorar. Peçam assim que chegarem e deixem o banho para a espera.']],
  },
  {
    n: 10, sem: 'Quarta', titulo: 'Trilha das enseadas', foto: 'engenhoca', clipe: 'dia10',
    resumo: 'Trilha plana pela Mata Atlântica até três praias vizinhas, com piscina natural na maré baixa.',
    baixa: ['11:35', '0,5'], cheia: ['17:45', '2,1'], sol: '18:08', carro: '25 min',
    passos: [
      ['8:00', 'Carro até a entrada da trilha', 'São 11 minutos desde a casa. Há placas e um recuo para estacionar na BA-001, de R$ 10 a R$ 15. A trilha é plana: 15 minutos até a Engenhoca.'],
      ['9:00', 'Engenhoca', 'Mar com onda e, em frente, um riozinho para banho. Há barracas simples com bebida e petisco.'],
      ['10:30', 'Havaizinho', 'É a enseada seguinte, 15 minutos adiante na mesma trilha, com gramado até a areia.'],
      ['11:35', 'Camboinha na maré baixa', 'Mais 10 minutos a pé, com um trecho de pedra. As piscinas naturais aparecem nessa hora.'],
      ['13:00', 'Peixe assado no Havaizinho', 'Feito na folha de bananeira, nas barracas. Dali ao carro são só 10 minutos.'],
    ],
    notas: [['Uma troca boa: Jeribucaçu', 'É a praia mais perto da casa, a 9 minutos de carro. A trilha leva uns 30 minutos e termina num rio raso. A volta é uma subida puxada, difícil para criança pequena. Cabe no lugar da Engenhoca.'], ['Levar', 'Tênis, água, repelente e dinheiro para as barracas. Ao todo são 4 km a pé, divididos pelo dia.']],
  },
  {
    n: 11, sem: 'Quinta', titulo: 'Rio de Contas e volta', foto: 'centro', clipe: 'dia11',
    resumo: 'Malas no carro cedo, barco pelo Rio de Contas, último mergulho na Concha e estrada.',
    baixa: ['12:09', '0,5'], cheia: ['18:23', '2,0'], sol: '18:08', carro: '4 h 45',
    passos: [
      ['8:00', 'Malas no carro e casa fechada', 'A saída é até as 12h. Com um banheiro para dez, compensa sair cedo e não voltar. Deixem as malas fora de vista no carro.'],
      ['9:00', 'Passeio de canoa ou barco no Rio de Contas', 'O rio encontra o mar bem ao lado do centro. O caminho passa por manguezal. Combinem com o barqueiro na véspera.'],
      ['10:45', 'Último mergulho na Concha', 'A maré vai descendo até 12:09. Deixem toalha e roupa seca separadas das malas.'],
      ['12:00', 'Almoço no centro', 'Sem pressa, mas de olho no relógio.'],
      ['13:00', 'Estrada', 'Até Jequié são umas 4 horas e meia por Ilhéus. Saindo às 13h, dá para chegar antes de escurecer.'],
    ],
    notas: [['Se a volta for cedo', 'Troquem o rio por um café no deck e sigam direto.'], ['Antes de sair', 'Todo mundo manda as fotos no mesmo álbum.']],
  },
];

// A casa reservada. Anúncio lido em 01/01/2027, mais o recado da proprietária.
const CASA = {
  bairro: 'Marambaia',
  fala: 'Um chalé entre as árvores, com deck, cozinha e churrasqueira no quintal.',
  numeros: [['14h às 17h', 'entrada, no domingo'], ['12h', 'limite da saída, na quinta'], ['2 quartos', 'e mais camas na sala'], ['1 banheiro', 'para todo mundo']],
  // arquivo, legenda, largura dividida pela altura
  // arquivo, legenda, largura dividida pela altura, parte da casa
  fotos: [
    ['casa-fachada', 'A frente do chalé', 0.81, 'Frente'], ['casa-00', 'A frente, com a varanda', 0.75, 'Frente'], ['casa-06', 'A placa do jardim', 0.75, 'Frente'], ['casa-22', 'A porta de entrada e a rede de cima', 0.75, 'Frente'], ['casa-64', 'A lateral, com as flores', 0.75, 'Frente'], ['casa-69', 'A varanda da frente', 0.75, 'Frente'], ['casa-17', 'O portão', 1.33, 'Frente'], ['casa-14', 'A casa vista do portão', 0.75, 'Frente'],
    ['casa-45', 'O deck dos fundos, com mesa', 1.31, 'Deck'], ['casa-cafe', 'Café da manhã no deck', 0.75, 'Deck'], ['casa-29', 'Os fundos e os dois decks', 0.95, 'Deck'], ['casa-26', 'O deck de baixo', 0.78, 'Deck'], ['casa-25', 'Os fundos, entre as árvores', 0.59, 'Deck'], ['casa-12', 'O deck de cima, visto de baixo', 0.78, 'Deck'], ['casa-13', 'Os fundos da casa', 0.75, 'Deck'], ['casa-24', 'A porta do quarto para o deck', 0.75, 'Deck'], ['casa-43', 'A rede de descanso do deck', 0.75, 'Deck'], ['casa-30', 'O deck visto de cima', 0.75, 'Deck'], ['casa-27', 'A vista do deck de cima', 0.78, 'Deck'], ['casa-05', 'A rede da varanda', 0.80, 'Deck'],
    ['casa-sala', 'Sala, com a escada para os quartos', 1.36, 'Sala'], ['casa-70', 'O sofá', 0.75, 'Sala'], ['casa-60', 'A TV e a cadeira de balanço', 0.75, 'Sala'], ['casa-57', 'A sala à noite', 0.80, 'Sala'], ['casa-63', 'A parede da escada', 0.75, 'Sala'],
    ['casa-cozinha', 'Cozinha', 0.75, 'Cozinha'], ['casa-62', 'A mesa e a cozinha', 0.75, 'Cozinha'], ['casa-68', 'Geladeira, fogão e lavadora', 0.75, 'Cozinha'], ['casa-42', 'O botijão de gás', 0.56, 'Cozinha'], ['casa-55', 'A mesa posta, ao lado da escada', 0.75, 'Cozinha'], ['casa-54', 'A louça da casa', 0.75, 'Cozinha'], ['casa-53', 'A mesa de jantar', 0.85, 'Cozinha'], ['casa-59', 'Flores na bancada', 0.75, 'Cozinha'],
    ['casa-quarto', 'Quarto com porta para o deck de cima', 1.35, 'Quartos'], ['casa-28', 'A cama e a porta do deck', 0.75, 'Quartos'], ['casa-04', 'Quarto com porta para a varanda', 0.75, 'Quartos'], ['casa-02', 'A cama, com mosquiteiro', 0.75, 'Quartos'], ['casa-quarto2', 'O outro quarto', 0.75, 'Quartos'], ['casa-10', 'O quarto, com mosquiteiro', 0.75, 'Quartos'], ['casa-03', 'O quarto visto da porta', 0.75, 'Quartos'], ['casa-21', 'Os dois quartos, um depois do outro', 0.75, 'Quartos'], ['casa-01', 'Bandeja de café na cama', 0.75, 'Quartos'], ['casa-66', 'As árvores vistas da janela', 0.75, 'Quartos'],
    ['casa-banheiro', 'O chuveiro', 0.75, 'Banheiro'], ['casa-56', 'A pia e o secador', 0.75, 'Banheiro'],
    ['casa-rede', 'Rede no quintal', 1.33, 'Quintal'], ['casa-16', 'A rede, de perto', 1.33, 'Quintal'], ['casa-46', 'O quintal visto de cima', 0.74, 'Quintal'], ['casa-65', 'As árvores em volta', 0.63, 'Quintal'],
    ['casa-noite', 'A casa à noite', 0.75, 'À noite'], ['casa-61', 'O jardim iluminado', 0.75, 'À noite'], ['casa-18', 'A rede e a varanda', 0.75, 'À noite'], ['casa-20', 'A casa vista da rede', 0.75, 'À noite'], ['casa-19', 'Churrasco no quintal', 0.75, 'À noite'],
  ],
  // lugar, minutos de carro, minutos a pé depois de estacionar, km. Mapa aberto, sem trânsito, a partir do bairro.
  tempos: [['Mercado e padaria', 3, 0, .7], ['Pituba, os restaurantes', 10, 0, 7.6], ['Tiririca', 11, 0, 8.3], ['Concha', 12, 0, 8.5], ['Ribeira', 12, 0, 8.7], ['Cachoeira do Tijuípe', 18, 5, 17.1], ['Itacarezinho', 12, 15, 10.4], ['Jeribucaçu', 9, 30, 3.3], ['Engenhoca', 11, 15, 9.6]],
  guia: [
    ['Chegada', 'Das 14h às 17h, com luz do dia', 'Adre, que fez a reserva, pede o caminho à Val e manda no grupo antes de sábado. Sigam só por ele: um hóspede errou a rua e passou aperto. Levem os R$ 701 em dinheiro.'],
    ['Estrada', 'Um quilômetro de chão', 'Carro rebaixado pode ter dificuldade. O Ka vai devagar e leve; a bagagem pesada vai na Duster. A rua não tem luz.'],
    ['Carros', 'Uma vaga no anúncio', 'São dois carros. Perguntem à Val onde fica o segundo.'],
    ['Camas', 'Dois quartos de casal e a sala', 'Na sala há um sofá-cama e três colchões de solteiro. O anúncio cita também duas camas de casal ali. Confirmem com a Val, porque são dez pessoas.'],
    ['Banho', 'Um banheiro para dez', 'Tem água quente. Nos dias de saída cedo, combinem a ordem na véspera.'],
    ['Cozinha', 'Completa', 'Geladeira, fogão com forno, liquidificador, sanduicheira, panelas e pratos. Tem óleo, sal e pimenta. O suporte do café está lá; o filtro, não.'],
    ['Churrasco', 'Só no quintal', 'A churrasqueira e o braseiro ficam lá fora. No deck, não pode.'],
    ['Compras', 'A 700 metros, na entrada da vila', 'Padaria, mercado, açougue, verdurão e academia. Também há lanche, com acarajé, pastel, pizza e hambúrguer, e ponto de táxi, mototáxi e ônibus.'],
    ['Crianças', 'Atenção nos decks', 'Eles são altos, e a Val pede cuidado: ninguém apoiado no parapeito. Há banheira infantil.'],
    ['Conforto', 'O que tem e o que não tem', 'Wi-Fi, TV com Netflix e Disney+, máquina de lavar, redes, ventilador e mosquiteiro. Não tem ar-condicionado.'],
    ['Levar', 'O que a casa não oferece', 'Toalha, sabonete, papel higiênico, repelente e filtro de café. <a href="#levar">Ver a lista completa</a>'],
    ['Saída', 'Quinta, até as 12h', 'Combinem com a Val onde deixar a chave.'],
  ],
  perguntar: [['Perguntar à Val', 'Se está tudo certo para dez pessoas, onde fica o segundo carro e se as camas extras da sala já estão montadas.'], ['Falar com a Val', 'Ela responde rápido. Adre fala com ela pelo Airbnb, para tudo ficar registrado.']],
};

// ---- AS CONTAS. Para marcar quem já mandou a parte para Joselma, escreva o nome em "acertaram". ----
const CONTAS = {
  gente: ['Anderson', 'Hilaria', 'Ualas', 'Tata', 'Adre', 'Roseli', 'Eberson', 'Joselma'],
  criancas: 2,
  quemPagou: 'Joselma',
  pago: [['1º de janeiro', 'Airbnb, quatro noites', 2184.32], ['1º de janeiro', 'Pix para a Val', 700]],
  falta: ['7 de fevereiro', 'Em dinheiro para a Val, na chegada', 701],
  // imagem em midia/ (sempre com nome completo, CPF, chave Pix e códigos cobertos), largura, altura, título, valor, quando, como
  recibos: [
    ['recibo-airbnb', 1548, 1164, 'Airbnb, quatro noites', 2184.32, '1º de janeiro, às 12:55', 'No cartão, em 6 vezes'],
    ['recibo-pix', 609, 985, 'Pix para a Val', 700, '1º de janeiro, às 13:39', 'À vista'],
  ],
  acertaram: [],
};

// ---- OS GASTOS DA VIAGEM. Endereço do programa da planilha da família (planilha-gastos.gs). Vazio, a aba fica desligada. ----
const GASTOS = {
  endereco: 'https://script.google.com/macros/s/AKfycbyBhqzoqIZiKE3bP2kWjpLkP5dRoj8kjrDWuUCb3mAjQi5xVDf3WAxh38lAyf_o0QUL/exec',
  // o último vale para tudo que não se encaixa. Os dois da gasolina terminam com o nome do carro, igual em ESTRADA.carros
  tipos: ['Mercado', 'Comida fora', 'Gasolina do Ford Ka', 'Gasolina da Duster', 'Pedágio', 'Passeio', 'Outra coisa'],
};

// ---- O QUE LEVAR. Para quê, o quê, detalhe. ----
const LEVAR = [
  ['Para a casa', 'Toalha, sabonete e papel higiênico', 'Também repelente de tomada e de pele, e filtro de café. O galão de água vem vazio.'],
  ['Na mão', 'Roupa de banho e chinelo', 'Fora da mala, para o primeiro banho no domingo.'],
  ['Para as trilhas', 'Tênis, água, repelente e protetor', 'Na terça, levem lanche: na areia de Itacarezinho só há um restaurante, e é caro. Na Camboinha, na quarta, não há nada à venda.'],
  ['Para a estrada', 'Comida na caixa térmica, com gelo', 'Água à mão em cada carro e dinheiro trocado para os dois pedágios.'],
  ['Em dinheiro', 'Os R$ 701 da Val', 'Joselma entrega na chegada. Levem também um pouco para barraca e estacionamento, porque cartão nem sempre passa.'],
];

// ---- A ESTRADA E A GASOLINA. Distâncias do mapa aberto (OSRM), em km. ----
const ESTRADA = {
  litro: 6.63,                                            // ANP de 13 a 19/12/2026: Goiânia 6,58 e Jequié 6,54; mais 0,07 do imposto que voltou em 1º de janeiro
  // carro, km por litro na estrada com o carro cheio, quantos adultos vão nele, e os nomes deles (com nomes, o número sai da lista)
  carros: [['Ford Ka', 14, 4, []], ['Duster', 11, 4, []]],
  ate: 1427, mar: 259, passeios: 130,                     // Goiânia a Jequié, Jequié à casa, voltas em Itacaré
  // a conta é só da ida, mais as voltas em Itacaré. Praça, estrada, preço por carro em cada passagem, situação em 1º de janeiro de 2027
  pracas: [['Goianápolis', 'BR-060', 5.4, 'Cobrando'], ['Alexânia', 'BR-060', 7.4, 'Cobrando'], ['Planalto', 'BR-116', 0, 'Cobrança suspensa'], ['Jequié', 'BR-116', 0, 'Cobrança suspensa']],
  hotel: { quartos: 4, diaria: 270, noites: 0 },          // a ida é direta; as duas noites em Jequié ficam de fora
  prato: { dia: 0, dias: 3 },  // zero porque a comida vai de casa
                            // comida na estrada, por adulto
  // a ida em uma linha, na página inicial: lugar e, entre um e outro, o que separa
  ida: ['Goiânia, quinta às 17h', '1.427 km, umas 24 horas', 'Jequié, sexta às 17h', 'duas noites, mais 259 km', 'Itacaré, domingo às 14h'],
  // dia, hora, cidade no mapa, título, texto
  passos: [
    ['Quinta, 4', '17:00', 'Goiânia', 'Saída de Goiânia', 'Deixem malas, caixa térmica e tanques prontos de manhã, e quem for dirigir dorme depois do almoço. É hora de trânsito: sair às 16h dá uma folga. Cada carro precisa de dois motoristas.'],
    ['', '19:30', 'Brasília', 'Brasília e BR-020', 'São dois pedágios até aqui, de R$ 5,40 e R$ 7,40 por carro. Formosa vem uma hora e meia depois, perto das 21h: jantem lá o que levaram e troquem de motorista.'],
    ['Sexta, 5', '1:00', 'Posse', 'Tanque cheio em Posse', 'São 517 km rodados. Troquem de motorista e encham os tanques; liguem antes para saber qual posto abre de madrugada. Daqui até clarear é a parte mais perigosa. Deu sono, parem e durmam.'],
    ['', '5:40', 'Santa Maria da Vitória', 'Café da manhã em Santa Maria da Vitória', 'O dia clareia perto das 6h. Com 800 km feitos, parem uma hora inteira, num posto com banheiro. Comam, reponham o gelo e estiquem as pernas.'],
    ['', '8:00', 'Bom Jesus da Lapa', 'Bom Jesus da Lapa e BR-430', 'Encham os tanques de novo. Em março de 2026 havia queixa de buracos na BR-349 perto da Lapa e obra na BR-430. Este trecho fica todo de dia: vão sem pressa.'],
    ['', '12:00', 'Brumado', 'Almoço em Brumado, com a comida de casa', 'Faltam 290 km por Vitória da Conquista, a estrada principal. A BA-026 tem 237 km, mas em 2025 pediam conserto num trecho dela. Na dúvida, vão por Conquista.'],
    ['', '17:00', 'Jequié', 'Chegada a Jequié', 'São 1.427 km em umas 24 horas: quase 21 ao volante e pouco mais de 3 de parada. Com trânsito ou parada mais longa, pode passar das 18h.'],
    ['Sábado, 6', 'O dia todo', 'Jequié', 'Descanso em Jequié', 'Sem estrada. Confiram pneu, água e óleo, encham os tanques e separem os R$ 701 em dinheiro para a Val. Durmam cedo.'],
    ['Domingo, 7', '7:00', 'Ilhéus', 'De Jequié a Itacaré, por Ilhéus', 'Saída às 7h, ou 7h30 no máximo. São 259 km de asfalto por BR-330, BR-101, Uruçuca, Ilhéus e BA-001, umas 4 horas e meia. Dá para almoçar em Ilhéus com calma.'],
    ['', '14:00', 'Itacaré', 'Entrada na casa', 'A casa recebe das 14h às 17h. O último quilômetro é de chão e sem luz, então a folga da manhã ajuda.'],
  ],
  // trecho, rodovia, resumo, o que se sabe, nome da fonte, endereço. Consulta em 1º de janeiro de 2027.
  situacao: [
    ['Goiânia a Brasília', 'BR-060', 'Sem bloqueio anunciado', 'Pista dupla. Nenhuma obra avisada neste trecho na virada do ano.', 'Mais Goiás, 30 de dezembro', 'https://www.maisgoias.com.br/cidades/obras-em-duas-brs-de-goias-podem-atrasar-a-ida-e-a-volta-do-reveillon-veja-onde-e-se-programe/'],
    ['Brasília a Posse', 'BR-020', 'Obra em Formosa, depois pista simples', 'São 12 km de viadutos e duplicação em Formosa, sem prazo para acabar. Em abril de 2026, uma reportagem apontou alta de mais de 280% nas mortes no trecho goiano.', 'Blog Antônio Carlos, abril de 2026', 'https://blogantoniocarlos.com.br/br-020-tem-alta-de-mais-de-280-nas-mortes-e-acende-alerta-sobre-seguranca/'],
    ['Posse a Santa Maria da Vitória', 'BR-349', 'É o trecho que pede mais cuidado', 'No dia 3 de dezembro, duas carretas bateram de frente em Correntina e um motorista morreu. No dia 27, um rodotrem tombou e fechou as duas faixas em Santa Maria da Vitória. Confirmem com a PRF, no 191, se a pista já foi liberada. Saindo às 17h, vocês passam aqui de madrugada.', 'Correio, 27 de dezembro', 'https://www.correio24horas.com.br/bahia/carreta-tomba-e-interdita-totalmente-trecho-da-br-349-na-bahia-1226'],
    ['Santa Maria da Vitória a Bom Jesus da Lapa', 'BR-349', 'Queixa de buracos', 'Em março de 2026, motoristas reclamavam de asfalto afundado perto da Lapa, entre o IF Baiano e o Projeto Formoso. O Dnit tapou uma parte.', 'Notícias da Lapa, março de 2026', 'https://www.bomjesusdalapanoticias.com.br/bom-jesus-da-lapa/buracos-e-desniveis-na-br-349-geram-reclamacoes-de-motoristas-em-bom-jesus-da-lapa/'],
    ['Bom Jesus da Lapa a Caetité', 'BR-430', 'Em manutenção desde março de 2026', 'O Dnit anunciou R$ 33 milhões em conserto de asfalto e drenagem. Os pontos de obra têm placa e podem ter desvio.', 'Agência Sertão, março de 2026', 'https://agenciasertao.com/2026/03/25/recuperacao-br-430/'],
    ['Caetité a Vitória da Conquista', 'BR-030 e BA-262', 'Sem bloqueio anunciado', 'No dia 26 de dezembro, um caminhão tombou na BA-262, perto de Aracatu, e o motorista morreu.', 'L12, 26 de dezembro', 'https://l12.com.br/acidente/aracatu/motorista-morre-apos-caminhao-carregado-de-frutas-tombar-na-ba-262-proximo-a-aracatu'],
    ['Vitória da Conquista a Jequié', 'BR-116', 'Pode ter fila no anel de Conquista', 'Em abril de 2026 havia obra com bloqueio parcial e trânsito lento, pior nos horários de pico. A obra ainda pode estar lá.', 'Blog do Daniel Silva, abril de 2026', 'https://www.blogdodanielsilva.com.br/obras-do-dnit-travam-transito-no-anel-viario-de-conquista/'],
    ['Jequié a Ubaitaba', 'BR-330', 'Aberta, mas fecha com facilidade', 'Em 2026, alagou em março, teve outro bloqueio em maio e, no dia 28 de dezembro, um caminhão em chamas parou tudo por uma hora e meia. Se chover forte, confirmem antes de sair de Jequié.', 'Bahia Notícias, 28 de dezembro', 'https://www.bahianoticias.com.br/municipios/noticia/54020-caminhao-pega-fogo-e-interdita-br-330-entre-jitauna-e-jequie-por-1h30'],
    ['Ubaitaba a Itacaré', 'BR-101, BA-262 e BA-001', 'Sem bloqueio anunciado', 'A obra da BA-001 fica na zona sul de Ilhéus, fora do caminho de vocês. No Carnaval, o movimento perto de Ilhéus e Itacaré deve ser maior.', 'Pimenta, novembro', 'https://pimenta.blog.br/2026/11/26/apos-dois-dias-de-paralisacao-empresa-retoma-obras-da-ba-001-em-ilheus/'],
  ],
  notas: [
    ['Motoristas', 'A PRF costuma recomendar uma parada a cada três horas. Troquem de motorista em cada uma, e quem sair do volante dorme. Os dois carros vão juntos, principalmente à noite.'],
    ['A comida do caminho', 'Vai de casa, então fica fora da conta. Até Santa Maria da Vitória são mais de 12 horas: o que estraga vai na caixa térmica com gelo, e o que leva maionese é melhor deixar. Água à mão em cada carro.'],
    ['O atalho por Ubaitaba', 'Tem 162 km, mas uns 28 são de chão entre Ubaitaba e Taboquinhas. Com carro cheio e chance de chuva, só vale se alguém da região disser que está bom.'],
    ['Por que não por Minas', 'A distância é parecida, 1.477 km. Só que a BR-251, depois de Montes Claros, teve 90 acidentes e 36 mortes de janeiro a maio de 2026.'],
    ['Na véspera', 'A lista acima é de 1º de janeiro e pode ter mudado. Olhem o Waze e liguem para a PRF, no 191, antes de sair de Goiânia e antes de sair de Jequié.'],
    ['O que a conta supõe', 'Só a ida, de Goiânia até a casa, e os passeios de carro em Itacaré. A viagem de volta fica de fora. As horas são estimadas, com paradas.'],
  ],
};

// ---- A COMIDA. Reais por adulto, por dia. Estimativas: troque à vontade. ----
const COMIDA = {
  dias: 4, crianca: .5, // do jantar do dia 7 ao almoço do dia 11; criança conta como meia
  modos: ['Cozinhando em casa', 'Só o almoço fora', 'Comendo fora'],
  refeicoes: [['Café da manhã', 10, 10, 20], ['Almoço', 15, 45, 45], ['Jantar', 17, 17, 70], ['Água e lanche', 8, 13, 20]],
  notas: [
    ['Cozinhando', 'A cesta básica de um adulto em Salvador custou R$ 745,62 em novembro, ou R$ 25 por dia. A conta usa o dobro, para caber churrasco, fruta, bebida e preço de cidade turística.'],
    ['Comendo fora', 'Prato feito ou por quilo sai de R$ 25 a R$ 40. Nos restaurantes, contem de R$ 60 a R$ 80 por pessoa. Peixe individual fica entre R$ 65 e R$ 95.'],
    ['O meio-termo', 'Café e jantar em casa, almoço na praia. Ninguém perde a manhã de maré baixa cozinhando.'],
    ['As crianças', 'Entram como meia porção cada uma, e o valor delas é dividido entre os oito adultos.'],
  ],
};

// ---- OS PASSEIOS. Nome, detalhe, preço, quantos, entra na conta? Preços achados em guias; confirmem na hora. ----
const PASSEIOS = [
  ['Cachoeira do Tijuípe', 'Entrada, dez pessoas', 30, 10, true],
  ['Estacionar nas praias', 'Ribeira, Engenhoca e Tijuípe, dois carros', 10, 6, true],
  ['Guia da Prainha', 'Quatro pessoas na trilha', 25, 4, false],
  ['Barco no Rio de Contas', 'Com agência, até a Cachoeira do Cleandro', 140, 10, false],
  ['Prancha a remo na Concha', 'Duas pranchas, uma hora', 50, 2, false],
  ['Restaurante de Itacarezinho', 'Entrada de oito adultos; quase tudo vira consumo', 350, 8, false],
];
