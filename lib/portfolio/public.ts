import type { ProjectRecord } from "./types";

export type PublicProject = Pick<ProjectRecord,
  "slug" | "name" | "typeLabel" | "description" | "shortDescription" |
  "category" | "lifecycle" | "availability" | "publicationLevel" |
  "statusLabel" | "websiteUrl" | "repositoryUrl" | "tggHubEcosystem" | "credit"
>;

// A listing, a visit and a repository link are independent publication decisions.
const approvedSites = new Map([
  ["agore", "https://agore.vercel.app/"],
  ["ai-arena", "https://ai-arena-red.vercel.app/"],
  ["trading-tools", "https://trading-tools-xi.vercel.app/"],
  ["meayu", "https://meayu.vercel.app/"],
  ["craftmish", "https://craftmish.vercel.app/"],
  ["auren", "https://auren-store-delta.vercel.app/"]
]);
const approvedRepositories = new Map([
  ["agore", "Agore"], ["ai-arena", "ai-arena"], ["trading-tools", "trading-tools"],
  ["meayu", "Meayu"], ["craftmish", "craftmish"], ["auren", "auren-store"],
  ["fake-os", "fake-os"]
]);

export function projectForVisitors(record: ProjectRecord): PublicProject | undefined {
  const { slug, name, typeLabel, description, shortDescription, category, lifecycle,
    availability, publicationLevel, statusLabel, tggHubEcosystem, credit } = record;
  if (publicationLevel !== "Featured" && publicationLevel !== "Catalogue") return;
  if (availability !== "Public" && availability !== "Preview" && availability !== "Unavailable") return;
  if (!approvedRepositories.has(slug) && slug !== "testing-ground") return;
  const result: PublicProject = { slug, name, typeLabel, description, shortDescription,
    category, lifecycle, availability, publicationLevel, statusLabel, tggHubEcosystem, credit };
  if (availability === "Public" && record.websiteUrl && approvedSites.get(slug) === record.websiteUrl) {
    result.websiteUrl = record.websiteUrl;
  }
  const repo = approvedRepositories.get(slug);
  if (repo && availability !== "Preview" && record.repositoryUrl === "https://github.com/JJTGG/" + repo) {
    result.repositoryUrl = record.repositoryUrl;
  }
  return result;
}
