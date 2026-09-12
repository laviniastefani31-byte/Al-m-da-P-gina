/**
 * APLICAÇÃO PRINCIPAL & ROTEADOR SPA
 * Além da Página — Clube de Leitura
 */

import { Header } from './components/Header.js';
import { Footer } from './components/Footer.js';
import { Home } from './pages/Home.js';
import { Leituras } from './pages/Leituras.js';
import { Eventos } from './pages/Eventos.js';
import { Participantes } from './pages/Participantes.js';
import { Ranking } from './pages/Ranking.js';
import { Sorteios } from './pages/Sorteios.js';
import { Aniversariantes } from './pages/Aniversariantes.js';

// Mapeamento de Rotas
const routes = {
  '#/': Home,
  '': Home,
  '#': Home,
  '#/leituras': Leituras,
  '#/eventos': Eventos,
  '#/participantes': Participantes,
  '#/ranking': Ranking,
  '#/sorteios': Sorteios,
  '#/aniversariantes': Aniversariantes
};

class App {
  constructor() {
    this.headerContainer = document.getElementById('app-header');
    this.contentContainer = document.getElementById('app-content');
    this.footerContainer = document.getElementById('app-footer');
    this.currentPage = null;
  }

  async init() {
    // Renderiza Footer estático uma vez
    if (this.footerContainer) {
      this.footerContainer.innerHTML = Footer.render();
    }

    // Escuta mudanças de hash na URL
    window.addEventListener('hashchange', () => this.handleRoute());

    // Escuta evento personalizado de re-renderização de páginas com filtros
    window.addEventListener('rerender-page', () => this.renderCurrentPage(false));

    // Carrega a rota inicial
    await this.handleRoute();
  }

  async handleRoute() {
    const hash = window.location.hash || '#/';
    
    // Atualiza cabeçalho com a rota ativa
    if (this.headerContainer) {
      this.headerContainer.innerHTML = Header.render(hash);
      Header.attachEvents();
    }

    // Identifica o componente da página
    this.currentPage = routes[hash] || Home;

    // Renderiza a página
    await this.renderCurrentPage(true);
  }

  async renderCurrentPage(scrollToTop = true) {
    if (!this.contentContainer || !this.currentPage) return;

    // Transição suave
    this.contentContainer.style.opacity = '0.4';

    try {
      const html = await this.currentPage.render();
      this.contentContainer.innerHTML = html;

      // Executa os eventos específicos da página
      if (typeof this.currentPage.attachEvents === 'function') {
        this.currentPage.attachEvents();
      }

      if (scrollToTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Erro ao renderizar página:', error);
      this.contentContainer.innerHTML = `
        <div class="container section" style="text-align: center;">
          <div class="paper-card" style="max-width: 500px; margin: 0 auto;">
            <div class="washi-tape washi-orange tape-top-center"></div>
            <h3>Ops! Ocorreu um pequeno tropeço na página 📖</h3>
            <p style="margin: 1rem 0;">A Aura já está organizando a estante para voltar ao normal.</p>
            <a href="#/" class="btn btn-primary">Voltar ao Início 🧡</a>
          </div>
        </div>
      `;
    } finally {
      this.contentContainer.style.opacity = '1';
    }
  }
}

// Inicialização segura da aplicação
const startApp = () => {
  const app = new App();
  app.init();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
