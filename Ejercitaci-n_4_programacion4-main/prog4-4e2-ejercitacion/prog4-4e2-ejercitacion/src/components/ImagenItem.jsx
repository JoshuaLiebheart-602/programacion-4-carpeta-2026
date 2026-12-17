export function ImagenItem({ url, titulo }) {
  return (
    <div className="imagen-item">
      <img src={url} alt={titulo} />
      <p>{titulo}</p>
    </div>
  );
}
