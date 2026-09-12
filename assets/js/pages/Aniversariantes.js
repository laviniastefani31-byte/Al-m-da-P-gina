/**
 * PÁGINA: ANIVERSARIANTES & FESTA LITERÁRIA
 * Além da Página — Clube de Leitura
 * 
 * Dados REAIS extraídos da planilha oficial do clube.
 * NÃO inventar dados. NÃO adicionar nomes fictícios.
 */

import { getAniversariantesPorMes, NOMES_MESES } from '../data/aniversariantesData.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';

let selectedMonth = new Date().getMonth() + 1; // Mês corrente como padrão

export const Aniversariantes = {
  async render() {
    const meses = [
      { num: 1, nome: 'Janeiro' },
      { num: 2, nome: 'Fevereiro' },
      { num: 3, nome: 'Março' },
      { num: 4, nome: 'Abril' },
      { num: 5, nome: 'Maio' },
      { num: 6, nome: 'Junho' },
      { num: 7, nome: 'Julho' },
      { num: 8, nome: 'Agosto' },
      { num: 9, nome: 'Setembro' },
      { num: 10, nome: 'Outubro' },
      { num: 11, nome: 'Novembro' },
      { num: 12, nome: 'Dezembro' }
    ];

    const aniversariantesDoMes = getAniversariantesPorMes(selectedMonth);
    const nomeMesSelecionado = NOMES_MESES[selectedMonth];

    const monthsBarHtml = meses.map(m => `
      <button class="month-btn ${selectedMonth === m.num ? 'active' : ''}" data-month="${m.num}">
        ${m.nome}
      </button>
    `).join('');

    const cardsHtml = aniversariantesDoMes.length > 0 ? aniversariantesDoMes.map((a, index) => {
      const tapes = ['washi-pink', 'washi-yellow', 'washi-purple', 'washi-orange'];
      const tapeClass = tapes[index % tapes.length];
      const diaFormatado = String(a.dia).padStart(2, '0');

      return `
        <div class="birthday-party-card paper-card">
          <div class="washi-tape ${tapeClass} tape-top-center"></div>

          <!-- Selo Circular de Data -->
          <div class="birthday-date-circle">
            <span class="birthday-date-day">${diaFormatado}</span>
            <span class="birthday-date-month">${nomeMesSelecionado.substring(0, 3)}</span>
          </div>

          <h3 style="font-size: 1.25rem; color: var(--color-brown-text); margin-bottom: 0.35rem;">
            ${a.nome}
          </h3>

          <button class="btn btn-pink btn-sm btn-mandar-parabens" data-name="${a.nome}" style="width: 100%; margin-top: auto;">
            Mandar Parabéns! 💌
          </button>
        </div>
      `;
    }).join('') : `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-md); border: 1.5px dashed var(--color-paper-beige);">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🎈</div>
        <h3 style="font-size: 1.35rem; color: var(--color-brown-text); margin-bottom: 0.25rem;">Nenhum aniversário registrado em ${nomeMesSelecionado}</h3>
        <p style="color: var(--color-brown-muted);">Se você faz aniversário neste mês, preencha o formulário no grupo para aparecer aqui!</p>
      </div>
    `;

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v2"/><path d="M12 8v2"/><path d="M17 8v2"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>
              Parabéns pra você!
            </span>
            <h2 class="section-title">Aniversariantes do Além da Página</h2>
            <p class="section-desc">
              Uma comunidade que celebra vidas e histórias! Confira as leitoras que apagam velinhas a cada mês.
            </p>
          </div>

          <!-- BARRA HORIZONTAL DE SELEÇÃO DE MESES -->
          <div class="birthday-months-bar">
            ${monthsBarHtml}
          </div>

          <!-- BANNER DE DESTAQUE DO MÊS -->
          <div class="paper-card" style="background: linear-gradient(135deg, #FFF6E9 0%, #FFE9EF 100%); margin-bottom: 2.5rem; border: 2px dashed var(--color-pink); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; padding: 1.75rem 2rem;">
            <div>
              <div style="font-family: var(--font-handwriting); font-size: 1.6rem; font-weight: 700; color: #C84668;">
                🎉 Festa Literária de ${nomeMesSelecionado}!
              </div>
              <p style="color: var(--color-brown-muted); font-size: 0.95rem; margin-top: 0.25rem;">
                Desejamos muitos livros novos na estante, paz, saúde e histórias inesquecíveis! 🌸
              </p>
            </div>
            <div style="font-size: 2.8rem; line-height: 1;">
              🎂✨📚
            </div>
          </div>

          <!-- CONTADOR -->
          <div style="text-align: center; margin-bottom: 1.5rem; font-family: var(--font-handwriting); font-size: 1.1rem; color: var(--color-brown-muted);">
            ${aniversariantesDoMes.length > 0 ? `🎈 ${aniversariantesDoMes.length} aniversariante${aniversariantesDoMes.length > 1 ? 's' : ''} em ${nomeMesSelecionado}` : ''}
          </div>

          <!-- GRID DE ANIVERSARIANTES -->
          <div class="birthday-party-grid scrapbook-grid">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    document.querySelectorAll('.month-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        selectedMonth = Number(e.currentTarget.dataset.month);
        window.dispatchEvent(new CustomEvent('rerender-page'));
      });
    });

    document.querySelectorAll('.btn-mandar-parabens').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const nome = e.currentTarget.dataset.name;
        Modal.open({
          title: `Parabéns! 🎂`,
          icon: '🎉',
          confirmText: 'Fechar',
          content: `
            <div style="text-align: center; padding: 0.5rem 0;">
              <p style="font-size: 1.15rem; font-family: var(--font-handwriting); color: var(--color-brown-text); line-height: 1.6; margin-bottom: 1rem;">
                🎉 Hoje é aniversário da <strong style="color: var(--color-aura-orange);">${nome}</strong>! 🧡
              </p>
              <p style="font-size: 1.05rem; color: var(--color-brown-text); line-height: 1.6; margin-bottom: 0.75rem;">
                Que tal passar no grupo do <strong>Além da Página</strong> e deixar um parabéns para ela? 🥰
              </p>
              <p style="font-size: 1rem; color: var(--color-brown-muted); line-height: 1.5;">
                Ela vai ficar feliz de receber seu carinho! 💌
              </p>
            </div>
          `,
          onConfirm: () => {}
        });
      });
    });
  }
};
