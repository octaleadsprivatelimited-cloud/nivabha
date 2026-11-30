import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Check,
  ExternalLink,
  ImagePlus,
  LoaderCircle,
  LogOut,
  Plus,
  Save,
  Send,
  Trash2,
} from "lucide-react";

import {
  getAdminContent,
  getAdminEnquiries,
  getAdminIdentity,
  publishCmsDraft,
  saveCmsDraft,
  setEnquiryStatus,
} from "@/lib/cms-api";
import {
  serviceSlugs,
  type CmsContent,
  type CmsFeature,
  type CmsProject,
  type CmsService,
  type CmsSlide,
  type ServiceSlug,
} from "@/lib/cms-content";

export const Route = createFileRoute("/admin/")({
  beforeLoad: async () => {
    if (!(await getAdminIdentity())) throw redirect({ href: "/admin/login" });
  },
  component: AdminPage,
});

type Tab =
  | "overview"
  | "settings"
  | "home"
  | "about"
  | "services"
  | "projects"
  | "gallery"
  | "contact"
  | "enquiries";
type Enquiry = Awaited<ReturnType<typeof getAdminEnquiries>>[number];
const tabs: { key: Tab; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "settings", label: "Site settings" },
  { key: "home", label: "Home page" },
  { key: "about", label: "About page" },
  { key: "services", label: "Services" },
  { key: "projects", label: "Projects" },
  { key: "gallery", label: "Gallery page" },
  { key: "contact", label: "Contact page" },
  { key: "enquiries", label: "Enquiries" },
];
const fieldClass =
  "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary";
const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50";

function Field({
  label,
  value,
  onChange,
  multiline = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  hint?: string;
}) {
  return (
    <label className="block text-sm text-muted-foreground">
      <span className="font-medium text-foreground">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          className={fieldClass}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={fieldClass}
        />
      )}
      {hint && <span className="mt-1 block text-xs">{hint}</span>}
    </label>
  );
}

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  async function upload(file: File) {
    setUploading(true);
    setError("");
    try {
      const body = new FormData();
      body.append("image", file);
      const response = await fetch("/api/cms/upload", {
        method: "POST",
        body,
        credentials: "same-origin",
      });
      if (!response.ok) throw new Error(await response.text());
      const result = (await response.json()) as { url: string };
      onChange(result.url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }
  return (
    <div className="space-y-2">
      <Field
        label={label}
        value={value}
        onChange={onChange}
        hint="Paste an image URL or upload a JPEG, PNG, WebP, or AVIF (up to 4 MB)."
      />
      <div className="flex flex-wrap items-center gap-3">
        {value && (
          <img
            src={value}
            alt="Selected media"
            className="h-20 w-28 rounded-lg border border-border object-cover"
          />
        )}
        <label className={`${buttonClass} cursor-pointer`}>
          {uploading ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <ImagePlus size={16} />
          )}
          {uploading ? "Uploading…" : "Upload image"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="sr-only"
            disabled={uploading}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void upload(file);
              event.target.value = "";
            }}
          />
        </label>
      </div>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-card p-5 sm:p-7">
      <div className="mb-6">
        <h2 className="font-display text-3xl text-foreground">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function FeatureEditor({
  items,
  onChange,
}: {
  items: CmsFeature[];
  onChange: (items: CmsFeature[]) => void;
}) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-[1fr_1fr_auto]"
        >
          <Field
            label="Title"
            value={item.title}
            onChange={(value) =>
              onChange(items.map((row, n) => (n === index ? { ...row, title: value } : row)))
            }
          />
          <Field
            label="Description"
            value={item.description}
            onChange={(value) =>
              onChange(items.map((row, n) => (n === index ? { ...row, description: value } : row)))
            }
          />
          <button
            type="button"
            title="Remove"
            aria-label="Remove item"
            onClick={() => onChange(items.filter((_, n) => n !== index))}
            className={`${buttonClass} self-end`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        className={buttonClass}
        onClick={() =>
          onChange([...items, { title: "New item", description: "Describe this item." }])
        }
      >
        <Plus size={16} /> Add item
      </button>
    </div>
  );
}

