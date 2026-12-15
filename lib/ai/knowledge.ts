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
  aliases?: string[];
  categories?: string[];
  tags?: string[];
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
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const hasOnlyKeys = (value: Record<string, unknown>, allowed: string[]) =>
  Object.keys(value).every((key) => allowed.includes(key));

const CONTACT_FIELD_NAMES = new Set([
  "address", "email", "emailaddress", "personalemail", "phone", "phonenumber",
  "telephone", "mobile", "mobilephone", "whatsapp", "telegram", "contact",
  "contactdetails", "contactinformation", "directcontact", "streetaddress",
  "homeaddress", "residentialaddress"
]);

const isContactField = (field: string): boolean =>
  CONTACT_FIELD_NAMES.has(field.toLowerCase().replace(/[^a-z0-9]/g, ""));

const containsDirectContactData = (value: unknown): boolean => {
  if (typeof value === "string") {
    const email = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
    const phone = /(?:^|[^\d])(?:\+?\d[\s().-]*){9,15}\d?(?:$|[^\d])/;
    return email.test(value) || phone.test(value);
  }
  if (Array.isArray(value)) return value.some(containsDirectContactData);
  if (isObject(value)) return Object.values(value).some(containsDirectContactData);
  return false;
};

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

  if (!hasOnlyKeys(input, ["schemaVersion", "recordId", "entityType", "slug", "name", "aliases", "categories", "tags", "disclosure", "facts", "limitations", "prohibitedClaims", "sources", "recordReviewedAt"])) errors.push("record contains unknown keys");
  if (input.schemaVersion !== 1) errors.push("schemaVersion must equal 1");
  if (!isNonEmptyString(input.recordId)) errors.push("recordId is required");
  if (!["project", "profile", "contribution", "collaboration", "capability"].includes(String(input.entityType))) {
    errors.push("entityType is invalid");
  }
  if (!isNonEmptyString(input.slug)) errors.push("slug is required");
  if (!isNonEmptyString(input.name)) errors.push("name is required");
  if (!isDate(input.recordReviewedAt)) errors.push("recordReviewedAt must be YYYY-MM-DD");
  if (containsDirectContactData(input.name) || containsDirectContactData(input.slug)) {
    errors.push("record identity contains direct-contact data");
  }
  for (const key of ["aliases", "categories", "tags", "limitations", "prohibitedClaims"]) {
    const value = input[key];
    if (value !== undefined && (!Array.isArray(value) || !value.every(isNonEmptyString))) {
      errors.push(key + " must be an array of non-empty strings");
    } else if (Array.isArray(value) && value.some(containsDirectContactData)) {
      errors.push(key + " contains direct-contact data");
    }
  }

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
      if (isContactField(field)) errors.push("fact field is prohibited direct-contact data: " + field);
      if ("value" in rawFact && containsDirectContactData(rawFact.value)) {
        errors.push("fact " + field + " contains direct-contact data");
      }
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
      if (rawSource.lineStart !== undefined && rawSource.lineEnd !== undefined &&
          Number(rawSource.lineEnd) < Number(rawSource.lineStart)) {
        errors.push("source lineEnd must not precede lineStart");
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
    for (const field of input.disclosure.allowedFields) {
      if (isContactField(field)) errors.push("disclosure allowlist contains prohibited direct-contact field: " + field);
    }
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
      const { ownerConfirmedAt: _privateConfirmationDate, ...publicFact } = fact;
      facts[field] = { ...publicFact, sourceIds: publicSourceIds };
      if (Object.keys(facts).length > maxFactsPerRecord) {
        throw new Error("Record " + record.recordId + " exceeds maxFactsPerRecord");
      }
    }

    if (Object.keys(facts).length === 0) continue;
    if (output.length >= maxRecords) throw new Error("Public corpus exceeds maxRecords");
    const sourceIds = new Set(Object.values(facts).flatMap((fact) => fact.sourceIds));
    output.push({
      schemaVersion: 1,
      recordId: record.recordId,
      entityType: record.entityType,
      slug: record.slug,
      name: record.name,
      aliases: record.aliases ?? [],
      categories: record.categories ?? [],
      tags: record.tags ?? [],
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


export type RetrievalOptions = {
  maxRecords?: number;
  maxFactsPerRecord?: number;
};

const RETRIEVAL_STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "what", "which", "who",
  "where", "when", "why", "how", "show", "tell", "me", "about", "project",
  "projects", "of", "for", "in", "on", "with", "using", "does", "do", "did",
  "can", "you", "i", "and", "or", "to", "this", "that", "it",
  "have", "has", "had", "built", "build", "made", "make", "created",
  "create", "work", "portfolio", "overview", "list", "all", "my", "your"
]);

