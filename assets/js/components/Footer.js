/**
 * COMPONENTE: Footer & Scrapbook Sign-off
 * Além da Página — Clube de Leitura
 * 
 * Regra:
 * - TOTALMENTE CENTRALIZADO
 * - Logo oficial, nome do clube, informações e bloco Recadinho centralizados
 * - Sem slogan repetido
 */

export const Footer = {
  render() {
    return `
      <footer class="site-footer" style="text-align: center;">
        <div class="container" style="display: flex; flex-direction: column; align-items: center; justify-content: center;">
          
          <!-- Logo Oficial & Nome do Clube Centralizados -->
          <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.75rem; margin-bottom: 2rem;">
            <a href="#/" style="display: inline-block;" title="Além da Página — Clube de Leitura">
              <img 
                src="assets/images/aura_selo_oficial.png" 
                alt="Além da Página — Clube de Leitura" 
                style="width: 110px; height: 110px; object-fit: contain; display: block; margin: 0 auto;" 
              />
            </a>
            <div style="font-family: var(--font-title); font-size: 1.35rem; font-weight: 700; color: var(--color-brown-text);">
              Clube de Leitura Além da Página 🧡
            </div>
            <div style="font-size: 0.92rem; color: var(--color-brown-muted);">
              Um cantinho acolhedor para compartilhar leituras e histórias.
            </div>
          </div>

          <!-- Bloco Recadinho Centralizado -->
          <div style="max-width: 480px; width: 100%; margin-bottom: 2.5rem;">
            <div class="paper-card" style="padding: 1.25rem 1.75rem; transform: rotate(-0.5deg); background-color: #FFFDF7; text-align: center; position: relative; margin: 0 auto; box-shadow: var(--shadow-paper);">
              <div class="washi-tape washi-pink tape-top-center"></div>
              <h4 style="font-family: var(--font-title); font-size: 1.1rem; color: var(--color-dark-orange); margin-bottom: 0.6rem; font-weight: 700;">
                💌 Recadinho
              </h4>
              <p style="font-family: var(--font-handwriting); font-size: 1.25rem; color: var(--color-brown-text); line-height: 1.45; margin-bottom: 0.5rem;">
                “Cada livro lido juntas é uma memória guardada para sempre no nosso scrapbook.” 🧡
              </p>
              <div style="font-family: var(--font-title); font-size: 0.85rem; font-weight: 700; color: var(--color-aura-orange);">
                — Aura Mascote 🦊
              </div>
            </div>
          </div>

          <!-- Linha Inferior Centralizada -->
          <div class="footer-bottom" style="width: 100%; border-top: 1px dashed rgba(89, 53, 44, 0.2); padding-top: 1.5rem; text-align: center; font-size: 0.88rem; color: var(--color-brown-light);">
            <span>Clube de Leitura Além da Página 🧡</span>
          </div>

        </div>
      </footer>
    `;
  }
};
