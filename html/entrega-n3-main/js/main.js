
const productos = [
  { nombre: "Jeans Jade Black", precio: 65000, imagen: "jeans-jade-black.PNG" },
  { nombre: "Jeans James", precio: 70000, imagen: "jeans-james.PNG" },
  { nombre: "Jeans Kendryk", precio: 65000, imagen: "jeans-kendryk.PNG" },
  { nombre: "Jeans Maga", precio: 70000, imagen: "jeans-maga.PNG" },
  { nombre: "Jeans Elixir", precio: 21000, imagen: "jeans-elixir.PNG", descuento: "30% OFF" },
  { nombre: "Jeans Urban Love", precio: 75000, imagen: "jeans-Urban-Love.PNG" },
  { nombre: "Jeans Persia", precio: 70000, imagen: "jeans-persia.PNG" },
  { nombre: "Jeans Parches", precio: 80000, imagen: "jeans-parches.PNG" },
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const productosContainer = document.querySelector(".galeria-productos");

function mostrarProductos() {
  productosContainer.innerHTML = "";
  productos.forEach((producto, index) => {
    const card = document.createElement("div");
    card.className = "producto";
    card.innerHTML = `
      ${producto.descuento ? `<span class="descuento-numero">${producto.descuento}</span>` : ""}
      <img src="img/productos/${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <button class="btn btn-success agregar-carrito" data-index="${index}">Añadir al carrito</button>
    `;
    productosContainer.appendChild(card);
  });
  agregarEventos();
}

function agregarEventos() {
  document.querySelectorAll(".agregar-carrito").forEach(boton => {
    boton.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      const productoSeleccionado = productos[index];
      carrito.push(productoSeleccionado);
      localStorage.setItem("carrito", JSON.stringify(carrito));
      mostrarMensaje(`${productoSeleccionado.nombre} agregado al carrito.`);
    });
  });
}

function mostrarMensaje(mensaje) {
  const div = document.createElement("div");
  div.className = "alert alert-success";
  div.textContent = mensaje;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 3000);
}

function mostrarResumen() {
  const resumenAnterior = document.querySelector(".resumen-carrito");
  if (resumenAnterior) resumenAnterior.remove();

  const contenedorResumen = document.createElement("div");
  contenedorResumen.className = "resumen-carrito p-4";

  let total = carrito.reduce((acc, prod) => acc + prod.precio, 0);
  let descuento = total >= 100000 ? 0.2 : total >= 50000 ? 0.1 : 0;
  let totalFinal = total - (total * descuento);

  contenedorResumen.innerHTML = `
    <h2>Resumen de tu compra</h2>
    <ul>${carrito.map(p => `<li>${p.nombre} - $${p.precio}</li>`).join("")}</ul>
    <p>Total sin descuento: $${total}</p>
    <p>Descuento: ${descuento * 100}%</p>
    <h4>Total final: $${totalFinal}</h4>
  `;

  document.body.appendChild(contenedorResumen);
}

const botonCarrito = document.createElement("button");
botonCarrito.textContent = "Ver Carrito";
botonCarrito.className = "btn btn-primary m-3";
botonCarrito.addEventListener("click", mostrarResumen);
document.body.appendChild(botonCarrito);

mostrarProductos();
