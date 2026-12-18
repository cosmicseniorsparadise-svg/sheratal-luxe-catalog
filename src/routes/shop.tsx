import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { products, categories, CHRISTMAS_COLLECTION, formatPrice, whatsappUrl } from "@/lib/products";
import { ProductImage } from "@/components/ProductImage";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop the Collection — SHERATAL Couture" },
      {
        name: "description",
        content:
          "Browse the SHERATAL collection of lehengas, kurta sets and co-ords. Available in sizes XS to 5XL.",
      },
      { property: "og:title", content: "Shop the Collection — SHERATAL" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:description", content: "Hand-crafted couture, XS to 5XL. Order on WhatsApp." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [active, setActive] = useState<string>("All");
  const filters = ["All", ...categories, CHRISTMAS_COLLECTION];
  const filtered = active === "All"
    ? products
    : active === CHRISTMAS_COLLECTION
      ? products.filter((p) => p.collection === CHRISTMAS_COLLECTION)
      : products.filter((p) => p.category === active);

  return (
    <div className="container-lux pt-16 md:pt-24 pb-24">
      <div className="text-center">
        <span className="eyebrow">The Collection</span>
        <div className="mt-3 flex justify-center"><span className="gold-divider" /></div>
        <h1 className="mt-5 font-serif text-5xl md:text-6xl">Shop Sheratal</h1>
        <p className="mt-4 max-w-lg mx-auto text-sm text-muted-foreground leading-relaxed">
          Curated silhouettes from our current atelier season. Every piece is
          available in sizes XS through 5XL and ordered directly via WhatsApp.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-wrap justify-center gap-2 md:gap-3">
        {filters.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 text-[0.7rem] tracking-[0.24em] uppercase border transition ${
              active === c
                ? "bg-[color:var(--ink)] text-white border-[color:var(--ink)]"
                : "bg-transparent text-[color:var(--ink)] border-[color:var(--border)] hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div key={p.id} className="product-card">
            <div className="relative">
              <ProductImage id={p.id} alt={p.name} src={p.image} controls={false} />
              <span className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur px-2.5 py-1 text-[0.6rem] tracking-[0.24em] uppercase text-[color:var(--ink)] pointer-events-none">
                {p.category}
              </span>
            </div>
            <Link to="/product/$id" params={{ id: p.id }} className="block mt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-xl leading-tight">{p.name}</h3>
                <span className="text-sm shrink-0 text-right">
                  {p.salePrice ? (
                    <>
                      <span className="line-through text-muted-foreground/70 mr-2">{formatPrice(p.price)}</span>
                      <span className="text-[color:var(--gold-deep)] font-medium">{formatPrice(p.salePrice)}</span>
                    </>
                  ) : (
                    <span className="text-muted-foreground">{formatPrice(p.price)}</span>
                  )}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Sizes {p.sizes[0]} – {p.sizes[p.sizes.length - 1]}
              </p>
            </Link>
            <a
              href={whatsappUrl(
                `Hello SHERATAL, I'd like to buy the ${p.name} (${formatPrice(p.salePrice ?? p.price)}). Is it available?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold btn-gold-hover mt-4 inline-flex"
            >
              Buy on WhatsApp
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
