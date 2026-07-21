import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// Create a new quiz attempt
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { subjectId, topicId, questionCount = 10 } = await req.json();

    // Fetch random questions
    const where: any = { status: "PUBLISHED" };
    if (subjectId) where.subjectId = subjectId;
    if (topicId) where.topicId = topicId;

    const questions = await prisma.question.findMany({
      where,
      take: questionCount,
      orderBy: { createdAt: "desc" },
      include: {
        options: {
          orderBy: { label: "asc" },
        },
      },
    });

    // Create quiz attempt
    const quizAttempt = await prisma.quizAttempt.create({
      data: {
        userId: session.user.id,
        subjectId: subjectId || null,
        topicId: topicId || null,
        questionCount: questions.length,
        status: "IN_PROGRESS",
        questions: {
          create: questions.map((q, idx) => ({
            questionId: q.id,
            displayOrder: idx + 1,
          })),
        },
      },
      include: {
        questions: {
          include: {
            question: {
              include: {
                options: {
                  orderBy: { label: "asc" },
                },
              },
            },
          },
          orderBy: { displayOrder: "asc" },
        },
      },
    });

    return NextResponse.json({ quizAttempt }, { status: 201 });
  } catch (error) {
    console.error("Error creating quiz:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Get quiz history for a user
export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const quizAttempts = await prisma.quizAttempt.findMany({
      where: { userId: session.user.id },
      orderBy: { startedAt: "desc" },
      take: 20,
      include: {
        subject: {
          select: { name: true, slug: true },
        },
        topic: {
          select: { name: true },
        },
      },
    });

    return NextResponse.json({ quizAttempts });
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
