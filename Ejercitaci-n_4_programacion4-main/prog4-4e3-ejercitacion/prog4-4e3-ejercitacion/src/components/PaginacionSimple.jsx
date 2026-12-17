import { useState } from 'react';

export function PaginacionSimple() {
  const [paginaActual, setPaginaActual] = useState(1);

  const elementos = [
    'Elemento 1: HTML5 Semántico',
    'Elemento 2: CSS3 Flexbox & Grid',
    'Elemento 3: JavaScript ES6+',
    'Elemento 4: React Hooks',
    'Elemento 5: Node.js & Express',
    'Elemento 6: Git & GitHub'
  ];

  const porPagina = 3;
  const inicio = (paginaActual - 1) * porPagina;
  const elementosVisibles = elementos.slice(inicio, inicio + porPagina);

  return (
    <div>
      <ul>
        {elementosVisibles.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
      <p>Página {paginaActual} de 2</p>
      <button
        onClick={() => setPaginaActual(1)}
        disabled={paginaActual === 1}
      >
        Anterior
      </button>
      <button
        onClick={() => setPaginaActual(2)}
        disabled={paginaActual === 2}
      >
        Siguiente
      </button>
    </div>
  );
}
