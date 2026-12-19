import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Faisal Town Phase 2 | Meer Sons Group of Companies", "description": "Public regulatory information about Faisal Town Phase II. This website does not offer bookings or promote sales for the scheme.", "robots": {"index": false, "follow": true}, "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/faisal-town-phase-2"}};
const project = projects.find(item => item.slug === "faisal-town-phase-2")!;

export default function Page() { return <ProjectDetail project={project} />; }
