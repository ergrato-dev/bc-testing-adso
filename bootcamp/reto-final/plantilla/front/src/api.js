// Cliente HTTP del API. En los tests de componentes se reemplaza con vi.mock.
export async function fetch__ENTS_P__() {
  const res = await fetch('/api/__ENTS__');
  if (!res.ok) throw new Error('No se pudo cargar la lista');
  return res.json();
}

export async function create__ENT_P__(__ENT__) {
  const res = await fetch('/api/__ENTS__', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(__ENT__),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.detail ?? 'No se pudo guardar');
  return body;
}
