import { ArrowUpRight, Linkedin, Mail, MessageCircle } from "lucide-react";
import Contact from "@/components/Contact";
import PageHeader from "@/components/portfolio/PageHeader";
import ui from "@/components/portfolio/ui.module.css";
import { getContactContent, getFooterContent } from "@/lib/portfolio-content";
import { pageMetadata } from "@/lib/site";

const { subtitle } = getContactContent();
const { contact, social } = getFooterContent();

export const metadata = pageMetadata("Contact", subtitle, "/contact");

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" summary={subtitle} />
      <div className={ui.split}>
        <section aria-labelledby="direct-title">
          <h2 id="direct-title">Reach me directly</h2>
          <ul className={ui.channels}>
            <li><a href={`mailto:${contact.email}`}><Mail size={17} aria-hidden="true" /> {contact.email}</a></li>
            <li><a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /> WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a></li>
            <li><a href={social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a></li>
          </ul>
        </section>
        <Contact />
      </div>
    </>
  );
}
