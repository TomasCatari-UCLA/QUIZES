// Quiz 2: Dispositivos y DCYT (JavaScript)
// Este archivo define las clases Dispositivo y DCYTDispositivos para gestionar dispositivos.

// Clase que representa un dispositivo con sus características
class Dispositivo {
    /**
     * @param {string} codigo - Código único del dispositivo
     * @param {string} laboratorio - Laboratorio donde está el dispositivo
     * @param {number} ram - Cantidad de memoria RAM
     * @param {string} procesador - Tipo de procesador
     */
    constructor(codigo, laboratorio, ram, procesador) {
        this.codigo = codigo;
        this.laboratorio = laboratorio;
        this.ram = ram;
        this.procesador = procesador;
    }
}

// Clase que gestiona los dispositivos
class DCYTDispositivos {
    /**
     * Inicializa el arreglo de dispositivos
     */
    constructor() {
        this.dispositivos = [];
    }

    /**
     * Devuelve los códigos de los dispositivos con la RAM indicada
     * @param {number} ram - Cantidad de RAM a buscar
     * @returns {string[]} Array de códigos de dispositivos que cumplen
     */
    conRam(ram) {
        return this.dispositivos.filter(d => d.ram === ram).map(d => d.codigo);
    }

    /**
     * Devuelve la cantidad de dispositivos con el procesador indicado
     * @param {string} procesador - Procesador a buscar
     * @returns {number} Número de dispositivos que cumplen
     */
    cuantosConProcesador(procesador) {
        return this.dispositivos.filter(d => d.procesador === procesador).length;
    }
}
