import type React from "react";
import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";
import { useT } from "@/lib/i18n";

export const FALLBACK_IMAGE = "/images/fallback-car.jpg";

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "onError"> {
  /** Candidate photos, tried in order; the bundled fallback photo is always last. */
  srcs: string[];
  alt: string;
  ref?: React.Ref<HTMLImageElement>;
}

/** <img> that walks through backup photos on load errors so nothing ever shows broken. */
export function SmartImage({ srcs, alt, loading = "lazy", ...rest }: SmartImageProps) {
  const list = [...new Set([...srcs.filter(Boolean), FALLBACK_IMAGE])];
  return <ImageCandidates key={list.join("|")} list={list} alt={alt} loading={loading} {...rest} />;
}

function ImageCandidates({ list, alt, ref: forwardedRef, ...rest }: Omit<SmartImageProps, "srcs"> & { list: string[] }) {
  const [index, setIndex] = useState(0);
  const imageRef = useRef<HTMLImageElement>(null);
  const { t } = useT();
  useEffect(() => {
    // SSR images can fail before React attaches onError during hydration.
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setIndex((i) => i === index ? i + 1 : i);
  }, [index]);
  if (index >= list.length) {
    return <span role="img" aria-label={`${alt} — ${t("Foto mövcud deyil")}`} className={rest.className}>
      <span className="grid h-full w-full place-content-center gap-2 bg-muted text-center text-sm text-muted-foreground"><ImageOff className="mx-auto h-6 w-6" />{t("Foto mövcud deyil")}</span>
    </span>;
  }

  return (
    <img
      {...rest}
      ref={(image) => {
        imageRef.current = image;
        if (typeof forwardedRef === "function") forwardedRef(image);
        else if (forwardedRef) forwardedRef.current = image;
      }}
      src={list[Math.min(index, list.length - 1)]}
      alt={alt}
      decoding="async"
      onError={() => setIndex((i) => i + 1)}
    />
  );
}
