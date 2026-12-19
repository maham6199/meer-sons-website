import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Faisal Hills | Meer Sons Group of Companies", "description": "A planned residential and commercial community near the Margalla Hills, developed by FaisalTown Group.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/faisal-hills"}};
const project = projects.find(item => item.slug === "faisal-hills")!;

export default function Page() { return <ProjectDetail project={project} />; }
