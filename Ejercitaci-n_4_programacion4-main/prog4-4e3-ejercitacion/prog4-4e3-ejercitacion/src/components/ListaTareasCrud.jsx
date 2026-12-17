import { useState } from 'react';

export function ListaTareasCrud() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Revisar consignas de Programación IV' },
    { id: 2, texto: 'Subir repositorio a GitHub' }
  ]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  const agregarTarea = (e) => {
    e.preventDefault();
    const textoLimpio = nuevaTarea.trim();
    if (!textoLimpio) return;

    setTareas([...tareas, { id: Date.now(), texto: textoLimpio }]);
    setNuevaTarea('');
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  return (
    <div>
      <form onSubmit={agregarTarea}>
        <input
          type="text"
          placeholder="Nueva tarea..."
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id} style={{ marginTop: '0.5rem' }}>
            {tarea.texto}{' '}
            <button
              type="button"
              className="btn-peligro"
              onClick={() => eliminarTarea(tarea.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
