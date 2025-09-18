import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { supplierValidationSchema } from '@/validations/supplierValidation';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") as string) || 0;
  const pageSize = parseInt(searchParams.get("pageSize") as string) || 10;

  const skip = page * pageSize;
  const take = pageSize;

  const [suppliers, totalSuppliers] = await Promise.all([
    prisma.supplier.findMany({
      skip,
      take,
      orderBy: [
        {
          createdAt: 'desc'
        }
      ]
    }),
    prisma.supplier.count()
  ]);

  const totalPages = Math.ceil(totalSuppliers / pageSize);

  return NextResponse.json({
    data: suppliers,
    total: totalSuppliers,
    page,
    pageSize,
    totalPages,
  }, { status: 200 });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    await supplierValidationSchema.validate(body);

    const { name, email, category, description } = body;

    const supplierExists = await prisma.supplier.findMany({
      where: {
        email
      }
    });

    if (supplierExists.length > 0) {
      return NextResponse.json({ error: 'Supplier already exists' }, { status: 400 });
    }

    const supplier = await prisma.supplier.create({
      data: {
        name,
        email,
        category,
        description
      }
    });

    return NextResponse.json(supplier, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
