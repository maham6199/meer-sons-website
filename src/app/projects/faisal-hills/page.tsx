import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Faisal Hills | Meer Sons Group of Companies", "description": "Faisal Hills is a master-planned residential and commercial housing society developed by Faisal Town Group, near the scenic Margalla Hills.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/faisal-hills"}};
const project = projects.find(item => item.slug === "faisal-hills")!;

export default function Page() { return <ProjectDetail project={project} />; }
