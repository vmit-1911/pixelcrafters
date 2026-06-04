// js/components/Modal.js
// UI Primitive: Modal
// Returns a modal element with optional title, content node, and close callback.
export function createModal({title = '', content = null, onClose = null, ariaLabel = ''} = {}) {
  // Overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = 1000;

  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.style.backgroundColor = 'var(--bg-primary)';
  modal.style.borderRadius = 'var(--radius-md)';
  modal.style.boxShadow = 'var(--elev-2)';
  modal.style.maxWidth = '90%';
  modal.style.maxHeight = '85%';
  modal.style.overflowY = 'auto';
  modal.setAttribute('role', 'dialog');
  if (ariaLabel) modal.setAttribute('aria-label', ariaLabel);

  if (title) {
    const header = document.createElement('div');
    header.className = 'modal-header';
    header.style.padding = 'var(--space-md)';
    header.style.borderBottom = '1px solid var(--bg-tertiary)';
    const h = document.createElement('h2');
    h.textContent = title;
    h.style.margin = 0;
    header.appendChild(h);
    modal.appendChild(header);
  }

  const body = document.createElement('div');
  body.className = 'modal-body';
  body.style.padding = 'var(--space-md)';
  if (content) body.appendChild(content);
  modal.appendChild(body);

  const footer = document.createElement('div');
  footer.className = 'modal-footer';
  footer.style.padding = 'var(--space-md)';
  footer.style.borderTop = '1px solid var(--bg-tertiary)';
  footer.style.textAlign = 'right';
  const closeBtn = document.createElement('button');
  closeBtn.className = 'btn btn-secondary btn-sm';
  closeBtn.textContent = 'Close';
  closeBtn.addEventListener('click', () => {
    overlay.remove();
    if (typeof onClose === 'function') onClose();
  });
  footer.appendChild(closeBtn);
  modal.appendChild(footer);

  overlay.appendChild(modal);
  // Close on overlay click (outside modal)
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.remove();
      if (typeof onClose === 'function') onClose();
    }
  });

  return overlay;
}

// Example usage:
// const modal = createModal({title: 'Info', content: document.createTextNode('Hello'), onClose: () => console.log('closed')});
// document.body.appendChild(modal);
