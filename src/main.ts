import { File } from "./files/File";
import { XML } from "./xml/Xml";

export function main() {
    const file = new File("tests/files/empty.xml");
    file.read();
    const xmlContent = new XML(file.getContent());

    console.log("XML " + JSON.stringify(xmlContent.getContent()));
}

main();
