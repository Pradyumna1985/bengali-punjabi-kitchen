import { describe, expect, it } from "vitest";

import { MENU_ITEMS } from "@/data/kitchen";

function getMenuItem(itemId: string) {
  const item = MENU_ITEMS.find((menuItem) => menuItem.id === itemId);
  if (!item) throw new Error(`Missing menu item: ${itemId}`);
  return item;
}

describe("menu dietary labels", () => {
  it("labels Shorshe Ilish as non-vegetarian, hot, and containing fish and mustard", () => {
    expect(getMenuItem("shorshe-ilish")).toMatchObject({
      isVeg: false,
      spiceLevel: "hot",
      allergens: ["Fish", "Mustard"],
    });
  });

  it("labels Paneer Tikka Butter Masala with its milk and tree-nut allergens", () => {
    expect(getMenuItem("paneer-masala")).toMatchObject({
      isVeg: true,
      spiceLevel: "medium",
      allergens: ["Milk", "Tree nuts"],
    });
  });

  it("labels Mishti Doi as having no spice heat and containing milk", () => {
    expect(getMenuItem("mishti-doi")).toMatchObject({
      isVeg: true,
      spiceLevel: "none",
      allergens: ["Milk"],
    });
  });

  it("gives every dish a spice level and an allergen list", () => {
    for (const item of MENU_ITEMS) {
      expect(["none", "mild", "medium", "hot"]).toContain(item.spiceLevel);
      expect(Array.isArray(item.allergens)).toBe(true);
    }
  });
});
