import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('NatAdmin2025!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nataivoice.com' },
    update: {},
    create: {
      email: 'admin@nataivoice.com',
      name: 'Natwar Upadhyay (Admin)',
      hashedPassword,
      role: 'admin',
      emailVerified: true,
      planType: 'enterprise',
    },
  });
  console.log('Admin user created:', admin);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
