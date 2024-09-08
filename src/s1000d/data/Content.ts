import { Applicability } from "./Applicability";
import { Reasons } from "./Reasons";
import { SecurityClassification } from "./SecurityClassification";

export class Content {
    public constructor(
        private applicability: Applicability,
        private securityClassification: SecurityClassification,
        private reasons: Reasons
    ) {}
}