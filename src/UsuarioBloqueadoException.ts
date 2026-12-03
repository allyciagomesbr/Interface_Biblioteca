import { BibliotecaException } from "./BibliotecaException";

export class UsuarioBloqueadoException extends BibliotecaException {

constructor(matricula: string) {
super(`Usuário ${matricula} está bloqueado.`);
this.name = "UsuarioBloqueadoException";
}
}