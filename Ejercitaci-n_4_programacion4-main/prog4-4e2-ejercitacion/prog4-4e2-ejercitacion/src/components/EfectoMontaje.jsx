import { useEffect } from 'react';

export function EfectoMontaje() {
  useEffect(() => {
    console.log('Ejercicio 8: El componente EfectoMontaje se ha montado por primera vez.');
  }, []);

  return (
    <p>Componente montado. Revisá la consola del navegador (F12) para ver el mensaje de <code>useEffect</code>.</p>
  );
}
