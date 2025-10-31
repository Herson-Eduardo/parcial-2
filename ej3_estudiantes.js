function validarNotas(notas) {
  if (!Array.isArray(notas) || notas.length === 0) {
    throw new Error("Notas debe ser un arreglo no vacío.");
  }
  for (const n of notas) {
    if (typeof n !== "number" || Number.isNaN(n) || n < 0 || n > 10) {
      throw new Error("Cada nota debe ser numérica y estar entre 0 y 10.");
    }
  }
}

class SistemaEstudiantes {
  constructor() {
    this.estudiantes = [];
  }
  registrar(nombre, carne, edad, notas) {
    if (typeof nombre !== "string" || nombre.trim() === "") {
      throw new Error("Nombre requerido.");
    }
    if (typeof carne !== "string" || carne.trim() === "") {
      throw new Error("Carné requerido.");
    }
    if (!Number.isInteger(edad) || edad <= 0) {
      throw new Error("Edad debe ser entero positivo.");
    }
    validarNotas(notas);
    this.estudiantes.push({ nombre: nombre.trim(), carne: carne.trim(), edad, notas: [...notas] });
  }
  promedioDe(est) {
    const s = est.notas.reduce((a, n) => a + n, 0);
    return s / est.notas.length;
  }
  mejorPromedio() {
    if (this.estudiantes.length === 0) return null;
    return this.estudiantes.reduce((best, est) =>
      best == null || this.promedioDe(est) > this.promedioDe(best) ? est : best, null);
  }
  listaOrdenadaPorPromedioDesc() {
    return this.estudiantes
      .map(e => ({ ...e, promedio: this.promedioDe(e) }))
      .sort((a, b) => b.promedio - a.promedio);
  }
}

const s = new SistemaEstudiantes();
s.registrar("Ana", "A001", 20, [9, 8, 7.5]);
s.registrar("Luis", "A002", 22, [6, 6, 6]);
s.registrar("María", "A003", 19, [10, 9.5, 9]);
console.log("Mejor:", s.mejorPromedio());
console.log("Ordenados:", s.listaOrdenadaPorPromedioDesc());

module.exports = { SistemaEstudiantes };
