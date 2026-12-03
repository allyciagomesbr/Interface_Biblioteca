"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Emprestimo = void 0;
class Emprestimo {
    usuario;
    item;
    dataEmprestimo;
    dataDevolucao;
    constructor(usuario, item) {
        this.usuario = usuario;
        this.item = item;
        this.dataEmprestimo = new Date();
        this.dataDevolucao = new Date();
    }
    getDataEmprestimo() {
        return this.dataEmprestimo;
    }
    setDataEmprestimo(data) {
        this.dataEmprestimo = data;
    }
    getDataDevolucao() {
        return this.dataDevolucao;
    }
    setDataDevolucao(data) {
        this.dataDevolucao;
    }
}
exports.Emprestimo = Emprestimo;
//# sourceMappingURL=Emprestimo.js.map