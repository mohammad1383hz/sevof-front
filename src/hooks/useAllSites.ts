import { useCallback, useEffect, useState } from "react";
import { siteService } from "../services/api";
import type { Site } from "../types";

/** Every site of the user (the API returns 20 per page). sites = null until loaded. */
export const useAllSites = () => {
  const [sites, setSites] = useState<Site[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    const first = await siteService.list();
    const lastPage = first.data?.meta?.last_page ?? 1;
    const rest = await Promise.all(
      Array.from({ length: Math.max(0, lastPage - 1) }, (_, i) => siteService.list(i + 2)),
    );
    const pages = [first, ...rest];
    if (pages.some((page) => !page.success)) setFailed(true);
    else setSites(pages.flatMap((page) => page.data?.data ?? []));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { sites, failed, reload: load };
};
