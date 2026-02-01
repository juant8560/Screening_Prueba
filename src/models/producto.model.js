class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
    this.activo = true;
    this.fechaCreacion = new Date();
  }
}

module.exports = Producto;
