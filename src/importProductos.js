const db = require("./firebase");

const productos = [
  { nombre: 'Laptop HP', precio: 899.99, stock: 15 },
  { nombre: 'Mouse Logitech', precio: 29.99, stock: 50 },
  { nombre: 'Teclado Mecánico', precio: 79.99, stock: 30 },
  { nombre: 'Monitor 24"', precio: 199.99, stock: 20 },
  { nombre: 'Webcam HD', precio: 49.99, stock: 0 }
];

async function importar() {
  const collection = db.collection("productos");

  for (let p of productos) {
    const producto = {
      ...p,
      activo: true,
      fechaCreacion: new Date().toISOString()
    };
    await collection.add(producto);
    console.log(`Producto agregado: ${p.nombre}`);
  }

  console.log("Importación finalizada.");
  process.exit();
}

importar().catch(console.error);
