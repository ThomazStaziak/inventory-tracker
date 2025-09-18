import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { supplierValidationSchema } from '@/validations/supplierValidation';

const prisma = new PrismaClient();

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const supplier = await prisma.supplier.findUnique({
      where: {
        id: parseInt(id as string)
      }
    });
  
    if (!supplier) {
      return NextResponse.json({ error: 'Supplier does not exists' }, { status: 400 });
    }

    const body = await req.json();

    await supplierValidationSchema.validate(body);

    const { name, email, category, description } = body;

    const updatedSupplier = await prisma.supplier.update({
      where: { id: parseInt(id as string) },
      data: { name, email, category, description }
    });

    return NextResponse.json(updatedSupplier, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }

}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;

  const supplier = await prisma.supplier.findUnique({
    where: {
      id: parseInt(id as string)
    }
  });

  if (!supplier) {
    return NextResponse.json({ error: 'Supplier does not exists' }, { status: 400 });
  }

  await prisma.supplier.delete({
    where: {
      id: parseInt(id as string)
    }
  });

  return NextResponse.json({ message: 'Supplier deleted' }, { status: 200 });
}
