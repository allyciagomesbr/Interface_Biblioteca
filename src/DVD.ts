import { AcervoItem } from "./AcervoItem";

export  abstract class DVD extends AcervoItem{
    informarPrazo(): number {
    return 7;
}
}