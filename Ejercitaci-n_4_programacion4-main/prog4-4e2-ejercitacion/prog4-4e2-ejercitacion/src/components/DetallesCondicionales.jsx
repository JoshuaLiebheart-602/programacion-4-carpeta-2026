import { useState } from 'react';

export function DetallesCondicionales() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <div>
      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? 'Ocultar detalles' : 'Mostrar detalles'}
      </button>
      {mostrar && (
        <p>
          Este bloque de detalles aparece y desaparece dinámicamente mediante renderizado condicional con el operador lógico <code>&&</code>.
        </p>
      )}
    </div>
  );
}
