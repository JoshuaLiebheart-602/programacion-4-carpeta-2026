import { useState } from 'react';

export function InterruptorEstado() {
  const [isActivo, setIsActivo] = useState(false);

  return (
    <div>
      <p>Estado actual: <strong>{isActivo ? 'Encendido' : 'Apagado'}</strong></p>
      <button onClick={() => setIsActivo(!isActivo)}>
        {isActivo ? 'Apagar' : 'Encender'}
      </button>
    </div>
  );
}
