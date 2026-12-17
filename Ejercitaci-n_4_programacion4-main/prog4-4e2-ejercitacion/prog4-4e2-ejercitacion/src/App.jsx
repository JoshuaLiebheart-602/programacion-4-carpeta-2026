import { TarjetaPresentacion } from './components/TarjetaPresentacion.jsx';
import { Contador } from './components/Contador.jsx';
import { ListaTareas } from './components/ListaTareas.jsx';
import { FormularioControlado } from './components/FormularioControlado.jsx';
import { InterruptorEstado } from './components/InterruptorEstado.jsx';
import { GaleriaImagenes } from './components/GaleriaImagenes.jsx';
import { FiltroFrutas } from './components/FiltroFrutas.jsx';
import { EfectoMontaje } from './components/EfectoMontaje.jsx';
import { Publicacion } from './components/Publicacion.jsx';
import { DetallesCondicionales } from './components/DetallesCondicionales.jsx';

export default function App() {
  return (
    <main className="app-container">
      <h1>Programación IV — Ejercitación 4.E.2 (React)</h1>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">1 — Componente de Saludo Personalizado (Props)</h3>
        <div className="grid-tarjetas">
          <TarjetaPresentacion
            nombre="Valentín Ortega"
            profesion="Desarrollador Fullstack"
            descripcion="Estudiante de Analista Programador en Universidad Champagnat."
          />
          <TarjetaPresentacion
            nombre="Horacio Miron"
            profesion="Frontend & UX/UI"
            descripcion="Especializado en interfaces web responsivas y experiencia de usuario."
          />
          <TarjetaPresentacion
            nombre="Joshua Narvaez"
            profesion="Analista de Sistemas"
            descripcion="Enfocado en lógica de negocio, modelado de datos y calidad."
          />
        </div>
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">2 — Contador Interactivo con useState</h3>
        <Contador />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">3 — Lista de Tareas Básica</h3>
        <ListaTareas />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">4 — Formulario Controlado Simple</h3>
        <FormularioControlado />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">5 — Interruptor de Estado</h3>
        <InterruptorEstado />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">6 — Galería de Imágenes Estática con Props</h3>
        <GaleriaImagenes />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">7 — Filtrado de Elementos en una Lista</h3>
        <FiltroFrutas />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">8 — Efecto Secundario Básico con useEffect</h3>
        <EfectoMontaje />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">9 — Tarjeta con Botón "Me Gusta" (Estado Independiente)</h3>
        <div className="grid-tarjetas">
          <Publicacion
            titulo="Primera Publicación"
            texto="Cada tarjeta mantiene su propio contador de likes de forma aislada."
          />
          <Publicacion
            titulo="Segunda Publicación"
            texto="Hacé clic en Me gusta acá para comprobar que no afecta a la primera tarjeta."
          />
        </div>
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">10 — Ocultar y Mostrar Componente</h3>
        <DetallesCondicionales />
      </section>
    </main>
  );
}
