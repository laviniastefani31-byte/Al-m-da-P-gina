/**
 * DADOS REAIS: Eventos Oficiais do Além da Página
 * 
 * Regra:
 * Somente o evento real: Bingo do Clube (19/09).
 * Nenhum evento fictício.
 */

export const eventosReais = [
  {
    id: "ev-bingo-clube",
    titulo: "Bingo do Clube",
    data: "19/09",
    status: "confirmado"
  }
];

export function getEventosReais() {
  return eventosReais;
}
