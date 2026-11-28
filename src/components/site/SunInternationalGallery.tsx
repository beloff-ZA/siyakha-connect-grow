import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { CaseStudy } from "@/content/caseStudies";

export default function SunInternationalGallery({ photos, clientName = "Sun International" }: { photos: NonNullable<CaseStudy["gallery"]>; clientName?: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const photo = selected === null ? undefined : photos[selected];
  const move = (direction: number) => {
    setSelected(current => current === null ? null : (current + direction + photos.length) % photos.length);
  };

  return (
    <Dialog open={photo !== undefined} onOpenChange={open => { if (!open) setSelected(null); }}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
        {photos.map((item, index) => (
          <figure key={item.src} className="min-w-0">
            <Button
              variant="ghost"
              aria-label={`View photograph ${index + 1}: ${item.caption}`}
              aria-haspopup="dialog"
              className="flex h-auto w-full overflow-hidden rounded-none border border-foreground/15 p-0 aspect-[4/3] bg-muted/40"
              onClick={event => { opener.current = event.currentTarget; setSelected(index); }}
            >
              <img src={item.src} alt={item.alt ?? item.caption} width={item.width} height={item.height}
                loading="lazy" decoding="async" style={item.lowRes ? { maxWidth: item.width, maxHeight: item.height } : item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                className={item.lowRes ? "m-auto object-contain" : item.thumbFit === "contain" ? "h-full w-full object-contain bg-muted" : "h-full w-full object-cover object-center"} />
            </Button>
            <figcaption className="pt-2 text-xs sm:text-sm leading-relaxed text-foreground/75">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      {photo && (
        <DialogContent
          className="w-[calc(100%-1.5rem)] max-w-4xl max-h-[95dvh] overflow-y-auto p-3 sm:p-5 gap-3"
          onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus(); }}
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          <DialogTitle className="pr-10 text-sm sm:text-base leading-snug tracking-normal">{photo.caption}</DialogTitle>
          <DialogDescription className="sr-only">{clientName} project photograph</DialogDescription>
          <img src={photo.src} alt={photo.alt ?? photo.caption} width={photo.width} height={photo.height}
            loading="lazy" decoding="async" style={photo.lowRes ? { maxWidth: photo.width * 2 } : undefined}
            className="block mx-auto w-full h-[65dvh] object-contain" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" aria-label="Previous photograph" title="Previous photograph" onClick={() => move(-1)}><ChevronLeft /></Button>
              <span aria-live="polite" className="text-xs text-muted-foreground tabular-nums">{(selected ?? 0) + 1} / {photos.length}</span>
              <Button variant="outline" size="icon" aria-label="Next photograph" title="Next photograph" onClick={() => move(1)}><ChevronRight /></Button>
            </div>
            <Button asChild variant="ghost" size="icon">
              <a href={photo.src} target="_blank" rel="noopener noreferrer" aria-label="Open original full-size photograph" title="Open original full-size photograph"><ExternalLink /></a>
            </Button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}