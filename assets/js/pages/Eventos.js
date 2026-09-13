/**
 * PÁGINA: EVENTOS & DESAFIOS
 * Além da Página — Clube de Leitura
 * 
 * ORDEM OBRIGATÓRIA:
 * 1. EM ANDAMENTO
 * 2. PRÓXIMOS
 * 3. FINALIZADOS
 */

import { getEventosPorCategoria } from '../data/eventosData.js';

let activeEventoTab = 'todos';

const Icons = {
  calendar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

function renderEventCard(ev, index) {
  const isEncerrado = ev.categoria === 'encerrado';
  const isEmBreve = ev.categoria === 'em_breve';
  const isProximo = ev.categoria === 'proximo';
  const tapes = ['washi-purple', 'washi-orange', 'washi-pink', 'washi-green'];
  const tapeClass = tapes[index % tapes.length];

  let tagStatusClass = 'tag-orange';
  if (isEncerrado) tagStatusClass = 'tag-soft';
  else if (isEmBreve) tagStatusClass = 'tag-pink';
  else if (isProximo) tagStatusClass = 'tag-green';

  return `
    <div class="paper-card" style="margin-bottom: 2rem; position: relative; padding: 2rem; ${isEncerrado ? 'opacity: 0.85; background-color: #FAF8F5;' : ''}">
      <div class="washi-tape ${tapeClass} tape-top-left"></div>

      <div style="display: flex; flex-wrap: wrap; gap: 1.75rem; align-items: center;">
        <!-- Ilustração Temática da Aura ou Imagem Oficial com enquadramento perfeito -->
        ${ev.imagem ? `
          <div style="width: 130px; height: 130px; border-radius: var(--radius-sm); background: #FFFFFF; border: 1.5px dashed var(--color-aura-orange); display: flex; align-items: center; justify-content: center; overflow: hidden; flex-shrink: 0; box-shadow: var(--shadow-paper-flat); padding: 4px;">
            <img src="${ev.imagem}" alt="${ev.titulo}" style="max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; display: block; margin: auto;" />
          </div>
        ` : `
          <div style="background: var(--color-cream); border: 2px dashed var(--color-aura-orange); border-radius: var(--radius-sm); padding: 1.25rem 1.5rem; text-align: center; min-width: 120px; box-shadow: var(--shadow-paper-flat);">
            <div style="color: var(--color-dark-orange); display: flex; justify-content: center; margin-bottom: 0.25rem;">
              ${Icons.calendar}
            </div>
            <div style="font-family: var(--font-title); font-size: 1.25rem; font-weight: 700; color: var(--color-dark-orange);">
              ${ev.data}
            </div>
            ${ev.horario ? `<div style="font-size: 0.85rem; font-weight: 600; color: var(--color-brown-muted);">${ev.horario}</div>` : ''}
          </div>
        `}

        <!-- Detalhes do Evento / Desafio -->
        <div style="flex: 1; min-width: 250px;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.4rem;">
            <h3 style="font-size: 1.35rem; color: var(--color-brown-text); font-weight: 700;">${ev.titulo}</h3>
            <span class="tag ${tagStatusClass}">${ev.status}</span>
          </div>

          ${ev.imagem ? `
            <div style="font-size: 0.88rem; color: var(--color-dark-orange); font-family: var(--font-title); font-weight: 700; margin-bottom: 0.5rem;">
              🗓️ ${ev.data} ${ev.horario ? `às ${ev.horario}` : ''}
            </div>
          ` : ''}

          <p style="color: var(--color-brown-muted); font-size: 0.98rem; line-height: 1.5; margin-bottom: 0.75rem;">
            ${ev.descricao}
          </p>

          ${ev.infoExtra ? `
            <div style="font-size: 0.88rem; color: var(--color-brown-text); background: var(--color-cream-light); padding: 0.5rem 0.85rem; border-radius: var(--radius-sm); border-left: 3px solid var(--color-aura-orange); display: inline-block;">
              📌 <strong>Aviso:</strong> ${ev.infoExtra}
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

export const Eventos = {
  async render() {
    let secoesHtml = '';

    if (activeEventoTab === 'todos') {
      const emAndamento = getEventosPorCategoria('em_andamento');
      const proximos = getEventosPorCategoria('proximo');
      const finalizados = getEventosPorCategoria('encerrado');

      secoesHtml = `
        <!-- 1. EM ANDAMENTO -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem;">
            <span class="tag tag-orange" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ⏳ Em Andamento
            </span>
          </div>
          ${emAndamento.map((ev, i) => renderEventCard(ev, i)).join('')}
        </div>

        <!-- 2. PRÓXIMOS & EM BREVE -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem;">
            <span class="tag tag-green" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              📅 Próximos & Em Breve
            </span>
          </div>
          ${proximos.map((ev, i) => renderEventCard(ev, i)).join('')}
        </div>

        <!-- 3. FINALIZADOS -->
        <div style="margin-bottom: 3rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem;">
            <span class="tag tag-soft" style="font-size: 0.88rem; font-weight: 700; padding: 0.35rem 0.85rem;">
              ✓ Finalizados
            </span>
          </div>
          ${finalizados.map((ev, i) => renderEventCard(ev, i)).join('')}
        </div>
      `;
    } else {
      const eventos = getEventosPorCategoria(activeEventoTab);
      secoesHtml = eventos.length > 0 
        ? eventos.map((ev, i) => renderEventCard(ev, i)).join('')
        : `
          <div style="text-align: center; padding: 3rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
            <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.35rem;">Nenhum evento nesta categoria</h3>
            <p style="color: var(--color-brown-muted);">Selecione outra categoria ou acompanhe as novidades no grupo oficial!</p>
          </div>
        `;
    }

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Nossa Programação</span>
            <h2 class="section-title">Eventos e Desafios</h2>
            <p class="section-desc">
              Confira os encontros, desafios saudáveis e dinâmicas especiais do Além da Página!
            </p>
          </div>

          <!-- FILTRO POR CATEGORIA (ORDEM: EM ANDAMENTO -> PRÓXIMOS -> FINALIZADOS) -->
          <div class="tab-controls">
            <button class="tab-btn ${activeEventoTab === 'todos' ? 'active' : ''}" data-evento-tab="todos">
              Todos
            </button>
            <button class="tab-btn ${activeEventoTab === 'em_andamento' ? 'active' : ''}" data-evento-tab="em_andamento">
              Em Andamento
            </button>
            <button class="tab-btn ${activeEventoTab === 'proximo' ? 'active' : ''}" data-evento-tab="proximo">
              Próximos
            </button>
            <button class="tab-btn ${activeEventoTab === 'encerrado' ? 'active' : ''}" data-evento-tab="encerrado">
              Finalizados
            </button>
          </div>

          <!-- LISTA DE EVENTOS -->
          <div style="max-width: 900px; margin: 0 auto;">
            ${secoesHtml}
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.querySelectorAll('.tab-btn[data-evento-tab]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeEventoTab = e.currentTarget.dataset.eventoTab;
        window.dispatchEvent(new CustomEvent('rerender-page'));
      });
    });
  }
};
