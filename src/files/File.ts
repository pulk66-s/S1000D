import * as fs from 'fs';

export class File {
    private content: string = "";

    public constructor(
        private readonly path: string
    ) {}

    public read() {
        this.content = fs.readFileSync(this.path, 'utf8');
    }

    public getContent(): string {
        return this.content;
    }
}
