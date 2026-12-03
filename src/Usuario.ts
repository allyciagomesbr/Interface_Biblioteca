export class Usuario{
    constructor(
        public matricula:string,
        public nome:string,
        public bloqueado: boolean = false
    ){}

    getMatricula():string{
        return this.matricula;
    }


    setMatricula(matricula:string):void{
        if (matricula!= ""){
            this.matricula = matricula
        }else{
            console.log(" A matricula não pode ser vazio")
        }
    }


    getNome():string{
        return this.nome;
    }


    setNome(nome:string):void{
        if (nome!= ""){
            this.nome = nome;
        }else{
            console.log("O nome não pode ser vazio")
        }
    }


    


}