// As praias, uma a uma. Lido em guias e mapas em 01/01/2027; preços são os últimos que apareceram e podem mudar no Carnaval.
// carro e pe: minutos desde a casa. fatos: as quatro respostas rápidas do alto da página.
const PRAIAS = [
  {
    id: 'concha', foto: 'concha', nome: 'Praia da Concha', curto: 'Concha', carro: 12, pe: 0, km: 8.5, parar: [-14.2759, -38.98749], dia: 7,
    como: '12 minutos da casa. Barracas, prancha a remo e caiaque.', fala: 'Mar quase sem onda, no encontro com o Rio de Contas. É a melhor praia para ficar com criança.',
    fatos: [['12 min', 'de carro, e já é areia'], ['Calmo', 'o mar'], ['Ótima', 'para criança pequena'], ['Tem', 'barraca e restaurante']],
    abre: 'É a praia mais fácil da viagem: o carro para perto, o mar é manso e dá para almoçar ali mesmo.',
    itens: [
      ['Como chegar', 'De carro até a areia', 'São 8,5 km. Quem estiver no centro vai a pé em uns 11 minutos. Não tem trilha.'],
      ['O mar', 'Enseada calma', 'Quase não há onda. Só não cheguem perto da boca do Rio de Contas, onde a correnteza é forte.'],
      ['O que tem', 'Barracas, restaurantes e cadeiras', 'É a praia com mais estrutura. Alugam prancha a remo, caiaque e canoa havaiana na areia.'],
      ['Quanto custa', 'Prancha a remo, R$ 50 a hora', 'A canoa havaiana sai por R$ 60 por pessoa, por hora. Um decreto da prefeitura de 2026 proíbe exigir consumo mínimo para usar mesa e cadeira.'],
      ['Melhor hora', 'Fim de tarde', 'No canto esquerdo sobe um caminho de pedras até a Ponta do Xaréu, com 4 minutos de caminhada. É de graça e enche no pôr do sol, às 18:09.'],
    ],
    lado: [['resende', '17 minutos a pé, passando pela Pituba']],
  },
  {
    id: 'resende', foto: 'resende', nome: 'Resende', curto: 'Resende', carro: 10, pe: 9, km: 7.9, parar: [-14.2811, -38.98951], dia: 8,
    como: '10 minutos de carro até a Pituba e 9 a pé.', fala: 'Coqueiro, pedra e piscina natural quando a maré desce.',
    fatos: [['10 + 9', 'minutos, de carro e a pé'], ['Médio', 'o mar, com corrente'], ['Só nas piscinas', 'para criança, com adulto junto'], ['Uma', 'barraca simples']],
    abre: 'Pequena, com coqueiros altos. Na maré baixa o mar deixa piscinas entre as pedras, no canto direito.',
    itens: [
      ['Como chegar', 'A pé, desde o fim da Pituba', 'São 700 metros. Na praia não há vaga: o carro fica na rua Caminho das Praias ou na Pituba.'],
      ['O mar', 'Onda média, fundo de areia', 'Dá banho, mas tem corrente. As escolas de surfe usam a praia nos dias pequenos.'],
      ['Com criança', 'Só nas piscinas', 'E só com a maré baixa. Fora delas, o mar pede cuidado.'],
      ['O que tem', 'Uma barraca rústica', 'Bebida, petisco e tapioca. Não tem bica de água doce.'],
      ['Melhor hora', 'Segunda, perto das 10:35', 'É a hora da maré baixa, com 0,4 metro. Cheguem uma hora antes.'],
    ],
    lado: [['tiririca', '5 minutos a pé, pelas pedras ou pela rua'], ['concha', '17 minutos a pé']],
  },
  {
    id: 'tiririca', foto: 'tiririca', nome: 'Tiririca', curto: 'Tiririca', carro: 11, pe: 0, km: 8.3, parar: [-14.2866, -38.9866], dia: 8,
    como: '11 minutos da casa. Mar forte.', fala: 'A onda dos campeonatos de surfe. Para a família, é praia de assistir da areia.',
    fatos: [['11 min', 'de carro, e para perto'], ['Forte', 'o mar, o ano todo'], ['Não', 'para criança pequena'], ['Tem', 'barraca e bica']],
    abre: 'É a praia do surfe em Itacaré. A faixa de areia é curta e a graça é ver quem sabe.',
    itens: [
      ['Como chegar', 'De carro ou a pé pelo Resende', 'O carro para bem perto, mas na alta temporada é difícil achar vaga. Vão cedo ou deixem o carro na Ribeira.'],
      ['O mar', 'Onda forte e correnteza', 'Banho só para quem nada bem. Iniciante no surfe entra apenas em dia pequeno.'],
      ['O que tem', 'Barraca com comida e bica', 'Há água doce para tirar o sal, aluguel de prancha, escola de surfe e uma pista de skate de frente para o mar.'],
      ['Ao lado', 'Costa, só para olhar', 'A praia seguinte é linda e vazia, e tem motivo: a correnteza é tão forte que a prefeitura não recomenda o banho. Não entrem.'],
      ['Melhor hora', 'Fim de tarde', 'É quando mais gente surfa. No roteiro vocês passam no fim da manhã de segunda.'],
    ],
    lado: [['resende', '5 minutos a pé'], ['ribeira', '8 minutos a pé, passando pela Costa']],
  },
  {
    id: 'ribeira', foto: 'ribeira', nome: 'Ribeira', curto: 'Ribeira', carro: 12, pe: 0, km: 8.7, parar: [-14.2904, -38.9855], dia: 8,
    como: '12 minutos da casa. Quiosques e restaurantes.', fala: 'Um riacho de água doce cruza a areia antes de chegar ao mar.',
    fatos: [['12 min', 'de carro, e já é areia'], ['Calmo', 'o mar, quase sempre'], ['Ótima', 'para criança pequena'], ['Tem', 'almoço na areia']],
    abre: 'Na maré baixa o riacho vira uma lagoa rasa na ponta da praia. É onde as crianças ficam.',
    itens: [
      ['Como chegar', 'Última praia da rua', 'Asfalto até o fim. O estacionamento é pequeno e lota em feriado. Quem vier a pé do centro leva uns 25 minutos.'],
      ['O mar', 'Protegido, com onda pequena', 'Calmo na maior parte do ano. Mesmo assim, criança na água, adulto do lado.'],
      ['O que tem', 'Moqueca, peixe frito e cadeira', 'As barracas servem almoço de verdade. Ao lado há tirolesa e arvorismo, na Mata Atlântica.'],
      ['Quanto custa', 'Estacionar, perto de R$ 10', 'Pode subir no Carnaval. Levem dinheiro trocado. O preço da tirolesa, perguntem na hora.'],
      ['Melhor hora', 'Maré baixa, para a lagoa', 'Na segunda ela é às 10:35, e a lagoa dura até perto do meio-dia. O roteiro chega às 13h. Quem estiver com criança pode ir direto para a Ribeira e esperar o grupo lá.'],
      ['O que fazer', 'Siríaco, a 15 minutos de trilha', 'Praia minúscula e deserta, que some na maré alta. Os guias recomendam ir com alguém que conheça.'],
    ],
    lado: [['tiririca', '8 minutos a pé, passando pela Costa'], ['prainha', '40 minutos de trilha, com guia']],
  },
  {
    id: 'prainha', foto: 'prainha', nome: 'Prainha', curto: 'Prainha', carro: 12, pe: 40, km: 8.7, parar: [-14.2904, -38.9855], dia: 8,
    como: '12 minutos de carro até a Ribeira e 40 de trilha, com guia.', fala: 'O cartão-postal: uma meia-lua de areia cercada de coqueiros.',
    fatos: [['12 + 40', 'minutos, de carro e a pé'], ['Forte', 'o mar, com corrente'], ['Não', 'para criança pequena'], ['Uma', 'barraca, com banheiro']],
    abre: 'É a praia da foto de abertura deste site. Para chegar, ou se anda na mata, ou se paga para entrar pelo condomínio.',
    itens: [
      ['Como chegar', 'Trilha de 2,8 km desde a Ribeira', 'Sobe e desce, cruza riachos e não tem placa nas bifurcações. Dizem de 40 a 50 minutos. Vão em grupo, com guia.'],
      ['Sem trilha', 'Pelo Restaurante Grauçá', 'Cobra R$ 60 por pessoa, que viram consumo. Entra de carro pelo condomínio e anda 10 minutos. Precisa reservar: (73) 98854-5989.'],
      ['O mar', 'Onda forte e correnteza', 'É praia de surfe. Banho, só na beira.'],
      ['O que tem', 'Uma barraca, chuveiro e banheiro', 'Água de coco, fruta, queijo assado e bebida. Levem lanche, porque pode faltar.'],
      ['Quanto custa', 'Guia, de R$ 20 a R$ 25 por pessoa', 'É o preço do guia particular. Com agência, de R$ 60 a R$ 80.'],
      ['Melhor hora', 'Sair da Ribeira até 14:30', 'E começar a volta até 16:30. Às 18:09 o sol se põe, e a mata escurece antes.'],
      ['Ao lado', 'São José, pelo canto direito', 'Uma trilha curta leva até lá. É pequena, cortada por um rio, e na maré baixa tem piscina nas pedras.'],
    ],
    lado: [['ribeira', '40 minutos de trilha']],
  },
  {
    id: 'jeribucacu', foto: 'jeribucacu', nome: 'Jeribucaçu', curto: 'Jeribucaçu', carro: 9, pe: 30, km: 3.3, parar: [-14.33235, -39.00492], dia: 10,
    como: 'A mais perto da casa: 9 minutos de carro e uns 30 de trilha.', fala: 'Um rio cruza a areia antes de chegar ao mar. Dá para escolher entre água doce e salgada.',
    fatos: [['9 + 30', 'minutos, de carro e a pé'], ['Forte', 'o mar; o rio é raso'], ['Só as maiores', 'entre as crianças, pela trilha'], ['Uma', 'barraca, sem banheiro']],
    abre: 'É a mais perto da casa em distância, a 3,3 km. O rio faz uma piscina morna e rasa antes do mar.',
    itens: [
      ['Como chegar', 'Estrada de chão e 1,5 km de trilha', 'O carro fica no estacionamento da entrada. A descida é íngreme e escorrega depois da chuva. De 25 a 30 minutos.'],
      ['O mar', 'Onda forte e correnteza', 'O banho bom é no rio, perto da foz.'],
      ['Com criança', 'As maiores, sim', 'O rio é ótimo para elas. Para as pequenas, a volta é uma subida puxada: melhor Ribeira ou Concha.'],
      ['O que tem', 'Uma barraca rústica', 'Peixe na brasa, tapioca e bebida, na temporada. Não tem banheiro. Levem dinheiro, porque cartão nem sempre passa.'],
      ['Quanto custa', 'Estacionar, R$ 10 por carro', 'Pode subir no Carnaval. Guia não é obrigatório, porque a trilha é marcada.'],
      ['Melhor hora', 'De manhã', 'Há mais sombra na descida, e a subida de volta pega menos sol.'],
      ['O que fazer', 'Arruda e Cachoeira da Usina', 'A Praia do Arruda fica a 15 minutos, com piscinas na maré baixa. A cachoeira, a uma hora de trilha. Para essas, levem guia.'],
    ],
    lado: [],
  },
  {
    id: 'engenhoca', foto: 'engenhoca', nome: 'Engenhoca', curto: 'Engenhoca', carro: 11, pe: 15, km: 9.6, parar: [-14.35765, -39.00752], dia: 10,
    como: '11 minutos de carro e 15 de trilha plana.', fala: 'Mata fechada no caminho e, na chegada, um riozinho correndo em frente ao mar.',
    fatos: [['11 + 15', 'minutos, de carro e a pé'], ['Médio', 'o mar, com onda longa'], ['No riacho', 'para criança; no mar, com cuidado'], ['Duas', 'barracas simples']],
    abre: 'A primeira das quatro praias da mesma trilha. Tem formato de meia-lua e onda comprida, boa de ver e de aprender.',
    itens: [
      ['Como chegar', 'Trilha fácil de 1,1 km', 'O carro fica num recuo com placa, na BA-001. Na bifurcação, sigam pela esquerda. No mapa dá 15 minutos; um guia conta 30 a 40, sem pressa.'],
      ['O mar', 'Onda longa e constante', 'Em alguns dias fica forte. Olhem antes de entrar.'],
      ['Com criança', 'O riacho resolve', 'A água doce corre no canto sul, rasa, em frente ao mar.'],
      ['O que tem', 'Duas barracas com cadeira', 'Comida, bebida, coco e aluguel de prancha. Não tem banheiro.'],
      ['Quanto custa', 'Estacionar, de R$ 10 a R$ 15', 'Paga-se ao guardador. A trilha é de graça e não exige guia.'],
      ['Melhor hora', 'Quarta, às 9h', 'Com a maré descendo, para chegar às piscinas da Camboinha às 11:35.'],
    ],
    lado: [['havaizinho', '15 minutos a pé, pela mesma trilha']],
  },
  {
    id: 'havaizinho', foto: 'havaizinho', nome: 'Havaizinho', curto: 'Havaizinho', carro: 11, pe: 10, km: 9.6, parar: [-14.35765, -39.00752], dia: 10,
    como: 'Mesmo estacionamento da Engenhoca e 10 minutos a pé.', fala: 'Enseada pequena, gramado até a areia e peixe assado na folha de bananeira.',
    fatos: [['11 + 10', 'minutos, de carro e a pé'], ['Com corrente', 'o mar, nas pontas'], ['Nas piscinas', 'para criança, na maré baixa'], ['Simples', 'barraca na temporada']],
    abre: 'Espremida entre dois morros de mata. Há quem ache a mais bonita das quatro.',
    itens: [
      ['Como chegar', 'Trilha de 800 metros', 'Mesmo estacionamento da Engenhoca. Na bifurcação, sigam pela direita. No caminho há um mirante natural.'],
      ['O mar', 'Corrente nas pontas', 'O banho seguro é nas piscinas transparentes, que só aparecem na maré baixa.'],
      ['O que tem', 'Peixe, petisco e coco', 'As barracas são simples e abrem na temporada. Não tem banheiro. Levem dinheiro.'],
      ['Quanto custa', 'Nada além do estacionamento', 'É o mesmo da Engenhoca: uma parada vale para as três praias.'],
      ['Melhor hora', 'Quarta, das 10h às 12:30', 'A maré mais baixa é às 11:35, com 0,5 metro.'],
    ],
    lado: [['engenhoca', '15 minutos a pé'], ['camboinha', '10 minutos a pé']],
  },
  {
    id: 'camboinha', foto: 'camboinha', nome: 'Camboinha', curto: 'Camboinha', carro: 11, pe: 20, km: 9.6, parar: [-14.35765, -39.00752], dia: 10,
    como: 'Só a pé: 10 minutos depois do Havaizinho.', fala: 'Sem barraca e quase sem gente. Na maré baixa, as pedras guardam piscinas.',
    fatos: [['11 + 20', 'minutos, de carro e a pé'], ['Aberto', 'o mar, com muita pedra'], ['Com ajuda', 'para criança passar nas pedras'], ['Nada', 'nem barraca, nem banheiro']],
    abre: 'É a mais vazia das quatro. Serve para ver, descansar e mergulhar de máscara nas poças.',
    itens: [
      ['Como chegar', 'Pelo Havaizinho', 'São mais 550 metros, com um trecho de pedra. Carro não chega.'],
      ['O mar', 'Aberto e cercado de pedra', 'Não é praia de nadar. Na maré alta, as pedras ficam perigosas.'],
      ['O que tem', 'Nada', 'Levem água e lanche, e tragam o lixo de volta.'],
      ['Melhor hora', 'Quarta, às 11:35', 'É a maré baixa do dia. Uma hora antes e uma depois ainda servem.'],
    ],
    lado: [['havaizinho', '10 minutos a pé'], ['itacarezinho', '20 minutos a pé, pela trilha']],
  },
  {
    id: 'itacarezinho', foto: 'itacarezinho', nome: 'Itacarezinho', curto: 'Itacarezinho', carro: 12, pe: 15, km: 10.4, parar: [-14.36473, -39.00963], dia: 9,
    como: '12 minutos de carro e 15 de ladeira a pé, ou estacionamento pago.', fala: 'Três quilômetros e meio de areia para andar até cansar.',
    fatos: [['12 + 15', 'minutos, de carro e a pé'], ['Com onda', 'e areia larga'], ['Só na beira', 'para criança, com adulto junto'], ['Caro', 'um só restaurante']],
    abre: 'A maior praia da região. Mesmo com a maré cheia sobra areia, com coqueiro até perder de vista.',
    itens: [
      ['Como chegar', 'Ladeira de 900 metros', 'Dá para deixar o carro de graça na estrada, perto da portaria, e descer a pé. A volta é subida.'],
      ['Descer de carro', 'De R$ 100 a R$ 200', 'É o preço do estacionamento do restaurante. O valor mais alto é de um relato de agosto de 2026.'],
      ['O mar', 'Os guias discordam', 'Um diz que é mais calmo que nas vizinhas; outro, que não é mar para iniciante. Olhem na hora e fiquem na beira.'],
      ['O que tem', 'Um restaurante grande', 'A entrada vai de R$ 350 a R$ 480 por pessoa, quase toda em consumo. Para dez, fica caro: levem lanche e almocem na cachoeira.'],
      ['Melhor hora', 'Terça, a partir das 9:30', 'De manhã, com a maré descendo até 11:04.'],
      ['O que fazer', 'Andar até a queda d’água', 'Na época de chuva, uma cachoeira pequena cai direto na areia.'],
    ],
    lado: [['camboinha', '20 minutos a pé, pela trilha'], ['tijuipe', '7 minutos de carro']],
  },
  {
    id: 'tijuipe', foto: 'tijuipe', nome: 'Cachoeira do Tijuípe', curto: 'Tijuípe', carro: 18, pe: 5, km: 17.1, parar: [-14.40765, -39.04909], dia: 9, rio: true,
    como: '18 minutos da casa, no rumo de Ilhéus.', fala: 'Um paredão largo de água no meio da mata, com poço para banho.',
    fatos: [['18 + 5', 'minutos, de carro e a pé'], ['Água doce', 'com corda no poço'], ['Boa', 'para criança, com adulto junto'], ['Tem', 'restaurante na reserva']],
    abre: 'Não é praia, mas entra no dia de Itacarezinho: fica 7 minutos depois, na mesma estrada.',
    itens: [
      ['Como chegar', 'Carro na porta e trilha curta', 'São 400 metros. A descida tem pedra e buraco, então vão de tênis.'],
      ['A água', 'Poço para banho', 'Há corda para quem não nada e salva-vidas, segundo quem visitou.'],
      ['O que tem', 'Restaurante dentro da reserva', 'Tem fama de demorar. Peçam o almoço assim que chegarem.'],
      ['Quanto custa', 'R$ 30 por pessoa', 'Perguntem se criança paga menos. Do lado de fora, um guardador cobra perto de R$ 10 por carro.'],
      ['Melhor hora', 'Das 9h às 17h', 'É o horário de funcionamento. No roteiro, vocês chegam às 12:30.'],
    ],
    lado: [['itacarezinho', '7 minutos de carro']],
  },
];

