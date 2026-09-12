/**
 * PÁGINA: LEITURAS COLETIVAS
 * Além da Página — Clube de Leitura
 * 
 * Regra:
 * - Em andamento: O Príncipe Cruel e A Hipótese do Amor com capas oficiais
 * - Próximas: vazio ("Nenhuma leitura cadastrada.")
 * - Finalizadas: vazio ("Nenhuma leitura cadastrada.")
 * - Sem dados inventados de participantes, parcerias falsas ou metas inventadas
 * - Ícones gráficos vetoriais estilo Scrapbook
 */

import { getLeiturasPorStatus } from '../data/leiturasData.js';

let activeTab = 'atual'; // Inicia com "Em Andamento"

const Icons = {
  bookOpen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

export const Leituras = {
  async render() {
    const leituras = getLeiturasPorStatus(activeTab);

    const cardsHtml = leituras.length > 0 ? leituras.map((livro, index) => {
      const tapes = ['washi-pink', 'washi-orange'];
      const tapeClass = tapes[index % tapes.length];

      return `
        <div class="reading-card paper-card" data-id="${livro.id}">
          <div class="washi-tape ${tapeClass} tape-top-center"></div>

          <div class="reading-card-cover" style="background: #FFF; display: flex; align-items: center; justify-content: center; overflow: hidden;">
            <img src="${livro.capaUrl}" alt="${livro.titulo}" style="width: 100%; height: 100%; object-fit: contain; padding: 0.5rem;" />
            <div class="reading-status-ribbon">
              <span class="tag tag-orange">Em Andamento</span>
            </div>
          </div>

          <div class="reading-card-body" style="text-align: center; padding: 1.25rem;">
            <h3 class="reading-title" style="font-size: 1.25rem; margin-bottom: 0.35rem; color: var(--color-brown-text);">${livro.titulo}</h3>
            <div class="reading-author" style="color: var(--color-brown-muted); font-size: 0.95rem; margin-bottom: 0.75rem;">Por ${livro.autora}</div>
            <div>
              <span class="tag tag-purple" style="font-size: 0.78rem;">${livro.categoria}</span>
            </div>
          </div>
        </div>
      `;
    }).join('') : `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
        <div style="color: var(--color-aura-orange); margin-bottom: 0.75rem;">
          ${Icons.bookOpen}
        </div>
        <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem;">Nenhuma leitura cadastrada</h3>
        <p style="color: var(--color-brown-muted); font-size: 0.95rem;">Novos títulos serão adicionados em breve pela curadoria do clube!</p>
      </div>
    `;

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Nosso Cantinho Literário</span>
            <h2 class="section-title">Leituras Coletivas</h2>
            <p class="section-desc">
              Acompanhe as leituras que estão rolando no Além da Página!
            </p>
          </div>

          <!-- FILTROS POR ABA (CATEGORIAS MANTIDAS) -->
          <div class="tab-controls">
            <button class="tab-btn ${activeTab === 'atual' ? 'active' : ''}" data-tab="atual">
              Em Andamento
            </button>
            <button class="tab-btn ${activeTab === 'proxima' ? 'active' : ''}" data-tab="proxima">
              Próximas
            </button>
            <button class="tab-btn ${activeTab === 'concluida' ? 'active' : ''}" data-tab="concluida">
              Finalizadas
            </button>
            <button class="tab-btn ${activeTab === 'todas' ? 'active' : ''}" data-tab="todas">
              Todas
            </button>
          </div>

          <!-- GRID DE CARDS DE LIVROS -->
          <div class="reading-cards-grid scrapbook-grid">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeTab = e.currentTarget.dataset.tab;
        window.dispatchEvent(new CustomEvent('rerender-page'));
      });
    });
  }
};
