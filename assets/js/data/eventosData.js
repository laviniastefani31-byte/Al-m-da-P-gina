/**
 * DADOS REAIS: Eventos e Desafios Oficiais do Além da Página
 */

export const eventosReais = [
  // 1. EM ANDAMENTO (PRIMEIRO NA ORDEM)
  {
    id: "ev-amigo-secreto",
    titulo: "Amigo Secreto Literário",
    tipo: "Dinâmica Especial",
    categoria: "em_andamento",
    status: "Em andamento",
    data: "Data a confirmar",
    horario: "",
    imagem: "assets/images/evento_amigo_secreto.jpeg",
    descricao: "Troca de livros e carinho entre leitoras do Além da Página!",
    infoExtra: "A data ainda não está definida. Aguardando todas chegarem/receberem seus pares."
  },
  {
    id: "desafio-fit-setembro",
    titulo: "Desafio Fit — Setembro",
    tipo: "Desafio Saudável",
    categoria: "em_andamento",
    status: "Em andamento",
    data: "Até 27/09",
    horario: "",
    imagem: "assets/images/evento_fit.png",
    descricao: "Cuidando do corpo e da mente enquanto lemos! Participe e compartilhe sua rotina saudável com a comunidade.",
    infoExtra: "Encerra: 27/09."
  },

  // 2. PRÓXIMOS (DEPOIS DE EM ANDAMENTO)
  {
    id: "ev-bingo",
    titulo: "Bingo do Clube",
    tipo: "Evento Oficial",
    categoria: "proximo",
    status: "Próximo",
    data: "19/09",
    horario: "16h",
    imagem: "assets/images/evento_bingo.png",
    descricao: "Nosso encontro especial de Bingo do Clube! Prepare sua cartela e venha se divertir com a comunidade.",
    infoExtra: "Os prêmios serão informados no dia 15/09."
  },
  {
    id: "ev-halloween",
    titulo: "Amigo Secreto de Halloween",
    tipo: "Dinâmica Temática",
    categoria: "em_breve",
    status: "Em breve",
    data: "Em breve",
    horario: "",
    imagem: "assets/images/evento_halloween.png",
    descricao: "Troca literária especial com temática de mistério, fantasia e suspense!",
    infoExtra: ""
  },
  {
    id: "ev-grupo-aniversariantes",
    titulo: "Evento do Grupo de Aniversariantes",
    tipo: "Encontro Temático",
    categoria: "em_breve",
    status: "Em breve",
    data: "Em breve",
    horario: "",
    imagem: "assets/images/evento_aniversario.png",
    descricao: "Um evento especial para quem participa da vaquinha do grupo de aniversariantes, com uma comemoração preparada com muito carinho e prêmios incríveis! 🧡",
    infoExtra: ""
  },
  {
    id: "ev-natal",
    titulo: "Natal do Clube",
    tipo: "Festa de Fim de Ano",
    categoria: "em_breve",
    status: "Em breve",
    data: "Em breve",
    horario: "",
    imagem: "assets/images/evento_natal.png",
    descricao: "Nossa celebração natalina com leituras aconchegantes e muito carinho.",
    infoExtra: ""
  },
  {
    id: "ev-fim-ano",
    titulo: "Fim do Ano do Clube",
    tipo: "Retrospectiva Literária",
    categoria: "em_breve",
    status: "Em breve",
    data: "Em breve",
    horario: "",
    imagem: "assets/images/evento_fim_de_ano.png",
    descricao: "Uma comemoração especial para fechar o ano juntas, com momentos incríveis e prêmios incríveis para as participantes! 🧡",
    infoExtra: ""
  },
  {
    id: "ev-integrante-setembro",
    titulo: "Integrante do Mês — Setembro",
    tipo: "Reconhecimento da Comunidade",
    categoria: "em_breve",
    status: "Em breve",
    data: "Em breve",
    horario: "",
    imagem: "assets/images/aura_selo_oficial.png",
    descricao: "Votação e destaque para a leitora mais participativa de setembro.",
    infoExtra: ""
  },

  // 3. FINALIZADOS (POR ÚLTIMO NA ORDEM)
  {
    id: "desafio-fit-agosto",
    titulo: "Desafio Fit — Agosto",
    tipo: "Desafio Saudável",
    categoria: "encerrado",
    status: "Encerrado",
    data: "27/08",
    horario: "",
    imagem: "assets/images/evento_fit.png",
    descricao: "Desafio de bem-estar e saúde das leitoras concluído com sucesso!",
    infoExtra: "Encerrado em 27/08."
  },
  {
    id: "ev-semana-aniversario",
    titulo: "Semana de Aniversário do Clube",
    tipo: "Comemoração Especial",
    categoria: "encerrado",
    status: "Encerrado",
    data: "27 de Julho",
    horario: "",
    imagem: "assets/images/evento_aniversario.png",
    descricao: "Comemoração de 1 ano do Além da Página com muitas homenagens, prêmios e momentos inesquecíveis.",
    infoExtra: "Encerrado em 27/07."
  },
  {
    id: "ev-integrante-agosto",
    titulo: "Integrante do Mês — Agosto",
    tipo: "Reconhecimento da Comunidade",
    categoria: "encerrado",
    status: "Encerrado",
    data: "Agosto/2026",
    horario: "",
    imagem: "",
    descricao: "Reconhecimento das leitoras mais participativas e acolhedoras do mês de agosto!",
    infoExtra: "Vencedoras: Ellen e Mônica."
  }
];

export function getEventosPorCategoria(cat = 'todos') {
  if (cat === 'todos') {
    return eventosReais;
  }
  if (cat === 'em_andamento') {
    return eventosReais.filter(e => e.categoria === 'em_andamento');
  }
  if (cat === 'proximo') {
    return eventosReais.filter(e => e.categoria === 'proximo' || e.categoria === 'em_breve');
  }
  if (cat === 'encerrado') {
    return eventosReais.filter(e => e.categoria === 'encerrado');
  }
  return eventosReais.filter(e => e.categoria === cat);
}

export function getEventosReais() {
  return eventosReais;
}
