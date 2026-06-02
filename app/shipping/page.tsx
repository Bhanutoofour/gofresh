"use client";

import Link from "next/link";
import { useCart } from "../cart-context";
import { CheckoutSummary, PageShell } from "../components";
import { deliveryAreas } from "../data";

export default function ShippingPage() {
  const {
    area,
    customer,
    deliveryMode,
    itemCount,
    setArea,
    setCustomer,
    setDeliveryMode,
  } = useCart();

  return (
    <PageShell>
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="rounded-[2rem] bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
            Step 2
          </p>
          <h1 className="mt-1 text-3xl font-black">Shipping Details</h1>

          <div className="mt-6 grid gap-4">
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Full name</span>
              <input
                className="h-12 w-full rounded-2xl border border-black/10 px-4 outline-none focus:border-[#1f7a3f]"
                onChange={(event) =>
                  setCustomer({ ...customer, name: event.target.value })
                }
                placeholder="Enter your name"
                value={customer.name}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Phone number</span>
              <input
                className="h-12 w-full rounded-2xl border border-black/10 px-4 outline-none focus:border-[#1f7a3f]"
                onChange={(event) =>
                  setCustomer({ ...customer, phone: event.target.value })
                }
                placeholder="Enter mobile number"
                type="tel"
                value={customer.phone}
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold">Address</span>
              <textarea
                className="min-h-28 w-full rounded-2xl border border-black/10 px-4 py-3 outline-none focus:border-[#1f7a3f]"
                onChange={(event) =>
                  setCustomer({ ...customer, address: event.target.value })
                }
                placeholder="Flat, building, street"
                value={customer.address}
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-bold">City</span>
                <input
                  className="h-12 w-full rounded-2xl border border-black/10 px-4 outline-none focus:border-[#1f7a3f]"
                  onChange={(event) =>
                    setCustomer({ ...customer, city: event.target.value })
                  }
                  value={customer.city}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold">Pincode</span>
                <input
                  className="h-12 w-full rounded-2xl border border-black/10 px-4 outline-none focus:border-[#1f7a3f]"
                  onChange={(event) =>
                    setCustomer({ ...customer, pincode: event.target.value })
                  }
                  placeholder="500081"
                  value={customer.pincode}
                />
              </label>
            </div>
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
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-bold">Delivery time preference</p>
            <div className="grid gap-2">
              {[
                ["standard", "Standard Delivery", "2 hours - free"],
                ["express", "Express Delivery", "1 hour - Rs 50"],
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
                    <span className="text-sm text-[#5f6b58]">{subtitle}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              className="rounded-2xl border border-black/10 py-3 text-center font-black text-[#1f7a3f]"
              href="/cart"
            >
              Back to Cart
            </Link>
            <Link
              className={`rounded-2xl py-3 text-center font-black text-white ${
                itemCount ? "bg-[#1f7a3f]" : "pointer-events-none bg-[#a6b4a0]"
              }`}
              href="/payment"
            >
              Continue to Payment
            </Link>
          </div>
        </div>

        <CheckoutSummary />
      </section>
    </PageShell>
  );
}
