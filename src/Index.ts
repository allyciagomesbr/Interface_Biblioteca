import { Biblioteca } from "./Bibioteca";
import { Livro } from "./Livro";
import { DVD } from "./DVD";
import { Periodico } from "./Periodico";
import { Equipamento } from "./Equipamento";
import { Usuario } from "./Usuario";

const biblioteca = new Biblioteca();

const usuario1 = new Usuario("001", "Ana");
const usuario2 = new Usuario("002", "Pedro");
const usuario3 = new Usuario("003", "Maria", true);

biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuario3);

biblioteca.cadastrarItem(new Livro("L01", "Dom Casmurro"));
biblioteca.cadastrarItem(new Livro("L02", "Memórias Póstumas"));

biblioteca.cadastrarItem(new DVD("D01", "Documentário"));
biblioteca.cadastrarItem(new DVD("D02", "Filme Educativo"));

biblioteca.cadastrarItem(new Periodico("P01", "Revista Ciência"));
biblioteca.cadastrarItem(new Periodico("P02", "Revista Tecnologia"));

biblioteca.cadastrarItem(new Equipamento("E01", "Calculadora"));
biblioteca.cadastrarItem(new Equipamento("E02", "Projetor"));

try {
biblioteca.emprestar("001", "L01");
biblioteca.emprestar("002", "D01");
biblioteca.emprestar("001", "P01");

console.log("Três empréstimos realizados!");

} catch (erro) {
if (erro instanceof Error) {
console.log(erro.message);
}
}

try {
biblioteca.emprestar("001", "L01");
} catch (erro) {
if (erro instanceof Error) {
console.log(erro.message);
}
}

try {
biblioteca.emprestar("999", "L02");
} catch (erro) {
if (erro instanceof Error) {
console.log(erro.message);
}
}

try {
biblioteca.emprestar("003", "L02");
} catch (erro) {
if (erro instanceof Error) {
console.log(erro.message);
}
}

try {
biblioteca.emprestar("001", "X99");
} catch (erro) {
if (erro instanceof Error) {
console.log(erro.message);
}
}

try {
biblioteca.devolver("L01");
biblioteca.devolver("D01");

console.log("Duas devoluções realizadas!");

} catch (erro) {
if (erro instanceof Error) {
console.log(erro.message);
}
}

console.log("Itens disponíveis:");

biblioteca.itensDisponiveis().forEach(item => {
console.log(item.codigo, item.titulo);
});
