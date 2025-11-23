// Quiz 2: Dispositivos y DCYT
// Este archivo define las clases Dispositivo y DCYT para gestionar dispositivos.

/**
 * Clase que representa un dispositivo con sus características.
 */
class Dispositivo {
    /**
     * @param codigo Código único del dispositivo
     * @param laboratorio Laboratorio donde está el dispositivo
     * @param ram Cantidad de memoria RAM
     * @param procesador Tipo de procesador
     */
    constructor(
        public codigo: string,
        public laboratorio: string,
        public ram: number,
        public procesador: string
    ) {}
}

/**
 * Clase que gestiona los dispositivos en la DCYT.
 */
class DCYT {
    // Arreglo privado de dispositivos
    private dispositivos: Dispositivo[] = [];

    /**
     * Devuelve los códigos de los dispositivos con la RAM indicada.
     * @param ram Cantidad de RAM a buscar
     * @returns Array de códigos de dispositivos que cumplen
     */
    conRam(ram: number): string[] {
        return this.dispositivos.filter(d => d.ram === ram).map(d => d.codigo);
    }

    /**
     * Devuelve la cantidad de dispositivos con el procesador indicado.
     * @param procesador Procesador a buscar
     * @returns Número de dispositivos que cumplen
     */
    cuantosConProcesador(procesador: string): number {
        return this.dispositivos.filter(d => d.procesador === procesador).length;
    }
}
