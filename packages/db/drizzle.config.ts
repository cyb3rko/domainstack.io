import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url:
      (process.env.DATABASE_URL as string) ||
      "postgresql://local:local@localhost:5432/domainstack",
  },
});
