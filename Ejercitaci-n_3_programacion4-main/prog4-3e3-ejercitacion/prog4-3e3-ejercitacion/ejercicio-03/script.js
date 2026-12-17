const productosDisponibles = [
  { id: 1, nombre: "Teclado Mecánico 60%", precio: 35000 },
  { id: 2, nombre: "Mouse Gamer Liviano", precio: 22000 },
  { id: 3, nombre: "Auriculares Over-Ear", precio: 45000 }
];

let carrito = [
  { id: 1, nombre: "Teclado Mecánico 60%", precio: 35000, cantidad: 1 }
];

const listaProductosEl = document.getElementById("lista-productos");
const listaCarritoEl = document.getElementById("lista-carrito");
const totalArticulosEl = document.getElementById("total-articulos");
const subtotalEl = document.getElementById("subtotal");
const descuentoEl = document.getElementById("descuento");
const totalPagarEl = document.getElementById("total-pagar");

function agregarAlCarrito(idProducto) {
  const existe = carrito.find((item) => item.id === idProducto);
  if (existe) {
    carrito = carrito.map((item) =>
      item.id === idProducto ? { ...item, cantidad: item.cantidad + 1 } : item
    );
  } else {
    const producto = productosDisponibles.find((p) => p.id === idProducto);
    if (producto) {
      carrito = [...carrito, { ...producto, cantidad: 1 }];
    }
  }
  actualizarInterfaz();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarInterfaz();
}

function actualizarInterfaz() {
  listaCarritoEl.replaceChildren();

  carrito.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} (x${item.cantidad}) - $${item.precio * item.cantidad} `;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Quitar";
    btnEliminar.className = "eliminar";
    btnEliminar.addEventListener("click", () => eliminarDelCarrito(item.id));

    li.appendChild(btnEliminar);
    listaCarritoEl.appendChild(li);
  });

  const totalArticulos = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const descuento = subtotal > 50000 ? Math.round(subtotal * 0.1) : 0;
  const totalFinal = subtotal - descuento;

  totalArticulosEl.textContent = totalArticulos;
  subtotalEl.textContent = subtotal;
  descuentoEl.textContent = descuento;
  totalPagarEl.textContent = totalFinal;
}

productosDisponibles.forEach((prod) => {
  const card = document.createElement("div");
  card.className = "card";

  const titulo = document.createElement("h3");
  titulo.textContent = prod.nombre;

  const precio = document.createElement("p");
  precio.textContent = `Precio: $${prod.precio}`;

  const btnAgregar = document.createElement("button");
  btnAgregar.textContent = "Agregar al carrito";
  btnAgregar.addEventListener("click", () => agregarAlCarrito(prod.id));

  card.append(titulo, precio, btnAgregar);
  listaProductosEl.appendChild(card);
});

actualizarInterfaz();
