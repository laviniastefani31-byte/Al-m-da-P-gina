/**
 * PÁGINA: LEITURAS COLETIVAS
 * Além da Página — Clube de Leitura
 * 
 * ORDEM OBRIGATÓRIA:
 * 1. EM ANDAMENTO
 * 2. PRÓXIMAS
 * 3. FINALIZADAS
 */

import { getLeiturasPorStatus } from '../data/leiturasData.js';

let activeTab = 'todos'; // Exibe as seções na ordem oficial por padrão

const Icons = {
  bookOpen: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

function renderBookCard(livro, index) {
  const tapes = ['washi-pink', 'washi-orange', 'washi-purple', 'washi-green'];
  const tapeClass = tapes[index % tapes.length];

  let tagStatus = '';
  if (livro.status === 'atual') {
    tagStatus = `<span class="tag tag-orange">Em Andamento</span>`;
  } else if (livro.status === 'concluida') {
    tagStatus = `<span class="tag tag-purple">Finalizada</span>`;
  } else {
    tagStatus = `<span class="tag tag-pink">Em Breve</span>`;
  }

  return `
    <div class="reading-card paper-card" data-id="${livro.id}">
      <div class="washi-tape ${tapeClass} tape-top-center"></div>

      <div class="reading-card-cover">
        ${livro.capaUrl ? `
          <img src="${livro.capaUrl}" alt="${livro.titulo}" />
        ` : `
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; color: var(--color-brown-light); padding: 1.5rem; text-align: center;">
            <span style="color: var(--color-aura-orange);">${Icons.bookOpen}</span>
            <span style="font-size: 0.85rem; font-weight: 600;">Capa em Breve</span>
          </div>
        `}
        <div class="reading-status-ribbon">
          ${tagStatus}
        </div>
      </div>

      <div class="reading-card-body" style="text-align: center; padding: 1.25rem;">
        <h3 class="reading-title" style="font-size: 1.15rem; margin-bottom: 0.35rem; color: var(--color-brown-text); font-weight: 700;">
          ${livro.titulo}
        </h3>
        ${livro.autora ? `
          <div class="reading-author" style="color: var(--color-brown-muted); font-size: 0.9rem; margin-bottom: 0.5rem;">Por ${livro.autora}</div>
        ` : ''}
        <div>
          <span class="tag tag-purple" style="font-size: 0.78rem;">${livro.categoria}</span>
        </div>
        ${livro.periodo ? `
          <div style="font-size: 0.82rem; color: var(--color-brown-light); margin-top: 0.5rem; font-family: var(--font-title); font-weight: 600;">
            📅 ${livro.periodo}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export const Leituras = {
  async render() {
    let secoesHtml = '';

    if (activeTab === 'todos') {
      const emAndamento = getLeiturasPorStatus('atual');
      const proximas = getLeiturasPorStatus('proxima');
      const finalizadas = getLeiturasPorStatus('concluida');

      secoesHtml = `
        <!-- 1. EM ANDAMENTO -->
        <div style="margin-bottom: 3.5rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
            <span class="tag tag-orange" style="font-size: 0.9rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              📖 Em Andamento (${emAndamento.length})
            </span>
          </div>
          <div class="reading-cards-grid scrapbook-grid">
            ${emAndamento.map((l, i) => renderBookCard(l, i)).join('')}
          </div>
        </div>

        <!-- 2. PRÓXIMAS -->
        <div style="margin-bottom: 3.5rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
            <span class="tag tag-pink" style="font-size: 0.9rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ✨ Próximas (${proximas.length})
            </span>
          </div>
          ${proximas.length > 0 ? `
            <div class="reading-cards-grid scrapbook-grid">
              ${proximas.map((l, i) => renderBookCard(l, i)).join('')}
            </div>
          ` : `
            <div style="text-align: center; padding: 2.5rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
              <h4 style="font-size: 1.15rem; color: var(--color-brown-text); margin-bottom: 0.25rem;">Nenhuma leitura cadastrada.</h4>
              <p style="color: var(--color-brown-muted); font-size: 0.9rem;">As próximas leituras coletivas serão anunciadas em breve!</p>
            </div>
          `}
        </div>

        <!-- 3. FINALIZADAS -->
        <div style="margin-bottom: 3.5rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem;">
            <span class="tag tag-purple" style="font-size: 0.9rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ⭐ Finalizadas (${finalizadas.length})
            </span>
          </div>
          <div class="reading-cards-grid scrapbook-grid">
            ${finalizadas.map((l, i) => renderBookCard(l, i)).join('')}
          </div>
        </div>
      `;
    } else {
      const leituras = getLeiturasPorStatus(activeTab);
      secoesHtml = leituras.length > 0 ? `
        <div class="reading-cards-grid scrapbook-grid">
          ${leituras.map((livro, index) => renderBookCard(livro, index)).join('')}
        </div>
      ` : `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
          <div style="color: var(--color-aura-orange); margin-bottom: 0.75rem; display: flex; justify-content: center;">
            ${Icons.bookOpen}
          </div>
          <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem; font-weight: 700;">Nenhuma leitura cadastrada.</h3>
          <p style="color: var(--color-brown-muted); font-size: 0.95rem;">Os próximos títulos e cronogramas serão anunciados em breve no clube!</p>
        </div>
      `;
    }

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Nosso Cantinho Literário</span>
            <h2 class="section-title">Leituras Coletivas</h2>
            <p class="section-desc">
              Acompanhe as leituras em andamento e o histórico de livros que marcaram o Além da Página!
            </p>
          </div>

          <!-- FILTROS POR ABA (ORDEM: EM ANDAMENTO -> PRÓXIMAS -> FINALIZADAS) -->
          <div class="tab-controls">
            <button class="tab-btn ${activeTab === 'todos' ? 'active' : ''}" data-tab="todos">
              Todas
            </button>
            <button class="tab-btn ${activeTab === 'atual' ? 'active' : ''}" data-tab="atual">
              Em Andamento
            </button>
            <button class="tab-btn ${activeTab === 'proxima' ? 'active' : ''}" data-tab="proxima">
              Próximas
            </button>
            <button class="tab-btn ${activeTab === 'concluida' ? 'active' : ''}" data-tab="concluida">
              Finalizadas
            </button>
          </div>

          <!-- CONTEÚDO DAS LEITURAS -->
          <div>
            ${secoesHtml}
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
