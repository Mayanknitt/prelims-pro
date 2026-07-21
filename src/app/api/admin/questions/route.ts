import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

// Create a new question
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { subject, topic, difficulty, text, explanation, options } = await req.json();

    if (!subject || !text || !options || options.length < 2) {
      return NextResponse.json(
        { error: "Subject, question text, and at least 2 options are required" },
        { status: 400 }
      );
    }

    // Find or create subject
    let subjectRecord = await prisma.subject.findFirst({
      where: { name: { equals: subject, mode: "insensitive" } },
    });

    if (!subjectRecord) {
      subjectRecord = await prisma.subject.create({
        data: {
          name: subject,
          slug: subject.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          displayOrder: 99,
        },
      });
    }

    // Find or create topic
    let topicRecord = null;
    if (topic) {
      topicRecord = await prisma.topic.findFirst({
        where: {
          name: { equals: topic, mode: "insensitive" },
          subjectId: subjectRecord.id,
        },
      });

      if (!topicRecord) {
        topicRecord = await prisma.topic.create({
          data: {
            name: topic,
            slug: topic.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            subjectId: subjectRecord.id,
            displayOrder: 99,
          },
        });
      }
    }

    const question = await prisma.question.create({
      data: {
        text,
        explanation: explanation || null,
        difficulty: difficulty || "MEDIUM",
        status: "PUBLISHED",
        subjectId: subjectRecord.id,
        topicId: topicRecord?.id || null,
        options: {
          create: options.map((opt: any) => ({
            label: opt.label,
            text: opt.text,
            isCorrect: opt.isCorrect || false,
          })),
        },
      },
      include: {
        options: true,
        subject: { select: { name: true } },
        topic: { select: { name: true } },
      },
    });

    return NextResponse.json({ question }, { status: 201 });
  } catch (error) {
    console.error("Error creating question:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// List all questions (for admin)
export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = Math.min(parseInt(searchParams.get("limit") || "50"), 100);
    const skip = (page - 1) * limit;

    const [questions, total] = await Promise.all([
      prisma.question.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          options: true,
          subject: { select: { name: true, slug: true } },
          topic: { select: { name: true } },
          _count: { select: { bookmarks: true, userAnswers: true } },
        },
      }),
      prisma.question.count(),
    ]);

    return NextResponse.json({
      questions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error listing questions:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
