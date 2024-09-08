import { Content } from "./Content";
import { IDAndStatus } from "./IDAndStatus";


export class DataModule {
    public constructor(
        private identifier: IDAndStatus,
        private content: Content
    ) { }
}
