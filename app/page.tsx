"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type CategoryId = "all" | "vegetables" | "fruits" | "greens";
type Step = "shop" | "cart" | "shipping" | "payment" | "success";

type Product = {
  id: number;
  name: string;
  category: Exclude<CategoryId, "all">;
  price: number;
  unit: string;
  image: string;
  badge?: string;
  prep: string;
};

const categories: { id: CategoryId; name: string; label: string }[] = [
  { id: "all", name: "All Fresh Cuts", label: "All" },
  { id: "vegetables", name: "Cut Vegetables", label: "Veg" },
  { id: "fruits", name: "Cut Fruits", label: "Fruit" },
  { id: "greens", name: "Green Leaves", label: "Leaf" },
];

const products: Product[] = [
  {
    id: 1,
    name: "Tomato Diced",
    category: "vegetables",
    price: 40,
    unit: "500g",
    prep: "Washed and diced",
    badge: "10% off",
    image:
      "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Onion Peeled",
    category: "vegetables",
    price: 35,
    unit: "500g",
    prep: "Ready for cooking",
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1618512207859-95d7839b4a86?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Carrot Julienne",
    category: "vegetables",
    price: 45,
    unit: "500g",
    prep: "Salad and stir fry cut",
    image:
      "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Capsicum Diced",
    category: "vegetables",
    price: 60,
    unit: "250g",
    prep: "Mixed color cubes",
    image:
      "https://images.unsplash.com/photo-1525607551316-4a8e16d1f9ba?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Watermelon Cubes",
    category: "fruits",
    price: 50,
    unit: "500g",
    prep: "Seedless chilled pack",
    badge: "Fresh today",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784720?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Pineapple Chunks",
    category: "fruits",
    price: 70,
    unit: "500g",
    prep: "Sweet core removed",
    image:
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Papaya Cubes",
    category: "fruits",
    price: 45,
    unit: "500g",
    prep: "Breakfast ready",
    image:
      "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Fruit Salad Mix",
    category: "fruits",
    price: 150,
    unit: "1kg",
    prep: "Seasonal fruit box",
    badge: "Combo",
    image:
      "https://images.unsplash.com/photo-1482508809494-03688cd42e7e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 9,
    name: "Spinach Chopped",
    category: "greens",
    price: 30,
    unit: "500g",
    prep: "Triple washed",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 10,
    name: "Coriander Chopped",
    category: "greens",
    price: 22,
    unit: "250g",
    prep: "Fine garnish cut",
    image:
      "https://images.unsplash.com/photo-1599009434868-d12de71b7206?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 11,
    name: "Mint Leaves",
    category: "greens",
    price: 18,
    unit: "100g",
    prep: "Clean leaves only",
    image:
      "https://images.unsplash.com/photo-1628556290319-0e6b1c5eeea2?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 12,
    name: "Mixed Salad Greens",
    category: "greens",
    price: 65,
    unit: "500g",
    prep: "Ready to plate",
    badge: "12% off",
    image:
      "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=700&q=80",
  },
];

