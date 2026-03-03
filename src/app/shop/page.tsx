import { products } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";

export default function ShopPage() {
  return (
    <main className="container" style={{ padding: "4rem 0" }}>
      <h1 style={{ marginBottom: "2rem", color: "var(--primary-dark)" }}>All Products</h1>
      
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              {product.name}
            </div>
            <div className="product-info">
              <span style={{ 
                backgroundColor: "var(--background-highlight)", 
                padding: "0.2rem 0.6rem", 
                borderRadius: "20px",
                fontSize: "0.8rem",
                color: "var(--primary-dark)",
                fontWeight: "bold"
              }}>
                {product.category}
              </span>
              <h3 style={{ marginTop: "1rem" }}>{product.name}</h3>
              <p style={{ fontSize: "0.9rem", color: "rgba(0,0,0,0.6)", minHeight: "3rem" }}>
                {product.description}
              </p>
              <div style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
                <strong>Packaging:</strong> {product.weight}
              </div>
              <div className="product-price">
                Rs. {product.price.toLocaleString()}
              </div>
              <AddToCartButton product={product} style={{ width: "100%", padding: "0.8rem" }} />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
