"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Usuario = void 0;
class Usuario {
    matricula;
    nome;
    bloqueado;
    constructor(matricula, nome, bloqueado = false) {
        this.matricula = matricula;
        this.nome = nome;
        this.bloqueado = bloqueado;
    }
    getMatricula() {
        return this.matricula;
    }
    setMatricula(matricula) {
        if (matricula != "") {
            this.matricula = matricula;
        }
        else {
            console.log(" A matricula não pode ser vazio");
        }
    }
    getNome() {
        return this.nome;
    }
    setNome(nome) {
        if (nome != "") {
            this.nome = nome;
        }
        else {
            console.log("O nome não pode ser vazio");
        }
    }
}
exports.Usuario = Usuario;
//# sourceMappingURL=Usuario.js.map