export class Cl_mMateria {
    public codigo: string;
    public nombre: string;
    public nota: number; // Propiedad necesaria para la pregunta 4

    constructor(codigo: string, nombre: string) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.nota = 0; // Inicializamos la nota en 0
    }

    /**
     * PREGUNTA 1: Validación del código
     * Lógica: 5 caracteres total, 2 primeros numéricos (semestre), 3 últimos letras (área).
     */
    public getCodigoOk(): boolean {
        // 1. Validar longitud exacta de 5
        if (this.codigo.length !== 5) return false;

        // 2. Extraer partes
        const semestre = this.codigo.substring(0, 2); // Ej: "04"
        const area = this.codigo.substring(2, 5).toUpperCase(); // Ej: "PRO"

        // 3. Validar semestre (que sea número)
        // isNaN devuelve true si NO es numero, por eso negamos (!)
        const isSemestreNum = !isNaN(Number(semestre));

        // 4. Validar Área (Lista permitida)
        const areasPermitidas = ['MAT', 'ING', 'PRO', 'CON'];
        const isAreaValida = areasPermitidas.includes(area);

        return isSemestreNum && isAreaValida;
    }
}