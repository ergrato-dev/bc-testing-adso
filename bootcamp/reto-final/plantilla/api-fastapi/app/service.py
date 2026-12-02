"""Reglas de negocio de: __ENTS_D__ (__DOMINIO__).

No sabe nada de HTTP ni de la BD: recibe el repositorio y el notificador por
parámetro, así se pueden reemplazar por dobles de prueba.
"""

import logging

logger = logging.getLogger(__name__)

MAX___C3_U__ = __MAX__


class ValidationError(Exception):
    pass


class NotFoundError(Exception):
    pass


def validate___ENT__(data: dict) -> dict:
    __C1__ = (data.get("__C1__") or "").strip()
    __C2__ = (data.get("__C2__") or "").strip()
    if not __C1__:
        raise ValidationError("__C1__ is required")
    if not __C2__:
        raise ValidationError("__C2__ is required")
    if data["__C3__"] < 0:
        raise ValidationError("__C3__ cannot be negative")
    if data["__C3__"] > MAX___C3_U__:
        raise ValidationError(f"__C3__ cannot be greater than {MAX___C3_U__}")
    return {"__C1__": __C1__, "__C2__": __C2__, "__C3__": data["__C3__"]}


class __ENTS_P__Service:
    def __init__(self, repository, notifier):
        self.repository = repository
        self.notifier = notifier

    def list(self) -> list[dict]:
        return self.repository.find_all()

    def get(self, item_id: int) -> dict:
        item = self.repository.find_by_id(item_id)
        if item is None:
            raise NotFoundError("__ENT__ not found")
        return item

    def create(self, data: dict) -> dict:
        item = self.repository.create(validate___ENT__(data))
        # Si la notificación falla, el registro ya quedó guardado: se registra el error y se sigue
        try:
            self.notifier.__ENT___created(item)
        except Exception as error:
            logger.warning("No se pudo notificar el registro %s: %s", item["id"], error)
        return item

    def remove(self, item_id: int) -> None:
        if not self.repository.delete(item_id):
            raise NotFoundError("__ENT__ not found")
