import bcrypt from "bcrypt";
import prisma from "../config/prisma.js";

async function main() {
  const password = await bcrypt.hash("123456", 10);

  // HR
  await prisma.user.upsert({
    where: { email: "hr@drdo.com" },
    update: {},
    create: {
      name: "HR Admin",
      email: "hr@drdo.com",
      password,
      role: "HR",
    },
  });

  // Mentor
  await prisma.user.upsert({
    where: { email: "mentor@drdo.com" },
    update: {},
    create: {
      name: "Mentor",
      email: "mentor@drdo.com",
      password,
      role: "MENTOR",
    },
  });

  console.log("✅ Users seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });