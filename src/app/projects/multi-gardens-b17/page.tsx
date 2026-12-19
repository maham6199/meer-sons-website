import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Multi Gardens B-17 | Meer Sons Group of Companies", "description": "An Islamabad residential and commercial area associated with the Multi Professional Cooperative Housing Society.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/multi-gardens-b17"}};
const project = projects.find(item => item.slug === "multi-gardens-b17")!;

export default function Page() { return <ProjectDetail project={project} />; }
