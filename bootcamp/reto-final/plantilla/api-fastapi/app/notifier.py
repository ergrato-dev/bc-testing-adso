"""Notificador de ejemplo: avisa que se registró un elemento.

En un sistema real enviaría un correo o llamaría a un servicio externo.
En los tests se reemplaza por un doble de prueba (misión 5).
"""


class LogNotifier:
    def __ENT___created(self, item: dict) -> None:
        print(f"Nuevo registro de __ENT__: {item['__C1__']}")
