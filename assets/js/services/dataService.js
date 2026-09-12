/**
 * SERVIÇO DE DADOS — Além da Página: Clube de Leitura
 * 
 * Camada unificada que fornece SOMENTE os dados reais das fontes oficiais.
 * Dados mock/fictícios foram completamente removidos de todas as rotas públicas.
 */

import { participantesReais } from '../data/participantesData.js';
import { aniversariantesReais, getAniversariantesPorMes, getAniversariantesDoMesAtual } from '../data/aniversariantesData.js';
import { leiturasReais, getLeiturasPorStatus } from '../data/leiturasData.js';
import { eventosReais, getEventosReais } from '../data/eventosData.js';

export const dataService = {
  /**
   * Leituras Coletivas oficiais
   */
  async getLeituras(status = 'todas') {
    return getLeiturasPorStatus(status);
  },

  async getLeituraById(id) {
    return leiturasReais.find(l => l.id === id) || null;
  },

  /**
   * Eventos oficiais
   */
  async getEventos() {
    return getEventosReais();
  },

  /**
   * Participantes reais
   */
  async getParticipantes(search = '') {
    let list = [...participantesReais];
    if (search.trim()) {
      const term = search.toLowerCase().trim();
      list = list.filter(p => p.nome.toLowerCase().includes(term));
    }
    return list;
  },

  /**
   * Ranking mensal oficial (todas iniciam com 0 XP)
   */
  async getRanking() {
    const list = [...participantesReais].map(p => ({
      ...p,
      pontos: 0
    }));
    return list.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' }));
  },

  /**
   * Sorteios oficiais (sem sorteios fictícios)
   */
  async getSorteios(status = 'todos') {
    return [];
  },

  /**
   * Aniversariantes oficiais
   */
  async getAniversariantes(mes = null) {
    if (mes === null) {
      return aniversariantesReais;
    }
    return getAniversariantesPorMes(mes);
  },

  async getAniversariantesDoMesAtual() {
    return getAniversariantesDoMesAtual();
  }
};
