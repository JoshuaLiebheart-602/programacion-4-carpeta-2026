import { useState } from 'react';

export function FormularioControlado() {
  const [nombre, setNombre] = useState('');
  const [nombreEnviado, setNombreEnviado] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    setNombreEnviado(nombre);
  };

  return (
    <div>
      <form onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Ingresá tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
      <p>Vista previa en tiempo real: <strong>{nombre || '—'}</strong></p>
      {nombreEnviado && <p>Nombre enviado: <strong>{nombreEnviado}</strong></p>}
    </div>
  );
}
