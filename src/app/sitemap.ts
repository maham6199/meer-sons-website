import type { MetadataRoute } from "next";
import { projects } from "./project-data";

const domain = "https://meersonsgroupofcompanies.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/", "/about", "/real-estate", "/services", "/construction", "/development-projects",
    "/property-sale-purchase", "/property-rental", "/e-commerce", "/projects", "/blog", "/contact"
  ];
  const projectPages = projects.filter(p => !p.restricted).map(p => "/projects/" + p.slug);
  return [...pages, ...projectPages].map(path => ({ url: domain + path }));
}
