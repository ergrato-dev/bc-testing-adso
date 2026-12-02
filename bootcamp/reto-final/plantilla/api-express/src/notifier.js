// Notificador de ejemplo: avisa que se registró un elemento. En un sistema real
// enviaría un correo o llamaría a un servicio externo. En los tests se reemplaza
// por un doble de prueba (misión 5).
export function createLogNotifier() {
  return {
    async __ENT__Created(__ENT__) {
      console.log(`Nuevo registro de __ENT__: ${__ENT__.__C1__}`);
    },
  };
}
