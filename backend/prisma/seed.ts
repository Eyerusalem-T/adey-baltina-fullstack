import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // --- Admin account ---
  const adminEmail = 'eyerusalem0201@gmail.com';
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || 'amen2127';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: Role.ADMIN },
    create: {
      email: adminEmail,
      password: hashedPassword,
      fullName: 'Adey Baltina Admin',
      role: Role.ADMIN,
    },
  });

  console.log(`Admin ready: ${adminEmail} (change ADMIN_SEED_PASSWORD in .env before first login!)`);

  // --- Sample categories ---
  const categories = [
    { name: "Shiro", slug: "Shiro" },
    { name: "Berbere", slug: "Berbere" },
    { name: "Mitimita", slug: "mitimita" },
    { name: "Honey", slug: "honey" },
    { name: "Coffee", slug: "coffee" },
    { name: "Tea", slug: "tea" },
    { name: "Oilseeds", slug: "oilseeds" },
  ];

  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
  }

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
