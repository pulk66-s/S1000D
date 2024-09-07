import { File } from "./files/File";

export function main() {
    const file = new File("tests/files/empty.xml");

    file.read();
    console.log(file.getContent());
}

main();
