export function ListaTareas() {
  const tareas = [
    { id: 1, texto: 'Estudiar React' },
    { id: 2, texto: 'Hacer compras' },
    { id: 3, texto: 'Sacar al perro' },
    { id: 4, texto: 'Subir repositorios a GitHub' }
  ];

  return (
    <ul>
      {tareas.map((tarea) => (
        <li key={tarea.id}>{tarea.texto}</li>
      ))}
    </ul>
  );
}
