/**
 * DADOS MOCK OFICIAIS — Além da Página: Clube de Leitura
 * Estruturado para fácil substituição por Google Sheets no futuro.
 * Não contém dados sensíveis (sem telefone, sem endereço, sem dados financeiros).
 */

export const mockClubData = {
  // Configuração geral do clube
  info: {
    nome: "Além da Página",
    subtitulo: "Clube de Leitura",
    slogan: "Mais páginas, mais histórias.",
    boasVindas: "Um clube feito por leitoras, para leitoras. Aqui, cada página aproxima a gente ainda mais.",
    instagram: "@alem_dapagina",
    mascote: "Aura"
  },

  // 1. LEITURAS COLETIVAS (LCs)
  leituras: [
    {
      id: "lc-01",
      titulo: "A Biblioteca da Meia-Noite",
      autora: "Matt Haig",
      categoria: "Ficção Contemporânea",
      capaCor: "#8D5AA8",
      capaEmoji: "🌌",
      capaUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
      status: "atual", // atual, proxima, concluida
      statusLabel: "Leitura Atual 📖",
      periodo: "01/09 a 30/09",
      dataEncontro: "30/09 às 19:30",
      parceria: "Editora Bertrand Brasil",
      participantesCount: 38,
      descricao: "Entre a vida e a morte há uma biblioteca encantada onde cada livro oferece a chance de experimentar outra vida que você poderia ter vivido.",
      metaAtual: "Meta 3: Ler até o capítulo 28 para a discussão de quinta-feira!"
    },
    {
      id: "lc-02",
      titulo: "Daisy Jones & The Six",
      autora: "Taylor Jenkins Reid",
      categoria: "Ficção Musical / Drama",
      capaCor: "#F47A24",
      capaEmoji: "🎸",
      capaUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400",
      status: "proxima",
      statusLabel: "Próxima Leitura ✨",
      periodo: "05/10 a 31/10",
      dataEncontro: "31/10 às 20:00",
      parceria: "Editora Paralela",
      participantesCount: 45,
      descricao: "Uma narrativa eletrizante sobre a ascensão e queda de uma das bandas de rock mais famosas dos anos 1970.",
      metaAtual: "Inscrições abertas! Garanta seu exemplar com desconto do clube."
    },
    {
      id: "lc-03",
      titulo: "A Hipótese do Amor",
      autora: "Ali Hazelwood",
      categoria: "Romance / Comédia Romântica",
      capaCor: "#F28AA5",
      capaEmoji: "🧪",
      capaUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400",
      status: "concluida",
      statusLabel: "Concluída ⭐",
      periodo: "01/08 a 31/08",
      dataEncontro: "31/08 às 19:30",
      parceria: "Editora Arqueiro",
      participantesCount: 42,
      descricao: "Um namoro falso entre duas mentes brilhantes de STEM que resulta em faíscas apaixonantes e muitas risadas.",
      metaAtual: "Encontro final realizado com nota média 4.8/5!"
    },
    {
      id: "lc-04",
      titulo: "Amor & Gelato",
      autora: "Jenna Evans Welch",
      categoria: "Young Adult / Viagem",
      capaCor: "#7A9B72",
      capaEmoji: "🍦",
      capaUrl: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&q=80&w=400",
      status: "concluida",
      statusLabel: "Concluída ⭐",
      periodo: "01/07 a 31/07",
      dataEncontro: "30/07 às 19:00",
      parceria: "Editora Intrínseca",
      participantesCount: 35,
      descricao: "Um verão inesquecível na Itália com diários antigos, paisagens toscanas e muito gelato sabor pistache.",
      metaAtual: "Concluída com dinâmicas de fotos e receitas italianas!"
    },
    {
      id: "lc-05",
      titulo: "Teto Para Dois",
      autora: "Beth O'Leary",
      categoria: "Romance Contemporâneo",
      capaCor: "#C8A9D8",
      capaEmoji: "🛏️",
      capaUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=400",
      status: "concluida",
      statusLabel: "Concluída ⭐",
      periodo: "01/06 a 30/06",
      dataEncontro: "28/06 às 20:00",
      parceria: "Editora Intrínseca",
      participantesCount: 39,
      descricao: "Eles dividem a mesma cama em horários opostos e se comunicam apenas através de post-its coloridos.",
      metaAtual: "Concluída com noite de post-its literários!"
    }
  ],

  // 2. EVENTOS DO CLUBE
  eventos: [
    {
      id: "ev-01",
      titulo: "Chá Virtual das Leitoras & Discussão Final",
      data: "30 de Setembro",
      dataNum: "2026-09-30",
      horario: "19:30",
      tipo: "Google Meet",
      descricao: "Encontro oficial para debatermos todas as teorias e emoções de 'A Biblioteca da Meia-Noite'. Venha com sua xícara de chá ou café favorito!",
      premios: "🎁 Sorteio de 1 Box Especial de Marcadores e Mimos",
      link: "#participar",
      status: "confirmado"
    },
    {
      id: "ev-02",
      titulo: "Noite de Trivia Literária & Jogos",
      data: "14 de Outubro",
      dataNum: "2026-10-14",
      horario: "20:00",
      tipo: "Discord / Meet",
      descricao: "Quiz divertido com perguntas sobre os livros já lidos no clube e cultura pop. Acumula pontos em dobro no ranking!",
      premios: "🎁 Vale-Livro de R$ 50 para a equipe vencedora",
      link: "#participar",
      status: "confirmado"
    },
    {
      id: "ev-03",
      titulo: "Clube do Livro & Cinema: Adaptações",
      data: "28 de Outubro",
      dataNum: "2026-10-28",
      horario: "19:00",
      tipo: "Watch Party",
      descricao: "Sessão especial de cinema assistindo à adaptação do nosso livro favorito com chat aberto e pipoca.",
      premios: "🎁 Kit Scrapbook Literário com Washi Tapes e Adesivos da Aura",
      link: "#participar",
      status: "em_breve"
    }
  ],

  // 3. PARTICIPANTES
  participantes: [
    {
      id: "usr-01",
      nome: "Mariana Albuquerque",
      instagram: "@mari.literaria",
      lcs: 14,
      pontos: 185,
      nivel: "Mestra das Páginas 👑",
      corAvatar: "#F47A24",
      foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-02",
      nome: "Beatriz Nogueira",
      instagram: "@bia_entrelivros",
      lcs: 12,
      pontos: 165,
      nivel: "Leitora Voraz 📚",
      corAvatar: "#F28AA5",
      foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-03",
      nome: "Camila Guimarães",
      instagram: "@mila.reads",
      lcs: 11,
      pontos: 150,
      nivel: "Leitora Voraz 📚",
      corAvatar: "#8D5AA8",
      foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-04",
      nome: "Juliana Duarte",
      instagram: "@ju.entreaspas",
      lcs: 10,
      pontos: 135,
      nivel: "Devoradora de Capítulos ✨",
      corAvatar: "#7A9B72",
      foto: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-05",
      nome: "Larissa Menezes",
      instagram: "@lari.paginas",
      lcs: 9,
      pontos: 120,
      nivel: "Devoradora de Capítulos ✨",
      corAvatar: "#F6D365",
      foto: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-06",
      nome: "Fernanda Costa",
      instagram: "@nanda_livros",
      lcs: 8,
      pontos: 110,
      nivel: "Amiga dos Livros 🧡",
      corAvatar: "#F47A24",
      foto: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-07",
      nome: "Carolina Prado",
      instagram: "@carol.lendo",
      lcs: 7,
      pontos: 95,
      nivel: "Amiga dos Livros 🧡",
      corAvatar: "#C8A9D8",
      foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-08",
      nome: "Isabela Rocha",
      instagram: "@isa.books",
      lcs: 6,
      pontos: 85,
      nivel: "Amiga dos Livros 🧡",
      corAvatar: "#F8C8D5",
      foto: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-09",
      nome: "Rafaela Silveira",
      instagram: "@rafa_leitora",
      lcs: 5,
      pontos: 70,
      nivel: "Nova Exploradora 🌿",
      corAvatar: "#7A9B72",
      foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "usr-10",
      nome: "Gabriela Farias",
      instagram: "@gabi.estantedelivros",
      lcs: 4,
      pontos: 60,
      nivel: "Nova Exploradora 🌿",
      corAvatar: "#8D5AA8",
      foto: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200"
    }
  ],

  // 4. SORTEIOS
  sorteios: [
    {
      id: "sort-01",
      nome: "Box Especial 'Daisy Jones & The Six' + Brindes",
      premio: "Edição Especial de Colecionador + Ecobag do Clube + Marcador Bordado",
      dataSorteio: "10 de Outubro de 2026",
      status: "ativo",
      participantesCount: 34,
      regras: "Válido para leitoras inscritas na LC de Outubro com resenha da LC anterior.",
      imagem: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "sort-02",
      nome: "Kit Papelaria Literária da Aura",
      premio: "Caderno artesanal pautado, 5 rolos de Washi Tape e cartela de adesivos da mascote",
      dataSorteio: "22 de Outubro de 2026",
      status: "ativo",
      participantesCount: 29,
      regras: "Participar do encontro virtual de Trivia e comentar na publicação oficial.",
      imagem: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "sort-03",
      nome: "Vale-Livro de R$ 100 na Livraria Parceira",
      premio: "Cupom de R$ 100 para escolher qualquer livro da estante dos sonhos",
      dataSorteio: "31 de Agosto de 2026",
      status: "encerrado",
      participantesCount: 41,
      ganhadora: "Beatriz Nogueira (@bia_entrelivros)",
      imagem: "https://images.unsplash.com/photo-1507842229451-79b1be8d5bf6?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "sort-04",
      nome: "Vela Aromática Literária 'Cheiro de Livro Novo'",
      premio: "Vela artesanal de baunilha e folhas secas em pote de cerâmica decorado",
      dataSorteio: "15 de Julho de 2026",
      status: "encerrado",
      participantesCount: 38,
      ganhadora: "Juliana Duarte (@ju.entreaspas)",
      imagem: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400"
    }
  ],

  // 5. ANIVERSARIANTES
  aniversariantes: [
    { id: "aniv-01", nome: "Mariana Albuquerque", dia: 12, mes: 9, recado: "Muitos anos de vida e histórias infinitas! 🎂" },
    { id: "aniv-02", nome: "Larissa Menezes", dia: 18, mes: 9, recado: "Que este novo ciclo traga leituras inesquecíveis! ✨" },
    { id: "aniv-03", nome: "Camila Guimarães", dia: 25, mes: 9, recado: "Parabéns, nossa devoradora de romances favorita! 🧡" },
    { id: "aniv-04", nome: "Beatriz Nogueira", dia: 4, mes: 10, recado: "Um abraço literário quentinho para você! ☕" },
    { id: "aniv-05", nome: "Fernanda Costa", dia: 17, mes: 10, recado: "Muita luz, livros cheirosos e felicidades! 🌸" },
    { id: "aniv-06", nome: "Carolina Prado", dia: 29, mes: 10, recado: "Mais páginas viradas e muitos sonhos realizados! 🎁" },
    { id: "aniv-07", nome: "Isabela Rocha", dia: 8, mes: 11, recado: "Parabéns por iluminar nosso clube com seu sorriso! 🌟" },
    { id: "aniv-08", nome: "Gabriela Farias", dia: 22, mes: 11, recado: "Que a vida lhe dê os melhores enredos sempre! 📖" },
    { id: "aniv-09", nome: "Juliana Duarte", dia: 15, mes: 12, recado: "Um Natal e aniversário cheios de magia literária! 🎄" },
    { id: "aniv-10", nome: "Rafaela Silveira", dia: 5, mes: 1, recado: "Começando o ano com festa e muito carinho! 🎉" }
  ],

  // 6. REGRAS DE PONTUAÇÃO DO RANKING
  regrasPontos: [
    { acao: "Participar da Leitura Coletiva (LC)", pontos: 10, icone: "📚" },
    { acao: "Fazer Resenha do Livro", pontos: 10, icone: "✍️" },
    { acao: "Participar de Encontro Virtual", pontos: 5, icone: "☕" },
    { acao: "Participar de Evento Especial", pontos: 5, icone: "🎉" },
    { acao: "Participar de Dinâmica ou Quiz", pontos: 5, icone: "🎲" }
  ]
};
