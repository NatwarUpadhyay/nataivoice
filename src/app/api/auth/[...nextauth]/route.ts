import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        const user = await prisma.user.findUnique({ where: { email: credentials.email } });
        if (!user || !user.hashedPassword) {
          return null;
        }
        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.hashedPassword
        );
        if (!isPasswordValid) {
          return null;
        }
        return {
          id: user.id,
          email: user.email,
          name: user.name ?? undefined,
          planType: user.planType,
          trialStarted: user.trialStarted ?? undefined,
          trialEnded: user.trialEnded ?? undefined,
          role: user.role ?? "user",
        } as any;
      },
    }),
  ],
  pages: {
    signIn: "/login",
    // signUp custom page will be handled via our own form
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        (token as any).planType = (user as any).planType;
        (token as any).trialStarted = (user as any).trialStarted ?? null;
        (token as any).trialEnded = (user as any).trialEnded ?? null;
        (token as any).role = (user as any).role ?? "user";
      }
      return token as any;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).planType = (token as any).planType;
        (session.user as any).trialStarted = (token as any).trialStarted ?? null;
        (session.user as any).trialEnded = (token as any).trialEnded ?? null;
        (session.user as any).role = (token as any).role ?? "user";
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
