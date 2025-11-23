// Ejemplo de clases y método asignarNota en JavaScript

class Inscrita {
    constructor(codigo, nota = null) {
        this.codigo = codigo;
        this.nota = nota;
    }
}

class mEstudiante {
    constructor(cedula, nombre) {
        this.cedula = cedula;
        this.nombre = nombre;
        this.materiasInscritas = [];
    }
    // Método para asignar nota a una materia inscrita
    asignarNota(codigo, nota) {
        const materia = this.materiasInscritas.find(m => m.codigo === codigo);
        if (materia) {
            materia.nota = nota;
            return true;
        }
        return false;
    }
}

// Ejemplo de uso:
const estudiante = new mEstudiante(123, 'Juan');
estudiante.materiasInscritas.push(new Inscrita('01MAT'));
estudiante.materiasInscritas.push(new Inscrita('01PRO'));
console.log(estudiante.asignarNota('01MAT', 18)); // true
console.log(estudiante.asignarNota('01ING', 15)); // false
