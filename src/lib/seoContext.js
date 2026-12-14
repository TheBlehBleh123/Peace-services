import { createContext } from "react";

// Only provided at build time (src/entry-server.jsx): SEOHead reports its tags here so the
// prerender can write them into each page's HTML. In the browser there is no provider.
export const SeoContext = createContext(null);
