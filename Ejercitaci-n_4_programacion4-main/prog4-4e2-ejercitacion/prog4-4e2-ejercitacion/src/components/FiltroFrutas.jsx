import { useState } from 'react';

export function FiltroFrutas() {
  const [busqueda, setBusqueda] = useState('');
  const frutas = ['Manzana', 'Banana', 'Naranja', 'Frutilla', 'Durazno', 'Uva', 'Sandía', 'Kiwi'];

  const frutasFiltradas = frutas.filter((fruta) =>
    fruta.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Buscar fruta..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <ul>
        {frutasFiltradas.map((fruta, index) => (
          <li key={index}>{fruta}</li>
        ))}
      </ul>
    </div>
  );
}
