import { useEffect, useState } from "react";
import { Contrast, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "maach-makki-reading-preferences";
const TEXT_SIZES = [100, 112.5, 125] as const;

export function ReadingControls() {
  const [size, setSize] = useState(0);
  const [contrast, setContrast] = useState(false);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      if (stored && typeof stored === "object") {
        const preferences = stored as Record<string, unknown>;
        if (typeof preferences["size"] === "number" && Number.isInteger(preferences["size"]) && preferences["size"] >= 0 && preferences["size"] < TEXT_SIZES.length) {
          setSize(preferences["size"]);
        }
        setContrast(preferences["contrast"] === true);
      }
    } catch {
      // Reading controls still work when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.style.fontSize = `${TEXT_SIZES[size] ?? 100}%`;
    document.documentElement.classList.toggle("high-contrast", contrast);
  }, [size, contrast]);

  function update(nextSize: number, nextContrast: boolean) {
    setSize(nextSize);
    setContrast(nextContrast);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ size: nextSize, contrast: nextContrast }));
    } catch {
      // Keep the selection for this visit even if it cannot be saved.
    }
  }

  return (
    <div className="border-b border-border bg-secondary text-foreground">
      <div role="group" aria-label="Reading preferences" className="mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-2 px-4 py-2 sm:px-6">
        <span className="mr-1 text-sm font-semibold">Text size</span>
        <Button variant="outline" className="size-11 shrink-0 p-0" aria-label="Decrease text size" title="Decrease text size" disabled={size === 0} onClick={() => update(size - 1, contrast)}>
          <Minus aria-hidden="true" />
        </Button>
        <output aria-live="polite" aria-label="Current text size" className="min-w-14 text-center text-sm font-semibold">{TEXT_SIZES[size]}%</output>
        <Button variant="outline" className="size-11 shrink-0 p-0" aria-label="Increase text size" title="Increase text size" disabled={size === TEXT_SIZES.length - 1} onClick={() => update(size + 1, contrast)}>
          <Plus aria-hidden="true" />
        </Button>
        <Button variant={contrast ? "default" : "outline"} className="min-h-11 h-auto whitespace-normal" aria-pressed={contrast} onClick={() => update(size, !contrast)}>
          <Contrast aria-hidden="true" /> High contrast
        </Button>
      </div>
    </div>
  );
}