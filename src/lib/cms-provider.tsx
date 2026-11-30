import type { ReactNode } from "react";
import type { CmsContent } from "./cms-content";
import { CmsContentContext } from "./cms-context";

export function CmsContentProvider({
  content,
  children,
}: {
  content: CmsContent;
  children: ReactNode;
}) {
  return <CmsContentContext.Provider value={content}>{children}</CmsContentContext.Provider>;
}
