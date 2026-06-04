// js/components/Input.js
export function createInput({ id, type = "text", placeholder = "", value = "", required = false, onInput }) {
  const input = document.createElement("input");
  input.className = "form-control";
  input.id = id;
  input.type = type;
  input.placeholder = placeholder;
  input.value = value;
  if (required) input.required = true;
  if (onInput) input.addEventListener("input", (e) => onInput(e.target.value));
  return input;
}
