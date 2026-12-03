import { AcervoItem } from "./AcervoItem";

export abstract class Equipamento extends AcervoItem{
    
    informarPrazo(): number {
    return 1;
}
}