const deliveryAreas = [
  "Gachibowli",
  "Madhapur",
  "Kondapur",
  "Hitech City",
  "Kukatpally",
  "Jubilee Hills",
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [step, setStep] = useState<Step>("shop");
  const [area, setArea] = useState("Gachibowli");
  const [deliveryMode, setDeliveryMode] = useState<"standard" | "express">(
    "standard",
  );
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(query.toLowerCase().trim());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, query]);

  const cartItems = products
    .map((product) => ({ product, quantity: cart[product.id] || 0 }))
    .filter((item) => item.quantity > 0);

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );
  const deliveryFee = deliveryMode === "express" ? 50 : 0;
  const handlingFee = itemCount > 0 ? 5 : 0;
  const total = subtotal + deliveryFee + handlingFee;

  function addItem(productId: number) {
    setCart((current) => ({
      ...current,
      [productId]: (current[productId] || 0) + 1,
    }));
  }

  function removeItem(productId: number) {
    setCart((current) => {
      const nextQuantity = (current[productId] || 0) - 1;
      const next = { ...current };

      if (nextQuantity <= 0) {
        delete next[productId];
      } else {
        next[productId] = nextQuantity;
      }

      return next;
    });
  }

  function placeOrder() {
    setStep("success");
    setCart({});
  }

  return (
    <main className="min-h-screen bg-[#f6f7f2] text-[#152014]">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <button
              className="text-left"
              onClick={() => setStep("shop")}
              type="button"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#5f6b58]">
                Delivery in {deliveryMode === "express" ? "1 hour" : "2 hours"}
              </p>
              <p className="text-sm font-semibold sm:text-base">
                Home - {area}, Hyderabad
              </p>
            </button>
            <button
              className="rounded-full bg-[#1f7a3f] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#185f32]"
              onClick={() => (itemCount ? setStep("cart") : setStep("shop"))}
              type="button"
            >
              Cart ({itemCount})
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-2xl bg-[#e7f4dd] text-sm font-black text-[#1f7a3f]">
              GF
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl font-black tracking-tight text-[#1f7a3f] sm:text-3xl">
                Go Fresh
              </h1>
              <p className="truncate text-sm text-[#5f6b58]">
                Fresh-cut veggies, fruits, and greens for Hyderabad homes.
              </p>
            </div>
          </div>

          <label className="relative block">
            <span className="sr-only">Search products</span>
            <input
              className="h-12 w-full rounded-2xl border border-black/10 bg-[#f6f7f2] px-4 pr-12 text-sm outline-none transition focus:border-[#1f7a3f] focus:bg-white focus:ring-4 focus:ring-[#1f7a3f]/10"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for tomato, pineapple, spinach..."
              type="search"
              value={query}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#5f6b58]">
              /
            </span>
          </label>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="space-y-6">
          <section className="grid gap-4 rounded-[2rem] bg-[#1f7a3f] p-5 text-white shadow-sm sm:grid-cols-[1.2fr_0.8fr] sm:p-8">
            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#d9f4c7]">
                  Launch offer
                </p>
                <h2 className="max-w-2xl text-3xl font-black leading-tight sm:text-5xl">
                  Fresh prep done before your cooking starts.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
                  Pick washed, peeled, and cut produce by weight. We prep in
                  small batches and deliver across selected Hyderabad areas.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {["2 hr slots", "Daily cuts", "COD/UPI"].map((item) => (
                  <div
                    className="rounded-2xl bg-white/12 px-3 py-3 text-sm font-bold"
                    key={item}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="min-h-64 overflow-hidden rounded-[1.5rem] bg-white/10">
              <Image
                alt="Fresh vegetables and fruits prepared for delivery"
                className="h-full min-h-64 w-full object-cover"
                height={480}
                priority
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
                width={640}
              />
            </div>
          </section>

          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Fresh Veggies", "Up to 30% off"],
              ["Fruit Bowls", "Breakfast packs"],
              ["Greens", "Triple washed"],
              ["Weekend Prep", "Family combos"],
            ].map(([title, subtitle]) => (
              <button
                className="rounded-2xl border border-black/5 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                key={title}
                type="button"
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1f7a3f]">
                  Featured
                </p>
                <h3 className="mt-2 font-bold">{title}</h3>
                <p className="text-sm text-[#5f6b58]">{subtitle}</p>
              </button>
            ))}
          </section>

          <section className="space-y-4">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  className={`flex min-w-28 flex-col rounded-2xl border px-4 py-3 text-left transition ${
                    activeCategory === category.id
                      ? "border-[#1f7a3f] bg-[#e7f4dd] text-[#1f7a3f]"
                      : "border-black/5 bg-white text-[#5f6b58]"
                  }`}
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  type="button"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.14em]">
                    {category.label}
                  </span>
                  <span className="text-sm font-semibold">{category.name}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => {
                const quantity = cart[product.id] || 0;

                return (
                  <article
                    className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
                    key={product.id}
                  >
                    <div className="relative aspect-square bg-[#edf2e8]">
                      <Image
                        alt={product.name}
                        className="h-full w-full object-cover"
                        height={360}
                        src={product.image}
                        width={360}
                      />
                      {product.badge ? (
                        <span className="absolute left-2 top-2 rounded-full bg-[#1f7a3f] px-2 py-1 text-[11px] font-bold uppercase text-white">
                          {product.badge}
                        </span>
                      ) : null}
                      <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[11px] font-bold text-[#1f7a3f]">
                        2hr
                      </span>
                    </div>
                    <div className="space-y-2 p-3">
                      <div>
                        <h3 className="text-sm font-bold leading-tight">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#5f6b58]">
                          {product.unit} - {product.prep}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-black">₹{product.price}</p>
                        {quantity === 0 ? (
                          <button
                            className="rounded-xl border-2 border-[#1f7a3f] px-3 py-1.5 text-xs font-black text-[#1f7a3f] transition hover:bg-[#1f7a3f] hover:text-white"
                            onClick={() => addItem(product.id)}
                            type="button"
                          >
                            ADD
                          </button>
                        ) : (
                          <div className="grid grid-cols-3 overflow-hidden rounded-xl bg-[#1f7a3f] text-white">
                            <button
                              className="px-2 py-1.5 font-black hover:bg-[#185f32]"
                              onClick={() => removeItem(product.id)}
                              type="button"
                            >
                              -
                            </button>
                            <span className="grid min-w-8 place-items-center text-sm font-bold">
                              {quantity}
                            </span>
                            <button
                              className="px-2 py-1.5 font-black hover:bg-[#185f32]"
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
              })}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-[2rem] border border-black/5 bg-white p-5 shadow-sm">
            {step === "success" ? (
              <div className="py-8 text-center">
                <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-[#e7f4dd] text-2xl font-black text-[#1f7a3f]">
                  OK
                </div>
                <h2 className="text-2xl font-black">Order placed</h2>
                <p className="mt-2 text-sm text-[#5f6b58]">
                  Your Go Fresh prep order is queued for {area}. We will confirm
                  by phone before dispatch.
                </p>
                <button
                  className="mt-6 w-full rounded-2xl bg-[#1f7a3f] py-3 font-bold text-white"
                  onClick={() => setStep("shop")}
                  type="button"
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
                      Checkout
                    </p>
                    <h2 className="text-2xl font-black">
                      {step === "shop" ? "Your basket" : step}
                    </h2>
                  </div>
                  <p className="rounded-full bg-[#e7f4dd] px-3 py-1 text-sm font-bold text-[#1f7a3f]">
                    {itemCount} items
                  </p>
                </div>

                {cartItems.length === 0 ? (
                  <div className="rounded-2xl bg-[#f6f7f2] p-5 text-sm text-[#5f6b58]">
                    Add fresh-cut items to start a Hyderabad delivery order.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cartItems.map(({ product, quantity }) => (
                      <div
                        className="flex items-center justify-between gap-3 rounded-2xl bg-[#f6f7f2] p-3"
                        key={product.id}
                      >
                        <div>
                          <p className="font-bold">{product.name}</p>
                          <p className="text-sm text-[#5f6b58]">
                            {quantity} x ₹{product.price}
                          </p>
                        </div>
                        <p className="font-black">₹{quantity * product.price}</p>
                      </div>
                    ))}
                  </div>
                )}

                {step === "shipping" ? (
                  <div className="mt-5 space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-sm font-bold">
                        Delivery area
                      </span>
                      <select
                        className="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 outline-none focus:border-[#1f7a3f]"
                        onChange={(event) => setArea(event.target.value)}
                        value={area}
                      >
                        {deliveryAreas.map((deliveryArea) => (
                          <option key={deliveryArea}>{deliveryArea}</option>
                        ))}
                      </select>
                    </label>
                    <div>
                      <p className="mb-2 text-sm font-bold">Delivery speed</p>
                      <div className="grid gap-2">
                        {[
                          ["standard", "Standard delivery", "2 hours - free"],
                          ["express", "Express delivery", "1 hour - ₹50"],
                        ].map(([mode, title, subtitle]) => (
                          <label
                            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 p-3"
                            key={mode}
                          >
                            <input
                              checked={deliveryMode === mode}
                              name="deliveryMode"
                              onChange={() =>
                                setDeliveryMode(mode as "standard" | "express")
                              }
                              type="radio"
                            />
                            <span>
                              <span className="block font-bold">{title}</span>
                              <span className="text-sm text-[#5f6b58]">
                                {subtitle}
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}

                {step === "payment" ? (
                  <div className="mt-5 space-y-2">
                    {[
                      "Cash on Delivery",
                      "UPI Payment",
                      "Credit or Debit Card",
                      "Net Banking",
                    ].map((method) => (
                      <label
                        className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 p-3"
                        key={method}
                      >
                        <input
                          checked={paymentMethod === method}
                          name="payment"
                          onChange={() => setPaymentMethod(method)}
                          type="radio"
                        />
                        <span className="font-bold">{method}</span>
                      </label>
                    ))}
                  </div>
                ) : null}

                <div className="mt-5 space-y-2 border-t border-black/10 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5f6b58]">Subtotal</span>
                    <span className="font-bold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5f6b58]">Delivery</span>
                    <span className="font-bold">
                      {deliveryFee ? `₹${deliveryFee}` : "Free"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5f6b58]">Handling</span>
                    <span className="font-bold">₹{handlingFee}</span>
                  </div>
                  <div className="flex justify-between pt-2 text-lg font-black">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  className="mt-5 w-full rounded-2xl bg-[#1f7a3f] py-3 font-black text-white transition disabled:cursor-not-allowed disabled:bg-[#a6b4a0]"
                  disabled={itemCount === 0}
                  onClick={() => {
                    if (step === "shop" || step === "cart") setStep("shipping");
                    if (step === "shipping") setStep("payment");
                    if (step === "payment") placeOrder();
                  }}
                  type="button"
                >
                  {step === "shipping"
                    ? "Continue to payment"
                    : step === "payment"
                      ? "Place order"
                      : "Checkout"}
                </button>
              </>
            )}
          </div>

          <div className="mt-4 rounded-[2rem] border border-black/5 bg-[#152014] p-5 text-white shadow-sm">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d9f4c7]">
              Ops ready
            </p>
            <h2 className="mt-2 text-xl font-black">MVP backend plan</h2>
            <div className="mt-4 grid gap-3 text-sm text-white/80">
              <p>PostgreSQL for products, stock, orders, and delivery zones.</p>
              <p>Razorpay later; COD and UPI are ready for launch testing.</p>
              <p>Admin dashboard can reuse this product and order model.</p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
