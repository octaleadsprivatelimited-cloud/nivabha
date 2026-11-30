import { createHash } from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";

import { assertSameOrigin, getAdminSession, requireAdmin } from "./admin-auth.server";
import { defaultContent, type CmsContent } from "./cms-content";
import { parseCmsContent } from "./cms-compat";
import { cmsContentSchema, enquirySchema } from "./cms-schema";
import { getFirestore, isFirebaseConfigured } from "./firebase-admin.server";

const collection = "cms_content";

export const getAdminIdentity = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  return getAdminSession(getRequest());
});

async function readContent(kind: "published" | "draft"): Promise<CmsContent | null> {
  const snapshot = await getFirestore().collection(collection).doc(kind).get();
  return parseCmsContent(snapshot.data()?.["content"]);
}

export const getPublicContent = createServerFn({ method: "GET" }).handler(async () => {
  setResponseHeader("Cache-Control", "no-store");
  // The site remains readable until Firebase is connected. Admin writes never use this fallback.
  if (!isFirebaseConfigured()) return defaultContent;
  try {
    return (await readContent("published")) ?? defaultContent;
  } catch (error) {
    console.error("CMS read failed", error);
    return defaultContent;
  }
});

export const getAdminContent = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin(getRequest());
  setResponseHeader("Cache-Control", "private, no-store");
  const db = getFirestore();
  const [draftSnapshot, publishedSnapshot] = await Promise.all([
    db.collection(collection).doc("draft").get(),
    db.collection(collection).doc("published").get(),
  ]);
  const draft = parseCmsContent(draftSnapshot.data()?.["content"]);
  const published = parseCmsContent(publishedSnapshot.data()?.["content"]);
  return {
    draft: draft ?? published ?? defaultContent,
    published: published ?? defaultContent,
    hasDraft: Boolean(draft),
    publishedAt: publishedSnapshot.data()?.["publishedAt"]?.toDate?.()?.toISOString?.() ?? null,
    draftUpdatedAt: draftSnapshot.data()?.["updatedAt"]?.toDate?.()?.toISOString?.() ?? null,
  };
});

export const saveCmsDraft = createServerFn({ method: "POST" })
  .validator(z.object({ content: cmsContentSchema }))
  .handler(async ({ data }) => {
    const request = getRequest();
    await requireAdmin(request);
    assertSameOrigin(request);
    const ids = data.content.projects.map((project) => project.id);
    if (new Set(ids).size !== ids.length) throw new Error("Project IDs must be unique.");
    await getFirestore().collection(collection).doc("draft").set({
      content: data.content,
      updatedAt: FieldValue.serverTimestamp(),
    });
    setResponseHeader("Cache-Control", "private, no-store");
    return { ok: true as const };
  });

export const publishCmsDraft = createServerFn({ method: "POST" }).handler(async () => {
  const request = getRequest();
  await requireAdmin(request);
  assertSameOrigin(request);
  const db = getFirestore();
  const draft = await readContent("draft");
  if (!draft) throw new Error("Save a valid draft before publishing.");
  const previous = await readContent("published");
  const batch = db.batch();
  if (previous) {
    batch.set(db.collection("cms_revisions").doc(), {
      content: previous,
      archivedAt: FieldValue.serverTimestamp(),
    });
  }
  batch.set(db.collection(collection).doc("published"), {
    content: draft,
    publishedAt: FieldValue.serverTimestamp(),
  });
  await batch.commit();
  setResponseHeader("Cache-Control", "private, no-store");
  return { ok: true as const };
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator(enquirySchema)
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const, stored: false };
    if (!isFirebaseConfigured()) return { ok: true as const, stored: false };
    const request = getRequest();
    assertSameOrigin(request);
    const db = getFirestore();

    // A small per-IP limit controls automated form submissions without storing raw IP addresses.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const windowHour = Math.floor(Date.now() / 3_600_000);
    const id = createHash("sha256").update(`${windowHour}:${ip}`).digest("hex");
    const limitRef = db.collection("cms_enquiry_limits").doc(id);
    await db.runTransaction(async (transaction) => {
      const snapshot = await transaction.get(limitRef);
      const count = Number(snapshot.data()?.["count"] ?? 0);
      if (count >= 10) throw new Error("Too many enquiries. Please try again later.");
      transaction.set(limitRef, {
        count: count + 1,
        expiresAt: new Date((windowHour + 2) * 3_600_000),
      });
    });

    const { website: _website, ...details } = data;
    await db
      .collection("cms_enquiries")
      .add({ ...details, status: "new", createdAt: FieldValue.serverTimestamp() });
    return { ok: true as const, stored: true };
  });

export const getAdminEnquiries = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin(getRequest());
  setResponseHeader("Cache-Control", "private, no-store");
  const snapshot = await getFirestore()
    .collection("cms_enquiries")
    .orderBy("createdAt", "desc")
    .limit(100)
    .get();
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      name: String(data["name"] ?? ""),
      phone: String(data["phone"] ?? ""),
      email: String(data["email"] ?? ""),
      service: String(data["service"] ?? ""),
      location: String(data["location"] ?? ""),
      budget: String(data["budget"] ?? ""),
      time: String(data["time"] ?? ""),
      message: String(data["message"] ?? ""),
      status: data["status"] === "contacted" ? ("contacted" as const) : ("new" as const),
      createdAt: data["createdAt"]?.toDate?.()?.toISOString?.() ?? null,
    };
  });
});

export const setEnquiryStatus = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().min(1).max(150), status: z.enum(["new", "contacted"]) }))
  .handler(async ({ data }) => {
    const request = getRequest();
    await requireAdmin(request);
    assertSameOrigin(request);
    await getFirestore().collection("cms_enquiries").doc(data.id).update({ status: data.status });
    return { ok: true as const };
  });
