import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    { name: "Delivery & Errands", icon: "📦" },
    { name: "Cleaning", icon: "🧹" },
    { name: "Repairs & Handyman", icon: "🔧" },
    { name: "Tutoring & Teaching", icon: "📚" },
    { name: "Tech & IT Help", icon: "💻" },
    { name: "Creative & Design", icon: "🎨" },
    { name: "Moving & Lifting", icon: "💪" },
    { name: "Pet Care", icon: "🐾" },
    { name: "Cooking & Catering", icon: "🍱" },
    { name: "Other Odd Jobs", icon: "⚔️" },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    });
  }

  console.log("✅ Categories seeded!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());