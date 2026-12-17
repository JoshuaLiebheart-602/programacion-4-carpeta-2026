import { useState } from 'react';

export function CambioColorFondo() {
  const [colorFondo, setColorFondo] = useState('white');

  return (
    <div>
      <div className="caja-color" style={{ backgroundColor: colorFondo }}>
        Color actual: {colorFondo}
      </div>
      <button onClick={() => setColorFondo('#fecaca')}>Rojo</button>
      <button onClick={() => setColorFondo('#bbf7d0')}>Verde</button>
      <button onClick={() => setColorFondo('#bfdbfe')}>Azul</button>
    </div>
  );
}
