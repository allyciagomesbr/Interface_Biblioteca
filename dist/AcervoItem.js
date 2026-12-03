"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AcervoItem = void 0;
class AcervoItem {
    codigo;
    titulo;
    disponivel;
    constructor(codigo, titulo, disponivel = true) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.disponivel = disponivel;
    }
    verificarDisponibilidade() {
        return this.disponivel;
    }
    marcarComoEmprestado() {
        return this.disponivel = false;
    }
    marcarComoDevolvido() {
        return this.disponivel = true;
    }
}
exports.AcervoItem = AcervoItem;
//# sourceMappingURL=AcervoItem.js.map