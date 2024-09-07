import { IXMLParser } from "../Parser";
import { XML, XMLArgs, XMLNode } from "../XML";

export class DefaultXMLParser implements IXMLParser {
    private generateArgs(xmlArgs: string[]): XMLArgs {
        const args: XMLArgs = {};

        for (const arg of xmlArgs) {
            let [name, value] = arg.split("=");

            value = value.slice(1, value.length - (value[value.length - 1] === '/' ? 2 : 1));
            args[name] = value;
        }
        return args;
    }


    public parseBody(content: string): XMLNode[] {
        let nodes: XMLNode[] = [];

        while (content.length > 0) {
            content = content.trim();

            const baliseIndex: number = content.indexOf('<');

            if (baliseIndex < 0) {
                nodes.push(content);
                content = "";
            } else {
                const str: string = content.slice(0, baliseIndex).trim();
                const [node, newCOntent] = this.parseOne(content.slice(baliseIndex));

                if (str.length !== 0)
                    nodes.push(str);
                nodes.push(node);
                content = newCOntent;
            }
        }
        return nodes;
    }

    public parseOne(content: string): [XML, string] {
        let openIndex: number = content.indexOf('<'), closeIndex: number = content.indexOf('>');
        let baliseHeader: string = content.slice(openIndex + 1, closeIndex);
        let isHeader: boolean = false;

        if (baliseHeader[0] == '?') {
            baliseHeader = baliseHeader.slice(1, baliseHeader.length - 1);
            isHeader = true;
        }

        const baliseWords: string[] = baliseHeader.split(" ");

        if (baliseWords.length === 0)
            throw new Error("XML balise is empty");

        const [name, ...args] = baliseWords;
        let bodyString: string = "";
        let endIndex: number;

        if (!isHeader && baliseHeader[baliseHeader.length - 1] !== '/') {
            endIndex = content.indexOf(`</${name}>`, openIndex);

            if (endIndex < closeIndex)
                throw new Error("XML can't find the balise end");
            bodyString = content.slice(closeIndex + 1, endIndex);
            content = content.slice(endIndex + name.length + 3);
        } else {
            content = content.slice(closeIndex + 1)
        }
        return [new XML(name, this.generateArgs(args), this.parseBody(bodyString)), content];
    }

    public parse(content: string): XML[] {
        let nodes: XML[] = [];

        while (content.length > 0) {
            const [node, newContent] = this.parseOne(content);
            
            content = newContent;
            nodes.push(node);
        }
        return nodes;
    }
}
