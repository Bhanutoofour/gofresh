"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../cart-context";
import { CheckoutSummary, PageShell } from "../components";

export default function CartPage() {
  const { addItem, cartItems, itemCount, removeItem } = useCart();

  return (
    <PageShell>
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="rounded-[2rem] bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
                Step 1
              </p>
              <h1 className="text-3xl font-black">Your Cart</h1>
            </div>
            <Link className="font-bold text-[#1f7a3f]" href="/">
              Add more
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <div className="rounded-2xl bg-[#f6f7f2] p-6 text-[#5f6b58]">
              Your cart is empty. Add fresh-cut produce from the shop page.
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map(({ product, quantity }) => (
                <article
                  className="grid grid-cols-[72px_1fr] gap-3 rounded-2xl border border-black/5 bg-[#f6f7f2] p-3 sm:grid-cols-[88px_1fr_auto]"
                  key={product.id}
                >
                  <div className="relative size-[72px] overflow-hidden rounded-2xl sm:size-[88px]">
                    <Image
                      alt={product.name}
                      className="object-cover"
                      fill
                      sizes="88px"
                      src={product.image}
                    />
                  </div>
                  <div>
                    <h2 className="font-black">{product.name}</h2>
                    <p className="mt-1 text-sm text-[#5f6b58]">
                      {product.unit} - {product.prep}
                    </p>
                    <p className="mt-2 font-bold">Rs {product.price}</p>
                  </div>
                  <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:flex-col sm:items-end">
                    <div className="grid grid-cols-3 overflow-hidden rounded-xl bg-[#1f7a3f] text-white">
                      <button
                        className="px-3 py-2 font-black hover:bg-[#185f32]"
                        onClick={() => removeItem(product.id)}
                        type="button"
                      >
                        -
                      </button>
                      <span className="grid min-w-10 place-items-center font-bold">
                        {quantity}
                      </span>
                      <button
                        className="px-3 py-2 font-black hover:bg-[#185f32]"
                        onClick={() => addItem(product.id)}
                        type="button"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-black">Rs {product.price * quantity}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          <Link
            className={`mt-6 block w-full rounded-2xl py-3 text-center font-black text-white ${
              itemCount ? "bg-[#1f7a3f]" : "pointer-events-none bg-[#a6b4a0]"
            }`}
            href="/shipping"
          >
            Continue to Shipping
          </Link>
        </div>

        <CheckoutSummary />
      </section>
    </PageShell>
  );
}
