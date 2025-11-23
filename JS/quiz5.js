// Quiz 5: Expertos y Evento (JavaScript)
// Este archivo define las clases Experto y Evento para gestionar respuestas de expertos en un evento.

// Clase que representa un experto y su respuesta
class Experto {
    /**
     * @param {string} cedula - Cédula del experto
     * @param {string} nombre - Nombre del experto
     * @param {number} numeroPregunta - Número de la pregunta respondida
     * @param {string} respuesta - Respuesta dada por el experto
     */
    constructor(cedula, nombre, numeroPregunta, respuesta) {
        this.cedula = cedula;
        this.nombre = nombre;
        this.numeroPregunta = numeroPregunta;
        this.respuesta = respuesta;
    }
}

// Clase que gestiona las respuestas de los expertos
class Evento {
    /**
     * Inicializa el arreglo de expertos
     */
    constructor() {
        this.expertos = [];
    }

    /**
     * Devuelve la cantidad de respuestas dadas a una pregunta específica
     * @param {number} numeroPregunta - Número de la pregunta a buscar
     * @returns {number} Cantidad de respuestas dadas a esa pregunta
     */
    cantidadExpertosPregunta(numeroPregunta) {
        return this.expertos.filter(e => e.numeroPregunta === numeroPregunta).length;
    }

    /**
     * Devuelve las respuestas dadas a una pregunta específica
     * @param {number} numeroPregunta - Número de la pregunta a buscar
     * @returns {string[]} Array de respuestas respectivas
     */
    respuestasA(numeroPregunta) {
        return this.expertos.filter(e => e.numeroPregunta === numeroPregunta).map(e => e.respuesta);
    }
}
