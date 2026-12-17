import { useState } from 'react';

export function Publicacion({ titulo, texto }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="publicacion-card">
      <h4>{titulo}</h4>
      <p>{texto}</p>
      <button onClick={() => setLikes(likes + 1)}>Me gusta</button>
      <span>Likes: <strong>{likes}</strong></span>
    </article>
  );
}
