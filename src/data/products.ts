export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  weight: string;
  category: string;
  benefits: string[];
  ingredients: string[];
  instructions: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "pineapple",
    name: "Premium Dehydrated Pineapple",
    description: "Nature's Candy. No Added Sugar. Premium dehydrated pineapple slices sourced locally from Sri Lankan farms.",
    price: 1500, // Example price in LKR
    weight: "500g",
    category: "Fruits",
    benefits: ["Rich in Vitamin C", "No artificial preservatives", "100% Natural"],
    ingredients: ["100% Dehydrated Pineapple"],
    instructions: "Can be consumed as a snack or rehydrated in water/juice for 10-15 minutes.",
    image: "/images/pineapple.jpg"
  },
  {
    id: "mint",
    name: "Dehydrated Mint Leaves",
    description: "Fragrant and fresh dehydrated mint leaves, perfect for teas and culinary uses.",
    price: 800,
    weight: "500g",
    category: "Herbs",
    benefits: ["Aid digestion", "Refreshing aroma"],
    ingredients: ["100% Dehydrated Mint Leaves"],
    instructions: "Steep in hot water for 3-5 minutes for mint tea.",
    image: "/images/mint.jpg"
  },
  {
    id: "moringa",
    name: "Dehydrated Moringa",
    description: "Superfood moringa leaves, carefully dehydrated to preserve nutritional value.",
    price: 1200,
    weight: "500g",
    category: "Superfoods",
    benefits: ["High in antioxidants", "Immunity booster"],
    ingredients: ["100% Dehydrated Moringa Leaves"],
    instructions: "Add to smoothies, curries or steep as tea.",
    image: "/images/moringa.jpg"
  },
  {
    id: "cinnamon",
    name: "Ceylon Cinnamon",
    description: "Authentic Ceylon Cinnamon, known for its unique flavor and health benefits.",
    price: 2500,
    weight: "500g",
    category: "Spices",
    benefits: ["Regulates blood sugar", "Anti-inflammatory"],
    ingredients: ["100% Ceylon Cinnamon"],
    instructions: "Use in cooking, baking or as a tea infusion.",
    image: "/images/cinnamon.jpg"
  },
  {
    id: "curry-leaves",
    name: "Dehydrated Curry Leaves",
    description: "Essential Sri Lankan herb, dehydrated for long-lasting freshness.",
    price: 600,
    weight: "500g",
    category: "Herbs",
    benefits: ["Rich in antioxidants", "Promotes hair health"],
    ingredients: ["100% Dehydrated Curry Leaves"],
    instructions: "Add to tempering or directly into curries.",
    image: "/images/curry-leaves.jpg"
  },
  {
    id: "rampe",
    name: "Dehydrated Rampe (Pandan Leaves)",
    description: "Aromatic pandan leaves, perfect for adding fragrance to rice and curries.",
    price: 600,
    weight: "500g",
    category: "Herbs",
    benefits: ["Natural aroma", "Antioxidant properties"],
    ingredients: ["100% Dehydrated Rampe Leaves"],
    instructions: "Add to rice during cooking or into curries.",
    image: "/images/rampe.jpg"
  },
  {
    id: "mature-jackfruit",
    name: "Dehydrated Mature Jackfruit (Kos)",
    description: "Nutritious mature jackfruit, a staple in Sri Lankan cuisine.",
    price: 1000,
    weight: "500g",
    category: "Vegetables",
    benefits: ["High fiber", "Energy booster"],
    ingredients: ["100% Dehydrated Mature Jackfruit"],
    instructions: "Soak in water for 30-40 minutes before cooking.",
    image: "/images/kos.jpg"
  },
  {
    id: "young-jackfruit",
    name: "Dehydrated Young Jackfruit (Polos)",
    description: "Young jackfruit, often used as a meat substitute in vegan dishes.",
    price: 1100,
    weight: "500g",
    category: "Vegetables",
    benefits: ["Excellent texture", "Nutrient dense"],
    ingredients: ["100% Dehydrated Young Jackfruit"],
    instructions: "Soak in water for 30-40 minutes before cooking.",
    image: "/images/polos.jpg"
  },
  {
    id: "breadfruit",
    name: "Dehydrated Breadfruit (Del)",
    description: "Delicious and versatile breadfruit, dehydrated for your convenience.",
    price: 950,
    weight: "500g",
    category: "Vegetables",
    benefits: ["Complex carbohydrates", "Rich in minerals"],
    ingredients: ["100% Dehydrated Breadfruit"],
    instructions: "Soak in water for 30 minutes before frying or cooking in curries.",
    image: "/images/del.jpg"
  },
  {
    id: "kohila-roots",
    name: "Dehydrated Kohila Roots",
    description: "High-fiber kohila roots, known for their digestive benefits.",
    price: 850,
    weight: "500g",
    category: "Vegetables",
    benefits: ["High fiber content", "Good for digestion"],
    ingredients: ["100% Dehydrated Kohila Roots"],
    instructions: "Soak for 20-30 minutes and cook as a curry or salad.",
    image: "/images/kohila.jpg"
  }
];
