"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import Image from "next/image";

export function EventVisual({ imageUrl, title, type, className = "", priority = false }: { imageUrl?: string; title: string; type: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!imageUrl || failed) return <div aria-label={`${type} event image unavailable`} className={`event-visual grid place-items-center bg-navy text-cyan ${className}`}><div className="text-center"><CalendarDays className="mx-auto" size={28}/><p className="mt-3 text-xs font-semibold uppercase tracking-[.16em]">{type || "Campus event"}</p></div></div>;
  return <div className={`event-visual relative w-full ${className}`}><Image src={imageUrl} alt={title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" unoptimized priority={priority} onError={() => setFailed(true)}/></div>;
}