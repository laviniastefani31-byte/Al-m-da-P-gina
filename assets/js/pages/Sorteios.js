/**
 * PÁGINA: SORTEIOS & DINÂMICAS
 * Além da Página — Clube de Leitura
 * 
 * Regra:
 * - Sem sorteios fictícios ou ganhadoras inventadas
 * - Estrutura de abas (Todos / Ativos / Encerrados) e layout preservados para uso futuro
 * - Estado vazio adequado ("Não há sorteios cadastrados no momento.")
 * - Ícones ilustrados/vetoriais no estilo Scrapbook
 */

let activeSorteioTab = 'todos';

const Icons = {
  gift: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

export const Sorteios = {
  async render() {
    // Lista de sorteios reais (atualmente vazia, sem dados fictícios)
    const sorteiosReais = [];

    const cardsHtml = sorteiosReais.length > 0 ? '' : `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige); max-width: 600px; margin: 0 auto;">
        <div style="color: var(--color-aura-orange); margin-bottom: 0.75rem; display: flex; justify-content: center;">
          ${Icons.gift}
        </div>
        <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem; font-weight: 700;">
          Não há sorteios cadastrados no momento.
        </h3>
        <p style="color: var(--color-brown-muted); font-size: 0.95rem; line-height: 1.5;">
          Os sorteios e dinâmicas especiais serão anunciados aqui e no grupo oficial do clube de leitura! Fique atenta!
        </p>
      </div>
    `;

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Mimos & Emoções</span>
            <h2 class="section-title">Sorteios e Dinâmicas</h2>
            <p class="section-desc">
              Acompanhe as oportunidades e mimos especiais preparados para a nossa comunidade!
            </p>
          </div>

          <!-- FILTROS: TODOS / ATIVOS / ENCERRADOS (ESTRUTURA PRESERVADA) -->
          <div class="tab-controls">
            <button class="tab-btn ${activeSorteioTab === 'todos' ? 'active' : ''}" data-sorteio-tab="todos">
              Todos os Sorteios
            </button>
            <button class="tab-btn ${activeSorteioTab === 'ativo' ? 'active' : ''}" data-sorteio-tab="ativo">
              Sorteios Ativos
            </button>
            <button class="tab-btn ${activeSorteioTab === 'encerrado' ? 'active' : ''}" data-sorteio-tab="encerrado">
              Sorteios Encerrados
            </button>
          </div>

          <!-- GRID DE TICKETS DE SORTEIO -->
          <div class="giveaways-grid scrapbook-grid">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.querySelectorAll('.tab-btn[data-sorteio-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeSorteioTab = e.currentTarget.dataset.sorteioTab;
        window.dispatchEvent(new CustomEvent('rerender-page'));
      });
    });
  }
};
