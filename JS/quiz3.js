// Quiz 3: Aspirantes y Concurso (JavaScript)
// Este archivo define las clases Aspirante y Concurso para gestionar aspirantes en un concurso.

// Clase que representa un aspirante
class Aspirante {
    /**
     * @param {string} cedula - Cédula del aspirante
     * @param {string} nombre - Nombre del aspirante
     * @param {number} puntaje - Puntaje obtenido
     */
    constructor(cedula, nombre, puntaje) {
        this.cedula = cedula;
        this.nombre = nombre;
        this.puntaje = puntaje;
    }
}

// Clase que gestiona los aspirantes de un concurso
class Concurso {
    /**
     * Inicializa el arreglo de aspirantes
     */
    constructor() {
        this.aspirantes = [];
    }

    /**
     * Devuelve los aspirantes que aprueban con la nota mínima indicada
     * @param {number} nota - Nota mínima aprobatoria
     * @returns {Aspirante[]} Array de aspirantes que aprueban
     */
    apruebanCon(nota) {
        return this.aspirantes.filter(a => a.puntaje >= nota);
    }

    /**
     * Devuelve el aspirante con el mayor puntaje (el ganador)
     * @returns {Aspirante|null} El aspirante ganador o null si no hay aspirantes
     */
    ganador() {
        if (this.aspirantes.length === 0) return null;
        return this.aspirantes.reduce((max, a) => a.puntaje > max.puntaje ? a : max);
    }
}
