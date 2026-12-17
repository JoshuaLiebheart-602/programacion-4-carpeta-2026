import { useState } from 'react';
import { MiniaturaItem } from './MiniaturaItem.jsx';

export function GaleriaDestacada() {
  const imagenes = [
    { id: 1, url: 'https://picsum.photos/id/1015/700/400', titulo: 'Valle y río' },
    { id: 2, url: 'https://picsum.photos/id/1018/700/400', titulo: 'Cumbre montañosa' },
    { id: 3, url: 'https://picsum.photos/id/1035/700/400', titulo: 'Cascada en el bosque' },
    { id: 4, url: 'https://picsum.photos/id/1043/700/400', titulo: 'Lago cristalino' }
  ];

  const [imagenSeleccionada, setImagenSeleccionada] = useState(imagenes[0].url);

  return (
    <div>
      <div className="galeria-destacada-marco">
        <img src={imagenSeleccionada} alt="Imagen destacada seleccionada" />
      </div>

      <div className="miniaturas-fila">
        {imagenes.map((img) => (
          <MiniaturaItem
            key={img.id}
            imagen={img}
            activa={imagenSeleccionada === img.url}
            onSeleccionar={setImagenSeleccionada}
          />
        ))}
      </div>
    </div>
  );
}
