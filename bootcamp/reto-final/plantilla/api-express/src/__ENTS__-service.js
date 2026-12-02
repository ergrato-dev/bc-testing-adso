// Reglas de negocio de: __ENTS_D__ (__DOMINIO__).
// No sabe nada de HTTP ni de la BD: recibe el repositorio y el notificador por
// parámetro, así se pueden reemplazar por dobles de prueba.

export class ValidationError extends Error {}
export class NotFoundError extends Error {}

export const MAX___C3_U__ = __MAX__;

export function validate__ENT_P__(data) {
  if (typeof data?.__C1__ !== 'string' || data.__C1__.trim() === '') {
    throw new ValidationError('__C1__ is required');
  }
  if (typeof data.__C2__ !== 'string' || data.__C2__.trim() === '') {
    throw new ValidationError('__C2__ is required');
  }
  if (!Number.isInteger(data.__C3__)) {
    throw new ValidationError('__C3__ must be an integer');
  }
  if (data.__C3__ < 0) {
    throw new ValidationError('__C3__ cannot be negative');
  }
  if (data.__C3__ > MAX___C3_U__) {
    throw new ValidationError(`__C3__ cannot be greater than ${MAX___C3_U__}`);
  }
  return { __C1__: data.__C1__.trim(), __C2__: data.__C2__.trim(), __C3__: data.__C3__ };
}

export function create__ENTS_P__Service(repository, notifier) {
  return {
    list: () => repository.findAll(),

    async get(id) {
      const __ENT__ = await repository.findById(id);
      if (!__ENT__) throw new NotFoundError('__ENT__ not found');
      return __ENT__;
    },

    async create(data) {
      const __ENT__ = await repository.create(validate__ENT_P__(data));
      // Si la notificación falla, el registro ya quedó guardado: se registra el error y se sigue
      try {
        await notifier.__ENT__Created(__ENT__);
      } catch (err) {
        console.error(`No se pudo notificar el registro ${__ENT__.id}: ${err.message}`);
      }
      return __ENT__;
    },

    async remove(id) {
      const deleted = await repository.delete(id);
      if (!deleted) throw new NotFoundError('__ENT__ not found');
    },
  };
}
