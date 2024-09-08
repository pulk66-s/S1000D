import { Applicability } from "./Applicability";
import { QA } from "./QA";
import { Reasons } from "./Reasons";
import { SecurityClassification } from "./SecurityClassification";

// ID = Identification
export class IDAndStatus {
    public constructor(
        private applicability: Applicability,
        private securityClassification: SecurityClassification,
        private qualityAssurance: QA,
        private reasons: Reasons
    ) {}
}