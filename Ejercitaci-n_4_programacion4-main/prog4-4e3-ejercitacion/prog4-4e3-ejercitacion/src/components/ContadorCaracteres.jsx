import { useState } from 'react';

export function ContadorCaracteres() {
  const [texto, setTexto] = useState('');
  const limite = 100;
  const restantes = limite - texto.length;

  return (
    <div>
      <textarea
        rows={3}
        placeholder="Escribí tu comentario acá (máximo 100 caracteres)..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p style={{ color: restantes < 0 ? '#dc2626' : '#334155', fontWeight: 'bold' }}>
        Caracteres restantes: {restantes}
      </p>
    </div>
  );
}
