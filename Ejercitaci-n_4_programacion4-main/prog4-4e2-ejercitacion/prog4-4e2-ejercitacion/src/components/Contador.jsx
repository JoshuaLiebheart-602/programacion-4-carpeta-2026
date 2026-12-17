import { useState } from 'react';

export function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <p>Valor actual: <strong>{contador}</strong></p>
      <button onClick={() => setContador(contador + 1)}>+1</button>
      <button onClick={() => setContador(contador - 1)}>-1</button>
      <button onClick={() => setContador(0)}>Reset</button>
    </div>
  );
}
