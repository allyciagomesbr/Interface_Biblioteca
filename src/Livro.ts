import { AcervoItem } from "./AcervoItem";
import { Emprestavel } from "./Emprestavel";

export abstract class Livro extends AcervoItem {

    
informarPrazo(): number {
    return 14;
}
}