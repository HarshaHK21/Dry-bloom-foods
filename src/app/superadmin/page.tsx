import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SuperadminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== "superadmin") {
    redirect("/login");
  }

  return (
    <main className="container" style={{ padding: "4rem 0" }}>
      <h1 style={{ color: "var(--primary-dark)", marginBottom: "3rem" }}>Superadmin Control Panel</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "3rem" }}>
        <div style={{ backgroundColor: "#fff", border: "1px solid var(--background-highlight)", borderRadius: "12px", padding: "2rem" }}>
          <h2 style={{ marginBottom: "1.5rem" }}>Financial Dashboard</h2>
          <div style={{ padding: "2rem", backgroundColor: "var(--background-highlight)", borderRadius: "8px", textAlign: "center", marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "1rem", opacity: 0.8 }}>Total Revenue (MTD)</div>
            <div style={{ fontSize: "2.5rem", fontWeight: "bold", color: "var(--primary-dark)" }}>Rs. 452,300</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0" }}>
            <span>Orders this month:</span>
            <strong>124</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0" }}>
            <span>Average Order Value:</span>
            <strong>Rs. 3,647</strong>
          </div>
        </div>

        <div style={{ backgroundColor: "#fff", border: "1px solid var(--background-highlight)", borderRadius: "12px", padding: "2rem" }}>
          <h2 style={{ marginBottom: "1.5rem" }}>Site Settings</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ padding: "1rem", border: "1px solid #eee", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>Shipping Zones</strong>
                <p style={{ fontSize: "0.8rem", color: "rgba(0,0,0,0.6)" }}>Configure rates by district</p>
              </div>
              <button style={{ color: "var(--primary-cta)", background: "none" }}>Configure</button>
            </div>
            <div style={{ padding: "1rem", border: "1px solid #eee", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>Payment Gateways</strong>
                <p style={{ fontSize: "0.8rem", color: "rgba(0,0,0,0.6)" }}>PayHere, Webxpay, COD</p>
              </div>
              <button style={{ color: "var(--primary-cta)", background: "none" }}>Manage Keys</button>
            </div>
            <div style={{ padding: "1rem", border: "1px solid #eee", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>User Accounts</strong>
                <p style={{ fontSize: "0.8rem", color: "rgba(0,0,0,0.6)" }}>Manage Admin/Customer access</p>
              </div>
              <button style={{ color: "var(--primary-cta)", background: "none" }}>Manage</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
