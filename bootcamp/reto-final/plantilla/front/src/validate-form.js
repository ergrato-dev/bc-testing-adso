// Lógica pura del formulario: sin React, sin DOM.
// Devuelve el mensaje de error, o una cadena vacía si los datos son válidos.
export function validate__ENT_P__Form({ __C1__, __C2__ }) {
  if (!__C1__.trim()) return '__L1__ es obligatorio';
  if (!__C2__.trim()) return '__L2__ es obligatorio';
  return '';
}
