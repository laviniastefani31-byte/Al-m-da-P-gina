/**
 * COMPONENTE: Footer & Scrapbook Sign-off
 * Além da Página — Clube de Leitura
 */

export const Footer = {
  render() {
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <!-- Coluna 1: Identidade Oficial & Nome do Clube -->
            <div class="footer-brand-wrap" style="display: flex; flex-direction: column; align-items: flex-start; gap: 0.85rem;">
              <a href="#/" style="display: inline-block;">
                <img 
                  src="assets/images/aura_selo_oficial.png" 
                  alt="Além da Página — Clube de Leitura" 
                  style="width: 105px; height: 105px; object-fit: contain; display: block;" 
                />
              </a>
              <div style="font-family: var(--font-title); font-size: 1.25rem; font-weight: 700; color: var(--color-brown-text);">
                Clube de Leitura Além da Página 🧡
              </div>
            </div>

            <!-- Coluna 2: Recadinho (Mantido exatamente como está) -->
            <div class="footer-col">
              <h4 class="footer-col-title">💌 Recadinho</h4>
              <div class="paper-card" style="padding: 1.1rem; transform: rotate(1deg); background-color: #FFFDF7;">
                <div class="washi-tape washi-pink tape-top-right"></div>
                <p style="font-family: var(--font-handwriting); font-size: 1.15rem; color: var(--color-brown-text); line-height: 1.4;">
                  “Cada livro lido juntas é uma memória guardada para sempre no nosso scrapbook.” 🧡
                </p>
                <div style="margin-top: 0.5rem; text-align: right; font-family: var(--font-title); font-size: 0.8rem; font-weight: 700; color: var(--color-aura-orange);">
                  — Aura Mascote 🦊
                </div>
              </div>
            </div>
          </div>

          <!-- Linha Inferior -->
          <div class="footer-bottom">
            <span>Clube de Leitura Além da Página 🧡</span>
          </div>
        </div>
      </footer>
    `;
  }
};
