import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Diamond Excellency | Meer Sons Group of Companies", "description": "Diamond Excellency is a premium residential apartment development by Waterfront Private Limited, spanning 45 kanals across seven towers with up to 15 floors.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/diamond-excellency"}};
const project = projects.find(item => item.slug === "diamond-excellency")!;

export default function Page() { return <ProjectDetail project={project} />; }
