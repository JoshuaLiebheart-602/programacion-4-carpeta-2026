export function TarjetaPresentacion({ nombre, profesion, descripcion }) {
  return (
    <div className="tarjeta-persona">
      <h2>{nombre}</h2>
      <h4>{profesion}</h4>
      <p>{descripcion}</p>
    </div>
  );
}
