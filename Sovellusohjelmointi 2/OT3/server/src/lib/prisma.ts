import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL || "file:./prisma/dev.db"; // tekoälyn ehdotus, kun palvelin meni koko ajan virheeseen, koska tietokantaa ei löytynyt. Nyt tietokanta löytyy ja palvelin toimii.

const adapter = new PrismaBetterSqlite3({ url: connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };

