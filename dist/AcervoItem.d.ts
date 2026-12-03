import { Emprestavel } from './Emprestavel';
export declare abstract class AcervoItem implements Emprestavel {
    codigo: string;
    titulo: string;
    private disponivel;
    constructor(codigo: string, titulo: string, disponivel?: boolean);
    verificarDisponibilidade(): boolean;
    marcarComoEmprestado(): Boolean;
    marcarComoDevolvido(): boolean;
    abstract informarPrazo(): number;
}
//# sourceMappingURL=AcervoItem.d.ts.map