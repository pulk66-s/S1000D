import { XML } from "./XML";

export interface IXMLParser {
    parse(content: string): XML[];
}
