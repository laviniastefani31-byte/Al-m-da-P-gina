/**
 * PÁGINA: HOME (Início)
 * Além da Página — Clube de Leitura
 */

import { getAniversariantesDoMesAtual, NOMES_MESES } from '../data/aniversariantesData.js';

// Ícones gráficos vetoriais no estilo Scrapbook
const Icons = {
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  trophy: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  book: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 2v20"/></svg>`,
  bookOpen: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  cake: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v2"/><path d="M12 8v2"/><path d="M17 8v2"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>`,
  sparkle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="vertical-align: middle;"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

export const Home = {
  async render() {
    // 1. LCs Atuais (SOMENTE as duas fornecidas)
    const lcsAtuais = [
      {
        titulo: "O Príncipe Cruel",
        status: "Em andamento"
      },
      {
        titulo: "A Hipótese do Amor",
        status: "Em andamento"
      }
    ];

    const lcsHtml = lcsAtuais.map(lc => `
      <div class="current-lc-item">
        <span class="current-lc-icon" style="color: var(--color-pink); display: flex; align-items: center;">
          ${Icons.book}
        </span>
        <div class="current-lc-info">
          <div class="current-lc-title">${lc.titulo}</div>
        </div>
        <span class="tag tag-orange" style="font-size: 0.78rem;">${lc.status}</span>
      </div>
    `).join('');

    // 2. Eventos deste mês (SOMENTE o evento real fornecido)
    const eventosLista = [
      { data: "19/09", nome: "Bingo do Clube" }
    ];

    const eventosHtml = eventosLista.map(ev => `
      <div class="event-highlight-item">
        <span style="color: var(--color-purple); display: flex; align-items: center;">${Icons.calendar}</span>
        <div style="flex: 1;">
          <span class="event-highlight-date">${ev.data}</span>
          <span style="color: var(--color-brown-muted);"> — </span>
          <span class="event-highlight-name">${ev.nome}</span>
        </div>
      </div>
    `).join('');

    // 3. Aniversariantes: dados REAIS da planilha oficial
    const mesAtual = new Date().getMonth() + 1;
    const nomeMesAtual = NOMES_MESES[mesAtual];
    const aniversariantesMes = getAniversariantesDoMesAtual();

    let aniversariantesHtml = '';
    if (aniversariantesMes.length > 0) {
      aniversariantesHtml = aniversariantesMes.map(a => {
        const diaFormatado = String(a.dia).padStart(2, '0');
        return `
          <li class="birthday-home-item" style="list-style: none; display: flex; align-items: center; gap: 0.75rem; padding: 0.5rem 0.25rem; border-bottom: 1px dashed var(--color-paper-beige);">
            <span style="background: var(--color-aura-orange); color: white; font-weight: 700; font-size: 0.85rem; width: 2.2rem; height: 2.2rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">${diaFormatado}</span>
            <span style="color: var(--color-brown-text); font-size: 0.95rem;">${a.nome}</span>
          </li>
        `;
      }).join('');
    } else {
      aniversariantesHtml = `
        <li style="list-style: none; text-align: center; padding: 1.5rem 0.5rem; color: var(--color-brown-muted); font-family: var(--font-handwriting); font-size: 1.25rem;">
          Nenhum aniversário em ${nomeMesAtual}.
        </li>
      `;
    }

    return `
      <!-- HERO PRINCIPAL -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-card">
            <!-- Fitas adesivas decorativas -->
            <div class="washi-tape washi-orange tape-top-left"></div>
            <div class="washi-tape washi-pink tape-top-right"></div>

            <!-- Conteúdo de Boas-Vindas -->
            <div class="hero-text-content">
              <div class="hero-badge-tag">
                <span>${Icons.sparkle} Cantinho Oficial da Comunidade</span>
              </div>

              <h1 class="hero-title">
                Bem-vindas ao <br />
                <span class="highlight">Além da Página! 🧡</span>
              </h1>

              <p class="hero-text" style="font-size: 1.25rem; margin-bottom: 2rem;">
                “Entre páginas, encontramos histórias. Além delas, encontramos pessoas.”
              </p>

              <div class="hero-actions">
                <a href="#/participantes" class="btn btn-primary">
                  ${Icons.users}
                  <span>Participantes</span>
                </a>
                <a href="#/ranking" class="btn btn-soft">
                  ${Icons.trophy}
                  <span>Ranking</span>
                </a>
              </div>
            </div>

            <!-- Mascote Oficial Aura em Adesivo Circular de Scrapbook -->
            <div class="hero-mascot-wrap">
              <div class="speech-bubble float-slow">
                Oi, leitora! Pronta pro próximo capítulo? ✨
              </div>

              <div class="aura-sticker-circle float-delayed">
                <img 
                  src="assets/images/aura_selo_oficial.png" 
                  alt="Aura Mascote Oficial - Além da Página" 
                  class="aura-sticker-circle-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SEÇÃO DESTAQUES: O QUE ESTÁ ROLANDO? -->
      <section class="section" style="padding-top: 1rem;">
        <div class="container">
          <div class="section-title-wrap">
            <h2 class="section-title">O que está rolando?</h2>
            <p class="section-desc">Confira o que está rolando no clube!</p>
          </div>

          <div class="highlights-grid">
            <!-- CARD 1: LCs ATUAIS -->
            <div class="highlight-block paper-card" style="transform: rotate(-0.5deg);">
              <div class="washi-tape washi-pink tape-top-left"></div>
              <div class="highlight-header">
                <span class="highlight-tag" style="color: var(--color-pink); display: flex; align-items: center; gap: 0.4rem;">
                  ${Icons.bookOpen}
                  <span>LCs Atuais</span>
                </span>
                <span class="tag tag-orange">Em andamento</span>
              </div>

              <div class="current-lcs-list">
                ${lcsHtml}
              </div>

              <a href="#/leituras" class="btn btn-pink btn-sm" style="width: 100%; margin-top: auto; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">
                ${Icons.bookOpen}
                <span>Ver Todas as LCs</span>
              </a>
            </div>

            <!-- CARD 2: EVENTOS -->
            <div class="highlight-block paper-card" style="transform: rotate(0.6deg);">
              <div class="washi-tape washi-purple tape-top-center"></div>
              <div class="highlight-header">
                <span class="highlight-tag" style="color: var(--color-purple); display: flex; align-items: center; gap: 0.4rem;">
                  ${Icons.calendar}
                  <span>Eventos</span>
                </span>
                <span class="tag tag-purple">Programação</span>
              </div>

              <div class="events-highlight-list">
                ${eventosHtml}
              </div>

              <a href="#/eventos" class="btn btn-purple btn-sm" style="width: 100%; margin-top: auto; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">
                ${Icons.sparkle}
                <span>Ver Calendário Completo</span>
              </a>
            </div>

            <!-- CARD 3: ANIVERSARIANTES -->
            <div class="highlight-block paper-card" style="transform: rotate(-0.6deg);">
              <div class="washi-tape washi-yellow tape-top-right"></div>
              <div class="highlight-header">
                <span class="highlight-tag" style="color: var(--color-dark-orange); display: flex; align-items: center; gap: 0.4rem;">
                  ${Icons.cake}
                  <span>Aniversariantes</span>
                </span>
                <span class="tag tag-orange">${nomeMesAtual}</span>
              </div>

              <ul class="birthday-list">
                ${aniversariantesHtml}
              </ul>

              <a href="#/aniversariantes" class="btn btn-soft btn-sm" style="width: 100%; margin-top: auto; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">
                ${Icons.cake}
                <span>Ver Todos os Meses</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  attachEvents() {
    // Eventos específicos da Home quando necessários
  }
};
