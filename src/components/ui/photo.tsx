import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Photo frame. Until the real coach photos are shot, it shows a linen block
 * with a short caption describing the intended picture.
 */
export function Photo({
  src,
  alt,
  caption,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src?: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[12px] bg-stone", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0 flex items-end p-5">
          {caption ? <span className="text-sm text-body">{caption}</span> : null}
        </div>
      )}
    </div>
  );
}
