export interface Emprestavel {
    verificarDisponibilidade(): boolean;
    marcarComoEmprestado(): void;
    marcarComoDevolvido(): void;
    informarPrazo(): Number;

}

