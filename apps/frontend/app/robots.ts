import type { MetadataRoute } from "next";

/** Тимчасово закрито від індексації пошуковиками */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
