import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import bengaliThaliImg from "@/assets/bengali-thali.jpg";
import punjabiTadkaImg from "@/assets/punjabi-tadka.jpg";
import { DishLabels } from "@/components/DishLabels";
import { Button } from "@/components/ui/button";
import { KITCHEN_INFO, MENU_ITEMS, buildWhatsAppUrl, type MenuItem } from "@/data/kitchen";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Maach & Makki | Bengali Cuisine & Punjabi Tadka Masala" },
      {
        name: "description",
        content:
          "Browse authentic Bengali dishes and Punjabi tadka masala with photos and prices at Maach & Makki. Delivering in Kanchrapara, Kalyani, and Halisahar.",
      },
      { property: "og:title", content: "Maach & Makki Menu" },
      {
        property: "og:description",
        content:
          "Shorshe Ilish, Kosha Mangsho, Punjabi Dal Tadka Masala, Paneer Butter Masala, and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function DishCard({ item }: { item: MenuItem }) {
  const orderMessage = `Hi Maach & Makki! I would like to order 1x ${item.name} (₹${item.price}).`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <img src={item.image} alt={item.name} className="aspect-[16/10] w-full object-cover" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-bold text-foreground">{item.name}</h3>
          </div>
          <p className="shrink-0 font-display text-2xl font-bold text-primary">₹{item.price}</p>
        </div>
        <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">{item.description}</p>
        <div className="mt-4 flex-1">
          <DishLabels item={item} />
        </div>
        <div className="mt-5">
          <Button asChild variant="whatsapp" size="lg" className="w-full text-base">
            <a href={buildWhatsAppUrl(orderMessage)} target="_blank" rel="noreferrer">
              <MessageCircle className="size-4" />
              Order on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}

function MenuPage() {
  const bengaliItems = MENU_ITEMS.filter((item) => item.cuisine === "bengali");
  const punjabiItems = MENU_ITEMS.filter((item) => item.cuisine === "punjabi");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold text-foreground sm:text-5xl">Our Fresh Daily Menu</h1>
        <div className="spice-divider mt-4" aria-hidden="true">
          <span className="spice-divider-gem" />
        </div>
        <p className="mt-3 text-lg text-muted-foreground">
          Clear dishes, honest prices, cooked to order. {KITCHEN_INFO.deliverySummary}.
        </p>
        <p className="mt-3 rounded-xl border border-mustard-border/80 bg-mustard-soft px-4 py-3 text-sm leading-relaxed text-muted-foreground">
          Allergen labels use the listed ingredients. For any allergy, please confirm the
          ingredients and kitchen handling with us on WhatsApp before ordering.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
            <a href="#bengali-menu">Bengali Cuisine</a>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
            <a href="#punjabi-menu">Punjabi Tadka Masala</a>
          </Button>
          <Button asChild variant="default" size="lg" className="w-full sm:w-auto">
            <Link to="/order">WhatsApp Pay &amp; QR</Link>
          </Button>
        </div>
      </div>

      <section id="bengali-menu" className="mt-12 scroll-mt-24 sm:mt-14">
        <div className="overflow-hidden rounded-2xl border border-mustard-border/80 border-t-4 border-t-mustard bg-saffron-band md:grid md:grid-cols-5">
          <img
            src={bengaliThaliImg}
            alt="Authentic Bengali Cuisine spread"
            className="aspect-[16/10] w-full object-cover md:col-span-2 md:aspect-auto md:h-full"
          />
          <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Bengal &middot; East
            </p>
            <h2 className="mt-1 text-3xl font-bold text-foreground">Authentic Bengali Cuisine</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Traditional mustard-oil recipes, fresh river fish, tender slow-cooked kosha, and
              beloved sweet endings prepared the classic home way.
            </p>
          </div>
        </div>
        <div className="mt-7 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {bengaliItems.map((item) => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <div className="mx-auto mt-14 flex justify-center sm:mt-16" aria-hidden="true">
        <div className="spice-divider">
          <span className="spice-divider-gem" />
        </div>
      </div>

      <section id="punjabi-menu" className="mt-10 scroll-mt-24 sm:mt-12">
        <div className="overflow-hidden rounded-2xl border border-mustard-border/80 border-t-4 border-t-primary bg-saffron-band md:grid md:grid-cols-5">
          <img
            src={punjabiTadkaImg}
            alt="Punjabi Tadka Masala spread"
            className="aspect-[16/10] w-full object-cover md:col-span-2 md:aspect-auto md:h-full"
          />
          <div className="flex flex-col justify-center p-5 sm:p-8 md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Punjab &middot; North
            </p>
            <h2 className="mt-1 text-3xl font-bold text-foreground">Punjabi Tadka Masala</h2>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              Rich whole-spice gravies, smoky desi ghee tempering, and soft clay-oven breads made
              for hearty family lunches and cozy dinners.
            </p>
          </div>
        </div>
        <div className="mt-7 grid gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {punjabiItems.map((item) => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
