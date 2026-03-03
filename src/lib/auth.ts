import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "user@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Mocking user roles for MVP
        const users = [
          { id: "1", name: "Customer User", email: "customer@example.com", password: "password", role: "customer" },
          { id: "2", name: "Admin User", email: "admin@example.com", password: "password", role: "admin" },
          { id: "3", name: "Super Admin", email: "superadmin@example.com", password: "password", role: "superadmin" },
        ];

        const user = users.find(u => u.email === credentials?.email && u.password === credentials?.password);

        if (user) {
          return { id: user.id, name: user.name, email: user.email, role: user.role };
        }
        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
