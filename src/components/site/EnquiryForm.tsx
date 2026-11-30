import { useState, type FormEvent } from "react";
import { z } from "zod";
import { submitEnquiry } from "@/lib/cms-api";
import { useCmsContent } from "@/lib/cms-context";
import { whatsAppHref } from "@/lib/cms-display";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  service: z.string().min(1, "Choose a service"),
  location: z.string().trim().min(2, "Enter project location").max(100),
  budget: z.string().max(40).optional(),
  time: z.string().max(40).optional(),
  message: z.string().trim().max(1000).optional(),
});

const field =
  "min-h-11 w-full border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-primary sm:px-4 sm:py-3";

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const { settings, services } = useCmsContent();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "whatsapp-only">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");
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
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      v.email && `Email: ${v.email}`,
      `Service: ${v.service}`,
      `Location: ${v.location}`,
      v.budget && `Budget: ${v.budget}`,
      v.time && `Preferred time: ${v.time}`,
      v.message && `Requirements: ${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsAppHref(settings, msg);
    setWhatsappUrl(url);
    setStatus("saving");
    void submitEnquiry({ data: v })
      .then((result) => setStatus(result.stored ? "saved" : "whatsapp-only"))
      .catch(() => setStatus("whatsapp-only"));
    window.open(url, "_blank", "noopener");
  };
  const err = (k: string) =>
    errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>;
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-3 sm:grid-cols-2 sm:gap-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      <div>
        <input name="name" placeholder="Your name *" className={field} aria-label="Name" />
        {err("name")}
      </div>
      <div>
        <input name="phone" placeholder="Phone number *" className={field} aria-label="Phone" />
        {err("phone")}
      </div>
      <div>
        <input name="email" placeholder="Email" className={field} aria-label="Email" />
        {err("email")}
      </div>
      <div>
        <select name="service" defaultValue={defaultService} className={field} aria-label="Service">
          <option value="">Service interested in *</option>
          {Object.values(services).map((service) => (
            <option key={service.slug}>{service.title}</option>
          ))}
        </select>
        {err("service")}
      </div>
      <div>
        <input
          name="location"
          placeholder="Project location *"
          className={field}
          aria-label="Location"
        />
        {err("location")}
      </div>
      <div>
        <select name="budget" className={field} aria-label="Budget">
          <option value="">Budget range (optional)</option>
          <option>Under ₹5 Lakh</option>
          <option>₹5 – 10 Lakh</option>
          <option>₹10 – 25 Lakh</option>
          <option>₹25 Lakh+</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <input
          name="time"
          placeholder="Preferred contact time (optional)"
          className={field}
          aria-label="Preferred time"
        />
      </div>
      <div className="sm:col-span-2">
        <textarea
          name="message"
          rows={3}
          placeholder="Tell us about your project"
          className={field}
          aria-label="Requirements"
        />
      </div>
      <button
        type="submit"
        className="min-h-12 bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground shadow-gold sm:col-span-2 sm:px-7 sm:tracking-[0.2em]"
      >
        Send Enquiry via WhatsApp
      </button>
      {whatsappUrl && (
        <p className="text-sm text-muted-foreground sm:col-span-2" role="status">
          {status === "saved"
            ? "Your enquiry was saved. "
            : status === "saving"
              ? "Opening WhatsApp and saving your enquiry. "
              : "Continue your enquiry on WhatsApp. "}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            Open WhatsApp
          </a>
        </p>
      )}
    </form>
  );
}
