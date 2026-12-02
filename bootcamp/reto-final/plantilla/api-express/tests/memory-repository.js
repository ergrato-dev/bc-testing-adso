// Repositorio falso (fake) en memoria: mismo contrato que el de BD,
// sin necesidad de Docker. Úsalo en los tests unitarios y de API.
export function createMemoryRepository(initial = []) {
  const items = new Map(initial.map((item) => [item.id, item]));
  let nextId = Math.max(0, ...items.keys()) + 1;

  return {
    findAll: async () => [...items.values()],
    findById: async (id) => items.get(id) ?? null,
    async create(data) {
      const item = { id: nextId++, ...data };
      items.set(item.id, item);
      return item;
    },
    delete: async (id) => items.delete(id),
  };
}
