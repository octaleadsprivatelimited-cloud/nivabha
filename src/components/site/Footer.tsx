import { Link } from "@tanstack/react-router";
import { Instagram, Mail, Phone, MessageCircle, Star } from "lucide-react";
import { Logo } from "./Logo";
import { contact, services, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground">Home theater acoustic designers and luxury interiors — crafting cinematic spaces for discerning homes.</p>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-primary">Explore</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/gallery" className="hover:text-primary">Our Projects</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-primary">Services</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {services.map((s) => (<li key={s.to}><Link to={s.to} className="hover:text-primary">{s.title}</Link></li>))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-primary">Get in touch</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href={`tel:+91${contact.phone}`} className="flex items-center gap-2 hover:text-primary"><Phone size={16} /> +91 {contact.phone}</a></li>
            <li><a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><MessageCircle size={16} /> WhatsApp</a></li>
            <li><a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-primary"><Mail size={16} /> {contact.email}</a></li>
            <li><a href={contact.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><Instagram size={16} /> @{contact.instagram}</a></li>
            <li><a href={contact.googleReviewUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><Star size={16} /> Review us on Google</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} NIVABHA – Home Theater Acoustic Designers & Interiors. All rights reserved.</p>
    </footer>
  );
}
