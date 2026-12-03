"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Bibioteca_1 = require("./Bibioteca");
const Livro_1 = require("./Livro");
const DVD_1 = require("./DVD");
const Periodico_1 = require("./Periodico");
const Equipamento_1 = require("./Equipamento");
const Usuario_1 = require("./Usuario");
const biblioteca = new Bibioteca_1.Biblioteca();
const usuario1 = new Usuario_1.Usuario("001", "Ana");
const usuario2 = new Usuario_1.Usuario("002", "Pedro");
const usuario3 = new Usuario_1.Usuario("003", "Maria", true);
biblioteca.cadastrarUsuario(usuario1);
biblioteca.cadastrarUsuario(usuario2);
biblioteca.cadastrarUsuario(usuario3);
biblioteca.cadastrarItem(new Livro_1.Livro("L01", "Dom Casmurro"));
biblioteca.cadastrarItem(new Livro_1.Livro("L02", "Memórias Póstumas"));
biblioteca.cadastrarItem(new DVD_1.DVD("D01", "Documentário"));
biblioteca.cadastrarItem(new DVD_1.DVD("D02", "Filme Educativo"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P01", "Revista Ciência"));
biblioteca.cadastrarItem(new Periodico_1.Periodico("P02", "Revista Tecnologia"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E01", "Calculadora"));
biblioteca.cadastrarItem(new Equipamento_1.Equipamento("E02", "Projetor"));
try {
    biblioteca.emprestar("001", "L01");
    biblioteca.emprestar("002", "D01");
    biblioteca.emprestar("001", "P01");
    console.log("Três empréstimos realizados!");
}
catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("001", "L01");
}
catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("999", "L02");
}
catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("003", "L02");
}
catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
    }
}
try {
    biblioteca.emprestar("001", "X99");
}
catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
    }
}
try {
    biblioteca.devolver("L01");
    biblioteca.devolver("D01");
    console.log("Duas devoluções realizadas!");
}
catch (erro) {
    if (erro instanceof Error) {
        console.log(erro.message);
    }
}
console.log("Itens disponíveis:");
biblioteca.itensDisponiveis().forEach(item => {
    console.log(item.codigo, item.titulo);
});
//# sourceMappingURL=Index.js.map