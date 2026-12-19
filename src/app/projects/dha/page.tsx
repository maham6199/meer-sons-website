import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "DHA Islamabad-Rawalpindi | Meer Sons Group of Companies", "description": "Residential and commercial property areas across the phases of Defence Housing Authority Islamabad-Rawalpindi."};
const project = projects.find(item => item.slug === "dha")!;

export default function Page() { return <ProjectDetail project={project} />; }
