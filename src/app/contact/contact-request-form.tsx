"use client";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
const services = ["Real Estate","Construction","Development Projects","Property Sale & Purchase","Property Rental Services","E-Commerce","General Inquiry"];
export default function ContactRequestForm() {
  const params=useSearchParams();
  const intent=params.get("intent") ?? "";
  const area=params.get("area") ?? "";
  const requestedService=params.get("service") ?? (intent==="Rent property" ? "Property Rental Services" : intent==="Buy property" || intent==="Sell property" ? "Property Sale & Purchase" : "General Inquiry");
  const defaultService=services.includes(requestedService) ? requestedService : "General Inquiry";
  const defaultMessage=[intent ? "I am interested in: "+intent : "", area && area!=="All areas" ? "Area: "+area : ""].filter(Boolean).join("\n");
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values=new FormData(event.currentTarget);
    const text=["Hello Meer Sons Group, I would like to make an inquiry.","Name: "+values.get("name"),"Phone: "+values.get("phone"),"Service: "+values.get("service"),"Message: "+values.get("message")].join("\n");
    window.location.assign("https://wa.me/923452519696?text="+encodeURIComponent(text));
  }
  return <form key={params.toString()} className="meer-contact-form" onSubmit={handleSubmit}>
    <div className="meer-contact-field"><label htmlFor="inquiry-name">Full name</label><input id="inquiry-name" name="name" type="text" autoComplete="name" placeholder="Your name" required maxLength={120}/></div>
    <div className="meer-contact-field"><label htmlFor="inquiry-phone">Phone number</label><input id="inquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required maxLength={40}/></div>
    <div className="meer-contact-field meer-contact-field-wide"><label htmlFor="inquiry-service">Service</label><select id="inquiry-service" name="service" defaultValue={defaultService}>{services.map(s=><option key={s}>{s}</option>)}</select></div>
    <div className="meer-contact-field meer-contact-field-wide"><label htmlFor="inquiry-message">Your message</label><textarea id="inquiry-message" name="message" rows={5} defaultValue={defaultMessage} placeholder="Tell us about your requirements..." required maxLength={2000}/></div>
    <button type="submit" className="meer-button meer-button-gold meer-contact-field-wide">Send inquiry via WhatsApp ↗</button>
    <p className="meer-contact-form-note meer-contact-field-wide">Your inquiry opens in WhatsApp for you to review and send.</p>
  </form>;
}
