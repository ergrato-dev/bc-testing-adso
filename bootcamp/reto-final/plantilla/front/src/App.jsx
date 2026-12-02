import { useEffect, useState } from 'react';
import { create__ENT_P__, fetch__ENTS_P__ } from './api.js';
import __ENT_P__Form from './__ENT_P__Form.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch__ENTS_P__()
      // Combina en lugar de reemplazar: conserva lo creado mientras la lista cargaba
      .then(
        (loaded) =>
          setItems((current) => [
            ...loaded,
            ...current.filter((item) => !loaded.some((x) => x.id === item.id)),
          ]),
        (err) => setError(err.message),
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(__ENT__) {
    const created = await create__ENT_P__(__ENT__);
    setItems((current) => [...current, created]);
  }

  return (
    <main>
      <h1>__DOMINIO__ — __ENTS_D__</h1>
      {error && <p role="alert">{error}</p>}
      {loading && <p>Cargando…</p>}
      {!loading && !error && items.length === 0 && <p>Aún no hay registros.</p>}
      {items.length > 0 && (
        <ul aria-label="__ENTS_D__">
          {items.map((item) => (
            <li key={item.id}>
              {item.__C1__} — {item.__C2__} ({item.__C3__})
            </li>
          ))}
        </ul>
      )}
      <__ENT_P__Form onSubmit={handleCreate} />
    </main>
  );
}
