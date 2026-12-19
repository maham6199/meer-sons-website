import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Diamond Residences | Meer Sons Group of Companies", "description": "A residential development identified by its engineering consultant in Bahria Town Phase 7, Rawalpindi.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/diamond-residences"}};
const project = projects.find(item => item.slug === "diamond-residences")!;

export default function Page() { return <ProjectDetail project={project} />; }
