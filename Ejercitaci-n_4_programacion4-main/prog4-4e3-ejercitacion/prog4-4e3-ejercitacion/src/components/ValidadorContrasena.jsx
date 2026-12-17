import { useState } from 'react';

export function ValidadorContrasena() {
  const [password, setPassword] = useState('');
  const esValida = password.length >= 8;

  return (
    <div>
      <label htmlFor="pass-input" style={{ display: 'block', marginBottom: '0.4rem' }}>
        Ingresá una contraseña:
      </label>
      <input
        id="pass-input"
        type="password"
        placeholder="Mínimo 8 caracteres"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <p style={{ color: esValida ? '#16a34a' : '#dc2626', fontWeight: 'bold' }}>
        {esValida ? 'Contraseña válida' : 'Contraseña muy corta'}
      </p>
    </div>
  );
}
