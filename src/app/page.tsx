import { products } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <main>
      <section className="hero gradient-bg">
        <div className="container hero-content">
          <h1>Nature's Candy, No Added Sugar</h1>
          <p>
            Experience the pure taste of Sri Lanka with our premium dehydrated 
            fruits, herbs, and vegetables. Locally sourced and 100% natural.
          </p>
          <button className="btn-primary" style={{ padding: "1rem 2rem", fontSize: "1.1rem" }}>
            Shop Our Catalog
          </button>
        </div>
      </section>

      <section className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "2.5rem", color: "var(--primary-dark)" }}>Featured Products</h2>
          <div style={{ width: "60px", height: "4px", backgroundColor: "var(--secondary-accent)", margin: "1rem auto" }}></div>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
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
                  {product.description.substring(0, 80)}...
                </p>
                <div className="product-price">
                  Rs. {product.price.toLocaleString()}
                </div>
                <AddToCartButton product={product} style={{ width: "100%", padding: "0.8rem" }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <a href="/shop" style={{ 
            color: "var(--primary-cta)", 
            fontWeight: "bold", 
            textDecoration: "underline" 
          }}>
            View All Products
          </a>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--background-highlight)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ marginBottom: "1.5rem" }}>Why Dry Bloom Foods?</h2>
          <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "2rem", marginTop: "3rem" }}>
            <div style={{ maxWidth: "300px" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🍃</div>
              <h3>100% Natural</h3>
              <p>No added sugars, preservatives, or artificial colors. Just pure nature.</p>
            </div>
            <div style={{ maxWidth: "300px" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>🇱🇰</div>
              <h3>Locally Sourced</h3>
              <p>Directly from farmers in the Dambulla region, supporting local communities.</p>
            </div>
            <div style={{ maxWidth: "300px" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>📦</div>
              <h3>Premium Quality</h3>
              <p>Carefully dehydrated and packed in 500g pouches to preserve flavor and nutrition.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
