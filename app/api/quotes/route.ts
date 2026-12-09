import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const quote = await prisma.quoteRequest.create({
      data: {
        fullName: body.fullName,
        phone: body.phone,
        location: body.location,
        serviceType: body.serviceType,
        dimensions: body.dimensions,
        material: body.material,
        description: body.description,
      },
    });
    return NextResponse.json(quote, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create quote" }, { status: 500 });
  }
}
