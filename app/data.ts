export type CategoryId =
  | "all"
  | "vegetables"
  | "fruits"
  | "greens"
  | "chicken"
  | "mutton"
  | "fish";

export type Product = {
  id: number;
  name: string;
  category: Exclude<CategoryId, "all">;
  price: number;
  unit: string;
  image: string;
  badge?: string;
  prep: string;
};

export const categories: {
  id: CategoryId;
  name: string;
  icon: string;
}[] = [
  { id: "all", name: "All", icon: "🛍️" },
  { id: "vegetables", name: "Cut Vegetables", icon: "🥬" },
  { id: "fruits", name: "Cut Fruits", icon: "🍎" },
  { id: "greens", name: "Green Leaves", icon: "🥗" },
  { id: "chicken", name: "Cut Chicken", icon: "🍗" },
  { id: "mutton", name: "Cut Mutton", icon: "🥩" },
  { id: "fish", name: "Fish & Seafood", icon: "🐟" },
];

export const featuredDeals = [
  {
    title: "Fresh Veggies",
    subtitle: "Up to 30% OFF",
    className: "bg-[#d9f8e2]",
  },
  {
    title: "Fruits Special",
    subtitle: "Buy 1 Get 1",
    className: "bg-[#ffedcf]",
  },
  {
    title: "Meat Combo",
    subtitle: "Save Rs 200",
    className: "bg-[#ffe0e1]",
  },
  {
    title: "Weekend Deal",
    subtitle: "Flat 25% OFF",
    className: "bg-[#f0e2ff]",
  },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Tomato Diced",
    category: "vegetables",
    price: 40,
    unit: "500g",
    prep: "Washed and diced",
    badge: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Tomato Chopped",
    category: "vegetables",
    price: 38,
    unit: "500g",
    prep: "Fine cooking cut",
    image:
      "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Onion Peeled",
    category: "vegetables",
    price: 35,
    unit: "500g",
    prep: "Ready for cooking",
    badge: "15% OFF",
    image:
      "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Onion Diced",
    category: "vegetables",
    price: 40,
    unit: "500g",
    prep: "Medium cubes",
    image:
      "https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Onion Diced Very Small",
    category: "vegetables",
    price: 42,
    unit: "500g",
    prep: "Tiny curry cut",
    image:
      "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Watermelon Cubes",
    category: "fruits",
    price: 50,
    unit: "500g",
    prep: "Seedless chilled pack",
    badge: "10% OFF",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784720?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    name: "Pineapple Chunks",
    category: "fruits",
    price: 70,
    unit: "500g",
    prep: "Sweet core removed",
    image:
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    name: "Papaya Cubes",
    category: "fruits",
    price: 45,
    unit: "500g",
    prep: "Breakfast ready",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 9,
    name: "Mango Slices",
    category: "fruits",
    price: 90,
    unit: "500g",
    prep: "Seasonal slices",
    badge: "15% OFF",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 10,
    name: "Fruit Salad Mix",
    category: "fruits",
    price: 150,
    unit: "1kg",
    prep: "Mixed seasonal bowl",
    image:
      "https://images.unsplash.com/photo-1482508809494-03688cd42e7e?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 11,
    name: "Spinach Chopped",
    category: "greens",
    price: 30,
    unit: "500g",
    prep: "Triple washed",
    badge: "5% OFF",
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 12,
    name: "Coriander Leaves Fresh",
    category: "greens",
    price: 20,
    unit: "250g",
    prep: "Clean leaves",
    image:
      "https://images.unsplash.com/photo-1599009434868-d12de71b7206?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 13,
    name: "Mint Leaves Fresh",
    category: "greens",
    price: 18,
    unit: "100g",
    prep: "Clean leaves only",
    image:
      "https://images.unsplash.com/photo-1628556290319-0e6b1c5eeea2?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 14,
    name: "Chicken Curry Cut",
    category: "chicken",
    price: 195,
    unit: "500g",
    prep: "Clean curry pieces",
    badge: "20% OFF",
    image:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 15,
    name: "Chicken Breast Boneless",
    category: "chicken",
    price: 220,
    unit: "500g",
    prep: "Boneless cubes",
    image:
      "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 16,
    name: "Chicken Drumsticks",
    category: "chicken",
    price: 190,
    unit: "500g",
    prep: "Cleaned pieces",
    image:
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 17,
    name: "Mutton Curry Cut",
    category: "mutton",
    price: 450,
    unit: "500g",
    prep: "Curry pieces",
    badge: "15% OFF",
    image:
      "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 18,
    name: "Mutton Boneless",
    category: "mutton",
    price: 520,
    unit: "500g",
    prep: "Boneless cubes",
    image:
      "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 19,
    name: "Pomfret Cleaned",
    category: "fish",
    price: 280,
    unit: "500g",
    prep: "Cleaned whole fish",
    image:
      "https://images.unsplash.com/photo-1609559376851-9a995930702a?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 20,
    name: "Prawns Large Deveined",
    category: "fish",
    price: 350,
    unit: "250g",
    prep: "Deveined prawns",
    badge: "15% OFF",
    image:
      "https://images.unsplash.com/photo-1638189685037-594c346a8366?auto=format&fit=crop&w=700&q=80",
  },
];

export const deliveryAreas = [
  "Gachibowli",
  "Madhapur",
  "Kondapur",
  "Hitech City",
  "Kukatpally",
  "Jubilee Hills",
];
