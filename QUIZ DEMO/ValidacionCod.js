validarCodigo(codigo) {
    if (codigo.length !== 5) return false;

    let semestre = codigo.substring(0, 2);
    let area = codigo.substring(2, 5).toUpperCase();

    // Validar que semestre sea número y área esté en la lista permitida
    let areasPermitidas = ['MAT', 'ING', 'PRO', 'CON'];

    return !isNaN(semestre) && areasPermitidas.includes(area);
}