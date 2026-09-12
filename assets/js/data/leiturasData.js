/**
 * DADOS REAIS: Leituras Coletivas do Além da Página
 * 
 * Regra:
 * - Em andamento: O Príncipe Cruel e A Hipótese do Amor com capas oficiais
 * - Próximas: vazio
 * - Concluídas: vazio
 */

export const leiturasReais = [
  {
    id: "lc-principe-cruel",
    titulo: "O Príncipe Cruel",
    autora: "Holly Black",
    categoria: "Fantasia",
    capaUrl: "assets/images/principe_cruel.jpg",
    status: "atual", // atual (em andamento)
    statusLabel: "Em Andamento"
  },
  {
    id: "lc-hipotese-do-amor",
    titulo: "A Hipótese do Amor",
    autora: "Ali Hazelwood",
    categoria: "Romance",
    capaUrl: "assets/images/a_hipotese_do_amor.png",
    status: "atual", // atual (em andamento)
    statusLabel: "Em Andamento"
  }
];

export function getLeiturasPorStatus(status = 'todas') {
  if (status === 'todas') {
    return leiturasReais;
  }
  return leiturasReais.filter(l => l.status === status);
}
