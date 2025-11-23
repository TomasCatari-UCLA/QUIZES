// Quiz 5: Expertos y Evento
// Este archivo define las clases Experto y Evento para gestionar respuestas de expertos en un evento.

/**
 * Clase que representa un experto y su respuesta a una pregunta.
 */
class Experto {
    /**
     * @param cedula Cédula del experto
     * @param nombre Nombre del experto
     * @param numeroPregunta Número de la pregunta respondida
     * @param respuesta Respuesta dada por el experto
     */
    constructor(
        public cedula: string,
        public nombre: string,
        public numeroPregunta: number,
        public respuesta: string
    ) {}
}

/**
 * Clase que gestiona las respuestas de los expertos en el evento.
 */
class Evento {
    // Arreglo privado de expertos
    private expertos: Experto[] = [];

    /**
     * Devuelve la cantidad de respuestas dadas a una pregunta específica.
     * @param numeroPregunta Número de la pregunta a buscar
     * @returns Cantidad de respuestas dadas a esa pregunta
     */
    cantidadExpertosPregunta(numeroPregunta: number): number {
        return this.expertos.filter(e => e.numeroPregunta === numeroPregunta).length;
    }

    /**
     * Devuelve las respuestas dadas a una pregunta específica.
     * @param numeroPregunta Número de la pregunta a buscar
     * @returns Array de respuestas respectivas
     */
    respuestasA(numeroPregunta: number): string[] {
        return this.expertos.filter(e => e.numeroPregunta === numeroPregunta).map(e => e.respuesta);
    }
}
