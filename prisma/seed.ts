import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";
import bcrypt from "bcryptjs";
import path from "path";

const dbPath = path.resolve(process.cwd(), "prisma/dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@bunker.local" },
    update: {},
    create: {
      email: "admin@bunker.local",
      password: passwordHash,
      name: "Admin",
    },
  });

  const categories = [
    { name: "Web Development", slug: "web-development" },
    { name: "Design", slug: "design" },
    { name: "Marketing", slug: "marketing" },
    { name: "Consulting", slug: "consulting" },
    { name: "Content Creation", slug: "content-creation" },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }

  const webDev = await prisma.category.findUnique({ where: { slug: "web-development" } });
  if (webDev) {
    await prisma.product.upsert({
      where: { id: "demo-product-1" },
      update: {},
      create: {
        id: "demo-product-1",
        name: "Full-Stack Web App Development",
        description: "Complete web application built with modern stack. Includes frontend, backend, database design, and deployment.",
        price: 299,
        paymentLink: "https://example.com/pay",
        telegramLink: "https://t.me/yourusername",
        mediaUrl: "",
        mediaType: "image",
        featured: true,
        viewCount: 142,
        buyCount: 12,
        categoryId: webDev.id,
      },
    });
  }

  console.log("✅ Seed complete");
  console.log("   Admin: admin@bunker.local / admin123");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
