/**
 * Messages in the black bar at the top of every page. The bar shows one at a time
 * and moves to the next every ROTATE_SECONDS (it pauses while the pointer is on it).
 */
export const ROTATE_SECONDS = 15;

/** Sale message with a live countdown. Set `ends` to your sale's end, or null to drop this message. */
export const SALE = { label: "Season sale: up to 17% off", ends: "2026-12-31T23:59:59" as string | null };

/** Plain announcements, shown after the sale message. Add or remove lines here. */
export const ANNOUNCEMENTS = ["Autumn 2026 Collection is here — handcrafted in 14 days"];
