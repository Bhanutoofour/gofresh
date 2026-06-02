"use client";

import Link from "next/link";
import { useCart } from "../cart-context";
import { PageShell } from "../components";

export default function SuccessPage() {
  const { area, customer, deliveryMode, paymentMethod } = useCart();

  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-5 grid size-20 place-items-center rounded-full bg-[#e7f4dd] text-2xl font-black text-[#1f7a3f]">
            OK
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
            Order confirmed
          </p>
          <h1 className="mt-2 text-4xl font-black">Fresh prep is queued</h1>
          <p className="mx-auto mt-3 max-w-xl text-[#5f6b58]">
            Your Go Fresh order is queued for {area}. We will confirm before
            dispatch and deliver in {deliveryMode === "express" ? "1 hour" : "2 hours"}.
          </p>

          <div className="mt-8 grid gap-3 rounded-2xl bg-[#f6f7f2] p-4 text-left">
            <div className="flex justify-between gap-4">
              <span className="text-[#5f6b58]">Customer</span>
              <span className="font-bold">{customer.name || "Not provided"}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5f6b58]">Area</span>
              <span className="font-bold">{area}, Hyderabad</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5f6b58]">Payment</span>
              <span className="font-bold">{paymentMethod}</span>
            </div>
          </div>

          <Link
            className="mt-8 inline-flex rounded-2xl bg-[#1f7a3f] px-6 py-3 font-black text-white"
            href="/"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
