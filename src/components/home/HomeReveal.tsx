"use client";

import { useRef, type ReactNode } from "react";
import { useReveal } from "./useReveal";

export default function HomeReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return <main ref={ref}>{children}</main>;
}