const normalizeSearchText = (value: string): string =>
  value.normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

const getSearchTokens = (value: string): string[] =>
  normalizeSearchText(value)
    .split(/\s+/)
    .filter((token) => token.length > 1 && !RETRIEVAL_STOP_WORDS.has(token));

const flattenSearchValue = (value: unknown): string => {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map(flattenSearchValue).join(" ");
  if (isObject(value)) return Object.values(value).map(flattenSearchValue).join(" ");
  return "";
};

export function retrievePublicKnowledge(
  records: PublicKnowledgeRecord[],
  query: string,
  options: RetrievalOptions = {}
): PublicKnowledgeRecord[] {
  if (!Array.isArray(records)) throw new Error("records must be an array");
  if (typeof query !== "string" || query.trim().length === 0 || query.length > 200) return [];

  const maxRecords = options.maxRecords ?? 3;
  const maxFactsPerRecord = options.maxFactsPerRecord ?? 8;
  if (!Number.isInteger(maxRecords) || maxRecords < 1 || maxRecords > 10) {
    throw new Error("maxRecords must be an integer between 1 and 10");
  }
  if (!Number.isInteger(maxFactsPerRecord) || maxFactsPerRecord < 1 || maxFactsPerRecord > 20) {
    throw new Error("maxFactsPerRecord must be an integer between 1 and 20");
  }

  const normalizedQuery = normalizeSearchText(query);
  const queryTokens = getSearchTokens(query);
  if (!normalizedQuery) return [];

  if (queryTokens.length === 0) {
    return records
      .filter((record) => record && ["public", "limited"].includes(record.disclosure?.level))
      .slice(0, maxRecords)
      .map((record) => ({
        ...record,
        facts: Object.fromEntries(Object.entries(record.facts).slice(0, maxFactsPerRecord))
      }));
  }

  const ranked = records.flatMap((record) => {
    if (!record || !["public", "limited"].includes(record.disclosure?.level)) return [];
    if (record.sources.some((source) => source.kind === "owner-confirmation")) return [];

    const metadata = [
      record.name,
      record.slug,
      ...(record.aliases ?? []),
      ...(record.categories ?? []),
      ...(record.tags ?? [])
    ].map(normalizeSearchText).filter(Boolean);
    const metadataTokens = new Set(metadata.flatMap(getSearchTokens));

    let score = 0;
    if (metadata.includes(normalizedQuery)) score = 100;
    else if (metadata.some((item) => item.includes(normalizedQuery))) score = 80;
    else {
      const matchedTokens = queryTokens.filter((token) => metadataTokens.has(token)).length;
      const coverage = matchedTokens / queryTokens.length;
      if (coverage >= 0.5) score = 30 + Math.round(coverage * 40);
    }
    if (score === 0) return [];

    const factEntries = Object.entries(record.facts);
    const matchingFacts = factEntries.filter(([field, fact]) => {
      const factTokens = new Set(getSearchTokens(field + " " + flattenSearchValue(fact.value)));
      return queryTokens.some((token) => factTokens.has(token));
    });
    const selectedFacts = (matchingFacts.length > 0 ? matchingFacts : factEntries)
      .slice(0, maxFactsPerRecord);
    const facts = Object.fromEntries(selectedFacts);
    const sourceIds = new Set(selectedFacts.flatMap(([, fact]) => fact.sourceIds));
    const sources = record.sources.filter((source) => sourceIds.has(source.sourceId));

    return [{
      score,
      record: {
        ...record,
        facts,
        sources
      }
    }];
  });

  return ranked
    .sort((a, b) => b.score - a.score || a.record.name.localeCompare(b.record.name))
    .slice(0, maxRecords)
    .map(({ record }) => record);
}

export function getRetrievedSourceIds(records: PublicKnowledgeRecord[]): string[] {
  return [...new Set(records.flatMap((record) =>
    Object.values(record.facts).flatMap((fact) => fact.sourceIds)
  ))];
}

export function validateCitationIds(
  citedSourceIds: string[],
  retrievedSourceIds: string[]
): boolean {
  if (!Array.isArray(citedSourceIds) || !Array.isArray(retrievedSourceIds)) return false;
  const allowed = new Set(retrievedSourceIds);
  return citedSourceIds.every((id) => typeof id === "string" && allowed.has(id));
}
