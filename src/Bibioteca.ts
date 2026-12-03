import { Usuario } from "./Usuario";
import { AcervoItem } from "./AcervoItem";
import { Emprestimo } from "./Emprestimo";

import { UsuarioBloqueadoException } from "./UsuarioBloqueadoException";
import { ItemIndisponivelException } from "./ItemIndisponivelException";
import { ItemNaoEncontradoException } from "./ItemNaoEncontrado";
import { UsuarioNaoEncontradoException } from "./UsuarioNaoEncontrado";

export class Biblioteca {

private usuarios: Usuario[] = [];
private itens: AcervoItem[] = [];
private emprestimos: Emprestimo[] = [];

cadastrarUsuario(usuario: Usuario): void {
this.usuarios.push(usuario);
}

cadastrarItem(item: AcervoItem): void {
this.itens.push(item);
}

emprestar(matricula: string, codigo: string): Emprestimo {

let usuarioEncontrado = this.usuarios.find(
usuario => usuario.matricula === matricula
);

if (!usuarioEncontrado) {
throw new UsuarioNaoEncontradoException(matricula);
}

let itemEncontrado = this.itens.find(
item => item.codigo === codigo
);

if (!itemEncontrado) {
throw new ItemNaoEncontradoException(codigo);
}

if (usuarioEncontrado.bloqueado) {
throw new UsuarioBloqueadoException(matricula);
}

if (itemEncontrado.verificarDisponibilidade() === false) {
throw new ItemIndisponivelException(codigo);
}

itemEncontrado.marcarComoEmprestado();

let novoEmprestimo = new Emprestimo(
usuarioEncontrado,
itemEncontrado
);

this.emprestimos.push(novoEmprestimo);

return novoEmprestimo;
}

devolver(codigo: string): void {

let emprestimoEncontrado = this.emprestimos.find(
emprestimo => emprestimo.item.codigo === codigo
);

if (!emprestimoEncontrado) {
throw new Error("Empréstimo não encontrado.");
}

emprestimoEncontrado.item.marcarComoDevolvido();

this.emprestimos = this.emprestimos.filter(
emprestimo => emprestimo.item.codigo !== codigo
);
}

itensDisponiveis(): AcervoItem[] {

let disponiveis = this.itens.filter(
item => item.verificarDisponibilidade() === true
);

return disponiveis;
}
}