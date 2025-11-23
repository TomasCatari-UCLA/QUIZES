// Quiz 4: Movimientos y Cuenta
// Este archivo define las clases Movimiento y Cuenta para gestionar movimientos bancarios.

/**
 * Clase que representa un movimiento bancario.
 */
class Movimiento {
    /**
     * @param id Identificador del movimiento
     * @param tipo Tipo de movimiento (ej: depósito, retiro)
     * @param monto Monto del movimiento (+ o -)
     */
    constructor(
        public id: number,
        public tipo: string,
        public monto: number
    ) {}
}

/**
 * Clase que gestiona los movimientos de una cuenta.
 */
class Cuenta {
    // Arreglo privado de movimientos
    private movimientos: Movimiento[] = [];

    /**
     * Calcula el saldo total de la cuenta sumando todos los montos.
     * @returns Saldo total de la cuenta
     */
    saldo(): number {
        return this.movimientos.reduce((acc, m) => acc + m.monto, 0);
    }

    /**
     * Devuelve los movimientos de un tipo específico.
     * @param tipo Tipo de movimiento a buscar
     * @returns Array de movimientos del tipo dado
     */
    movimientosTipo(tipo: string): Movimiento[] {
        return this.movimientos.filter(m => m.tipo === tipo);
    }

    /**
     * Calcula el saldo de los movimientos de un tipo específico.
     * @param tipo Tipo de movimiento a buscar
     * @returns Saldo de los movimientos del tipo dado
     */
    saldoTipo(tipo: string): number {
        return this.movimientosTipo(tipo).reduce((acc, m) => acc + m.monto, 0);
    }
}
