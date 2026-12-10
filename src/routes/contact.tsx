import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, Phone } from "lucide-react";
import { useCmsContent } from "@/lib/cms-context";
import { contentFromMatches, telephoneHref, whatsAppHref } from "@/lib/cms-display";
import { seo } from "@/lib/seo";
import { PageHero, Section, ReviewCta } from "@/components/site/ui";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export const Route = createFileRoute("/contact")({
  head: ({ matches }) => {
    const contact = contentFromMatches(matches).contact;
    return seo(contact.seoTitle, contact.seoDescription, "/contact", "/images/interior.jpg");
  },
  component: Contact,
});

function Contact() {
  const { contact, settings } = useCmsContent();
  const rows = [
    {
      icon: <Phone className="shrink-0 text-primary" size={22} />,
      label: "Call",
      value: settings.phone,
      href: telephoneHref(settings),
    },
    {
      icon: <Phone className="shrink-0 text-primary" size={22} />,
      label: "Call (Alt)",
      value: "+91-8688256311",
      href: "tel:+918688256311",
    },
    {
      icon: (
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#25d366]">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
      ),
      label: "WhatsApp",
      value: "Chat with us",
      href: whatsAppHref(settings),
    },
    {
      icon: <Mail className="shrink-0 text-primary" size={22} />,
      label: "Email",
      value: settings.email,
      href: `mailto:${settings.email}`,
    },
    {
      icon: <Instagram className="shrink-0 text-primary" size={22} />,
      label: "Instagram",
      value: `@${settings.instagram}`,
      href: settings.instagramUrl,
    },
    {
      icon: <Clock className="shrink-0 text-primary" size={22} />,
      label: "Hours",
      value: settings.hours,
    },
  ];
  return (
    <>
      <PageHero
        img={contact.heroImage}
        crumb="Contact"
        eyebrow="Contact us"
        title={contact.heroTitle}
        subtitle={contact.heroSubtitle}
      />
      <Section>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="min-w-0 space-y-3 sm:space-y-4">
            {rows.map(({ icon, label, value, href }) => {
              const inner = (
                <>
                  {icon}
                  <div className="min-w-0">
                    <p className="eyebrow">{label}</p>
                    <p className="mt-1 text-base [overflow-wrap:anywhere] sm:text-lg">{value}</p>
                  </div>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("https") ? "_blank" : undefined}
                  rel={href.startsWith("https") ? "noopener noreferrer" : undefined}
                  className="flex min-h-16 items-center gap-3 border border-border p-3 transition-colors hover:border-primary sm:min-h-20 sm:gap-4 sm:p-5"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={label}
                  className="flex min-h-16 items-center gap-3 border border-border p-3 sm:min-h-20 sm:gap-4 sm:p-5"
                >
                  {inner}
                </div>
              );
            })}
          </div>
          <div className="min-w-0">
            <h2 className="mb-4 text-[clamp(1.9rem,6vw,2.5rem)] sm:mb-6">{contact.formTitle}</h2>
            <EnquiryForm />
          </div>
        </div>
      </Section>
      <Section eyebrow="Find us" title="Visit our studio" className="pt-0">
        <iframe
          title="NIVABHA location"
          src={contact.mapEmbedUrl}
          loading="lazy"
          className="h-60 w-full border border-border grayscale sm:h-96"
        />
      </Section>
      <Section className="pt-0">
        <ReviewCta />
      </Section>
    </>
  );
}
