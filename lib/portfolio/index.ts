import { projectRecords } from "./projects";

import { projectForVisitors } from "./public";
export { contributions } from "./contributions";
export { collaborations } from "./collaborations";
export { partners } from "./partners";

export type * from "./types";

export const publicProjectRecords = projectRecords.flatMap((record) => {
  const project = projectForVisitors(record);
  return project ? [project] : [];
});

export const featuredProjectRecords = publicProjectRecords.filter(
  (project) => project.publicationLevel === "Featured"
);

export function getProjectBySlug(slug: string) {
  return publicProjectRecords.find(
    (project) => project.slug === slug
  );
}