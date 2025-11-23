// Quiz 6: Donaciones y Causa (JavaScript)
// Este archivo define las clases Donacion y Causa para gestionar donaciones a una causa.

// Clase que representa una donación
class Donacion {
    /**
     * @param {string} cedula - Cédula del donante
     * @param {string} motivo - Motivo de la donación
     * @param {number} monto - Monto donado
     */
    constructor(cedula, motivo, monto) {
        this.cedula = cedula;
        this.motivo = motivo;
        this.monto = monto;
    }
}

// Clase que gestiona las donaciones de una causa
class Causa {
    /**
     * Inicializa el arreglo de donaciones
     */
    constructor() {
        this.donaciones = [];
    }

    /**
     * Calcula el total recaudado para un motivo específico
     * @param {string} motivo - Motivo a buscar
     * @returns {number} Total recaudado para ese motivo
     */
    recaudado(motivo) {
        return this.donaciones.filter(d => d.motivo === motivo).reduce((acc, d) => acc + d.monto, 0);
    }

    /**
     * Devuelve la cantidad de donantes para un motivo específico
     * @param {string} motivo - Motivo a buscar
     * @returns {number} Cantidad de donantes para ese motivo
     */
    cantidadDonantes(motivo) {
        return this.donaciones.filter(d => d.motivo === motivo).length;
    }
}
