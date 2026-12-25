"use client";

import Image from "next/image";
import { Film } from "lucide-react";
import { useState } from "react";
import { imagePath } from "@/lib/catalogue";
import { localArtwork } from "@/lib/programme-images";

export function Art({ path, alt, className = "", sizes = "(max-width: 650px) 45vw, 200px", priority = false, wide = false }: {
  path?: string | null; alt: string; className?: string; sizes?: string; priority?: boolean; wide?: boolean;
}) {
  const [broken, setBroken] = useState<string>();
  const url = path && (localArtwork.has(path.slice(1)) ? `/programme${path}` : imagePath(path, wide ? "w1280" : "w500"));
  return <div className={`art ${className}`}>
    {url && broken !== url ? <Image src={url} alt={alt} fill sizes={sizes} preload={priority} onError={() => setBroken(url)} />
      : <span className="art-fallback" aria-hidden="true"><Film size={30} strokeWidth={1.1}/></span>}
  </div>;
}
