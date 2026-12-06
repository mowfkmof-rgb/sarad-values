// Creates (or updates) the first admin account from ADMIN_EMAIL / ADMIN_PASSWORD.
// Run: npm run db:seed
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 8) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) before seeding.");
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await db.user.upsert({
    where: { email },
    update: { role: "ADMIN", passwordHash },
    create: { email, name: "مدير سُراد", phone: "0500000000", role: "ADMIN", passwordHash },
  });
  console.log(`Admin ready: ${email}`);
}

main().finally(() => db.$disconnect());
