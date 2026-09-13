/**
 * DADOS REAIS: Sorteios e Prêmios Oficiais do Além da Página
 * 
 * Regra:
 * - Prêmios da Comemoração de 1 Ano cadastrados individualmente.
 * - Quem forneceu é indicado como FORNECEDOR/DOADOR (NUNCA como ganhador).
 * - Outros sorteios/prêmios encerrados do clube cadastrados com status Encerrado.
 */

export const sorteiosReais = [
  // === PRÊMIOS DA COMEMORAÇÃO DE 1 ANO ===
  {
    id: "premio-1ano-01",
    titulo: "Livro",
    categoria: "1ano",
    fornecidoPor: "Nathalia",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-02",
    titulo: "Caneca",
    categoria: "1ano",
    fornecidoPor: "Clube Além da Página",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-03",
    titulo: "Livro",
    categoria: "1ano",
    fornecidoPor: "Talita",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-04",
    titulo: "Livro",
    categoria: "1ano",
    fornecidoPor: "Duda",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-05",
    titulo: "Caneca",
    categoria: "1ano",
    fornecidoPor: "Gabi",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-06",
    titulo: "Vela",
    categoria: "1ano",
    fornecidoPor: "Maria Fernanda",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-07",
    titulo: "Item de Decoração",
    categoria: "1ano",
    fornecidoPor: "Sabrina",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-08",
    titulo: "Capa para Kindle de Crochê",
    categoria: "1ano",
    fornecidoPor: "Bianca Dantas",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-09",
    titulo: "3 Capas para Kindle de Crochê",
    categoria: "1ano",
    fornecidoPor: "Leidimari",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-10",
    titulo: "Kit de Post-its",
    categoria: "1ano",
    fornecidoPor: "Malu",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-11",
    titulo: "Capa Rosa para Kindle Paperwhite",
    categoria: "1ano",
    fornecidoPor: "Hellen",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-12",
    titulo: "Caderno Personalizado do Clube",
    categoria: "1ano",
    fornecidoPor: "Lavínia",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-13",
    titulo: "Marcador de Harry Potter",
    categoria: "1ano",
    fornecidoPor: "Angélica",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-14",
    titulo: "Contador de Livros",
    categoria: "1ano",
    fornecidoPor: "Moni",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-15",
    titulo: "Luminária",
    categoria: "1ano",
    fornecidoPor: "Drielly",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },
  {
    id: "premio-1ano-16",
    titulo: "Item de Papelaria",
    categoria: "1ano",
    fornecidoPor: "Tatiane",
    status: "Encerrado",
    evento: "Comemoração de 1 Ano"
  },

  // === OUTROS SORTEIOS E PRÊMIOS REALIZADOS (ENCERRADOS) ===
  {
    id: "premio-outro-01",
    titulo: "Contador de Livros",
    categoria: "outros",
    fornecidoPor: "Clube Além da Página",
    status: "Encerrado",
    evento: "Sorteio Realizado"
  },
  {
    id: "premio-outro-02",
    titulo: "Prêmio da LC O Chamado do Silêncio — 1 exemplar",
    categoria: "outros",
    fornecidoPor: "Clube Além da Página",
    status: "Encerrado",
    evento: "LC O Chamado do Silêncio"
  },
  {
    id: "premio-outro-03",
    titulo: "1 exemplar de Melhor do que nos Filmes",
    categoria: "outros",
    fornecidoPor: "Parceria Intrínseca",
    status: "Encerrado",
    evento: "LC Melhor do que nos Filmes"
  },
  {
    id: "premio-outro-04",
    titulo: "1 exemplar de Nascida à Meia Noite + brindes",
    categoria: "outros",
    fornecidoPor: "Parceria Editora Jangada",
    status: "Encerrado",
    evento: "LC Nascida à Meia Noite"
  },
  {
    id: "premio-outro-05",
    titulo: "1 exemplar de Espectros de um Crime + brindes",
    categoria: "outros",
    fornecidoPor: "Parceria HarperCollins",
    status: "Encerrado",
    evento: "LC Espectros de um Crime"
  },
  {
    id: "premio-outro-06",
    titulo: "Caderninho do Clube",
    categoria: "outros",
    fornecidoPor: "Clube Além da Página",
    status: "Encerrado",
    evento: "Sorteio Realizado"
  }
];

export function getSorteiosPorFiltro(filtro = 'todos') {
  if (filtro === 'todos') {
    return sorteiosReais;
  }
  if (filtro === '1ano') {
    return sorteiosReais.filter(s => s.categoria === '1ano');
  }
  if (filtro === 'outros') {
    return sorteiosReais.filter(s => s.categoria === 'outros');
  }
  if (filtro === 'ativo') {
    return []; // Atualmente não há sorteios ativos abertos
  }
  return sorteiosReais;
}
