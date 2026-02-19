import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI environment variable is not defined. Please add it to your .env.local file.");
}

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    // Optional: if you don't provide a client, database transactions won't be enabled.
    client
  }),
  emailAndPassword: { 
    enabled: true, 
  }, 
  socialProviders: {
    google: { 
        clientId: process.env.GOOGLE_CLIENT_ID as string, 
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
    }, 
    discord: { 
      clientId: process.env.DISCORD_CLIENT_ID as string, 
      clientSecret: process.env.DISCORD_CLIENT_SECRET as string, 
   }, 
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 24 * 7, 
    },
  },
  plugins: [
   nextCookies() 
  ]
});