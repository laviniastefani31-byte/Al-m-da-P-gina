/**
 * PÁGINA: HOME (Início)
 * Além da Página — Clube de Leitura
 * 
 * ESTRUTURA VERTICAL EXATA:
 * 1. Mensagem: "Oi, leitora! Pronta pro próximo capítulo? ✨" ACIMA da Aura
 * 2. Aura oficial no círculo aprovado
 * 3. Atalhos visuais para TODAS as páginas (Home, Leituras, Eventos, Participantes, Ranking, Sorteios, Aniversariantes)
 *    com ícones no mesmo estilo gráfico do troféu do Ranking.
 * 4. Seção "O que está rolando?" (Confira o que está rolando no clube!)
 *    - Card LCs Atuais
 *    - Card Eventos
 *    - Card Aniversariante de hoje (Sem foto de aniversário, mostra "Nenhum aniversariante hoje." se vazio)
 */

import { getAniversariantesDeHoje } from '../data/aniversariantesData.js';

// Família de Ícones Gráficos Consistente (Estilo Troféu do Ranking)
const Icons = {
  home: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 2v20"/></svg>`,
  calendar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  trophy: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  gift: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  cake: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v2"/><path d="M12 8v2"/><path d="M17 8v2"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>`,
  bookOpen: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>`
};

export const Home = {
  async render() {
    // 1. LCs Atuais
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
      <a href="#/leituras" class="current-lc-item" style="text-decoration: none; cursor: pointer;">
        <span class="current-lc-icon" style="color: var(--color-pink); display: flex; align-items: center;">
          ${Icons.book}
        </span>
        <div class="current-lc-info">
          <div class="current-lc-title">${lc.titulo}</div>
        </div>
        <span class="tag tag-orange" style="font-size: 0.78rem;">${lc.status}</span>
      </a>
    `).join('');

    // 2. Eventos Atuais / Próximos
    const eventosLista = [
      { data: "19/09", horario: "16h", nome: "Bingo do Clube" }
    ];

    const eventosHtml = eventosLista.map(ev => `
      <a href="#/eventos" class="event-highlight-item" style="text-decoration: none; cursor: pointer;">
        <span style="color: var(--color-purple); display: flex; align-items: center;">${Icons.calendar}</span>
        <div style="flex: 1;">
          <span class="event-highlight-date">${ev.data}</span>
          <span style="color: var(--color-brown-muted);"> — </span>
          <span class="event-highlight-name">${ev.nome}</span>
          <span style="font-size: 0.8rem; color: var(--color-dark-orange); font-weight: 700; margin-left: 0.35rem;">(${ev.horario})</span>
        </div>
      </a>
    `).join('');

    // 3. Aniversariante de Hoje (Sem foto de aniversário, somente texto de felicitação ou estado vazio)
    const aniversariantesHoje = getAniversariantesDeHoje();
    const hoje = new Date();
    const mesesNomes = [
      'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
      'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
    ];
    const diaHoje = hoje.getDate();
    const nomeMes = mesesNomes[hoje.getMonth()];

    let aniversariantesHtml = '';
    if (aniversariantesHoje.length > 0) {
      aniversariantesHtml = `
        <div style="text-align: center; padding: 0.85rem 0.5rem; background: rgba(255, 248, 240, 0.6); border-radius: 12px; border: 1px dashed var(--color-aura-orange-light); margin-bottom: 0.75rem;">
          <div style="font-size: 0.85rem; font-weight: 700; color: var(--color-dark-orange); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">
            🎂 ${diaHoje} de ${nomeMes}
          </div>
          <div style="font-size: 1rem; font-weight: 700; color: var(--color-brown-text); margin-bottom: 0.4rem;">
            Hoje é dia de comemorar! 🎉
          </div>
          <div style="font-family: var(--font-title); font-size: 1.15rem; font-weight: 700; color: var(--color-aura-orange); margin-bottom: 0.45rem; line-height: 1.3;">
            ${aniversariantesHoje.map(a => `<span style="display: inline-block; padding: 0.2rem 0.6rem; background: #fff; border-radius: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); margin: 0.15rem;">${a.nome}</span>`).join(' ')}
          </div>
          <p style="font-family: var(--font-handwriting); font-size: 1.15rem; color: var(--color-brown-text); margin: 0; line-height: 1.35;">
            “Desejamos um dia iluminado, repleto de carinho, alegria e muitas leituras inesquecíveis! 🌸🧡”
          </p>
        </div>
      `;
    } else {
      aniversariantesHtml = `
        <div style="text-align: center; padding: 1.25rem 0.5rem; background: rgba(255, 248, 240, 0.4); border-radius: 12px; border: 1px dashed var(--color-paper-beige); margin-bottom: 0.75rem;">
          <div style="font-size: 0.85rem; font-weight: 700; color: var(--color-brown-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.35rem;">
            📅 ${diaHoje} de ${nomeMes}
          </div>
          <p style="font-family: var(--font-handwriting); font-size: 1.25rem; color: var(--color-brown-muted); margin: 0;">
            Nenhum aniversariante hoje.
          </p>
        </div>
      `;
    }

    // Atalhos visuais para TODAS as páginas
    const atalhos = [
      { path: '#/', label: 'Início', desc: 'Página Inicial', icon: Icons.home, cor: 'var(--color-aura-orange)', washi: 'washi-orange' },
      { path: '#/leituras', label: 'Leituras', desc: 'Clube do Livro', icon: Icons.book, cor: 'var(--color-pink)', washi: 'washi-pink' },
      { path: '#/eventos', label: 'Eventos', desc: 'Calendário & Bingo', icon: Icons.calendar, cor: 'var(--color-purple)', washi: 'washi-purple' },
      { path: '#/participantes', label: 'Participantes', desc: 'Nossa Comunidade', icon: Icons.users, cor: 'var(--color-aura-orange)', washi: 'washi-yellow' },
      { path: '#/ranking', label: 'Ranking', desc: 'Quadro de XP', icon: Icons.trophy, cor: 'var(--color-dark-orange)', washi: 'washi-orange' },
      { path: '#/sorteios', label: 'Sorteios', desc: 'Prêmios & Mimos', icon: Icons.gift, cor: 'var(--color-pink)', washi: 'washi-pink' },
      { path: '#/aniversariantes', label: 'Aniversariantes', desc: 'Datas Especiais', icon: Icons.cake, cor: 'var(--color-purple)', washi: 'washi-purple' }
    ];

    const atalhosHtml = atalhos.map((at, idx) => `
      <a href="${at.path}" class="quick-card paper-card" style="text-decoration: none; color: inherit; transform: rotate(${((idx % 5) - 2) * 0.4}deg);" title="${at.label}">
        <div class="washi-tape ${at.washi} tape-top-center" style="width: 55px; height: 14px;"></div>
        <div style="width: 46px; height: 46px; border-radius: 50%; background: var(--color-cream); display: flex; align-items: center; justify-content: center; color: ${at.cor}; margin-bottom: 0.5rem; border: 1.5px solid var(--color-paper-beige);">
          ${at.icon}
        </div>
        <div class="quick-card-title">${at.label}</div>
        <div class="quick-card-sub">${at.desc}</div>
      </a>
    `).join('');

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

              <p class="hero-text" style="font-size: 1.25rem; margin-bottom: 1rem;">
                “Entre páginas, encontramos histórias. Além delas, encontramos pessoas.”
              </p>
            </div>

            <!-- Mascote Oficial Aura: ORDEM VERTICAL EXATA -->
            <div class="hero-mascot-wrap" style="display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;">
              
              <!-- 1. MENSAGEM ACIMA DA AURA -->
              <div class="speech-bubble float-slow" style="position: static; margin-bottom: 1rem; transform: rotate(-1deg); text-align: center;">
                Oi, leitora! Pronta pro próximo capítulo? ✨
              </div>

              <!-- 2. AURA OFICIAL NO CÍRCULO APROVADO -->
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

      <!-- 3. ATALHOS VISUAIS PARA TODAS AS PÁGINAS (ANTES DE 'O QUE ESTÁ ROLANDO?') -->
      <section class="section" style="padding-top: 1rem; padding-bottom: 1.5rem;">
        <div class="container">
          <div style="text-align: center; margin-bottom: 1.25rem;">
            <span style="font-family: var(--font-handwriting); font-size: 1.35rem; color: var(--color-dark-orange); font-weight: 700;">
              📖 Explore nosso cantinho literário
            </span>
          </div>

          <div class="quick-nav-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 1rem;">
            ${atalhosHtml}
          </div>
        </div>
      </section>

      <!-- 4. SEÇÃO DESTAQUES: O QUE ESTÁ ROLANDO? -->
      <section class="section" style="padding-top: 1rem;">
        <div class="container">
          <div class="section-title-wrap">
            <h2 class="section-title">O que está rolando?</h2>
            <p class="section-desc">Confira o que está rolando no clube!</p>
          </div>

          <div class="highlights-grid">
            <!-- CARD 1: LCs ATUAIS (CLICÁVEL) -->
            <div class="highlight-block paper-card" style="transform: rotate(-0.5deg);">
              <div class="washi-tape washi-pink tape-top-left"></div>
              <a href="#/leituras" style="text-decoration: none; color: inherit; display: block;" title="Ver Leituras Coletivas">
                <div class="highlight-header">
                  <span class="highlight-tag" style="color: var(--color-pink); display: flex; align-items: center; gap: 0.4rem;">
                    ${Icons.bookOpen}
                    <span>LCs Atuais</span>
                  </span>
                  <span class="tag tag-orange">Em andamento</span>
                </div>
              </a>

              <div class="current-lcs-list">
                ${lcsHtml}
              </div>

              <a href="#/leituras" class="btn btn-pink btn-sm" style="width: 100%; margin-top: auto; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">
                ${Icons.bookOpen}
                <span>Ver Todas as LCs</span>
              </a>
            </div>

            <!-- CARD 2: EVENTOS (CLICÁVEL) -->
            <div class="highlight-block paper-card" style="transform: rotate(0.6deg);">
              <div class="washi-tape washi-purple tape-top-center"></div>
              <a href="#/eventos" style="text-decoration: none; color: inherit; display: block;" title="Ver Calendário de Eventos">
                <div class="highlight-header">
                  <span class="highlight-tag" style="color: var(--color-purple); display: flex; align-items: center; gap: 0.4rem;">
                    ${Icons.calendar}
                    <span>Eventos</span>
                  </span>
                  <span class="tag tag-purple">Programação</span>
                </div>
              </a>

              <div class="events-highlight-list">
                ${eventosHtml}
              </div>

              <a href="#/eventos" class="btn btn-purple btn-sm" style="width: 100%; margin-top: auto; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">
                ${Icons.sparkle}
                <span>Ver Calendário Completo</span>
              </a>
            </div>

            <!-- CARD 3: ANIVERSARIANTES DE HOJE (CLICÁVEL) -->
            <div class="highlight-block paper-card" style="transform: rotate(-0.6deg);">
              <div class="washi-tape washi-yellow tape-top-right"></div>
              <a href="#/aniversariantes" style="text-decoration: none; color: inherit; display: block;" title="Ver Aniversariantes">
                <div class="highlight-header">
                  <span class="highlight-tag" style="color: var(--color-dark-orange); display: flex; align-items: center; gap: 0.4rem;">
                    ${Icons.cake}
                    <span>Aniversariantes de hoje</span>
                  </span>
                </div>
              </a>

              <div>
                ${aniversariantesHtml}
              </div>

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
    // Eventos específicos da Home se necessários
  }
};
