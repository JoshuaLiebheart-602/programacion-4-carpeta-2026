import { useState } from 'react';

export function FiltroCategoria() {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

  const productos = [
    { id: 1, nombre: 'Manzana Roja', categoria: 'Frutas' },
    { id: 2, nombre: 'Jugo de Naranja', categoria: 'Bebidas' },
    { id: 3, nombre: 'Banana', categoria: 'Frutas' },
    { id: 4, nombre: 'Agua Mineral', categoria: 'Bebidas' },
    { id: 5, nombre: 'Sándwich de Migas', categoria: 'Comidas' }
  ];

  const categorias = ['Todos', 'Frutas', 'Bebidas', 'Comidas'];

  const productosFiltrados =
    categoriaSeleccionada === 'Todos'
      ? productos
      : productos.filter((prod) => prod.categoria === categoriaSeleccionada);

  return (
    <div>
      <div style={{ marginBottom: '0.75rem' }}>
        {categorias.map((cat) => (
          <button
            key={cat}
            className={categoriaSeleccionada === cat ? 'btn-activo' : ''}
            onClick={() => setCategoriaSeleccionada(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul>
        {productosFiltrados.map((prod) => (
          <li key={prod.id}>
            {prod.nombre} — <em>{prod.categoria}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
