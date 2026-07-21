import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const subjectId = searchParams.get("subjectId");
    const topicId = searchParams.get("topicId");
    const difficulty = searchParams.get("difficulty");
    const limit = Math.min(parseInt(searchParams.get("limit") || "10"), 50);

    const where: any = {
      status: "PUBLISHED",
    };

    if (subjectId) where.subjectId = subjectId;
    if (topicId) where.topicId = topicId;
    if (difficulty) where.difficulty = difficulty;

    // Get random questions using a simple approach
    const questionCount = await prisma.question.count({ where });
    const skip = Math.max(0, Math.floor(Math.random() * questionCount) - limit);

    const questions = await prisma.question.findMany({
      where,
      take: limit,
      skip,
      include: {
        options: {
          orderBy: { label: "asc" },
        },
        subject: {
          select: { name: true },
        },
        topic: {
          select: { name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ questions });
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
