const { PrismaClient } = require("@prisma/client");
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  const existingUser = await prisma.user.findFirst({
    where: { username: "admin" },
  });

  if (!existingUser) {
    await prisma.user.create({
      data: {
        username: "admin",
        password: hashedPassword,
      },
    });
    console.log("Admin user created successfully");
  } else {
    console.log("Admin user already exists.Skipping creation");
  }

  const existingTask = await prisma.task.findFirst({
    where: { title: "Sample Task" },
  });

  if (!existingTask) {
    await prisma.task.create({
      data: {
        title: "Sample Task",
        description: "This is a sample task",
        due_date: new Date(),
        status: "PENDING",
        user_id: 1,
      },
    });
    console.log("Sample task created successfully");
  } else {
    console.log("Sample task already exists. Skipping creation");
  }
}
main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
