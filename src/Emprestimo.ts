import {Usuario} from './Usuario';
import { AcervoItem } from './AcervoItem';


export class Emprestimo{
    public dataEmprestimo: Date;
    public dataDevolucao: Date;

    constructor(
        public usuario: Usuario,
        public item: AcervoItem,
    ){
        this.dataEmprestimo = new Date();
        this.dataDevolucao = new Date();
    }

 public getDataEmprestimo(): Date {
    return this.dataEmprestimo;
  }

  public setDataEmprestimo(data: Date): void {
    this.dataEmprestimo = data;
  }

  public getDataDevolucao(): Date{
    return this.dataDevolucao;
  }

  public setDataDevolucao (data: Date): void{
    this.dataDevolucao;
  }

  
}

