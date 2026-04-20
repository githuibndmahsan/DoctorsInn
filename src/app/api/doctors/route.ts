import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const doctors = await prisma.doctor.findMany({
      include: { user: true }
    });
    return NextResponse.json(doctors);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, specialization, experience, qualification, fee, clinicName, availability, verified } = body;

    // Create user and doctor profile in a transaction
    const result = await prisma.user.create({
      data: {
        name,
        email,
        role: 'DOCTOR',
        doctorProfile: {
          create: {
            specialization,
            experience: parseInt(experience.toString()),
            qualification,
            fee: parseFloat(fee.toString()),
            clinicName,
            availability,
            verified: verified || false,
            image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
          }
        }
      },
      include: {
        doctorProfile: true
      }
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
