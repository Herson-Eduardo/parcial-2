function esFechaValida(fecha) {
  return /^\d{4}-\d{2}-\d{2}$/.test(fecha);
}
function esHoraValida(hora) {
  return /^([01]\d|2[0-3]):([0-5]\d)$/.test(hora);
}
function isoDateTime(fecha, hora) {
  return new Date(`${fecha}T${hora}:00`);
}

class Clinica {
  constructor() {
    this.doctores = []; 
    this.citas = [];    
  }

  registrarDoctor(codigo, nombre, especialidad) {
    if (typeof codigo !== "string" || codigo.trim() === "") throw new Error("Código requerido.");
    if (typeof nombre !== "string" || nombre.trim() === "") throw new Error("Nombre requerido.");
    if (typeof especialidad !== "string" || especialidad.trim() === "") throw new Error("Especialidad requerida.");
    if (this.doctores.some(d => d.codigo.toLowerCase() === codigo.trim().toLowerCase())) {
      throw new Error("Código de doctor ya existe.");
    }
    this.doctores.push({ codigo: codigo.trim(), nombre: nombre.trim(), especialidad: especialidad.trim() });
  }

  agendarCita(paciente, codigoDoctor, fecha, hora, motivo) {
    if (typeof paciente !== "string" || paciente.trim() === "") throw new Error("Paciente requerido.");
    if (typeof codigoDoctor !== "string" || codigoDoctor.trim() === "") throw new Error("Código de doctor requerido.");
    if (!esFechaValida(fecha)) throw new Error("Fecha inválida (use YYYY-MM-DD).");
    if (!esHoraValida(hora)) throw new Error("Hora inválida (use HH:MM).");
    if (typeof motivo !== "string" || motivo.trim() === "") throw new Error("Motivo requerido.");

    const doctor = this.doctores.find(d => d.codigo.toLowerCase() === codigoDoctor.trim().toLowerCase());
    if (!doctor) throw new Error("El código de doctor no existe.");

    const choque = this.citas.some(c =>
      c.codigoDoctor.toLowerCase() === doctor.codigo.toLowerCase() &&
      c.fecha === fecha && c.hora === hora
    );
    if (choque) throw new Error("Ya existe una cita para ese doctor en la misma fecha y hora.");

    this.citas.push({
      paciente: paciente.trim(),
      codigoDoctor: doctor.codigo,
      fecha,
      hora,
      motivo: motivo.trim(),
      especialidad: doctor.especialidad
    });
  }

  cancelarCita(paciente, fecha) {
    const i = this.citas.findIndex(c =>
      c.paciente.toLowerCase() === paciente.trim().toLowerCase() && c.fecha === fecha
    );
    if (i === -1) throw new Error("No se encontró la cita a cancelar.");
    this.citas.splice(i, 1);
  }

  buscarPorEspecialidad(especialidad) {
    const esp = especialidad.trim().toLowerCase();
    return this.citas.filter(c => c.especialidad.toLowerCase() === esp)
                     .map(c => ({ ...c }));
  }

  listarOrdenadasPorFecha() {
    return this.citas
      .map(c => ({ ...c }))
      .sort((a, b) => isoDateTime(a.fecha, a.hora) - isoDateTime(b.fecha, b.hora));
  }

  estadisticas() {
    const porEspecialidad = {};
    const porDoctor = {};
    for (const c of this.citas) {
      porEspecialidad[c.especialidad] = (porEspecialidad[c.especialidad] || 0) + 1;
      porDoctor[c.codigoDoctor] = (porDoctor[c.codigoDoctor] || 0) + 1;
    }
    let doctorTop = null, totalTop = 0;
    for (const [cod, cnt] of Object.entries(porDoctor)) {
      if (cnt > totalTop) { totalTop = cnt; doctorTop = cod; }
    }
    const datosDoctor = doctorTop ? this.doctores.find(d => d.codigo === doctorTop) : null;
    return {
      porEspecialidad,
      doctorTop: datosDoctor ? { ...datosDoctor } : null,
      totalTop
    };
  }
}

const clin = new Clinica();
clin.registrarDoctor("D001", "Dra. Ana", "Pediatría");
clin.registrarDoctor("D002", "Dr. Luis", "Cardiología");

clin.agendarCita("Katya", "D001", "2025-10-30", "09:00", "Control");
clin.agendarCita("María", "D001", "2025-10-30", "09:30", "Vacuna");
clin.agendarCita("José", "D002", "2025-11-01", "10:00", "Chequeo");

console.log("Por especialidad (Pediatría):", clin.buscarPorEspecialidad("Pediatría"));
console.log("Ordenadas:", clin.listarOrdenadasPorFecha());
console.log("Stats:", clin.estadisticas());

module.exports = { Clinica };