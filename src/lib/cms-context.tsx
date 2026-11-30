import { createContext, useContext } from "react";
import { defaultContent, type CmsContent } from "./cms-content";

export const CmsContentContext = createContext<CmsContent>(defaultContent);

export function useCmsContent() {
  return useContext(CmsContentContext);
}
