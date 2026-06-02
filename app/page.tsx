"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "./cart-context";
import { PageShell } from "./components";
import {
  categories,
  featuredDeals,
  type CategoryId,
  type Product,
} from "./data";

const sectionTitles: Record<Exclude<CategoryId, "all">, string> = {
  vegetables: "Cut Vegetables",
  fruits: "Cut Fruits",
  greens: "Green Leaves",
  chicken: "Cut Chicken",
  mutton: "Cut Mutton",
  fish: "Fish & Seafood",
};

const sectionOrder: Exclude<CategoryId, "all">[] = [
  "vegetables",
  "fruits",
  "greens",
  "chicken",
  "mutton",
  "fish",
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const { addItem, cart, itemCount, products, removeItem, total } = useCart();

  const normalizedQuery = query.toLowerCase().trim();

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedQuery, products]);

  const visibleSections =
    activeCategory === "all"
      ? sectionOrder
      : sectionOrder.filter((category) => category === activeCategory);

  return (
    <PageShell>
      <section className="border-b border-[#e5e7eb] bg-white px-5 pb-4 sm:px-7">
        <label className="relative block">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-3xl leading-none text-[#6b7280]">
            ⌕
          </span>
          <input
            className="h-[60px] w-full rounded-2xl border-0 bg-[#f4f5f6] px-14 text-lg text-[#202124] outline-none placeholder:text-[#8b8f96] focus:ring-4 focus:ring-[#10a968]/15"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for vegetables, fruits, meats..."
            type="search"
            value={query}
          />
          <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-3xl leading-none text-[#6b7280]">
            ♫
          </span>
        </label>
      </section>

      <nav className="sticky top-[64px] z-30 border-b border-[#e5e7eb] bg-white shadow-sm">
        <div className="flex gap-8 overflow-x-auto px-5 sm:px-7">
          {categories.map((category) => {
            const active = activeCategory === category.id;

            return (
              <button
                className={`flex min-w-fit flex-col items-center gap-1 border-b-2 px-1 py-4 text-sm font-bold transition ${
                  active
                    ? "border-[#10a968] text-[#10a968]"
                    : "border-transparent text-[#6b7280]"
                }`}
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                type="button"
              >
                <span className="text-2xl leading-none">{category.icon}</span>
                <span className="whitespace-nowrap">{category.name}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <section className="space-y-8 bg-[#f8f9fa] px-5 py-6 pb-28 sm:px-7">
        <section>
          <h2 className="mb-4 text-2xl font-black text-black">
            Featured Deals
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-1">
            {featuredDeals.map((deal) => (
              <button
                className={`min-h-[102px] w-[200px] flex-shrink-0 rounded-xl p-4 text-left ${deal.className}`}
                key={deal.title}
                type="button"
              >
                <p className="text-sm font-bold uppercase text-[#10a968]">
                  Featured
                </p>
                <h3 className="mt-2 text-lg font-black text-black">
                  {deal.title}
                </h3>
                <p className="mt-1 text-sm text-[#6b7280]">{deal.subtitle}</p>
              </button>
            ))}
          </div>
        </section>

        {normalizedQuery ? (
          <ProductSection
            addItem={addItem}
            cart={cart}
            products={visibleProducts}
            removeItem={removeItem}
            title="Search Results"
          />
        ) : (
          visibleSections.map((category) => (
            <ProductSection
              addItem={addItem}
              cart={cart}
              key={category}
              onSeeAll={() => setActiveCategory(category)}
              products={products.filter(
                (product) => product.category === category,
              )}
              removeItem={removeItem}
              title={sectionTitles[category]}
            />
          ))
        )}
      </section>

      {itemCount > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-50 bg-[#10a968] p-4 text-white shadow-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div>
              <p className="text-lg font-black">{itemCount} items</p>
              <p className="text-sm text-white/90">Total Rs {total}</p>
            </div>
            <Link
              className="rounded-xl bg-white px-6 py-3 font-black text-[#10a968]"
              href="/cart"
            >
              View Cart →
            </Link>
          </div>
        </div>
      ) : null}
    </PageShell>
  );
}

function ProductSection({
  addItem,
  cart,
  onSeeAll,
  products: sectionProducts,
  removeItem,
  title,
}: {
  addItem: (productId: number) => void;
  cart: Record<number, number>;
  onSeeAll?: () => void;
  products: Product[];
  removeItem: (productId: number) => void;
  title: string;
}) {
  if (sectionProducts.length === 0) {
    return (
      <section>
        <h2 className="mb-4 text-2xl font-black text-black">{title}</h2>
        <div className="rounded-xl bg-white p-6 text-[#6b7280]">
          No products found.
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-black text-black">{title}</h2>
        {onSeeAll ? (
          <button
            className="font-bold text-[#10a968]"
            onClick={onSeeAll}
            type="button"
          >
            See all ›
          </button>
        ) : null}
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {sectionProducts.map((product) => (
          <ProductCard
            addItem={addItem}
            key={product.id}
            product={product}
            quantity={cart[product.id] || 0}
            removeItem={removeItem}
          />
        ))}
      </div>
    </section>
  );
}

function ProductCard({
  addItem,
  product,
  quantity,
  removeItem,
}: {
  addItem: (productId: number) => void;
  product: Product;
  quantity: number;
  removeItem: (productId: number) => void;
}) {
  return (
    <article className="w-[300px] flex-shrink-0 overflow-hidden rounded-xl border border-[#e5e7eb] bg-white">
      <div className="relative h-[300px] bg-white">
        <Image
          alt={product.name}
          className="object-cover"
          fill
          sizes="300px"
          src={product.image}
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-md bg-[#10a968] px-3 py-1 text-sm font-black text-white">
            {product.badge}
          </span>
        ) : null}
        <span className="absolute right-3 top-3 rounded-md bg-white/90 px-2 py-1 text-sm font-medium text-[#202124]">
          ◷ 2hr
        </span>
      </div>
      <div className="space-y-3 p-3">
        <div>
          <h3 className="truncate text-lg font-medium text-black">
            {product.name}
          </h3>
          <p className="text-sm text-[#6b7280]">
            {product.unit} - {product.prep}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-black text-black">Rs {product.price}</p>
          {quantity === 0 ? (
            <button
              className="rounded-lg border-2 border-[#10a968] px-4 py-2 text-sm font-black text-[#10a968] transition hover:bg-[#10a968] hover:text-white"
              onClick={() => addItem(product.id)}
              type="button"
            >
              ADD
            </button>
          ) : (
            <div className="grid grid-cols-3 overflow-hidden rounded-lg bg-[#10a968] text-white">
              <button
                className="px-3 py-2 font-black hover:bg-[#0d8f58]"
                onClick={() => removeItem(product.id)}
                type="button"
              >
                -
              </button>
              <span className="grid min-w-10 place-items-center text-sm font-bold">
                {quantity}
              </span>
              <button
                className="px-3 py-2 font-black hover:bg-[#0d8f58]"
                onClick={() => addItem(product.id)}
                type="button"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
