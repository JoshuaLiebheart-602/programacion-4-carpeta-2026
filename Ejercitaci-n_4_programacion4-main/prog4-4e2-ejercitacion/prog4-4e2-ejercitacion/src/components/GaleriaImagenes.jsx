import { ImagenItem } from './ImagenItem.jsx';

export function GaleriaImagenes() {
  const imagenes = [
    { id: 1, url: 'https://picsum.photos/id/1015/400/300', titulo: 'Montañas y río' },
    { id: 2, url: 'https://picsum.photos/id/1018/400/300', titulo: 'Sendero de altura' },
    { id: 3, url: 'https://picsum.photos/id/1025/400/300', titulo: 'Retrato canino' },
    { id: 4, url: 'https://picsum.photos/id/1035/400/300', titulo: 'Cascada natural' }
  ];

  return (
    <div className="galeria-grid">
      {imagenes.map((img) => (
        <ImagenItem key={img.id} url={img.url} titulo={img.titulo} />
      ))}
    </div>
  );
}
