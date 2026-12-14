import { CircleAlert, Drumstick, Flame, Leaf } from "lucide-react";

import type { MenuItem, SpiceLevel } from "@/data/kitchen";

const SPICE_LABELS: Record<SpiceLevel, string> = {
  none: "None",
  mild: "Mild",
  medium: "Medium",
  hot: "Hot",
};

interface DishLabelsProps {
  item: MenuItem;
  compact?: boolean;
}

export function DishLabels({ item, compact = false }: DishLabelsProps) {
  const allergenLabel = item.allergens.length > 0 ? item.allergens.join(", ") : "None listed";
  const labelSpacing = compact ? "gap-1.5" : "gap-2";
  const labelStyle = compact ? "px-2 py-1 text-xs" : "px-2.5 py-1 text-xs sm:text-sm";

  return (
    <div
      className={`flex flex-wrap items-center ${labelSpacing}`}
      aria-label={`Dietary information for ${item.name}`}
    >
      <span
        className={`inline-flex items-center gap-1 rounded-full border font-semibold ${labelStyle} ${
          item.isVeg
            ? "border-veg/35 bg-secondary text-veg"
            : "border-nonveg/35 bg-chili-soft text-nonveg"
        }`}
      >
        {item.isVeg ? (
          <Leaf className="size-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <Drumstick className="size-3.5 shrink-0" aria-hidden="true" />
        )}
        {item.isVeg ? "Vegetarian" : "Non-vegetarian"}
      </span>
      <span
        className={`inline-flex items-center gap-1 rounded-full border border-mustard-border bg-mustard-soft font-semibold text-foreground ${labelStyle}`}
      >
        <Flame className="size-3.5 shrink-0" aria-hidden="true" />
        Spice: {SPICE_LABELS[item.spiceLevel]}
      </span>
      <span
        className={`inline-flex items-center gap-1 rounded-full border border-border bg-muted font-medium text-muted-foreground ${labelStyle}`}
      >
        <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
        Allergens: {allergenLabel}
      </span>
    </div>
  );
}
