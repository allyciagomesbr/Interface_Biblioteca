"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Biblioteca = void 0;
const Emprestimo_1 = require("./Emprestimo");
const UsuarioBloqueadoException_1 = require("./UsuarioBloqueadoException");
const ItemIndisponivelException_1 = require("./ItemIndisponivelException");
const ItemNaoEncontrado_1 = require("./ItemNaoEncontrado");
const UsuarioNaoEncontrado_1 = require("./UsuarioNaoEncontrado");
class Biblioteca {
    usuarios = [];
    itens = [];
    emprestimos = [];
    cadastrarUsuario(usuario) {
        this.usuarios.push(usuario);
    }
    cadastrarItem(item) {
        this.itens.push(item);
    }
    emprestar(matricula, codigo) {
        let usuarioEncontrado = this.usuarios.find(usuario => usuario.matricula === matricula);
        if (!usuarioEncontrado) {
            throw new UsuarioNaoEncontrado_1.UsuarioNaoEncontradoException(matricula);
        }
        let itemEncontrado = this.itens.find(item => item.codigo === codigo);
        if (!itemEncontrado) {
            throw new ItemNaoEncontrado_1.ItemNaoEncontradoException(codigo);
        }
        if (usuarioEncontrado.bloqueado) {
            throw new UsuarioBloqueadoException_1.UsuarioBloqueadoException(matricula);
        }
        if (itemEncontrado.verificarDisponibilidade() === false) {
            throw new ItemIndisponivelException_1.ItemIndisponivelException(codigo);
        }
        itemEncontrado.marcarComoEmprestado();
        let novoEmprestimo = new Emprestimo_1.Emprestimo(usuarioEncontrado, itemEncontrado);
        this.emprestimos.push(novoEmprestimo);
        return novoEmprestimo;
    }
    devolver(codigo) {
        let emprestimoEncontrado = this.emprestimos.find(emprestimo => emprestimo.item.codigo === codigo);
        if (!emprestimoEncontrado) {
            throw new Error("Empréstimo não encontrado.");
        }
        emprestimoEncontrado.item.marcarComoDevolvido();
        this.emprestimos = this.emprestimos.filter(emprestimo => emprestimo.item.codigo !== codigo);
    }
    itensDisponiveis() {
        let disponiveis = this.itens.filter(item => item.verificarDisponibilidade() === true);
        return disponiveis;
    }
}
exports.Biblioteca = Biblioteca;
//# sourceMappingURL=Bibioteca.js.map