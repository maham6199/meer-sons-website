import Image from "next/image";
import Link from "next/link";
import { visuals, type VisualKey } from "./page-visuals";
const services: {href:string;title:string;description:string;visual:VisualKey}[] = [
  { href:"/real-estate", title:"Real Estate", description:"Residential and commercial property consultation.", visual:"real-estate" },
  { href:"/construction", title:"Construction", description:"Construction solutions for residential and commercial requirements.", visual:"construction" },
  { href:"/development-projects", title:"Development Projects", description:"Property development solutions for modern living and business.", visual:"development" },
  { href:"/property-sale-purchase", title:"Property Sale & Purchase", description:"Personalized assistance for buyers and sellers.", visual:"sale" },
  { href:"/property-rental", title:"Property Rental Services", description:"Support for property owners, tenants and businesses.", visual:"rental" },
  { href:"/e-commerce", title:"E-Commerce", description:"Digital commerce services for evolving business requirements.", visual:"commerce" },
];
export default function ServiceGallery() {
  return <div className="meer-service-grid">
    {services.map(service => <Link href={service.href} key={service.href} data-reveal="" className="meer-service-card">
      <div className="meer-service-image"><Image src={visuals[service.visual]} width={512} height={340} alt="" sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="meer-cover" /></div>
      <div className="meer-service-copy"><h3>{service.title}</h3><p>{service.description}</p><span className="meer-service-link">Explore service <span aria-hidden="true">↗</span></span></div>
    </Link>)}
  </div>;
}
