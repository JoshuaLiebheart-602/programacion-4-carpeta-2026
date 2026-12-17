import { useState } from 'react';

export function AlertaDescartable() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      {visible ? (
        <div className="alerta-box">
          <span>Notificación importante: Recordá hacer commits descriptivos en cada entrega.</span>
          <button
            type="button"
            className="btn-peligro"
            onClick={() => setVisible(false)}
            aria-label="Cerrar alerta"
          >
            X
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setVisible(true)}>
          Volver a mostrar alerta
        </button>
      )}
    </div>
  );
}