// Praias que aparecem no mapa e na sequência, sem página própria.
const OUTRAS = { costa: 'Costa', saojose: 'São José' };

// Quem é vizinha de quem. Cada número é o tempo a pé entre uma e outra.
const VIZINHAS = [
  { t: 'Na cidade, uma depois da outra', x: 'De Resende a Ribeira são 13 minutos de caminhada. Dá para fazer as quatro numa manhã.', l: ['concha', '17 min a pé', 'resende', '5 min a pé', 'tiririca', '5 min a pé', 'costa', '3 min a pé', 'ribeira', '40 min de trilha', 'prainha', 'trilha curta', 'saojose'] },
  { t: 'Na mesma trilha', x: 'Um estacionamento serve para as três primeiras. Itacarezinho também tem entrada própria, na estrada.', l: ['engenhoca', '15 min a pé', 'havaizinho', '10 min a pé', 'camboinha', '20 min a pé', 'itacarezinho'] },
];

const ESCOLHA = [
  ['Com criança pequena', 'Concha e Ribeira. Mar calmo, comida perto e carro na porta.', ['concha', 'ribeira']],
  ['Piscina natural', 'Resende, Havaizinho e Camboinha, sempre na maré baixa.', ['resende', 'havaizinho', 'camboinha']],
  ['Água doce', 'Ribeira e Jeribucaçu têm rio na areia. O Tijuípe é cachoeira.', ['ribeira', 'jeribucacu', 'tijuipe']],
  ['Almoçar na areia', 'Ribeira, com moqueca, ou Concha, com mais opção.', ['ribeira', 'concha']],
  ['Pouca gente', 'Camboinha, sem barraca nenhuma.', ['camboinha']],
  ['Ver surfe', 'Tiririca, no fim da tarde.', ['tiririca']],
  ['Andar muito', 'Itacarezinho, com 3,5 km de areia.', ['itacarezinho']],
];

