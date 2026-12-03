import { Usuario } from './Usuario';
import { AcervoItem } from './AcervoItem';
export declare class Emprestimo {
    usuario: Usuario;
    item: AcervoItem;
    dataEmprestimo: Date;
    dataDevolucao: Date;
    constructor(usuario: Usuario, item: AcervoItem);
    getDataEmprestimo(): Date;
    setDataEmprestimo(data: Date): void;
    getDataDevolucao(): Date;
    setDataDevolucao(data: Date): void;
}
//# sourceMappingURL=Emprestimo.d.ts.map