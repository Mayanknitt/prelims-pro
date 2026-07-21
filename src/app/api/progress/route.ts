import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const [subjectProgress, recentQuizzes, overallStats] = await Promise.all([
      // Subject-wise progress
      prisma.userProgress.findMany({
        where: { userId },
        include: {
          subject: {
            select: { name: true, slug: true },
          },
          topic: {
            select: { name: true },
          },
        },
        orderBy: { lastPracticed: "desc" },
      }),

      // Recent quiz attempts
      prisma.quizAttempt.findMany({
        where: {
          userId,
          status: "COMPLETED",
        },
        orderBy: { completedAt: "desc" },
        take: 10,
        include: {
          subject: {
            select: { name: true },
          },
        },
      }),

      // Overall stats
      prisma.userProgress.aggregate({
        where: { userId },
        _sum: {
          totalQuestions: true,
          correctAnswers: true,
          incorrectAnswers: true,
        },
      }),
    ]);

    return NextResponse.json({
      subjectProgress,
      recentQuizzes,
      overallStats: {
        totalQuestions: overallStats._sum.totalQuestions || 0,
        correctAnswers: overallStats._sum.correctAnswers || 0,
        incorrectAnswers: overallStats._sum.incorrectAnswers || 0,
        accuracy:
          (overallStats._sum.totalQuestions ?? 0) > 0
            ? Math.round(
                ((overallStats._sum.correctAnswers ?? 0) /
                  (overallStats._sum.totalQuestions ?? 1)) *
                  100
              )
            : 0,
      },
    });
  } catch (error) {
    console.error("Error fetching progress:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
