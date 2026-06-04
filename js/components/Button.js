// js/components/Button.js
// UI Primitive: Button
// Export a factory function to create a styled button element.
export function createButton({label = '', variant = 'primary', size = 'md', onClick = null, disabled = false, ariaLabel = ''} = {}) {
  const btn = document.createElement('button');
  btn.className = `btn btn-${variant} btn-${size}`;
  btn.type = 'button';
  btn.textContent = label;
  if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
  if (disabled) btn.disabled = true;
  if (onClick && typeof onClick === 'function') {
    btn.addEventListener('click', onClick);
  }
  return btn;
}

// Example usage:
// const submitBtn = createButton({label: 'Submit', variant: 'primary', onClick: handleSubmit});
// document.body.appendChild(submitBtn);
