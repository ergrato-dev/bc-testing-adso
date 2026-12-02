import { useState } from 'react';
import { validate__ENT_P__Form } from './validate-form.js';

// Formulario de registro. Valida con validate__ENT_P__Form y delega el envío en onSubmit.
export default function __ENT_P__Form({ onSubmit }) {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const __ENT__ = {
      __C1__: form.get('__C1__').trim(),
      __C2__: form.get('__C2__').trim(),
      __C3__: Number(form.get('__C3__')),
    };

    const validationError = validate__ENT_P__Form(__ENT__);
    setError(validationError);
    if (validationError) return;

    // Deshabilita el botón mientras guarda: un doble clic no envía dos veces
    setSaving(true);
    try {
      await onSubmit(__ENT__);
      event.target.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Nuevo registro">
      <label>
        __L1__
        <input name="__C1__" />
      </label>
      <label>
        __L2__
        <input name="__C2__" />
      </label>
      <label>
        __L3__
        <input name="__C3__" type="number" required />
      </label>
      <button type="submit" disabled={saving}>
        Guardar
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
