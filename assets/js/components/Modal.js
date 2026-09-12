/**
 * COMPONENTE: Modal Interativo
 * Modais com estética scrapbook para inscrições, detalhes e sorteios
 */

export const Modal = {
  open({ title, content, icon = '📖', onConfirm = null, confirmText = 'Confirmar' }) {
    let overlay = document.getElementById('global-modal-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'global-modal-overlay';
      overlay.className = 'modal-overlay';
      document.body.appendChild(overlay);
    }

    overlay.innerHTML = `
      <div class="modal-content paper-card">
        <div class="washi-tape washi-purple tape-top-center"></div>
        <button class="modal-close-btn" id="modal-close" aria-label="Fechar">✕</button>
        
        <div style="text-align: center; margin-bottom: 1.25rem;">
          <div style="font-size: 2.2rem; margin-bottom: 0.35rem;">${icon}</div>
          <h3 style="font-size: 1.6rem; color: var(--color-brown-text);">${title}</h3>
        </div>

        <div style="color: var(--color-brown-muted); font-size: 0.98rem; line-height: 1.6; margin-bottom: 1.75rem;">
          ${content}
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
          <button class="btn btn-soft btn-sm" id="modal-cancel">Voltar</button>
          ${onConfirm ? `<button class="btn btn-primary btn-sm" id="modal-confirm">${confirmText}</button>` : ''}
        </div>
      </div>
    `;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    const close = () => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    overlay.querySelector('#modal-close')?.addEventListener('click', close);
    overlay.querySelector('#modal-cancel')?.addEventListener('click', close);

    if (onConfirm) {
      overlay.querySelector('#modal-confirm')?.addEventListener('click', () => {
        onConfirm();
        close();
      });
    }

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });
  }
};
