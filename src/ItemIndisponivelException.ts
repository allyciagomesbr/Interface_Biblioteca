import { BibliotecaException } from "./BibliotecaException";

export class ItemIndisponivelException extends BibliotecaException {

constructor(codigo: string) {
super(`Item ${codigo} está indisponível.`);
this.name = "ItemIndisponivelException";
}
}
