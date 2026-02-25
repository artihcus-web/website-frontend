import React, { createContext, useContext, useState, useEffect } from "react";
import { fetchSiteContent } from "../api/content";
import { getContentApiUrl } from "../api/content";

const SiteContentContext = createContext({ content: {}, getImage: () => "", loading: true });

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchSiteContent()
      .then((data) => {
        if (!cancelled) setContent(data || {});
      })
      .catch(() => {
        if (!cancelled) setContent({});
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const getImage = (key) => {
    const val = content[key];
    if (!val) return "";
    return getContentApiUrl(val);
  };

  return (
    <SiteContentContext.Provider value={{ content, getImage, loading }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
