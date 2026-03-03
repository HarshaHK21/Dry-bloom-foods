import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { products } from "@/data/products";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || ((session.user as any).role !== "admin" && (session.user as any).role !== "superadmin")) {
    redirect("/login");
  }

  return (
    <main className="container" style={{ padding: "4rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
        <h1 style={{ color: "var(--primary-dark)" }}>Admin Dashboard</h1>
        <div style={{ padding: "0.5rem 1rem", backgroundColor: "var(--background-highlight)", borderRadius: "8px", fontWeight: "bold" }}>
          Inventory Management
        </div>
      </div>

      <div style={{ backgroundColor: "#fff", border: "1px solid var(--background-highlight)", borderRadius: "12px", padding: "2rem", marginBottom: "3rem" }}>
        <h2 style={{ marginBottom: "1.5rem" }}>Quick Stats</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
          <div style={{ padding: "1.5rem", border: "1px solid #eee", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.9rem", color: "rgba(0,0,0,0.6)" }}>Total Products</div>
            <div style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--primary-cta)" }}>{products.length}</div>
          </div>
          <div style={{ padding: "1.5rem", border: "1px solid #eee", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.9rem", color: "rgba(0,0,0,0.6)" }}>Active Orders</div>
            <div style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--secondary-accent)" }}>12</div>
          </div>
          <div style={{ padding: "1.5rem", border: "1px solid #eee", borderRadius: "8px" }}>
            <div style={{ fontSize: "0.9rem", color: "rgba(0,0,0,0.6)" }}>Low Stock Items</div>
            <div style={{ fontSize: "2rem", fontWeight: "bold", color: "orange" }}>3</div>
          </div>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid var(--background-highlight)" }}>
              <th style={{ padding: "1rem" }}>Product Name</th>
              <th style={{ padding: "1rem" }}>Category</th>
              <th style={{ padding: "1rem" }}>Price (LKR)</th>
              <th style={{ padding: "1rem" }}>Stock (Units)</th>
              <th style={{ padding: "1rem" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "1rem" }}>{product.name}</td>
                <td style={{ padding: "1rem" }}>{product.category}</td>
                <td style={{ padding: "1rem" }}>{product.price.toLocaleString()}</td>
                <td style={{ padding: "1rem" }}>50+</td>
                <td style={{ padding: "1rem" }}>
                  <button style={{ marginRight: "1rem", color: "var(--primary-cta)", background: "none" }}>Edit</button>
                  <button style={{ color: "red", background: "none" }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
