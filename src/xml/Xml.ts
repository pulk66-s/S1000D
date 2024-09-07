import { XMLBuilder, XMLParser } from "fast-xml-parser"

export class XML {
    private xmlContentAsJson: any;

    public constructor(content: string) {
        const parser = new XMLParser();

        this.xmlContentAsJson = parser.parse(content);
    }

    public getContent() {
        return this.xmlContentAsJson;
    }
}

