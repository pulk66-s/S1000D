import { File } from "./files/File";
import { XML } from "./xml/XML";
import { DefaultXMLParser } from "./xml/parser/DefaultParser";

export function main() {
    const file = new File("tests/files/empty.xml");
    file.read();
    const xml: XML[] = new DefaultXMLParser().parse(file.getContent());

    console.log(JSON.stringify(xml))
}

main();
