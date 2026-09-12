/**
 * COMPONENTE: Header & Navegação
 * Além da Página — Clube de Leitura
 * 
 * Ícones gráficos vetoriais no estilo Scrapbook consistente.
 */

const NavIcons = {
  home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  book: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 2v20"/></svg>`,
  calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
  users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
  trophy: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  gift: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
  cake: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v2"/><path d="M12 8v2"/><path d="M17 8v2"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>`
};

export const Header = {
  render(activeRoute = '') {
    const navItems = [
      { path: '#/', label: 'Início', icon: NavIcons.home },
      { path: '#/leituras', label: 'Leituras', icon: NavIcons.book },
      { path: '#/eventos', label: 'Eventos', icon: NavIcons.calendar },
      { path: '#/participantes', label: 'Participantes', icon: NavIcons.users },
      { path: '#/ranking', label: 'Ranking', icon: NavIcons.trophy },
      { path: '#/sorteios', label: 'Sorteios', icon: NavIcons.gift },
      { path: '#/aniversariantes', label: 'Aniversariantes', icon: NavIcons.cake }
    ];

    const currentHash = activeRoute || window.location.hash || '#/';

    const linksHtml = navItems.map(item => {
      const isActive = currentHash === item.path || (item.path === '#/' && (currentHash === '' || currentHash === '#'));
      return `
        <a href="${item.path}" class="nav-link ${isActive ? 'active' : ''}">
          <span class="nav-icon" style="display: flex; align-items: center;">${item.icon}</span>
          <span>${item.label}</span>
        </a>
      `;
    }).join('');

    return `
      <header class="site-header">
        <div class="container header-inner">
          <!-- Logo Oficial & Mascote Aura -->
          <a href="#/" class="brand-logo" title="Além da Página — Clube de Leitura">
            <img src="assets/images/aura_selo_oficial.png" alt="Aura Mascote Oficial - Além da Página" class="brand-seal-img" />
            <div class="brand-text-wrap">
              <span class="brand-title">Além da Página 🧡</span>
              <span class="brand-tagline">Clube de Leitura</span>
            </div>
          </a>

          <!-- Botão Mobile Hambúrguer -->
          <button class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Abrir Menu">
            ☰
          </button>

          <!-- Navegação Principal Desktop & Mobile Drawer -->
          <nav class="main-nav" id="site-navigation">
            <button class="mobile-nav-close" id="mobile-menu-close" aria-label="Fechar Menu">✕</button>
            <div class="washi-tape washi-pink tape-top-center" style="display: none;" id="mobile-tape"></div>
            ${linksHtml}
          </nav>
          <div class="nav-backdrop" id="nav-backdrop"></div>
        </div>
      </header>
    `;
  },

  attachEvents() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('mobile-menu-close');
    const nav = document.getElementById('site-navigation');
    const backdrop = document.getElementById('nav-backdrop');

    if (!toggleBtn || !nav) return;

    const openMenu = () => {
      nav.classList.add('open');
      backdrop?.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
      nav.classList.remove('open');
      backdrop?.classList.remove('open');
      document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', openMenu);
    closeBtn?.addEventListener('click', closeMenu);
    backdrop?.addEventListener('click', closeMenu);

    // Fechar menu ao clicar em qualquer link
    nav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }
};
