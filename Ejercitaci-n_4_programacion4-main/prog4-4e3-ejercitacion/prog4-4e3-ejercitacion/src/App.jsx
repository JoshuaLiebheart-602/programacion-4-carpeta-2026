import { CambioColorFondo } from './components/CambioColorFondo.jsx';
import { ListaTareasCrud } from './components/ListaTareasCrud.jsx';
import { PerfilUsuario } from './components/PerfilUsuario.jsx';
import { ValidadorContrasena } from './components/ValidadorContrasena.jsx';
import { PaginacionSimple } from './components/PaginacionSimple.jsx';
import { ContadorCaracteres } from './components/ContadorCaracteres.jsx';
import { GaleriaDestacada } from './components/GaleriaDestacada.jsx';
import { FiltroCategoria } from './components/FiltroCategoria.jsx';
import { AlertaDescartable } from './components/AlertaDescartable.jsx';
import { GeneradorCitas } from './components/GeneradorCitas.jsx';

export default function App() {
  return (
    <main className="app-container">
      <h1>Programación IV — Ejercitación 4.E.3 (React)</h1>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">1 — Cambio de Color de Fondo Dinámico</h3>
        <CambioColorFondo />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">2 — Lista de Tareas Interactiva (Agregar y Eliminar)</h3>
        <ListaTareasCrud />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">3 — Tarjeta de Perfil con Modo Lectura Extendido</h3>
        <PerfilUsuario />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">4 — Validador de Longitud de Contraseña en Tiempo Real</h3>
        <ValidadorContrasena />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">5 — Componente de Paginación Simple</h3>
        <PaginacionSimple />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">6 — Contador de Caracteres para Textarea</h3>
        <ContadorCaracteres />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">7 — Galería con Selección de Imagen Destacada</h3>
        <GaleriaDestacada />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">8 — Lista de Elementos con Filtrado por Categoría</h3>
        <FiltroCategoria />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">9 — Alerta o Notificación Descartable</h3>
        <AlertaDescartable />
      </section>

      <section className="ejercicio-card">
        <h3 className="titulo-ej">10 — Generador de Citas Aleatorias</h3>
        <GeneradorCitas />
      </section>
    </main>
  );
}
