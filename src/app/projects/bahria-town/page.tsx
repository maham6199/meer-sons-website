import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Bahria Town Islamabad–Rawalpindi | Meer Sons Group of Companies", "description": "Bahria Town Islamabad–Rawalpindi is a master-planned residential and commercial development offering modern infrastructure, secure communities and a premium living environment.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/bahria-town"}};
const project = projects.find(item => item.slug === "bahria-town")!;

export default function Page() { return <ProjectDetail project={project} />; }
