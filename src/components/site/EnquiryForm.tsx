import { useState, type FormEvent } from "react";
import { z } from "zod";
import { serviceNames, waLink } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[0-9+\s-]{10,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  service: z.string().min(1, "Choose a service"),
  location: z.string().trim().min(2, "Enter project location").max(100),
  budget: z.string().max(40).optional(),
  time: z.string().max(40).optional(),
  message: z.string().trim().max(1000).optional(),
});

const field = "w-full border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary";

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data["website"]) return; // honeypot
    const r = schema.safeParse(data);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    const v = r.data;
    const msg = [
      "Hello NIVABHA, new enquiry:",
      `Name: ${v.name}`, `Phone: ${v.phone}`, v.email && `Email: ${v.email}`,
      `Service: ${v.service}`, `Location: ${v.location}`,
      v.budget && `Budget: ${v.budget}`, v.time && `Preferred time: ${v.time}`,
      v.message && `Requirements: ${v.message}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  };
  const err = (k: string) => errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>;
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div><input name="name" placeholder="Your name *" className={field} aria-label="Name" />{err("name")}</div>
      <div><input name="phone" placeholder="Phone number *" className={field} aria-label="Phone" />{err("phone")}</div>
      <div><input name="email" placeholder="Email" className={field} aria-label="Email" />{err("email")}</div>
      <div>
        <select name="service" defaultValue={defaultService} className={field} aria-label="Service">
          <option value="">Service interested in *</option>
          {serviceNames.map((s) => <option key={s}>{s}</option>)}
        </select>{err("service")}
      </div>
      <div><input name="location" placeholder="Project location *" className={field} aria-label="Location" />{err("location")}</div>
      <div>
        <select name="budget" className={field} aria-label="Budget">
          <option value="">Budget range (optional)</option>
          <option>Under ₹5 Lakh</option><option>₹5 – 10 Lakh</option><option>₹10 – 25 Lakh</option><option>₹25 Lakh+</option>
        </select>
      </div>
      <div className="sm:col-span-2"><input name="time" placeholder="Preferred contact time (optional)" className={field} aria-label="Preferred time" /></div>
      <div className="sm:col-span-2"><textarea name="message" rows={4} placeholder="Tell us about your project" className={field} aria-label="Requirements" /></div>
      <button type="submit" className="sm:col-span-2 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground shadow-gold">Send Enquiry via WhatsApp</button>
    </form>
  );
}
