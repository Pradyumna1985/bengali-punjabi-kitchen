import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl } from "@/data/kitchen";
import { buildWhatsAppOrderMessage, whatsAppOrderSchema } from "@/lib/whatsapp-order";

describe("WhatsApp order builder", () => {
  it("includes every selected dish, its quantity, and the calculated total", () => {
    const message = buildWhatsAppOrderMessage({
      customerName: "Sourav Sen",
      deliveryZone: "Kalyani",
      selections: [
        { itemId: "shorshe-ilish", quantity: 2 },
        { itemId: "dal-tadka", quantity: 1 },
      ],
    });

    expect(message).toContain("Name: Sourav Sen");
    expect(message).toContain("Delivery Area: Kalyani");
    expect(message).toContain("2 × Shorshe Ilish — ₹720");
    expect(message).toContain("1 × Punjabi Dal Tadka Masala — ₹190");
    expect(message).toContain("Order Total: ₹910");
  });

  it("rejects an order with no selected dishes", () => {
    const result = whatsAppOrderSchema.safeParse({
      customerName: "Sourav Sen",
      deliveryZone: "Kalyani",
      selections: [],
    });

    expect(result.success).toBe(false);
  });

  it("rejects quantities above 20 per dish", () => {
    const result = whatsAppOrderSchema.safeParse({
      customerName: "Sourav Sen",
      deliveryZone: "Kalyani",
      selections: [{ itemId: "shorshe-ilish", quantity: 21 }],
    });

    expect(result.success).toBe(false);
  });

  it("places the complete order in an encoded WhatsApp link", () => {
    const message = buildWhatsAppOrderMessage({
      customerName: "Sourav Sen",
      deliveryZone: "Halisahar",
      selections: [{ itemId: "mishti-doi", quantity: 3 }],
    });
    const url = buildWhatsAppUrl(message);
    const encodedMessage = url.split("?text=")[1];

    expect(url.startsWith("https://wa.me/918336068750?text=")).toBe(true);
    expect(encodedMessage).toBeDefined();
    expect(decodeURIComponent(encodedMessage ?? "")).toBe(message);
  });
});
