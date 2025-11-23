// Quiz 4: Movimientos y Cuenta (JavaScript)
// Este archivo define las clases Movimiento y Cuenta para gestionar movimientos bancarios.

// Clase que representa un movimiento bancario
class Movimiento {
    /**
     * @param {number} id - Identificador del movimiento
     * @param {string} tipo - Tipo de movimiento (ej: depósito, retiro)
     * @param {number} monto - Monto del movimiento (+ o -)
     */
    constructor(id, tipo, monto) {
        this.id = id;
        this.tipo = tipo;
        this.monto = monto;
    }
}

// Clase que gestiona los movimientos de una cuenta
class Cuenta {
    /**
     * Inicializa el arreglo de movimientos
     */
    constructor() {
        this.movimientos = [];
    }

    /**
     * Calcula el saldo total de la cuenta sumando todos los montos
     * @returns {number} Saldo total de la cuenta
     */
    saldo() {
        return this.movimientos.reduce((acc, m) => acc + m.monto, 0);
    }

    /**
     * Devuelve los movimientos de un tipo específico
     * @param {string} tipo - Tipo de movimiento a buscar
     * @returns {Movimiento[]} Array de movimientos del tipo dado
     */
    movimientosTipo(tipo) {
        return this.movimientos.filter(m => m.tipo === tipo);
    }

    /**
     * Calcula el saldo de los movimientos de un tipo específico
     * @param {string} tipo - Tipo de movimiento a buscar
     * @returns {number} Saldo de los movimientos del tipo dado
     */
    saldoTipo(tipo) {
        return this.movimientosTipo(tipo).reduce((acc, m) => acc + m.monto, 0);
    }
}
