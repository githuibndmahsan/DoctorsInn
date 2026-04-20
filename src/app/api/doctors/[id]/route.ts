import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const doctor = await prisma.doctor.findUnique({
      where: { id },
      include: { user: true }
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    return NextResponse.json(doctor);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const { name, specialization, experience, qualification, fee, clinicName, availability, verified } = body;

    // Update doctor and user (name) in a transaction
    const existingDoctor = await prisma.doctor.findUnique({
      where: { id },
      select: { userId: true }
    });

    if (!existingDoctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    const result = await prisma.doctor.update({
      where: { id },
      data: {
        specialization,
        experience: parseInt(experience.toString()),
        qualification,
        fee: parseFloat(fee.toString()),
        clinicName,
        availability,
        verified,
        user: {
          update: {
            name
          }
        }
      },
      include: {
        user: true
      }
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    // We might want to delete the user as well if this is a doctor-only system
    const doctor = await prisma.doctor.findUnique({
      where: { id },
      select: { userId: true }
    });

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    // Delete doctor profile then user
    await prisma.doctor.delete({ where: { id } });
    await prisma.user.delete({ where: { id: doctor.userId } });

    return NextResponse.json({ message: 'Doctor deleted successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
