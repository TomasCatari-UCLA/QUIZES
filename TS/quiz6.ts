// Quiz 6: Donaciones y Causa
// Este archivo define las clases Donacion y Causa para gestionar donaciones a una causa.

/**
 * Clase que representa una donación realizada por una persona.
 */
class Donacion {
    /**
     * @param cedula Cédula del donante
     * @param motivo Motivo de la donación
     * @param monto Monto donado
     */
    constructor(
        public cedula: string,
        public motivo: string,
        public monto: number
    ) {}
}

/**
 * Clase que gestiona las donaciones de una causa.
 */
class Causa {
    // Arreglo privado de donaciones
    private donaciones: Donacion[] = [];

    /**
     * Calcula el total recaudado para un motivo específico.
     * @param motivo Motivo a buscar
     * @returns Total recaudado para ese motivo
     */
    recaudado(motivo: string): number {
        return this.donaciones.filter(d => d.motivo === motivo).reduce((acc, d) => acc + d.monto, 0);
    }

    /**
     * Devuelve la cantidad de donantes para un motivo específico.
     * @param motivo Motivo a buscar
     * @returns Cantidad de donantes para ese motivo
     */
    cantidadDonantes(motivo: string): number {
        return this.donaciones.filter(d => d.motivo === motivo).length;
    }
}
