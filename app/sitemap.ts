import type { MetadataRoute } from "next";
import { projects } from "../lib/projects";
import { contributions } from "../lib/portfolio";

const baseUrl = "https://jayjaytgg.vercel.app";

const staticRoutes = [
  "",
  "/work",
  "/world",
  "/activity",
  "/open-source",
  "/collaborations",
  "/collaborations/beyond-the-page",
  "/tgg-hub",
  "/about",
  "/contact",
  "/partners"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = staticRoutes.map(
    (route) => ({
      url: baseUrl + route
    })
  );

  const contributionPages: MetadataRoute.Sitemap = contributions.map(
    (contribution) => ({
      url: baseUrl + "/open-source/" + contribution.slug
    })
  );

  const projectPages: MetadataRoute.Sitemap = projects.map(
    (project) => ({
      url: baseUrl + "/work/" + project.slug
    })
  );

  return [...staticPages, ...contributionPages, ...projectPages];
}