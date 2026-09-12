/**
 * PÁGINA: EVENTOS & CALENDÁRIO LITERÁRIO
 * Além da Página — Clube de Leitura
 * 
 * Regra de Limpeza:
 * - Apenas eventos reais (Bingo do Clube - 19/09)
 * - Nenhum dado fictício
 * - Ícones ilustrados/vetoriais no estilo scrapbook
 */

import { getEventosReais } from '../data/eventosData.js';
import { Toast } from '../components/Toast.js';

const Icons = {
  calendar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  sparkle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

export const Eventos = {
  async render() {
    const eventos = getEventosReais();

    const eventosHtml = eventos.length > 0 ? eventos.map((ev, index) => {
      const tapes = ['washi-purple', 'washi-orange', 'washi-pink'];
      const tapeClass = tapes[index % tapes.length];

      return `
        <div class="paper-card" style="margin-bottom: 2rem; position: relative; padding: 2rem;">
          <div class="washi-tape ${tapeClass} tape-top-left"></div>
          <div class="paperclip"></div>

          <div style="display: flex; flex-wrap: wrap; gap: 1.75rem; align-items: center;">
            <!-- Ticket de Data Estilo Scrapbook -->
            <div style="background: var(--color-cream); border: 2px dashed var(--color-aura-orange); border-radius: var(--radius-sm); padding: 1.25rem 1.5rem; text-align: center; min-width: 140px; box-shadow: var(--shadow-paper-flat);">
              <div style="color: var(--color-dark-orange); display: flex; justify-content: center; margin-bottom: 0.35rem;">
                ${Icons.calendar}
              </div>
              <div style="font-family: var(--font-title); font-size: 1.35rem; font-weight: 700; color: var(--color-dark-orange);">
                ${ev.data}
              </div>
              <div style="margin-top: 0.4rem;">
                <span class="tag tag-purple" style="font-size: 0.75rem;">Programação Oficial</span>
              </div>
            </div>

            <!-- Detalhes do Evento -->
            <div style="flex: 1; min-width: 250px;">
              <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.5rem;">
                <h3 style="font-size: 1.5rem; color: var(--color-brown-text); font-weight: 700;">${ev.titulo}</h3>
                <span class="tag tag-green">✓ Confirmado</span>
              </div>

              <p style="color: var(--color-brown-muted); font-size: 1rem; line-height: 1.5; margin-bottom: 1.25rem;">
                Nosso encontro especial do clube de leitura! Prepare seu cantinho e venha se divertir com a comunidade Além da Página.
              </p>

              <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
                <button class="btn btn-primary btn-sm btn-participar-evento" data-id="${ev.id}">
                  <span>Confirmar Presença</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('') : `
      <div style="text-align: center; padding: 3rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
        <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem;">Nenhum evento agendado no momento</h3>
        <p style="color: var(--color-brown-muted);">Fique de olho no grupo do clube para novas datas e novidades!</p>
      </div>
    `;

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Nossa Programação</span>
            <h2 class="section-title">Calendário Literário</h2>
            <p class="section-desc">
              Confira os encontros e dinâmicas oficiais do Além da Página!
            </p>
          </div>

          <!-- LISTA DE EVENTOS EM ESTILO CADERNO DE NOTAS -->
          <div style="max-width: 900px; margin: 0 auto;">
            ${eventosHtml}
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.querySelectorAll('.btn-participar-evento').forEach(btn => {
      btn.addEventListener('click', () => {
        Toast.show('Presença confirmada no Bingo do Clube! 🧡');
      });
    });
  }
};
