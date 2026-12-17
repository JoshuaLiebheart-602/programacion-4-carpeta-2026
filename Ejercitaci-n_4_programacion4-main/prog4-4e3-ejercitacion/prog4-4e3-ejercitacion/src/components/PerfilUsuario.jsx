import { useState } from 'react';

export function PerfilUsuario() {
  const [expandido, setExpandido] = useState(false);

  return (
    <div className="perfil-card">
      <img
        src="https://picsum.photos/id/64/160/160"
        alt="Foto de perfil de Valentín Ortega"
      />
      <h4>Valentín Ortega</h4>
      <p>Estudiante de Analista Programador en Universidad Champagnat. Apasionado por el desarrollo web fullstack.</p>

      {expandido && (
        <div className="contacto-extra">
          <p><strong>Correo:</strong> valentinortega2006@gmail.com</p>
          <p><strong>Teléfono:</strong> +54 9 263 400-0000</p>
        </div>
      )}

      <button onClick={() => setExpandido(!expandido)}>
        {expandido ? 'Ver menos' : 'Ver más'}
      </button>
    </div>
  );
}
