import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Indexação bloqueada até a aprovação e publicação oficial (ALLOW_INDEXING=true). */
export default function robots(): MetadataRoute.Robots {
  return siteConfig.allowIndexing
    ? { rules: { userAgent: "*", allow: "/" } }
    : { rules: { userAgent: "*", disallow: "/" } };
}
