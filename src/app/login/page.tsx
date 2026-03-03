"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid credentials");
    } else {
      router.push("/");
    }
  };

  return (
    <main className="container" style={{ padding: "4rem 0", maxWidth: "400px" }}>
      <div style={{ 
        padding: "2rem", 
        border: "1px solid var(--background-highlight)", 
        borderRadius: "12px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)"
      }}>
        <h1 style={{ marginBottom: "2rem", textAlign: "center", color: "var(--primary-dark)" }}>Login</h1>
        
        {error && (
          <div style={{ color: "red", marginBottom: "1rem", textAlign: "center" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "0.8rem", borderRadius: "4px", border: "1px solid #ccc" }}
              required
            />
          </div>
          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: "0.8rem", borderRadius: "4px", border: "1px solid #ccc" }}
              required
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: "100%", padding: "1rem" }}>
            Sign In
          </button>
        </form>

        <div style={{ marginTop: "2rem", fontSize: "0.9rem", color: "rgba(0,0,0,0.6)" }}>
          <p>Demo accounts:</p>
          <ul style={{ listStyle: "none", marginTop: "0.5rem" }}>
            <li>customer@example.com / password</li>
            <li>admin@example.com / password</li>
            <li>superadmin@example.com / password</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
