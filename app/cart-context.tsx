"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products as initialProducts, type Product } from "./data";

type DeliveryMode = "standard" | "express";
export type OrderStatus = "New" | "Confirmed" | "Preparing" | "Out for delivery" | "Delivered";

type Customer = {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  area: string;
  createdAt: string;
  customer: Customer;
  deliveryMode: DeliveryMode;
  items: CartItem[];
  paymentMethod: string;
  paymentStatus: "Manual pending" | "Cash pending" | "Paid";
  status: OrderStatus;
  subtotal: number;
  total: number;
};

type ProductInput = Omit<Product, "id"> & { id?: number };

type CartContextValue = {
  area: string;
  cart: Record<number, number>;
  cartItems: CartItem[];
  customer: Customer;
  deliveryFee: number;
  deliveryMode: DeliveryMode;
  handlingFee: number;
  itemCount: number;
  orders: Order[];
  paymentMethod: string;
  products: Product[];
  subtotal: number;
  total: number;
  addItem: (productId: number) => void;
  clearCart: () => void;
  createOrder: () => Order | null;
  removeItem: (productId: number) => void;
  saveProduct: (product: ProductInput) => void;
  setArea: (area: string) => void;
  setCustomer: (customer: Customer) => void;
  setDeliveryMode: (mode: DeliveryMode) => void;
  setPaymentMethod: (method: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const productsStorageKey = "gofresh-products";
const ordersStorageKey = "gofresh-orders";

const initialCustomer: Customer = {
  name: "",
  phone: "",
  address: "",
  city: "Hyderabad",
  pincode: "",
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [area, setArea] = useState("Gachibowli");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("standard");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [customer, setCustomer] = useState<Customer>(initialCustomer);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProducts(readStorage(productsStorageKey, initialProducts));
      setOrders(readStorage(ordersStorageKey, [] as Order[]));
      setStorageReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (storageReady) {
      window.localStorage.setItem(productsStorageKey, JSON.stringify(products));
    }
  }, [products, storageReady]);

  useEffect(() => {
    if (storageReady) {
      window.localStorage.setItem(ordersStorageKey, JSON.stringify(orders));
    }
  }, [orders, storageReady]);

  const value = useMemo<CartContextValue>(() => {
    const cartItems = products
      .map((product) => ({ product, quantity: cart[product.id] || 0 }))
      .filter((item) => item.quantity > 0);
    const itemCount = cartItems.reduce(
      (total, item) => total + item.quantity,
      0,
    );
    const subtotal = cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
    const deliveryFee = deliveryMode === "express" ? 50 : 0;
    const handlingFee = itemCount > 0 ? 5 : 0;
    const total = subtotal + deliveryFee + handlingFee;

    return {
      area,
      cart,
      cartItems,
      customer,
      deliveryFee,
      deliveryMode,
      handlingFee,
      itemCount,
      orders,
      paymentMethod,
      products,
      subtotal,
      total,
      addItem(productId) {
        setCart((current) => ({
          ...current,
          [productId]: (current[productId] || 0) + 1,
        }));
      },
      clearCart() {
        setCart({});
      },
      createOrder() {
        if (!cartItems.length) {
          return null;
        }

        const order: Order = {
          id: `GF-${Date.now().toString().slice(-6)}`,
          area,
          createdAt: new Date().toISOString(),
          customer,
          deliveryMode,
          items: cartItems,
          paymentMethod,
          paymentStatus:
            paymentMethod === "Cash on Delivery" ? "Cash pending" : "Manual pending",
          status: "New",
          subtotal,
          total,
        };

        setOrders((current) => [order, ...current]);
        setCart({});
        return order;
      },
      removeItem(productId) {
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
      },
      saveProduct(productInput) {
        setProducts((current) => {
          if (productInput.id) {
            return current.map((product) =>
              product.id === productInput.id
                ? ({ ...productInput, id: productInput.id } as Product)
                : product,
            );
          }

          const nextId = Math.max(...current.map((product) => product.id), 0) + 1;
          return [...current, { ...productInput, id: nextId }];
        });
      },
      setArea,
      setCustomer,
      setDeliveryMode,
      setPaymentMethod,
      updateOrderStatus(orderId, status) {
        setOrders((current) =>
          current.map((order) =>
            order.id === orderId ? { ...order, status } : order,
          ),
        );
      },
    };
  }, [
    area,
    cart,
    customer,
    deliveryMode,
    orders,
    paymentMethod,
    products,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
