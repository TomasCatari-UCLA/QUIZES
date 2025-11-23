// Quiz 3: Aspirantes y Concurso
// Este archivo define las clases Aspirante y Concurso para gestionar aspirantes en un concurso.

/**
 * Clase que representa un aspirante con cédula, nombre y puntaje.
 */
class Aspirante {
    /**
     * @param cedula Cédula del aspirante
     * @param nombre Nombre del aspirante
     * @param puntaje Puntaje obtenido
     */
    constructor(
        public cedula: string,
        public nombre: string,
        public puntaje: number
    ) {}
}

/**
 * Clase que gestiona los aspirantes de un concurso.
 */
class Concurso {
    // Arreglo privado de aspirantes
    private aspirantes: Aspirante[] = [];

    /**
     * Devuelve los aspirantes que aprueban con la nota mínima indicada.
     * @param nota Nota mínima aprobatoria
     * @returns Array de aspirantes que aprueban
     */
    apruebanCon(nota: number): Aspirante[] {
        return this.aspirantes.filter(a => a.puntaje >= nota);
    }

    /**
     * Devuelve el aspirante con el mayor puntaje (el ganador).
     * @returns El aspirante ganador o null si no hay aspirantes
     */
    ganador(): Aspirante | null {
        if (this.aspirantes.length === 0) return null;
        return this.aspirantes.reduce((max, a) => a.puntaje > max.puntaje ? a : max);
    }
}
