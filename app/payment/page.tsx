"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../cart-context";
import { CheckoutSummary, PageShell } from "../components";

const paymentMethods = [
  ["Cash on Delivery", "Collect payment when the order is delivered"],
  ["Manual UPI", "Customer pays by UPI after phone confirmation"],
];

export default function PaymentPage() {
  const router = useRouter();
  const { createOrder, itemCount, paymentMethod, setPaymentMethod } = useCart();

  function placeOrder() {
    const order = createOrder();

    if (order) {
      router.push("/success");
    }
  }

  return (
    <PageShell>
      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="rounded-[2rem] bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
            Step 3
          </p>
          <h1 className="mt-1 text-3xl font-black">Payment</h1>
          <p className="mt-2 text-sm text-[#5f6b58]">
            Online payment gateway is paused for now. Orders are created with a
            manual payment status so your team can confirm COD or UPI by phone.
          </p>

          <div className="mt-6 space-y-3">
            {paymentMethods.map(([method, description]) => (
              <label
                className="flex cursor-pointer items-center gap-3 rounded-2xl border border-black/10 p-4 transition hover:border-[#1f7a3f]"
                key={method}
              >
                <input
                  checked={paymentMethod === method}
                  name="payment"
                  onChange={() => setPaymentMethod(method)}
                  type="radio"
                />
                <span>
                  <span className="block font-bold">{method}</span>
                  <span className="text-sm text-[#5f6b58]">{description}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              className="rounded-2xl border border-black/10 py-3 text-center font-black text-[#1f7a3f]"
              href="/shipping"
            >
              Back to Shipping
            </Link>
            <button
              className="rounded-2xl bg-[#1f7a3f] py-3 text-center font-black text-white disabled:cursor-not-allowed disabled:bg-[#a6b4a0]"
              disabled={itemCount === 0}
              onClick={placeOrder}
              type="button"
            >
              Place Order
            </button>
          </div>
        </div>

        <CheckoutSummary />
      </section>
    </PageShell>
  );
}
