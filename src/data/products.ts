export type Product = {
  id: string;
  name: string;
  weight: string;
  price: number;
  stock: number;
  image: string;
  available: boolean;
};

/**
 * Central product configuration for Dry Bloom Foods MVP.
 *
 * Note: Product photographs are not yet present in `public/`.
 * `image` is left empty (`""`) until real product photography is added
 * in Phase 2 (for example under `public/products/`).
 */
export const PRODUCTS: Product[] = [
  {
    id: "murunga",
    name: "Murunga (Moringa Tea)",
    weight: "100g",
    price: 800,
    stock: 10,
    image: "/products/Murunga (Moringa Tea).jpeg",
    available: true,
  },
  {
    id: "karapincha",
    name: "Karapincha tea",
    weight: "100g",
    price: 1100,
    stock: 10,
    image: "/products/Karapincha tea.jpeg",
    available: true,
  },
  {
    id: "polpala",
    name: "Polpala (Ouret lanata) Tea",
    weight: "100g",
    price: 550,
    stock: 10,
    image: "/products/Polpala (Ouret lanata) Tea.jpeg",
    available: true,
  },
];
