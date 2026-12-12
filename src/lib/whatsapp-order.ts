import { z } from "zod";

import { KITCHEN_INFO, MENU_ITEMS, type DeliveryZone } from "@/data/kitchen";

export const MAX_ITEM_QUANTITY = 20;

export interface OrderSelection {
  itemId: string;
  quantity: number;
}

export interface WhatsAppOrderInput {
  customerName: string;
  deliveryZone: DeliveryZone;
  selections: OrderSelection[];
}

export const whatsAppOrderSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(1, "Please enter your name.")
      .max(100, "Please keep your name under 100 characters."),
    deliveryZone: z.enum(KITCHEN_INFO.deliveryZones),
    selections: z
      .array(
        z.object({
          itemId: z.string().trim().min(1).max(80),
          quantity: z.number().int().min(1).max(MAX_ITEM_QUANTITY),
        }),
      )
      .min(1, "Please choose at least one dish.")
      .max(MENU_ITEMS.length),
  })
  .superRefine((order, context) => {
    const seenItemIds = new Set<string>();

    order.selections.forEach((selection, index) => {
      if (!MENU_ITEMS.some((item) => item.id === selection.itemId)) {
        context.addIssue({
          code: "custom",
          message: "Please choose dishes from the current menu.",
          path: ["selections", index, "itemId"],
        });
      }
      if (seenItemIds.has(selection.itemId)) {
        context.addIssue({
          code: "custom",
          message: "Each dish can appear only once.",
          path: ["selections", index, "itemId"],
        });
      }
      seenItemIds.add(selection.itemId);
    });
  });

export function getOrderTotal(selections: OrderSelection[]): number {
  return selections.reduce((total, selection) => {
    const item = MENU_ITEMS.find((menuItem) => menuItem.id === selection.itemId);
    if (!item) throw new Error("Cannot total an unknown menu item.");
    return total + item.price * selection.quantity;
  }, 0);
}

export function buildWhatsAppOrderMessage(input: WhatsAppOrderInput): string {
  const order = whatsAppOrderSchema.parse(input);
  const orderLines = order.selections.map((selection) => {
    const item = MENU_ITEMS.find((menuItem) => menuItem.id === selection.itemId);
    if (!item) throw new Error("Cannot order an unknown menu item.");
    const lineTotal = item.price * selection.quantity;
    return `${selection.quantity} × ${item.name} — ₹${lineTotal.toLocaleString("en-IN")}`;
  });
  const total = getOrderTotal(order.selections);

  return [
    "Hi Maach & Makki! I would like to place an order.",
    `Name: ${order.customerName}`,
    `Delivery Area: ${order.deliveryZone}`,
    "",
    "Order:",
    ...orderLines,
    `Order Total: ₹${total.toLocaleString("en-IN")}`,
    "",
    "Please confirm my order, availability, and payment.",
  ].join("\n");
}
