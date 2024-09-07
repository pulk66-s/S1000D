export type XMLArgs = { [name: string]: string };
export type XMLNode = string | XML;

export class XML {
    public constructor(
        protected name: string,
        protected args: XMLArgs,
        protected body: XMLNode[]
    ) { }

    public getName(): string {
        return this.name;
    }

    public getArgs(): XMLArgs {
        return this.args;
    }

    public getArg(name: string): string | undefined {
        return this.args[name];
    }

    public getBody(): XMLNode[] {
        return this.body;
    }
}
