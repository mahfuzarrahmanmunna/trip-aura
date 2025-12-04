// src/app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

// Configure NextAuth.js
const handler = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        CredentialsProvider({
            // The name to display on the sign-in form (e.g., "Sign in with...")
            name: "credentials",
            // The credentials are used to generate a suitable form on the sign-in page.
            credentials: {
                email: { label: "Email", type: "email", placeholder: "john@example.com" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials, req) {
                // You need to provide your own logic here that takes the credentials
                // submitted and returns either a object representing a user or value
                // that is false/null if the credentials are invalid.

                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                // Find user in the database
                const user = await prisma.user.findUnique({
                    where: {
                        email: credentials.email,
                    },
                });

                // If user doesn't exist or has no password, return null
                if (!user || !user?.password) {
                    return null;
                }

                // Compare the provided password with the hashed password in the database
                const isPasswordValid = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                // If passwords don't match, return null
                if (!isPasswordValid) {
                    return null;
                }

                // If everything is okay, return the user object
                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                };
            },
        }),
        // Add other providers like Google here if needed
        // GoogleProvider({
        //   clientId: process.env.GOOGLE_CLIENT_ID,
        //   clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        // }),
    ],
    session: {
        strategy: "jwt", // Use JWTs for sessions
    },
    callbacks: {
        // This callback is called whenever a JWT is created or updated.
        async jwt({ token, user }) {
            // Persist the user ID from the database to the token
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        // This callback is called whenever a session is checked.
        async session({ session, token }) {
            // Persist the user ID from the token to the session
            if (token) {
                session.user.id = token.id;
            }
            return session;
        },
    },
    pages: {
        signIn: '/login', // Redirect to custom login page
        // You can also define other pages like signUp, error, etc.
    },
});

// Export the handler for both GET and POST requests
export { handler as GET, handler as POST };