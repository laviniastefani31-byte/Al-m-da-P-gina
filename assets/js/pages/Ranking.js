/**
 * PÁGINA: RANKING MENSAL
 * Além da Página — Clube de Leitura
 * 
 * Regra:
 * - TODAS as participantes reais cadastradas na planilha oficial aparecem
 * - Todas começam com 0 XP
 * - Sem níveis, sem XP inventado, sem fotos pessoais
 * - Regras oficiais de pontuação exibidas
 * - Ícones gráficos no estilo Scrapbook
 */

import { participantesReais } from '../data/participantesData.js';

const Icons = {
  trophy: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`,
  book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 2v20"/></svg>`,
  users: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`
};

export const Ranking = {
  async render() {
    // 1. Participantes reais ordenadas em ordem alfabética, todas com 0 XP
    const participantes = [...participantesReais].sort((a, b) => 
      a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
    );

    // 2. Regras oficiais de pontuação
    const regrasOficiais = [
      { icone: Icons.book, acao: "Participação na Leitura Coletiva", pontos: "10 XP" },
      { icone: Icons.users, acao: "Participação no Encontro / Reunião da LC", pontos: "5 XP" }
    ];

    const regrasHtml = regrasOficiais.map(r => `
      <div class="rule-chip" style="display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; background: #FFF; padding: 0.85rem 1.25rem; border-radius: var(--radius-sm); border: 1.5px dashed var(--color-paper-beige);">
        <span style="display: flex; align-items: center; gap: 0.5rem; font-weight: 600; color: var(--color-brown-text); font-size: 0.95rem;">
          <span style="color: var(--color-aura-orange); display: flex; align-items: center;">${r.icone}</span>
          <span>${r.acao}</span>
        </span>
        <span class="pts" style="font-family: var(--font-title); font-weight: 700; color: var(--color-dark-orange); background: var(--color-cream-light); padding: 0.25rem 0.65rem; border-radius: var(--radius-pill); font-size: 0.9rem;">
          +${r.pontos}
        </span>
      </div>
    `).join('');

    const listaHtml = participantes.map((p, idx) => {
      return `
        <div class="leaderboard-row" style="display: grid; grid-template-columns: 50px 1fr 100px; align-items: center; padding: 0.85rem 1.25rem; border-bottom: 1px dashed var(--color-paper-beige); background: #FFF; transition: background 0.2s ease;">
          <div class="rank-num" style="color: var(--color-brown-light); font-weight: 600; font-size: 0.95rem;">#${idx + 1}</div>
          <div style="font-weight: 700; color: var(--color-brown-text); font-size: 1rem;">
            ${p.nome}
          </div>
          <div style="text-align: right;">
            <span style="font-family: var(--font-title); font-size: 1.05rem; font-weight: 700; color: var(--color-dark-orange); background: var(--color-cream-light); padding: 0.25rem 0.6rem; border-radius: var(--radius-pill);">
              0 XP
            </span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="section">
        <div class="container">
          <div class="section-title-wrap">
            <span class="section-subtitle">${Icons.sparkle} Quadro de Honra</span>
            <h2 class="section-title">Ranking de Pontos</h2>
            <p class="section-desc">
              Participe das Leituras Coletivas e dos encontros para acumular XP no clube!
            </p>
          </div>

          <!-- REGRAS OFICIAIS DO RANKING -->
          <div class="ranking-rules-box" style="margin-bottom: 2.5rem; max-width: 850px; margin-left: auto; margin-right: auto;">
            <div class="ranking-rules-title" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; font-size: 1.15rem; font-weight: 700; color: var(--color-brown-text);">
              <span style="color: var(--color-aura-orange); display: flex; align-items: center;">${Icons.trophy}</span>
              <span>Como pontuar no Além da Página:</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-bottom: 1rem;">
              ${regrasHtml}
            </div>
            <div style="font-size: 0.88rem; color: var(--color-brown-muted); background: var(--color-cream-light); padding: 0.75rem 1rem; border-radius: var(--radius-sm); border-left: 3px solid var(--color-aura-orange); line-height: 1.5;">
              📌 <strong>Regra do Ciclo:</strong> O ranking é mensal e contabiliza os pontos acumulados durante cada mês. Cada participação é registrada de forma única. Ao final do mês, os dados são fechados e preservados no histórico!
            </div>
          </div>

          <!-- TABELA DO RANKING COM TODAS AS PARTICIPANTES -->
          <div class="leaderboard-table-card paper-card" style="max-width: 850px; margin: 0 auto; overflow: hidden; padding: 0; box-shadow: var(--shadow-paper);">
            <div class="leaderboard-row header-row" style="display: grid; grid-template-columns: 50px 1fr 100px; padding: 1rem 1.25rem; background: var(--color-cream); font-weight: 700; color: var(--color-brown-text); border-bottom: 2px solid var(--color-paper-beige);">
              <div>Pos.</div>
              <div>Participante</div>
              <div style="text-align: right;">Pontuação</div>
            </div>
            <div style="max-height: 600px; overflow-y: auto;">
              ${listaHtml}
            </div>
            <div style="padding: 1rem 1.25rem; text-align: center; background: var(--color-cream-light); border-top: 1px dashed var(--color-paper-beige); font-family: var(--font-handwriting); font-size: 1.15rem; color: var(--color-brown-muted);">
              ✨ Todas as ${participantes.length} leitoras prontas para o início da contagem de XP!
            </div>
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {}
};
