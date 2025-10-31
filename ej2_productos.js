class Catalogo {
  constructor() {
    this.productos = [];
  }
  agregarProducto(nombre, precio, cantidad) {
    if (typeof nombre !== "string" || nombre.trim() === "") {
      throw new Error("El nombre es requerido.");
    }
    if (typeof precio !== "number" || precio < 0) {
      throw new Error("El precio debe ser un número >= 0.");
    }
    if (!Number.isInteger(cantidad) || cantidad < 0) {
      throw new Error("La cantidad debe ser entero >= 0.");
    }
    this.productos.push({ nombre: nombre.trim(), precio, cantidad });
  }
  listarProductos() {
    return this.productos.map(p => ({ ...p }));
  }
  valorTotalInventario() {
    return this.productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  }
}

const c = new Catalogo();
c.agregarProducto("Jabón Natural", 3.5, 20);
c.agregarProducto("Miel Orgánica", 7.0, 15);
console.log(c.listarProductos());
console.log("Total inventario: $", c.valorTotalInventario().toFixed(2));

module.exports = { Catalogo };