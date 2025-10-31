function calcularPromedio(notas) {
  if (!Array.isArray(notas) || notas.length === 0) {
    throw new Error("Las notas deben venir en un arreglo no vacío.");
  }
  for (const n of notas) {
    if (typeof n !== "number" || Number.isNaN(n) || n < 0 || n > 10) {
      throw new Error("Cada nota debe ser numérica y estar entre 0 y 10.");
    }
  }
  const suma = notas.reduce((a, n) => a + n, 0);
  const promedio = suma / notas.length;
  const estado = promedio >= 6.0 ? "Aprobado" : "Reprobado";
  return { promedio, estado };
}

console.log(calcularPromedio([7.5, 6, 8, 5.5])); 
console.log(calcularPromedio([4, 5, 5.9]));     

module.exports = { calcularPromedio };

