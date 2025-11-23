// Quiz 1: Materias y DCYT (JavaScript)
// Este archivo define las clases Materia y DCYTMaterias para gestionar materias.

// Clase que representa una materia con código y nombre
class Materia {
    /**
     * Constructor de la clase Materia
     * @param {string} codigo - Código único de la materia
     * @param {string} nombre - Nombre de la materia
     */
    constructor(codigo, nombre) {
        this.codigo = codigo;
        this.nombre = nombre;
    }
}

// Clase que gestiona las materias
class DCYTMaterias {
    /**
     * Inicializa el arreglo de materias
     */
    constructor() {
        this.materias = [];
    }

    /**
     * Verifica si existe una materia con el código dado
     * @param {string} codigo - Código de la materia a consultar
     * @returns {boolean} true si existe, false si no
     */
    existeMateria(codigo) {
        return this.materias.some(m => m.codigo === codigo);
    }

    /**
     * Agrega una nueva materia si no existe y si hay cupo
     * @param {string} codigo - Código de la materia
     * @param {string} nombre - Nombre de la materia
     * @returns {string|boolean} Descripción del error o false si no hay error
     */
    agregarMateria(codigo, nombre) {
        if (this.existeMateria(codigo)) {
            return 'Error: El código ya existe';
        }
        if (this.materias.length >= 10) {
            return 'Error: Solo se aceptan 10 materias';
        }
        this.materias.push(new Materia(codigo, nombre));
        return false;
    }
}
