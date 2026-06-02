"use client";

import { useCart, type OrderStatus } from "../../cart-context";
import { PageShell } from "../../components";

const statuses: OrderStatus[] = [
  "New",
  "Confirmed",
  "Preparing",
  "Out for delivery",
  "Delivered",
];

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useCart();

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
            Manual orders
          </p>
          <h1 className="text-4xl font-black">Order Board</h1>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-8 text-[#5f6b58] shadow-sm">
            No orders yet. Place a test order from the storefront to see it
            appear here.
          </div>
        ) : (
          <div className="grid gap-4">
            {orders.map((order) => (
              <article
                className="rounded-[2rem] bg-white p-5 shadow-sm"
                key={order.id}
              >
                <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-2xl font-black">{order.id}</h2>
                      <span className="rounded-full bg-[#e7f4dd] px-3 py-1 text-sm font-bold text-[#10a968]">
                        {order.status}
                      </span>
                      <span className="rounded-full bg-[#fff4d6] px-3 py-1 text-sm font-bold text-[#8a5b00]">
                        {order.paymentStatus}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#5f6b58]">
                      {new Date(order.createdAt).toLocaleString()} - {order.area}
                      , Hyderabad - {order.deliveryMode}
                    </p>
                  </div>

                  <select
                    className="h-12 rounded-2xl border border-black/10 bg-white px-4 font-bold outline-none focus:border-[#10a968]"
                    onChange={(event) =>
                      updateOrderStatus(order.id, event.target.value as OrderStatus)
                    }
                    value={order.status}
                  >
                    {statuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-3">
                  <div className="rounded-2xl bg-[#f6f7f2] p-4">
                    <p className="text-sm font-bold text-[#5f6b58]">Customer</p>
                    <p className="mt-2 font-black">
                      {order.customer.name || "Not provided"}
                    </p>
                    <p className="text-sm">{order.customer.phone || "-"}</p>
                    <p className="mt-2 text-sm text-[#5f6b58]">
                      {order.customer.address || "No address"}
                    </p>
                    <p className="text-sm text-[#5f6b58]">
                      {order.customer.city}, {order.customer.pincode}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#f6f7f2] p-4">
                    <p className="text-sm font-bold text-[#5f6b58]">Items</p>
                    <div className="mt-2 space-y-2">
                      {order.items.map((item) => (
                        <div
                          className="flex justify-between gap-3 text-sm"
                          key={item.product.id}
                        >
                          <span>
                            {item.quantity} x {item.product.name}
                          </span>
                          <span className="font-bold">
                            Rs {item.quantity * item.product.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#f6f7f2] p-4">
                    <p className="text-sm font-bold text-[#5f6b58]">Payment</p>
                    <p className="mt-2 font-black">{order.paymentMethod}</p>
                    <p className="text-sm text-[#5f6b58]">
                      Subtotal Rs {order.subtotal}
                    </p>
                    <p className="mt-3 text-2xl font-black">
                      Total Rs {order.total}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
