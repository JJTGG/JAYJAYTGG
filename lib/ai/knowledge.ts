export const DISCLOSURE_LEVELS = ["public", "limited", "internal", "hold"] as const;
export const VERIFICATION_STATES = [
  "verified",
  "owner-confirmed",
  "corroborated",
  "conflicted",
  "stale",
  "unverified",
  "historical"
] as const;
export const SOURCE_KINDS = [
  "portfolio-record",
  "portfolio-page",
  "repository-file",
  "repository-commit",
  "pull-request",
  "public-deployment",
  "owner-confirmation"
] as const;

export type DisclosureLevel = (typeof DISCLOSURE_LEVELS)[number];
export type VerificationState = (typeof VERIFICATION_STATES)[number];
export type SourceKind = (typeof SOURCE_KINDS)[number];

export type KnowledgeSource = {
  sourceId: string;
  kind: SourceKind;
  uri?: string;
  repository?: string;
  path?: string;
  ref?: string;
  commitSha?: string;
  lineStart?: number;
  lineEnd?: number;
  observedAt: string;
};

export type KnowledgeFact = {
  value: unknown;
  sourceIds: string[];
  verification: VerificationState;
  verifiedAt?: string;
  ownerConfirmedAt?: string;
  reviewAfter?: string;
  validFrom?: string;
  validUntil?: string;
  historicalAsOf?: string;
};

export type KnowledgeRecord = {
  schemaVersion: 1;
  recordId: string;
  entityType: "project" | "profile" | "contribution" | "collaboration" | "capability";
  slug: string;
  name: string;
  disclosure: {
    level: DisclosureLevel;
    allowedFields: string[];
    excludedFields: string[];
  };
  facts: Record<string, KnowledgeFact>;
  limitations: string[];
  prohibitedClaims: string[];
  sources: KnowledgeSource[];
  recordReviewedAt: string;
};

