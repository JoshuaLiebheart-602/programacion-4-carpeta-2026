import { useState } from 'react';

export function GeneradorCitas() {
  const citas = [
    {
      cita: 'Primero resuelve el problema. Entonces, escribe el código.',
      autor: 'John Johnson'
    },
    {
      cita: 'Cualquier tonto puede escribir código que una computadora entienda. Los buenos programadores escriben código que los humanos entienden.',
      autor: 'Martin Fowler'
    },
    {
      cita: 'La simplicidad es la clave de la verdadera elegancia.',
      autor: 'Coco Chanel'
    },
    {
      cita: 'El software es como el sexo: es mejor cuando es libre.',
      autor: 'Linus Torvalds'
    },
    {
      cita: 'No documentes el problema; arréglalo.',
      autor: 'Atli Björgvin Oddsson'
    }
  ];

  const [citaActual, setCitaActual] = useState(citas[0]);

  const seleccionarCitaAleatoria = () => {
    const indiceAleatorio = Math.floor(Math.random() * citas.length);
    setCitaActual(citas[indiceAleatorio]);
  };

  return (
    <div>
      <blockquote className="cita-box">
        <p>"{citaActual.cita}"</p>
        <footer>— <strong>{citaActual.autor}</strong></footer>
      </blockquote>
      <button onClick={seleccionarCitaAleatoria}>Nueva Cita</button>
    </div>
  );
}
