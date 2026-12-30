import ProjectDetail from "../../project-detail";
import { projects } from "../../project-data";

export const metadata = {"title": "Faisal Town Phase 2 | Meer Sons Group of Companies", "description": "Public information and approval status for Faisal Town Phase 2. No bookings are offered through this website.", "alternates": {"canonical": "https://meersonsgroupofcompanies.com/projects/faisal-town-phase-2"}, "robots": {"index": false, "follow": true}};
const project = projects.find(item => item.slug === "faisal-town-phase-2")!;

export default function Page() { return <ProjectDetail project={project} />; }