function AdminPage() {
  const [tab, setTab] = useState<Tab>("overview");
  const [draft, setDraft] = useState<CmsContent | null>(null);
  const [published, setPublished] = useState<CmsContent | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>("home-theater");
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [notice, setNotice] = useState("");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([getAdminContent(), getAdminEnquiries()])
      .then(([content, list]) => {
        if (!alive) return;
        setDraft(content.draft);
        setPublished(content.published);
        setPublishedAt(content.publishedAt);
        setEnquiries(list);
      })
      .catch((error: unknown) => {
        if (!alive) return;
        const message = error instanceof Error ? error.message : String(error);
        if (/unauthorized|401/i.test(message)) window.location.replace("/admin/login");
        else setLoadError(message || "Could not load the CMS.");
      });
    return () => {
      alive = false;
    };
  }, []);

  function change(mutator: (content: CmsContent) => void) {
    setDraft((current) => {
      if (!current) return current;
      const next = structuredClone(current);
      mutator(next);
      return next;
    });
    setDirty(true);
    setNotice("");
  }

  async function save(publish = false) {
    if (!draft) return;
    setBusy(true);
    setNotice("");
    try {
      await saveCmsDraft({ data: { content: draft } });
      setDirty(false);
      if (publish) {
        await publishCmsDraft();
        setPublished(structuredClone(draft));
        setPublishedAt(new Date().toISOString());
        setNotice("Changes are live on the website.");
      } else {
        setNotice("Draft saved. Publish when you are ready for visitors to see it.");
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not save changes.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    try {
      const csrfResponse = await fetch("/api/auth/csrf", { credentials: "same-origin" });
      if (!csrfResponse.ok) throw new Error("Could not prepare sign out.");
      const { token } = (await csrfResponse.json()) as { token: string };
      const logoutResponse = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { "X-CSRF-Token": token },
      });
      if (!logoutResponse.ok) throw new Error("Sign out failed. Please try again.");
      window.location.assign("/admin/login");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Sign out failed.");
      setBusy(false);
    }
  }

  async function updateEnquiry(id: string, status: "new" | "contacted") {
    try {
      await setEnquiryStatus({ data: { id, status } });
      setEnquiries((list) => list.map((item) => (item.id === id ? { ...item, status } : item)));
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Could not update enquiry.");
    }
  }

  if (loadError)
    return (
      <div className="mx-auto max-w-2xl px-5 py-28">
        <h1 className="font-display text-4xl">Admin unavailable</h1>
        <p className="mt-4 text-muted-foreground">{loadError}</p>
        <a href="/admin/login" className={`${buttonClass} mt-6`}>
          Return to sign in
        </a>
      </div>
    );
  if (!draft)
    return (
      <div className="flex min-h-screen items-center justify-center gap-3 text-muted-foreground">
        <LoaderCircle className="animate-spin" /> Loading admin panel…
      </div>
    );

  const service = draft.services[serviceSlug];
  const setService = (mutator: (service: CmsService) => void) =>
    change((content) => mutator(content.services[serviceSlug]));

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="border-b border-border bg-card px-5 py-5 lg:min-h-screen lg:border-b-0 lg:border-r lg:px-4 lg:py-8">
        <div className="flex items-center justify-between lg:block">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              NIVABHA
            </p>
            <h1 className="mt-1 font-display text-3xl">Content studio</h1>
          </div>
          <button
            onClick={() => void logout()}
            aria-label="Sign out"
            className={`${buttonClass} lg:hidden`}
          >
            <LogOut size={16} />
          </button>
        </div>
        <nav
          aria-label="Admin sections"
          className="mt-5 flex gap-1 overflow-x-auto pb-2 lg:mt-9 lg:flex-col"
        >
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`shrink-0 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${tab === key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-background hover:text-foreground"}`}
            >
              {label}
              {key === "enquiries" && enquiries.some((item) => item.status === "new") ? " •" : ""}
            </button>
          ))}
        </nav>
        <button
          onClick={() => void logout()}
          className={`${buttonClass} mt-8 hidden w-full lg:inline-flex`}
        >
          <LogOut size={16} /> Sign out
        </button>
      </aside>
      <main className="min-w-0 px-4 py-7 sm:px-7 lg:px-10 lg:py-10">
        <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary">Website CMS</p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl">
              {tabs.find((item) => item.key === tab)?.label}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {publishedAt
                ? `Last published ${new Date(publishedAt).toLocaleString()}`
                : "Showing the site's starter content"}
              {dirty ? " · Unsaved changes" : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/" target="_blank" rel="noreferrer" className={buttonClass}>
              <ExternalLink size={16} /> View site
            </a>
            <button disabled={busy || !dirty} onClick={() => void save()} className={buttonClass}>
              {busy ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />} Save
              draft
            </button>
            <button
              disabled={busy}
              onClick={() => void save(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
            >
              <Send size={16} /> Publish
            </button>
          </div>
        </div>
        {notice && (
          <p
            role="status"
            className="mb-5 rounded-lg border border-border bg-card px-4 py-3 text-sm"
          >
            {notice}
          </p>
        )}
        <div className="mx-auto max-w-5xl space-y-6">
          {tab === "overview" && (
            <div className="grid gap-5 sm:grid-cols-3">
              <Panel title="Pages" description="Home, About, Gallery, Contact and 6 service pages">
                <p className="text-3xl text-primary">10</p>
              </Panel>
              <Panel title="Projects" description="Edit photos and featured work">
                <p className="text-3xl text-primary">{draft.projects.length}</p>
              </Panel>
              <Panel title="New enquiries" description="Requests awaiting follow-up">
                <p className="text-3xl text-primary">
                  {enquiries.filter((item) => item.status === "new").length}
                </p>
              </Panel>
              <div className="sm:col-span-3">
                <Panel
                  title="Draft and publishing"
                  description="Make edits in any section, save a draft, then publish all changes together. Uploaded images can be reused by pasting their URL. The public site keeps showing the last published version until you publish."
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-border p-4">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Draft
                      </p>
                      <p className="mt-2 text-lg">
                        {dirty ? "Unsaved edits" : "Saved locally in this editor"}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border p-4">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Live site
                      </p>
                      <p className="mt-2 text-lg">
                        {published ? "Published content ready" : "Starter content"}
                      </p>
                    </div>
                  </div>
                </Panel>
              </div>
            </div>
          )}
          {tab === "settings" && (
            <Panel
              title="Brand and contact details"
              description="These values appear in the site header, footer, contact links and WhatsApp call to action."
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Site name"
                  value={draft.settings.siteName}
                  onChange={(value) =>
                    change((c) => {
                      c.settings.siteName = value;
                    })
                  }
                />
                <Field
                  label="Tagline"
                  value={draft.settings.tagline}
                  onChange={(value) =>
                    change((c) => {
                      c.settings.tagline = value;
                    })
                  }
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Footer description"
                    value={draft.settings.footerDescription}
                    multiline
                    onChange={(value) =>
                      change((c) => {
                        c.settings.footerDescription = value;
                      })
                    }
                  />
                </div>
                {(
                  [
                    "phone",
                    "email",
                    "instagram",
                    "instagramUrl",
                    "googleReviewUrl",
                    "hours",
                    "whatsappMessage",
                  ] as const
                ).map((key) => (
                  <Field
                    key={key}
                    label={key.replace(/([A-Z])/g, " $1")}
                    value={draft.settings[key]}
                    onChange={(value) =>
                      change((c) => {
                        c.settings[key] = value;
                      })
                    }
                  />
                ))}
              </div>
            </Panel>
          )}
          {tab === "home" && (
            <>
              <Panel title="Home page text">
                <div className="grid gap-5">
                  <Field
                    label="SEO title"
                    value={draft.home.seoTitle}
                    onChange={(value) =>
                      change((c) => {
                        c.home.seoTitle = value;
                      })
                    }
                  />
                  <Field
                    label="SEO description"
                    value={draft.home.seoDescription}
                    multiline
                    onChange={(value) =>
                      change((c) => {
                        c.home.seoDescription = value;
                      })
                    }
                  />
                  <Field
                    label="Introduction heading"
                    value={draft.home.introTitle}
                    onChange={(value) =>
                      change((c) => {
                        c.home.introTitle = value;
                      })
                    }
                  />
                  <Field
                    label="Introduction"
                    value={draft.home.intro}
                    multiline
                    onChange={(value) =>
                      change((c) => {
                        c.home.intro = value;
                      })
                    }
                  />
                </div>
              </Panel>
              <Panel
                title="Section headings"
                description="Edit the headings visitors see between the home page sections."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  {(["featured", "services", "why", "beforeAfter", "testimonials"] as const).map(
                    (key) => (
                      <Field
                        key={key}
                        label={key.replace(/([A-Z])/g, " $1")}
                        value={draft.home.sectionTitles[key]}
                        onChange={(value) =>
                          change((c) => {
                            c.home.sectionTitles[key] = value;
                          })
                        }
                      />
                    ),
                  )}
                </div>
              </Panel>
              <Panel
                title="Hero slides"
                description="The first slide appears first on the home page."
              >
                <div className="space-y-5">
                  {draft.home.slides.map((slide: CmsSlide, index) => (
                    <div key={index} className="rounded-lg border border-border p-4">
                      <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-lg">Slide {index + 1}</h3>
                        <button
                          aria-label="Remove slide"
                          disabled={draft.home.slides.length === 1}
                          onClick={() =>
                            change((c) => {
                              c.home.slides.splice(index, 1);
                            })
                          }
                          className={buttonClass}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="grid gap-4">
                        <ImageField
                          label="Image"
                          value={slide.image}
                          onChange={(value) =>
                            change((c) => {
                              c.home.slides[index]!.image = value;
                            })
                          }
                        />
                        <Field
                          label="Heading"
                          value={slide.title}
                          onChange={(value) =>
                            change((c) => {
                              c.home.slides[index]!.title = value;
                            })
                          }
                        />
                        <Field
                          label="Subtitle"
                          value={slide.subtitle}
                          onChange={(value) =>
                            change((c) => {
                              c.home.slides[index]!.subtitle = value;
                            })
                          }
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    className={buttonClass}
                    onClick={() =>
                      change((c) => {
                        c.home.slides.push({
                          image: c.home.slides[0]!.image,
                          title: "New slide",
                          subtitle: "Add a subtitle",
                        });
                      })
                    }
                  >
                    <Plus size={16} /> Add slide
                  </button>
                </div>
              </Panel>
              <Panel title="Why Nivabha">
                <FeatureEditor
                  items={draft.home.highlights}
                  onChange={(items) =>
                    change((c) => {
                      c.home.highlights = items;
                    })
                  }
                />
              </Panel>
              <Panel
                title="Before and after"
                description="Use separate images to show the transformation."
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <ImageField
                    label="Before image"
                    value={draft.home.beforeAfter.beforeImage}
                    onChange={(value) =>
                      change((c) => {
                        c.home.beforeAfter.beforeImage = value;
                      })
                    }
                  />
                  <ImageField
                    label="After image"
                    value={draft.home.beforeAfter.afterImage}
                    onChange={(value) =>
                      change((c) => {
                        c.home.beforeAfter.afterImage = value;
                      })
                    }
                  />
                </div>
              </Panel>
              <Panel
                title="Testimonials"
                description="Only publish quotes you have permission to use."
              >
                <div className="space-y-4">
                  {draft.home.testimonials.map((item, index) => (
                    <div
                      key={index}
                      className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-[1fr_2fr_auto]"
                    >
                      <Field
                        label="Client name"
                        value={item.name}
                        onChange={(value) =>
                          change((c) => {
                            c.home.testimonials[index]!.name = value;
                          })
                        }
                      />
                      <Field
                        label="Quote"
                        value={item.quote}
                        multiline
                        onChange={(value) =>
                          change((c) => {
                            c.home.testimonials[index]!.quote = value;
                          })
                        }
                      />
                      <button
                        className={`${buttonClass} self-end`}
                        aria-label="Remove testimonial"
                        onClick={() =>
                          change((c) => {
                            c.home.testimonials.splice(index, 1);
                          })
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <button
                    className={buttonClass}
                    onClick={() =>
                      change((c) => {
                        c.home.testimonials.push({
                          name: "Client name",
                          quote: "Add a genuine quote.",
                        });
                      })
                    }
                  >
                    <Plus size={16} /> Add testimonial
                  </button>
                </div>
              </Panel>
            </>
          )}
          {tab === "about" && (
            <>
              <Panel title="About page">
                <div className="grid gap-5">
                  <Field
                    label="SEO title"
                    value={draft.about.seoTitle}
                    onChange={(value) =>
                      change((c) => {
                        c.about.seoTitle = value;
                      })
                    }
                  />
                  <Field
                    label="SEO description"
                    value={draft.about.seoDescription}
                    onChange={(value) =>
                      change((c) => {
                        c.about.seoDescription = value;
                      })
                    }
                  />
                  <ImageField
                    label="Hero image"
                    value={draft.about.heroImage}
                    onChange={(value) =>
                      change((c) => {
                        c.about.heroImage = value;
                      })
                    }
                  />
                  {(
                    [
                      "heroTitle",
                      "heroSubtitle",
                      "introTitle",
                      "intro",
                      "vision",
                      "mission",
                      "philosophy",
                    ] as const
                  ).map((key) => (
                    <Field
                      key={key}
                      label={key.replace(/([A-Z])/g, " $1")}
                      value={draft.about[key]}
                      multiline={["intro", "vision", "mission", "philosophy"].includes(key)}
                      onChange={(value) =>
                        change((c) => {
                          c.about[key] = value;
                        })
                      }
                    />
                  ))}
                </div>
              </Panel>
              <Panel title="Our expertise">
                <FeatureEditor
                  items={draft.about.expertise}
                  onChange={(items) =>
                    change((c) => {
                      c.about.expertise = items;
                    })
                  }
                />
              </Panel>
              <Panel
                title="How we work"
                description="Steps appear in this order on the About page."
              >
                <div className="space-y-4">
                  {draft.about.process.map((step, index) => (
                    <div key={index} className="flex items-end gap-3">
                      <div className="min-w-0 flex-1">
                        <Field
                          label={`Step ${index + 1}`}
                          value={step}
                          onChange={(value) =>
                            change((c) => {
                              c.about.process[index] = value;
                            })
                          }
                        />
                      </div>
                      <button
                        className={buttonClass}
                        aria-label={`Remove step ${index + 1}`}
                        onClick={() =>
                          change((c) => {
                            c.about.process.splice(index, 1);
                          })
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <button
                    className={buttonClass}
                    onClick={() =>
                      change((c) => {
                        c.about.process.push("New step");
                      })
                    }
                  >
                    <Plus size={16} /> Add step
                  </button>
                </div>
              </Panel>
            </>
          )}
          {tab === "services" && (
            <>
              <Panel title="Choose a service">
                <select
                  className={fieldClass}
                  value={serviceSlug}
                  onChange={(event) => setServiceSlug(event.target.value as ServiceSlug)}
                >
                  {serviceSlugs.map((slug) => (
                    <option key={slug} value={slug}>
                      {draft.services[slug].title}
                    </option>
                  ))}
                </select>
              </Panel>
              <Panel title={service.title}>
                <div className="grid gap-5">
                  <Field
                    label="Service name"
                    value={service.title}
                    onChange={(value) =>
                      setService((s) => {
                        s.title = value;
                      })
                    }
                  />
                  <Field
                    label="Card summary"
                    value={service.blurb}
                    multiline
                    onChange={(value) =>
                      setService((s) => {
                        s.blurb = value;
                      })
                    }
                  />
                  <ImageField
                    label="Service image"
                    value={service.image}
                    onChange={(value) =>
                      setService((s) => {
                        s.image = value;
                      })
                    }
                  />
                  {(
                    [
                      "heroTitle",
                      "heroSubtitle",
                      "introTitle",
                      "intro",
                      "seoTitle",
                      "seoDescription",
                    ] as const
                  ).map((key) => (
                    <Field
                      key={key}
                      label={key.replace(/([A-Z])/g, " $1")}
                      value={service[key]}
                      multiline={key === "intro" || key === "seoDescription"}
                      onChange={(value) =>
                        setService((s) => {
                          s[key] = value;
                        })
                      }
                    />
                  ))}
                </div>
              </Panel>
              <Panel title="Service features">
                <FeatureEditor
                  items={service.features}
                  onChange={(items) =>
                    setService((s) => {
                      s.features = items;
                    })
                  }
                />
              </Panel>
              <Panel title="Service gallery">
                <div className="space-y-4">
                  {service.gallery.map((item, index) => (
                    <div key={index} className="rounded-lg border border-border p-4">
                      <div className="mb-4 flex justify-end">
                        <button
                          className={buttonClass}
                          aria-label="Remove image"
                          onClick={() =>
                            setService((s) => {
                              s.gallery.splice(index, 1);
                            })
                          }
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <ImageField
                        label="Image"
                        value={item.image}
                        onChange={(value) =>
                          setService((s) => {
                            s.gallery[index]!.image = value;
                          })
                        }
                      />
                      <Field
                        label="Alt text"
                        value={item.alt}
                        onChange={(value) =>
                          setService((s) => {
                            s.gallery[index]!.alt = value;
                          })
                        }
                      />
                    </div>
                  ))}
                  <button
                    className={buttonClass}
                    onClick={() =>
                      setService((s) => {
                        s.gallery.push({ image: s.image, alt: s.title });
                      })
                    }
                  >
                    <Plus size={16} /> Add image
                  </button>
                </div>
              </Panel>
            </>
          )}
          {tab === "projects" && (
            <Panel
              title="Projects"
              description="Projects appear in the gallery. Mark a project as featured to show it on the home page."
            >
              <div className="space-y-5">
                {draft.projects.map((project: CmsProject, index) => (
                  <div key={project.id} className="rounded-lg border border-border p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-display text-2xl">
                        {project.title || `Project ${index + 1}`}
                      </h3>
                      <button
                        className={buttonClass}
                        aria-label="Remove project"
                        onClick={() =>
                          change((c) => {
                            c.projects.splice(index, 1);
                          })
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Project ID"
                        value={project.id}
                        hint="Lowercase letters, numbers and hyphens. Must be unique."
                        onChange={(value) =>
                          change((c) => {
                            c.projects[index]!.id = value;
                          })
                        }
                      />
                      <Field
                        label="Title"
                        value={project.title}
                        onChange={(value) =>
                          change((c) => {
                            c.projects[index]!.title = value;
                          })
                        }
                      />
                      <Field
                        label="Category"
                        value={project.category}
                        onChange={(value) =>
                          change((c) => {
                            c.projects[index]!.category = value;
                          })
                        }
                      />
                      <Field
                        label="Sort order"
                        value={String(project.sortOrder)}
                        onChange={(value) =>
                          change((c) => {
                            c.projects[index]!.sortOrder = Number(value) || 0;
                          })
                        }
                      />
                      <div className="sm:col-span-2">
                        <ImageField
                          label="Project image"
                          value={project.image}
                          onChange={(value) =>
                            change((c) => {
                              c.projects[index]!.image = value;
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <Field
                          label="Description"
                          value={project.description}
                          multiline
                          onChange={(value) =>
                            change((c) => {
                              c.projects[index]!.description = value;
                            })
                          }
                        />
                      </div>
                      <label className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={project.featured}
                          onChange={(event) =>
                            change((c) => {
                              c.projects[index]!.featured = event.target.checked;
                            })
                          }
                        />{" "}
                        Feature on home page
                      </label>
                    </div>
                  </div>
                ))}
                <button
                  className={buttonClass}
                  onClick={() =>
                    change((c) => {
                      c.projects.push({
                        id: `project-${Date.now()}`,
                        title: "New project",
                        category: "Home Theaters",
                        image: c.home.slides[0]!.image,
                        description: "",
                        featured: false,
                        sortOrder: c.projects.length,
                      });
                    })
                  }
                >
                  <Plus size={16} /> Add project
                </button>
              </div>
            </Panel>
          )}
          {tab === "gallery" && (
            <Panel title="Gallery page">
              <div className="grid gap-5">
                {(
                  [
                    "seoTitle",
                    "seoDescription",
                    "heroTitle",
                    "heroSubtitle",
                    "videoDescription",
                  ] as const
                ).map((key) => (
                  <Field
                    key={key}
                    label={key.replace(/([A-Z])/g, " $1")}
                    value={draft.gallery[key]}
                    onChange={(value) =>
                      change((c) => {
                        c.gallery[key] = value;
                      })
                    }
                  />
                ))}
              </div>
            </Panel>
          )}
          {tab === "contact" && (
            <Panel title="Contact page">
              <div className="grid gap-5">
                <ImageField
                  label="Hero image"
                  value={draft.contact.heroImage}
                  onChange={(value) =>
                    change((c) => {
                      c.contact.heroImage = value;
                    })
                  }
                />
                {(
                  [
                    "seoTitle",
                    "seoDescription",
                    "heroTitle",
                    "heroSubtitle",
                    "mapEmbedUrl",
                    "formTitle",
                  ] as const
                ).map((key) => (
                  <Field
                    key={key}
                    label={key.replace(/([A-Z])/g, " $1")}
                    value={draft.contact[key]}
                    onChange={(value) =>
                      change((c) => {
                        c.contact[key] = value;
                      })
                    }
                  />
                ))}
              </div>
            </Panel>
          )}
          {tab === "enquiries" && (
            <Panel
              title="Recent enquiries"
              description="The latest 100 requests submitted through the website appear here."
            >
              <div className="space-y-4">
                {enquiries.length === 0 && (
                  <p className="text-sm text-muted-foreground">No enquiries yet.</p>
                )}
                {enquiries.map((item) => (
                  <article key={item.id} className="rounded-lg border border-border p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">{item.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {item.createdAt ? new Date(item.createdAt).toLocaleString() : "Recent"} ·{" "}
                          {item.service}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          void updateEnquiry(item.id, item.status === "new" ? "contacted" : "new")
                        }
                        className={buttonClass}
                      >
                        {item.status === "new" ? <Check size={15} /> : null}
                        {item.status === "new" ? "Mark contacted" : "Mark as new"}
                      </button>
                    </div>
                    <div className="mt-3 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
                      <a href={`tel:${item.phone}`} className="hover:text-primary">
                        {item.phone}
                      </a>
                      <a href={`mailto:${item.email}`} className="hover:text-primary">
                        {item.email}
                      </a>
                      <p>Location: {item.location}</p>
                      {item.budget && <p>Budget: {item.budget}</p>}
                      {item.time && <p>Preferred time: {item.time}</p>}
                    </div>
                    {item.message && (
                      <p className="mt-3 whitespace-pre-wrap rounded-lg bg-background p-3 text-sm">
                        {item.message}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </Panel>
          )}
        </div>
      </main>
    </div>
  );
}
