import { Usuario } from "./Usuario";
import { AcervoItem } from "./AcervoItem";
import { Emprestimo } from "./Emprestimo";
export declare class Biblioteca {
    private usuarios;
    private itens;
    private emprestimos;
    cadastrarUsuario(usuario: Usuario): void;
    cadastrarItem(item: AcervoItem): void;
    emprestar(matricula: string, codigo: string): Emprestimo;
    devolver(codigo: string): void;
    itensDisponiveis(): AcervoItem[];
}
//# sourceMappingURL=Bibioteca.d.ts.map