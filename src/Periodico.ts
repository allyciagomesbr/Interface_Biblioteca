import { AcervoItem } from "./AcervoItem";

export abstract class Periodico extends AcervoItem{

    informarPrazo(): number {
    return 3;
    }
}