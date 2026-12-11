"use client";

import { useEffect } from "react";
import { startPageAnimations } from "./MotionProvider";

/**
 * Place once at the end of every page. Its effect fires only after the page's
 * own content has hydrated, so GSAP never edits DOM React still owns.
 */
export default function PageMotion() {
  useEffect(() => startPageAnimations(document.body), []);
  return null;
}
