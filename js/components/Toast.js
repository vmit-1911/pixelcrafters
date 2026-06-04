// js/components/Toast.js
// UI Primitive: Toast (auto‑dismiss notification)
// Returns a DOM element that appears at the top‑right and disappears after a timeout.
export function createToast({message = '', type = 'info', duration = 3000, ariaLive = 'polite'} = {}) {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', ariaLive);
  toast.textContent = message;
  // Styling via CSS variables (define .toast in index.css)
  toast.style.position = 'fixed';
  toast.style.top = 'var(--space-md)';
  toast.style.right = 'var(--space-md)';
  toast.style.zIndex = 2000;
  toast.style.padding = 'var(--space-sm) var(--space-md)';
  toast.style.borderRadius = 'var(--radius-md)';
  toast.style.boxShadow = 'var(--elev-2)';
  toast.style.backgroundColor = type === 'success' ? 'var(--status-success)' : type === 'error' ? 'var(--status-error)' : type === 'warning' ? 'var(--status-warning)' : 'var(--bg-primary)';
  toast.style.color = type === 'success' ? 'var(--text-light)' : type === 'error' ? 'var(--text-light)' : type === 'warning' ? 'var(--text-light)' : 'var(--text-dark)';

  // Auto‑remove after duration
  setTimeout(() => {
    toast.remove();
  }, duration);
  return toast;
}

// Example usage:
// document.body.appendChild(createToast({message: 'Saved!', type: 'success'}));
