class Carrito {
  constructor() {
    this.items = [];
  }
  _normName(n) { return n.trim().toLowerCase(); }
  _findIndex(nombre) {
    const target = this._normName(nombre);
    return this.items.findIndex(p => this._normName(p.nombre) === target);
  }
  agregar(nombre, precio, cantidad) {
    if (typeof nombre !== "string" || nombre.trim() === "") throw new Error("Nombre requerido.");
    if (typeof precio !== "number" || precio < 0) throw new Error("Precio >= 0.");
    if (!Number.isInteger(cantidad) || cantidad < 1) throw new Error("Cantidad entero >= 1.");
    const i = this._findIndex(nombre);
    if (i !== -1) {
      this.items[i].cantidad += cantidad;
    } else {
      this.items.push({ nombre: nombre.trim(), precio, cantidad });
    }
  }
  eliminar(nombre) {
    const i = this._findIndex(nombre);
    if (i === -1) throw new Error("Producto no existe.");
    this.items.splice(i, 1);
  }
  modificarCantidad(nombre, nuevaCantidad) {
    if (!Number.isInteger(nuevaCantidad) || nuevaCantidad < 1) {
      throw new Error("Nueva cantidad debe ser entero >= 1.");
    }
    const i = this._findIndex(nombre);
    if (i === -1) throw new Error("Producto no existe.");
    this.items[i].cantidad = nuevaCantidad;
  }
  calcularTotales() {
    const subtotal = this.items.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    const descuento = subtotal > 100 ? subtotal * 0.10 : 0;
    const total = subtotal - descuento;
    return { subtotal, descuento, total };
  }
  resumen() {
    const tot = this.calcularTotales();
    return { items: this.items.map(p => ({ ...p })), ...tot };
  }
}

const cart = new Carrito();
cart.agregar("Shampoo", 12.5, 3);
cart.agregar("Acondicionador", 11, 4);
cart.modificarCantidad("shampoo", 5);
console.log(cart.resumen());
cart.eliminar("Acondicionador");
console.log(cart.resumen());

module.exports = { Carrito };