// O mapa que se percorre rolando. ver: o que a câmera enquadra. ir: botões para abrir no Google Maps.
const CAMINHOS = [
  { h: 'De longe', t: 'Uma estrada liga tudo', x: 'É a BA-001. Da casa, para o norte fica a cidade, com as praias de ir a pé. Para o sul, no rumo de Ilhéus, ficam as praias de trilha e a cachoeira.', ver: ['concha', 'tijuipe', 'casa'] },
  { h: 'A casa', t: 'Marambaia', x: 'O bairro fica ao lado da BA-001. O último quilômetro é de chão, sem luz. Mercado, padaria e posto estão na entrada. O ponto no mapa é aproximado: o caminho certo é o que a Val mandar.', ver: ['casa', 'mercado', 'posto'], folga: 2.2, rota: 'mercado' },
  { h: '10 minutos', t: 'Centro e Pituba', x: 'Restaurantes, bancos, supermercado e o hospital. A Ponta do Xaréu, do pôr do sol, fica na beira da Concha.', ver: ['centro', 'pituba', 'resende'], folga: 1, rota: 'centro', ir: [['Pituba', -14.2811, -38.98951], ['Xaréu', -14.27488, -38.99114], ['Hospital', -14.27843, -38.99646]] },
  { h: '12 minutos', t: 'Da Concha à Ribeira', x: 'Cinco praias seguidas. Da Concha ao Resende são 17 minutos a pé. Daí em diante, de 3 a 5 minutos entre uma e outra. Na Costa, não entrem no mar.', ver: ['concha', 'resende', 'tiririca', 'costa', 'ribeira'], rota: 'ribeira', pe: ['concha-resende', 'resende-tiririca', 'tiririca-costa', 'costa-ribeira'], praias: ['concha', 'resende', 'tiririca', 'ribeira'] },
  { h: '12 + 40 minutos', t: 'Prainha e São José', x: 'A trilha sai do canto direito da Ribeira e não tem placa. Vão com guia.', ver: ['ribeira', 'prainha', 'saojose'], rota: 'ribeira', pe: ['ribeira-prainha'], praias: ['prainha'] },
  { h: '9 + 30 minutos', t: 'Jeribucaçu', x: 'A mais perto da casa, e sem vizinha. Chão até o estacionamento e trilha de descida até o rio.', ver: ['casa', 'jeribucacu'], rota: 'jeribucacu', pe: ['p_jeri-jeribucacu'], praias: ['jeribucacu'] },
  { h: '11 + 15 minutos', t: 'As quatro da mesma trilha', x: 'Um estacionamento na BA-001 serve para Engenhoca, Havaizinho e Camboinha. Mais 20 minutos a pé e se chega a Itacarezinho.', ver: ['engenhoca', 'havaizinho', 'camboinha', 'itacarezinho', 'p_engenhoca'], rota: 'engenhoca', pe: ['p_enge-engenhoca', 'engenhoca-havaizinho', 'p_enge-havaizinho', 'havaizinho-camboinha'], praias: ['engenhoca', 'havaizinho', 'camboinha', 'itacarezinho'] },
  { h: '18 minutos', t: 'Cachoeira do Tijuípe', x: 'Sete minutos depois de Itacarezinho, na mesma estrada. Logo adiante há um posto.', ver: ['itacarezinho', 'tijuipe'], rota: 'tijuipe', praias: ['tijuipe'] },
];

