"""Dobles de prueba compartidos por los tests."""


class MemoryRepository:
    """Repositorio falso (fake): mismo contrato, sin BD ni Docker."""

    def __init__(self, initial: list[dict] | None = None):
        self.items = {x["id"]: x for x in initial or []}
        self.next_id = max(self.items, default=0) + 1

    def find_all(self) -> list[dict]:
        return list(self.items.values())

    def find_by_id(self, item_id: int) -> dict | None:
        return self.items.get(item_id)

    def create(self, data: dict) -> dict:
        item = {"id": self.next_id, **data}
        self.items[item["id"]] = item
        self.next_id += 1
        return item

    def delete(self, item_id: int) -> bool:
        return self.items.pop(item_id, None) is not None
