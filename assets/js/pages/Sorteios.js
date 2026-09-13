/**
 * PÁGINA: SORTEIOS & DINÂMICAS
 * Além da Página — Clube de Leitura
 * 
 * ORDEM OBRIGATÓRIA:
 * 1. EM ANDAMENTO
 * 2. PRÓXIMOS
 * 3. FINALIZADOS
 * 
 * Regras:
 * - Prêmios da Comemoração de 1 Ano cadastrados individualmente com indicação de quem forneceu (NUNCA como ganhadores)
 * - Outros sorteios e prêmios já realizados exibidos como Encerrados
 * - Sem ganhadores ou datas inventadas
 */

import { getSorteiosPorFiltro } from '../data/sorteiosData.js';

let activeSorteioTab = 'todos';

const Icons = {
  gift: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

function renderPrizeCard(s, index) {
  const tapes = ['washi-orange', 'washi-pink', 'washi-purple', 'washi-yellow'];
  const tapeClass = tapes[index % tapes.length];

  return `
    <div class="giveaway-card paper-card" style="display: flex; flex-direction: column; justify-content: space-between; min-height: 180px; transform: rotate(${((index % 4) - 1.5) * 0.4}deg);">
      <div class="washi-tape ${tapeClass} tape-top-center"></div>

      <!-- Cabeçalho do Card -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
        <span class="tag tag-soft">
          ✓ Encerrado
        </span>
        <span class="tag tag-purple" style="font-size: 0.75rem;">
          ${s.evento}
        </span>
      </div>

      <!-- Nome do Prêmio -->
      <h3 style="font-size: 1.18rem; color: var(--color-brown-text); margin-bottom: 0.6rem; font-weight: 700; line-height: 1.35;">
        ${s.titulo}
      </h3>

      <!-- Indicação de quem forneceu / doou -->
      <div style="background-color: var(--color-cream-light); border-radius: var(--radius-sm); padding: 0.65rem 0.85rem; border: 1px dashed var(--color-paper-beige); margin-top: auto;">
        <div style="font-size: 0.76rem; font-weight: 700; text-transform: uppercase; color: var(--color-aura-orange); margin-bottom: 0.15rem;">
          🎁 Fornecido / Doado por:
        </div>
        <div style="font-weight: 700; font-size: 0.95rem; color: var(--color-brown-text);">
          ${s.fornecidoPor}
        </div>
      </div>
    </div>
  `;
}

export const Sorteios = {
  async render() {
    let conteudoHtml = '';

    if (activeSorteioTab === 'todos') {
      const premios1Ano = getSorteiosPorFiltro('1ano');
      const outrosPremios = getSorteiosPorFiltro('outros');

      conteudoHtml = `
        <!-- 1. EM ANDAMENTO -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
            <span class="tag tag-orange" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              🎟️ Em Andamento (0)
            </span>
          </div>
          <div style="text-align: center; padding: 2rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
            <p style="color: var(--color-brown-muted); font-size: 0.95rem;">Não há sorteios em andamento no momento. Fique atenta às novidades no grupo!</p>
          </div>
        </div>

        <!-- 2. PRÓXIMOS -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
            <span class="tag tag-pink" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ✨ Próximos (0)
            </span>
          </div>
          <div style="text-align: center; padding: 2rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
            <p style="color: var(--color-brown-muted); font-size: 0.95rem;">Os próximos sorteios e dinâmicas serão anunciados em breve!</p>
          </div>
        </div>

        <!-- 3. FINALIZADOS: COMEMORAÇÃO DE 1 ANO -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
            <span class="tag tag-purple" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ⭐ Finalizados — Prêmios da Comemoração de 1 Ano (${premios1Ano.length})
            </span>
          </div>
          <div class="giveaways-grid scrapbook-grid">
            ${premios1Ano.map((s, i) => renderPrizeCard(s, i)).join('')}
          </div>
        </div>

        <!-- FINALIZADOS: OUTROS SORTEIOS REALIZADOS -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
            <span class="tag tag-soft" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ✓ Finalizados — Outros Sorteios do Clube (${outrosPremios.length})
            </span>
          </div>
          <div class="giveaways-grid scrapbook-grid">
            ${outrosPremios.map((s, i) => renderPrizeCard(s, i + 16)).join('')}
          </div>
        </div>
      `;
    } else if (activeSorteioTab === 'em_andamento') {
      conteudoHtml = `
        <div style="text-align: center; padding: 3.5rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige); max-width: 600px; margin: 0 auto;">
          <div style="color: var(--color-aura-orange); margin-bottom: 0.75rem; display: flex; justify-content: center;">
            ${Icons.gift}
          </div>
          <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem; font-weight: 700;">
            Não há sorteios em andamento no momento.
          </h3>
          <p style="color: var(--color-brown-muted); font-size: 0.95rem; line-height: 1.5;">
            Os próximos sorteios e dinâmicas serão anunciados aqui e no grupo do clube! Fique atenta!
          </p>
        </div>
      `;
    } else if (activeSorteioTab === 'proximo') {
      conteudoHtml = `
        <div style="text-align: center; padding: 3.5rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige); max-width: 600px; margin: 0 auto;">
          <div style="color: var(--color-aura-orange); margin-bottom: 0.75rem; display: flex; justify-content: center;">
            ${Icons.gift}
          </div>
          <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem; font-weight: 700;">
            Nenhum próximo sorteio agendado.
          </h3>
          <p style="color: var(--color-brown-muted); font-size: 0.95rem; line-height: 1.5;">
            Fique ligada nas discussões das LCs para concorrer aos mimos literários!
          </p>
        </div>
      `;
    } else {
      const finalizados = [...getSorteiosPorFiltro('1ano'), ...getSorteiosPorFiltro('outros')];
      conteudoHtml = `
        <div class="giveaways-grid scrapbook-grid">
          ${finalizados.map((s, i) => renderPrizeCard(s, i)).join('')}
        </div>
      `;
    }

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Mimos & Emoções</span>
            <h2 class="section-title">Sorteios e Dinâmicas</h2>
            <p class="section-desc">
              Confira os prêmios da comemoração de 1 ano do clube e os mimos das dinâmicas já realizadas!
            </p>
          </div>

          <!-- FILTROS POR ABA (ORDEM: EM ANDAMENTO -> PRÓXIMOS -> FINALIZADOS) -->
          <div class="tab-controls">
            <button class="tab-btn ${activeSorteioTab === 'todos' ? 'active' : ''}" data-sorteio-tab="todos">
              Todos os Prêmios
            </button>
            <button class="tab-btn ${activeSorteioTab === 'em_andamento' ? 'active' : ''}" data-sorteio-tab="em_andamento">
              Em Andamento
            </button>
            <button class="tab-btn ${activeSorteioTab === 'proximo' ? 'active' : ''}" data-sorteio-tab="proximo">
              Próximos
            </button>
            <button class="tab-btn ${activeSorteioTab === 'finalizado' ? 'active' : ''}" data-sorteio-tab="finalizado">
              Finalizados (22)
            </button>
          </div>

          <!-- GRID DE TICKETS DE PRÊMIOS -->
          <div>
            ${conteudoHtml}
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