export type PublicKnowledgeRecord = Omit<KnowledgeRecord, "disclosure" | "sources" | "recordReviewedAt"> & {
  disclosure: { level: "public" | "limited"; allowedFields: string[] };
  facts: Record<string, KnowledgeFact>;
  sources: Array<Pick<KnowledgeSource, "sourceId" | "kind" | "uri">>;
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const isDate = (value: unknown): value is string => {
  if (typeof value !== "string" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const hasOnlyKeys = (value: Record<string, unknown>, allowed: string[]) =>
  Object.keys(value).every((key) => allowed.includes(key));

const SOURCE_KEYS = [
  "sourceId", "kind", "uri", "repository", "path", "ref", "commitSha",
  "lineStart", "lineEnd", "observedAt"
];
const FACT_KEYS = [
  "value", "sourceIds", "verification", "verifiedAt", "ownerConfirmedAt",
  "reviewAfter", "validFrom", "validUntil", "historicalAsOf"
];

export function validateKnowledgeRecord(input: unknown): string[] {
  const errors: string[] = [];
  if (!isObject(input)) return ["record must be an object"];

  if (!hasOnlyKeys(input, ["schemaVersion", "recordId", "entityType", "slug", "name", "disclosure", "facts", "limitations", "prohibitedClaims", "sources", "recordReviewedAt"])) errors.push("record contains unknown keys");
  if (input.schemaVersion !== 1) errors.push("schemaVersion must equal 1");
  if (!isNonEmptyString(input.recordId)) errors.push("recordId is required");
  if (!["project", "profile", "contribution", "collaboration", "capability"].includes(String(input.entityType))) {
    errors.push("entityType is invalid");
  }
  if (!isNonEmptyString(input.slug)) errors.push("slug is required");
  if (!isNonEmptyString(input.name)) errors.push("name is required");
  if (!isDate(input.recordReviewedAt)) errors.push("recordReviewedAt must be YYYY-MM-DD");

  const disclosure = input.disclosure;
  if (!isObject(disclosure)) {
    errors.push("disclosure must be an object");
  } else {
    if (!(DISCLOSURE_LEVELS as readonly unknown[]).includes(disclosure.level)) {
      errors.push("disclosure.level is invalid");
    }
    if (!Array.isArray(disclosure.allowedFields) || !disclosure.allowedFields.every(isNonEmptyString)) {
      errors.push("disclosure.allowedFields must be an array of non-empty strings");
    }
    if (!Array.isArray(disclosure.excludedFields) || !disclosure.excludedFields.every(isNonEmptyString)) {
      errors.push("disclosure.excludedFields must be an array of non-empty strings");
    }
    if (Array.isArray(disclosure.allowedFields) && Array.isArray(disclosure.excludedFields)) {
      const allowedFields = disclosure.allowedFields as string[];
      const excludedFields = disclosure.excludedFields as string[];
      const overlap = allowedFields.filter((field) => excludedFields.includes(field));
      if (overlap.length) errors.push("allowedFields and excludedFields overlap: " + overlap.join(", "));
    }
  }

  if (!isObject(input.facts)) {
    errors.push("facts must be an object");
  } else {
    for (const [field, rawFact] of Object.entries(input.facts)) {
      if (!isObject(rawFact)) {
        errors.push("fact " + field + " must be an object");
        continue;
      }
      if (!hasOnlyKeys(rawFact, FACT_KEYS)) errors.push("fact " + field + " contains unknown keys");
      if (!("value" in rawFact)) errors.push("fact " + field + " is missing value");
      if (!Array.isArray(rawFact.sourceIds) || rawFact.sourceIds.length === 0 || !rawFact.sourceIds.every(isNonEmptyString)) {
        errors.push("fact " + field + " must reference at least one sourceId");
      }
      if (!(VERIFICATION_STATES as readonly unknown[]).includes(rawFact.verification)) {
        errors.push("fact " + field + " has invalid verification state");
      }
      for (const key of ["verifiedAt", "ownerConfirmedAt", "reviewAfter", "validFrom", "validUntil", "historicalAsOf"]) {
        if (rawFact[key] !== undefined && !isDate(rawFact[key])) errors.push("fact " + field + "." + key + " must be YYYY-MM-DD");
      }
      if (rawFact.verification === "owner-confirmed" && !isDate(rawFact.ownerConfirmedAt)) {
        errors.push("owner-confirmed fact " + field + " requires ownerConfirmedAt");
      }
      if (rawFact.verification === "verified" && !isDate(rawFact.verifiedAt)) {
        errors.push("verified fact " + field + " requires verifiedAt");
      }
    }
  }

  if (!Array.isArray(input.sources)) {
    errors.push("sources must be an array");
  } else {
    const sourceIds = new Set<string>();
    for (const rawSource of input.sources) {
      if (!isObject(rawSource)) {
        errors.push("source must be an object");
        continue;
      }
      if (!hasOnlyKeys(rawSource, SOURCE_KEYS)) errors.push("source contains unknown keys");
      if (!isNonEmptyString(rawSource.sourceId)) errors.push("sourceId is required");
      else if (sourceIds.has(rawSource.sourceId)) errors.push("duplicate sourceId: " + rawSource.sourceId);
      else sourceIds.add(rawSource.sourceId);
      if (!(SOURCE_KINDS as readonly unknown[]).includes(rawSource.kind)) errors.push("source kind is invalid");
      if (!isDate(rawSource.observedAt)) errors.push("source observedAt must be YYYY-MM-DD");
      if (rawSource.uri !== undefined) {
        try {
          const url = new URL(String(rawSource.uri));
          if (url.protocol !== "https:") errors.push("source URI must use HTTPS");
        } catch {
          errors.push("source URI must be an absolute HTTPS URL");
        }
      }
      if (rawSource.lineStart !== undefined && (!Number.isInteger(rawSource.lineStart) || Number(rawSource.lineStart) < 1)) {
        errors.push("source lineStart must be a positive integer");
      }
      if (rawSource.lineEnd !== undefined && (!Number.isInteger(rawSource.lineEnd) || Number(rawSource.lineEnd) < 1)) {
        errors.push("source lineEnd must be a positive integer");
      }
    }
    if (isObject(input.facts)) {
      for (const [field, fact] of Object.entries(input.facts)) {
        if (isObject(fact) && Array.isArray(fact.sourceIds)) {
          for (const sourceId of fact.sourceIds) {
            if (typeof sourceId === "string" && !sourceIds.has(sourceId)) {
              errors.push("fact " + field + " references unknown sourceId: " + sourceId);
            }
          }
        }
      }
    }
  }

  if (!Array.isArray(input.limitations) || !input.limitations.every(isNonEmptyString)) {
    errors.push("limitations must be an array of non-empty strings");
  }
  if (!Array.isArray(input.prohibitedClaims) || !input.prohibitedClaims.every(isNonEmptyString)) {
    errors.push("prohibitedClaims must be an array of non-empty strings");
  }

  if (isObject(input.disclosure) && Array.isArray(input.disclosure.allowedFields) && isObject(input.facts)) {
    const allowed = new Set(input.disclosure.allowedFields.filter(isNonEmptyString));
    for (const field of Object.keys(input.facts)) {
      if (!allowed.has(field)) errors.push("fact field is not allowlisted: " + field);
    }
  }

  return errors;
}

export type CorpusOptions = {
  asOf?: string;
  maxRecords?: number;
  maxFactsPerRecord?: number;
};

export function compilePublicCorpus(
  records: unknown[],
  options: CorpusOptions = {}
): PublicKnowledgeRecord[] {
  const asOf = options.asOf ?? new Date().toISOString().slice(0, 10);
  const maxRecords = options.maxRecords ?? 50;
  const maxFactsPerRecord = options.maxFactsPerRecord ?? 20;
  const ids = new Set<string>();
  const globalSourceIds = new Set<string>();

  if (!isDate(asOf)) throw new Error("Corpus asOf must be YYYY-MM-DD");
  if (!Number.isInteger(maxRecords) || maxRecords < 1) throw new Error("maxRecords must be positive");
  if (!Number.isInteger(maxFactsPerRecord) || maxFactsPerRecord < 1) throw new Error("maxFactsPerRecord must be positive");

  const output: PublicKnowledgeRecord[] = [];
  for (const raw of records) {
    const errors = validateKnowledgeRecord(raw);
    if (errors.length) throw new Error("Invalid knowledge record: " + errors.join("; "));
    const record = raw as KnowledgeRecord;
    if (ids.has(record.recordId)) throw new Error("Duplicate recordId: " + record.recordId);
    ids.add(record.recordId);
    for (const source of record.sources) {
      if (globalSourceIds.has(source.sourceId)) throw new Error("Duplicate sourceId across corpus: " + source.sourceId);
      globalSourceIds.add(source.sourceId);
    }
    if (record.disclosure.level === "internal" || record.disclosure.level === "hold") continue;
    if (output.length >= maxRecords) throw new Error("Public corpus exceeds maxRecords");

    const facts: Record<string, KnowledgeFact> = {};
    for (const field of record.disclosure.allowedFields) {
      const fact = record.facts[field];
      if (!fact) continue;
      if (["conflicted", "stale", "unverified"].includes(fact.verification)) continue;
      if (fact.reviewAfter && fact.reviewAfter < asOf) continue;
      if (fact.validFrom && fact.validFrom > asOf) continue;
      if (fact.validUntil && fact.validUntil < asOf) continue;
      if (fact.verification === "historical" && !fact.historicalAsOf) continue;
      // Owner-confirmation provenance is private. Do not export those facts or source IDs.
      const publicSourceIds = fact.sourceIds.filter((sourceId) =>
        record.sources.some((source) => source.sourceId === sourceId && source.kind !== "owner-confirmation")
      );
      if (publicSourceIds.length === 0) continue;
      facts[field] = { ...fact, sourceIds: publicSourceIds };
      if (Object.keys(facts).length > maxFactsPerRecord) {
        throw new Error("Record " + record.recordId + " exceeds maxFactsPerRecord");
      }
    }

    if (Object.keys(facts).length === 0) continue;
    const sourceIds = new Set(Object.values(facts).flatMap((fact) => fact.sourceIds));
    output.push({
      schemaVersion: 1,
      recordId: record.recordId,
      entityType: record.entityType,
      slug: record.slug,
      name: record.name,
      disclosure: {
        level: record.disclosure.level,
        allowedFields: Object.keys(facts)
      },
      facts,
      limitations: record.limitations,
      prohibitedClaims: record.prohibitedClaims,
      sources: record.sources
        .filter((source) => sourceIds.has(source.sourceId) && source.kind !== "owner-confirmation")
        .map(({ sourceId, kind, uri }) => ({ sourceId, kind, ...(uri ? { uri } : {}) }))
    });
  }

  return output;
}

export function validateCitationIds(
  citedSourceIds: string[],
  retrievedSourceIds: string[]
): boolean {
  if (!Array.isArray(citedSourceIds) || !Array.isArray(retrievedSourceIds)) return false;
  const allowed = new Set(retrievedSourceIds);
  return citedSourceIds.every((id) => typeof id === "string" && allowed.has(id));
}
