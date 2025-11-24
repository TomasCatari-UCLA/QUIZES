// Ejemplo de clases y método asignarNota en TypeScript

class Inscrita {
   public codigo: string;
   public nota: number | null;
    constructor(codigo: string, nota: number | null = null) {
        this.codigo = codigo;
        this.nota = nota;
    }
}

class mEstudiante {
   public cedula: number;
   public nombre: string;
    materiasInscritas: Inscrita[] = [];
    constructor(cedula: number, nombre: string) {
        this.cedula = cedula;
        this.nombre = nombre;
    }
    // Método para asignar nota a una materia inscrita
    asignarNota(codigo: string, nota: number): boolean {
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
