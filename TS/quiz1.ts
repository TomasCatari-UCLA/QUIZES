// Quiz 1: Materias y DCYT
// Este archivo define las clases Materia y DCYT para gestionar materias.

/**
 * Clase que representa una materia con código y nombre.
 */
class Materia {
    /**
     * Constructor de la clase Materia
     * @param codigo Código único de la materia
     * @param nombre Nombre de la materia
     */
    constructor(public codigo: string, public nombre: string) {}
}

/**
 * Clase que representa la DCYT y gestiona un arreglo de materias.
 * Se renombra a DCYTMaterias para evitar conflictos de identificador.
 */
class DCYTMaterias {
    // Arreglo privado donde se almacenan las materias
    private materias: Materia[] = [];

    /**
     * Verifica si existe una materia con el código dado.
     * @param codigo Código de la materia a consultar
     * @returns true si existe, false si no
     */
    existeMateria(codigo: string): boolean {
        // Busca si alguna materia tiene el código indicado
        return this.materias.some(m => m.codigo === codigo);
    }

    /**
     * Agrega una nueva materia si no existe y si hay cupo.
     * @param codigo Código de la materia
     * @param nombre Nombre de la materia
     * @returns string con descripción del error, o false si no hay error
     */
    agregarMateria(codigo: string, nombre: string): string | false {
        // Verifica si el código ya existe
        if (this.existeMateria(codigo)) {
            return 'Error: El código ya existe';
        }
        // Verifica si ya hay 10 materias
        if (this.materias.length >= 10) {
            return 'Error: Solo se aceptan 10 materias';
        }
        // Si todo está bien, agrega la materia
        this.materias.push(new Materia(codigo, nombre));
        return false;
    }
}