// Lado a lado: mar, criança pequena, comida, quanto custa.
const COMPARA = {
  concha: ['Calmo', 'Sim', 'Barracas e restaurantes', 'Nada'],
  ribeira: ['Calmo', 'Sim', 'Almoço na areia', 'Estacionar, R$ 10'],
  resende: ['Médio, com corrente', 'Só nas piscinas', 'Uma barraca', 'Nada'],
  tiririca: ['Forte', 'Não', 'Barraca', 'Nada'],
  prainha: ['Forte', 'Não', 'Uma barraca', 'Guia, R$ 20 a R$ 25 cada um'],
  jeribucacu: ['Forte; o rio é raso', 'Só as maiores', 'Uma barraca', 'Estacionar, R$ 10'],
  engenhoca: ['Médio', 'No riacho', 'Duas barracas', 'Estacionar, R$ 10 a R$ 15'],
  havaizinho: ['Corrente nas pontas', 'Nas piscinas', 'Barraca na temporada', 'O mesmo estacionamento'],
  camboinha: ['Aberto, com pedra', 'Com ajuda', 'Nada', 'O mesmo estacionamento'],
  itacarezinho: ['Com onda', 'Na beira', 'Um restaurante, caro', 'Nada, descendo a pé'],
  tijuipe: ['Poço com corda', 'Com adulto junto', 'Restaurante', 'Entrada, R$ 30 cada um'],
};
