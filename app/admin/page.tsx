"use client";

import Link from "next/link";
import { PageShell } from "../components";
import { useCart } from "../cart-context";

export default function AdminPage() {
  const { orders, products } = useCart();
  const newOrders = orders.filter((order) => order.status === "New").length;
  const totalRevenue = orders.reduce((total, order) => total + order.total, 0);

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
              Operations
            </p>
            <h1 className="text-4xl font-black">Admin Dashboard</h1>
          </div>
          <div className="flex gap-3">
            <Link
              className="rounded-2xl bg-[#10a968] px-5 py-3 font-black text-white"
              href="/admin/products"
            >
              Products
            </Link>
            <Link
              className="rounded-2xl border border-black/10 bg-white px-5 py-3 font-black text-[#10a968]"
              href="/admin/orders"
            >
              Orders
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["Products", products.length.toString()],
            ["New orders", newOrders.toString()],
            ["Manual revenue", `Rs ${totalRevenue}`],
          ].map(([label, value]) => (
            <div className="rounded-[2rem] bg-white p-6 shadow-sm" key={label}>
              <p className="text-sm font-bold text-[#5f6b58]">{label}</p>
              <p className="mt-2 text-4xl font-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[2rem] bg-[#152014] p-6 text-white">
          <h2 className="text-2xl font-black">Manual payment workflow</h2>
          <p className="mt-2 max-w-3xl text-white/75">
            Customer places an order with COD or Manual UPI. Admin confirms by
            phone, updates status to Confirmed, then Preparing, Out for
            delivery, and Delivered.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
