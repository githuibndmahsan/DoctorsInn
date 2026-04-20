require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categories = [
  'General Physician',
  'Dermatologist',
  'Gynecologist',
  'Cardiologist',
  'Child Specialist',
  'Orthopedic Surgeon',
  'Neurologist',
  'Psychiatrist',
];

async function main() {
  console.log('Seeding fake doctors...');

  // Clear existing data
  await prisma.doctor.deleteMany({});
  await prisma.user.deleteMany({});

  for (const category of categories) {
    for (let i = 1; i <= 3; i++) {
      const name = `Dr. Fake ${category} ${i}`;
      const email = `${name.toLowerCase().replace(/ /g, '.')}@example.com`;

      const user = await prisma.user.create({
        data: {
          name,
          email,
          role: 'DOCTOR',
          doctorProfile: {
            create: {
              specialization: category,
              experience: 5 + Math.floor(Math.random() * 20),
              qualification: i % 2 === 0 ? 'MBBS, FCPS' : 'MBBS, MD',
              fee: 1000 + Math.floor(Math.random() * 4000),
              rating: 4 + Math.random(),
              verified: true,
              clinicName: 'City Medical Center',
              availability: 'Mon-Fri, 9am-5pm',
              image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
            },
          },
        },
      });
    }
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
