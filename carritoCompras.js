const carrito = [
  { nombre: "teclado", precio: 200, cantidad: 2 },
  { nombre: "laptop", precio: 400, cantidad: 2 },
  { nombre: "mouse", precio: 200, cantidad: 5 },
];
carrito.forEach((item) => {
  console.log(item.nombre + " -> " + item.precio);
});

let suma = 0.0;
carrito.forEach((item) => {
  suma += item.precio;
});
console.log(suma);

//aplicar el %15 de desceunto a cada producto antes de sumarlo al total
let cantidad = 0;
let precioDescuento = 0.0;
let totalConDescuento = 0.0;
carrito.forEach((item) => {
  precioDescuento = item.precio - item.precio * 0.15;
  cantidad = precioDescuento * item.cantidad;
  totalConDescuento += cantidad;
  console.log(`${item.nombre} cantidad -> ${item.cantidad}:`);
});

console.log(`
`
);
