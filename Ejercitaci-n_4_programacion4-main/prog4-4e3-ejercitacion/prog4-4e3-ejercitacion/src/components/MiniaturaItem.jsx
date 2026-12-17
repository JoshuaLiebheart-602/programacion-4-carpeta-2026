export function MiniaturaItem({ imagen, activa, onSeleccionar }) {
  return (
    <button
      type="button"
      className={`miniatura-btn ${activa ? 'activa' : ''}`}
      onClick={() => onSeleccionar(imagen.url)}
    >
      <img src={imagen.url} alt={imagen.titulo} />
    </button>
  );
}
