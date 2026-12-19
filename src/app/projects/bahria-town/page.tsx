import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Bahria Town | Meer Sons Group of Companies", "description": "A collection of residential and commercial communities across the Rawalpindi-Islamabad region.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/bahria-town"}};
const project = projects.find(item => item.slug === "bahria-town")!;

export default function Page() { return <ProjectDetail project={project} />; }
