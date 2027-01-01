import type { SeoIssueGroup } from "../../services/api";

/** How many of this kind are still unfixed and can be fixed by Sevof. */
export const remainingOf = (g: SeoIssueGroup) => Math.max(0, (g.could_fix ?? g.fixable) - (g.fix_statuses.applied ?? 0));
