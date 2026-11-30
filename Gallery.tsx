import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { content } from "../content";
import { Reveal, SectionHeader, ease } from "./ui";

const STORAGE_KEY = "sfml-photos";
const isEditMode = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("edit");

/** Downscale an uploaded photo so it stays light and fast. */
function resize(file: File, max = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

// Layout per slot: [grid classes, aspect ratio]
const LAYOUT: [string, string][] = [
  ["col-span-2 md:col-span-7 md:row-span-2", "aspect-[4/5]"],
  ["col-span-1 md:col-span-5 md:mt-16", "aspect-[3/4]"],
  ["col-span-1 md:col-span-5", "aspect-[3/4] md:aspect-[5/4]"],
  ["col-span-1 md:col-span-6 md:-mt-4", "aspect-[4/5] md:aspect-[4/3]"],
  ["col-span-1 md:col-span-6 md:mt-10", "aspect-[4/5] md:aspect-[4/3]"],
];

export function Gallery() {
  const { eyebrow, title, intro, photos } = content.gallery;
  const [edit] = useState(isEditMode);
  const [uploads, setUploads] = useState<Record<number, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });
  const [active, setActive] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const slotRef = useRef<number>(0);

  const srcFor = (i: number) => uploads[i] || photos[i].src;

  const save = (next: Record<number, string>) => {
    setUploads(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      alert("That photo is a bit too large to save in the browser. Try a smaller one, or add it to /public/photos.");
    }
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const data = await resize(file);
    save({ ...uploads, [slotRef.current]: data });
  };

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="moments" className="relative bg-paper px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeader eyebrow={eyebrow} title={title} sub={intro} />

      {edit && (
        <p className="mx-auto mt-8 max-w-md rounded-full border border-rose/30 bg-blush/30 px-5 py-2.5 text-center font-sans text-xs text-wine">
          Edit mode: tap a frame to add a photo. Uploads are saved only in this browser.
        </p>
      )}

      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />

      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-12 md:gap-6">
        {photos.map((p, i) => {
          const [span, aspect] = LAYOUT[i % LAYOUT.length];
          const src = srcFor(i);
          return (
            <Reveal key={i} delay={(i % 3) * 0.1} className={span}>
              <figure className="group">
                <div
                  className={`relative ${aspect} overflow-hidden rounded-[1.1rem] bg-sand ring-1 ring-ink/[0.06]`}
                >
                  {src ? (
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="block h-full w-full focus-visible:outline-none"
                      aria-label={`View photo: ${p.alt}`}
                    >
                      <img
                        src={src}
                        alt={p.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wine/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (!edit) return;
                        slotRef.current = i;
                        fileRef.current?.click();
                      }}
                      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,#f4e3de_0%,#efe6dc_55%,#e9ddd2_100%)] p-4 text-center ${
                        edit ? "cursor-pointer" : "cursor-default"
                      }`}
                      aria-label={edit ? "Add a photo" : "Photo coming soon"}
                      tabIndex={edit ? 0 : -1}
                    >
                      <span className="absolute inset-3 rounded-[0.8rem] border border-dashed border-rose/25" />
                      {edit && <ImagePlus className="h-5 w-5 text-rose" strokeWidth={1.25} />}
                      <span className="font-serif text-base italic text-rose/80 sm:text-lg">
                        {edit ? "add a photo" : "a moment, soon"}
                      </span>
                    </button>
                  )}

                  {edit && src && uploads[i] && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...uploads };
                        delete next[i];
                        save(next);
                      }}
                      className="absolute right-2 top-2 rounded-full bg-paper/90 p-2 text-wine shadow"
                      aria-label="Remove photo"
                    >
                      <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
                {p.caption && (
                  <figcaption className="mt-3 flex items-baseline gap-2 px-1 font-serif text-[0.98rem] italic text-muted sm:text-lg">
                    <span className="font-sans text-[0.6rem] not-italic tracking-[0.2em] text-rose">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {p.caption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          );
        })}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && srcFor(active) && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute right-5 top-5 rounded-full border border-paper/20 p-2.5 text-paper/80 transition hover:text-paper"
              aria-label="Close"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
            <motion.figure
              initial={{ scale: 0.96, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.6, ease }}
              className="max-h-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={srcFor(active)}
                alt={photos[active].alt}
                className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl"
              />
              {photos[active].caption && (
                <figcaption className="mt-4 text-center font-serif text-lg italic text-paper/85">
                  {photos[active].caption}
                </figcaption>
              )}
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
