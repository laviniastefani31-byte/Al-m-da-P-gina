/**
 * PÁGINA: PARTICIPANTES DO CLUBE
 * Além da Página — Clube de Leitura
 * 
 * Dados REAIS extraídos da planilha oficial:
 * - Ordenadas em ordem alfabética (A-Z)
 * - Ícone de foto/avatar ilustrativo (sem foto pessoal)
 * - Sem níveis, sem pontuação, sem XP
 * - Filtro dinâmico por nome
 */

import { participantesReais } from '../data/participantesData.js';

let currentSearch = '';

// Ícone placeholder estilo foto/perfil para o scrapbook
const userPlaceholderIcon = `
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
`;

export const Participantes = {
  async render() {
    // 1. Clona e ordena em ordem alfabética (A-Z)
    let participantes = [...participantesReais].sort((a, b) => 
      a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
    );

    // 2. Filtro de busca por nome
    if (currentSearch.trim()) {
      const term = currentSearch.toLowerCase().trim();
      participantes = participantes.filter(p => 
        p.nome.toLowerCase().includes(term)
      );
    }

    const cardsHtml = participantes.length > 0 ? participantes.map((p, index) => {
      const tapes = ['washi-pink', 'washi-orange', 'washi-purple', 'washi-yellow', 'washi-green'];
      const tapeClass = tapes[index % tapes.length];

      return `
        <div class="participant-card paper-card" style="transform: rotate(${((index % 5) - 2) * 0.35}deg);">
          <div class="washi-tape ${tapeClass} tape-top-center" style="width: 70px; height: 18px;"></div>

          <!-- Ícone moldura de foto/avatar (sem a foto) -->
          <div class="participant-avatar-wrap" style="display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--color-aura-orange), var(--color-pink)); width: 72px; height: 72px; border-radius: 50%; padding: 3px; margin-bottom: 0.75rem;">
            <div style="width: 100%; height: 100%; border-radius: 50%; background-color: var(--color-cream-light); display: flex; align-items: center; justify-content: center; color: var(--color-aura-orange); border: 2px solid #FFFFFF;">
              ${userPlaceholderIcon}
            </div>
          </div>

          <!-- Nome da Participante -->
          <h3 class="participant-name" style="font-size: 1.12rem; color: var(--color-brown-text); margin-bottom: 0.65rem; line-height: 1.35; font-weight: 700; text-align: center;">
            ${p.nome}
          </h3>

          <!-- Informação real de aniversário da planilha -->
          ${p.aniversario ? `
            <div style="font-size: 0.86rem; color: var(--color-brown-muted); background: var(--color-cream-light); padding: 0.35rem 0.8rem; border-radius: var(--radius-pill); border: 1px dashed var(--color-paper-beige); display: flex; align-items: center; gap: 0.4rem; margin-top: auto;">
              <span>🎂</span>
              <span>Aniversário: <strong>${p.aniversario}</strong></span>
            </div>
          ` : ''}
        </div>
      `;
    }).join('') : `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🔍</div>
        <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.25rem;">Nenhuma participante encontrada</h3>
        <p style="color: var(--color-brown-muted);">Tente buscar por outro nome.</p>
      </div>
    `;

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
              Nossa Comunidade
            </span>
            <h2 class="section-title">Participantes do Além da Página</h2>
            <p class="section-desc">
              Conheça as leitoras que dão vida ao nosso clube todos os dias!
            </p>
          </div>

          <!-- BARRA DE BUSCA POR NOME -->
          <div class="search-filter-bar" style="max-width: 550px; margin: 0 auto 2rem;">
            <div class="search-input-wrap" style="width: 100%;">
              <span class="search-icon" style="display: flex; align-items: center; color: var(--color-brown-light);">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </span>
              <input 
                type="text" 
                id="search-participantes-input" 
                class="search-input" 
                placeholder="Buscar participante por nome..." 
                value="${currentSearch}"
              />
            </div>
          </div>

          <!-- CONTADOR DE PARTICIPANTES -->
          <div style="margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center;">
            <span style="font-family: var(--font-handwriting); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-orange);">
              ✨ Exibindo ${participantes.length} participante${participantes.length !== 1 ? 's' : ''} encontrada${participantes.length !== 1 ? 's' : ''} (A-Z)
            </span>
          </div>

          <!-- GRID DE PARTICIPANTES -->
          <div class="participants-grid scrapbook-grid">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    const input = document.getElementById('search-participantes-input');

    if (input) {
      input.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        window.dispatchEvent(new CustomEvent('rerender-page'));
      });
      // Retomar foco no fim do texto após re-render
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
};
