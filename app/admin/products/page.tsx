"use client";

import { useState } from "react";
import { useCart } from "../../cart-context";
import { PageShell } from "../../components";
import { categories, type CategoryId, type Product } from "../../data";

type ProductForm = Omit<Product, "id"> & { id?: number };

const emptyProduct: ProductForm = {
  name: "",
  category: "vegetables",
  price: 0,
  unit: "500g",
  image: "",
  badge: "",
  prep: "",
};

export default function AdminProductsPage() {
  const { products, saveProduct } = useCart();
  const [form, setForm] = useState<ProductForm>(emptyProduct);

  function submitProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveProduct({
      ...form,
      badge: form.badge || undefined,
      price: Number(form.price),
    });
    setForm(emptyProduct);
  }

  return (
    <PageShell>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[420px_1fr] lg:px-8">
        <form
          className="rounded-[2rem] bg-white p-5 shadow-sm"
          onSubmit={submitProduct}
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f6b58]">
            Catalog
          </p>
          <h1 className="mt-1 text-3xl font-black">
            {form.id ? "Edit Product" : "Add Product"}
          </h1>

          <div className="mt-5 grid gap-4">
            <Field label="Name">
              <input
                className="admin-input"
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                required
                value={form.name}
              />
            </Field>
            <Field label="Category">
              <select
                className="admin-input"
                onChange={(event) =>
                  setForm({
                    ...form,
                    category: event.target.value as Exclude<CategoryId, "all">,
                  })
                }
                value={form.category}
              >
                {categories
                  .filter((category) => category.id !== "all")
                  .map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
              </select>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Price">
                <input
                  className="admin-input"
                  min="0"
                  onChange={(event) =>
                    setForm({ ...form, price: Number(event.target.value) })
                  }
                  required
                  type="number"
                  value={form.price}
                />
              </Field>
              <Field label="Unit">
                <input
                  className="admin-input"
                  onChange={(event) =>
                    setForm({ ...form, unit: event.target.value })
                  }
                  required
                  value={form.unit}
                />
              </Field>
            </div>
            <Field label="Preparation">
              <input
                className="admin-input"
                onChange={(event) =>
                  setForm({ ...form, prep: event.target.value })
                }
                required
                value={form.prep}
              />
            </Field>
            <Field label="Badge">
              <input
                className="admin-input"
                onChange={(event) =>
                  setForm({ ...form, badge: event.target.value })
                }
                placeholder="10% OFF"
                value={form.badge || ""}
              />
            </Field>
            <Field label="Image URL">
              <input
                className="admin-input"
                onChange={(event) =>
                  setForm({ ...form, image: event.target.value })
                }
                required
                value={form.image}
              />
            </Field>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              className="rounded-2xl bg-[#10a968] py-3 font-black text-white"
              type="submit"
            >
              Save Product
            </button>
            <button
              className="rounded-2xl border border-black/10 py-3 font-black text-[#10a968]"
              onClick={() => setForm(emptyProduct)}
              type="button"
            >
              Clear
            </button>
          </div>
        </form>

        <div className="rounded-[2rem] bg-white p-5 shadow-sm">
          <h2 className="text-2xl font-black">Products</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-[#5f6b58]">
                <tr>
                  <th className="border-b border-black/10 py-3">Name</th>
                  <th className="border-b border-black/10 py-3">Category</th>
                  <th className="border-b border-black/10 py-3">Unit</th>
                  <th className="border-b border-black/10 py-3">Price</th>
                  <th className="border-b border-black/10 py-3">Badge</th>
                  <th className="border-b border-black/10 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="border-b border-black/5 py-3 font-bold">
                      {product.name}
                    </td>
                    <td className="border-b border-black/5 py-3">
                      {product.category}
                    </td>
                    <td className="border-b border-black/5 py-3">
                      {product.unit}
                    </td>
                    <td className="border-b border-black/5 py-3">
                      Rs {product.price}
                    </td>
                    <td className="border-b border-black/5 py-3">
                      {product.badge || "-"}
                    </td>
                    <td className="border-b border-black/5 py-3">
                      <button
                        className="font-black text-[#10a968]"
                        onClick={() => setForm(product)}
                        type="button"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold">{label}</span>
      {children}
    </label>
  );
}
