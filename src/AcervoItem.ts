import {Emprestavel} from './Emprestavel';

export abstract class AcervoItem implements Emprestavel{
    constructor(
        public codigo: string,
        public titulo: string,
        private disponivel: boolean= true

    ){}
    verificarDisponibilidade(): boolean{
        return this.disponivel;
     }
     marcarComoEmprestado(): Boolean{
        return this.disponivel=false
     }
     marcarComoDevolvido(): boolean{
        return this.disponivel = true;
     }

     abstract informarPrazo(): number
}

