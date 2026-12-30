import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "DHA Islamabad–Rawalpindi | Meer Sons Group of Companies", "description": "Defence Housing Authority Islamabad–Rawalpindi (DHAI-R) is a well-planned residential and commercial housing development offering modern infrastructure and secure living communities.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/dha"}};
const project = projects.find(item => item.slug === "dha")!;

export default function Page() { return <ProjectDetail project={project} />; }
