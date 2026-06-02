"use client";

import Link from "next/link";
import { useCart } from "./cart-context";

export function AppHeader() {
  const { area, deliveryMode } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="flex items-start justify-between gap-4 px-5 py-3 sm:px-7">
        <Link className="text-left" href="/">
          <p className="text-sm font-medium text-[#6b7280]">
            Delivery in {deliveryMode === "express" ? "1 hour" : "2 hours"}
          </p>
          <p className="flex items-center gap-2 text-base font-bold text-[#202124]">
            Home - {area === "Gachibowli" ? "Hyderabad" : area}
            <span className="text-lg leading-none">⌄</span>
          </p>
        </Link>
        <Link
          className="text-2xl font-black tracking-wide text-[#10a968] sm:text-3xl"
          href="/"
        >
          Go Fresh
        </Link>
      </div>
      <div className="flex gap-4 border-t border-[#f0f1f2] px-5 py-2 text-sm font-bold text-[#6b7280] sm:px-7">
        <Link className="text-[#10a968]" href="/">
          Shop
        </Link>
        <Link href="/cart">Cart</Link>
        <Link href="/admin">Admin</Link>
      </div>
    </header>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f6f7f2] text-[#152014]">
      <AppHeader />
      {children}
    </main>
  );
}

export function CheckoutSummary() {
  const { cartItems, deliveryFee, handlingFee, itemCount, subtotal, total } =
    useCart();

  return (
    <aside className="rounded-[2rem] border border-black/5 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
            Checkout
          </p>
          <h2 className="text-2xl font-black">Order summary</h2>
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
                  {quantity} x Rs {product.price}
                </p>
              </div>
              <p className="font-black">Rs {quantity * product.price}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 space-y-2 border-t border-black/10 pt-4 text-sm">
        <div className="flex justify-between">
          <span className="text-[#5f6b58]">Subtotal</span>
          <span className="font-bold">Rs {subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#5f6b58]">Delivery</span>
          <span className="font-bold">
            {deliveryFee ? `Rs ${deliveryFee}` : "Free"}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#5f6b58]">Handling</span>
          <span className="font-bold">Rs {handlingFee}</span>
        </div>
        <div className="flex justify-between pt-2 text-lg font-black">
          <span>Total</span>
          <span>Rs {total}</span>
        </div>
      </div>
    </aside>
  );
}
