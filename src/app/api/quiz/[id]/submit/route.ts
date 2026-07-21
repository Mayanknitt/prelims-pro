import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const { answers, timeTaken } = await req.json();

    const quizAttempt = await prisma.quizAttempt.findUnique({
      where: { id },
      include: {
        questions: {
          include: {
            question: {
              include: {
                options: true,
              },
            },
          },
        },
      },
    });

    if (!quizAttempt || quizAttempt.userId !== session.user.id) {
      return NextResponse.json(
        { error: "Quiz attempt not found" },
        { status: 404 }
      );
    }

    // Calculate results
    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;

    // Create user answers
    for (const question of quizAttempt.questions) {
      const selectedOptionId = answers[question.questionId];
      const correctOption = question.question.options.find(
        (o) => o.isCorrect
      );

      if (!selectedOptionId) {
        skippedCount++;
      } else if (selectedOptionId === correctOption?.id) {
        correctCount++;
      } else {
        incorrectCount++;
      }

      // Save user answer
      await prisma.userAnswer.create({
        data: {
          userId: session.user.id,
          questionId: question.questionId,
          quizAttemptId: id,
          selectedOptionId: selectedOptionId || null,
          isCorrect: selectedOptionId
            ? selectedOptionId === correctOption?.id
            : null,
          timeTaken: timeTaken || null,
        },
      });
    }

    const totalAnswered = correctCount + incorrectCount;
    const score = totalAnswered > 0 ? (correctCount / quizAttempt.questionCount) * 100 : 0;

    // Update quiz attempt
    await prisma.quizAttempt.update({
      where: { id },
      data: {
        status: "COMPLETED",
        correctCount,
        incorrectCount,
        skippedCount,
        score,
        duration: timeTaken || null,
        completedAt: new Date(),
      },
    });

    // Update user progress
    await updateUserProgress(session.user.id, quizAttempt.subjectId, quizAttempt.topicId, correctCount, incorrectCount);

    return NextResponse.json({
      result: {
        correctCount,
        incorrectCount,
        skippedCount,
        score: Math.round(score),
        totalQuestions: quizAttempt.questionCount,
      },
    });
  } catch (error) {
    console.error("Error submitting quiz:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function updateUserProgress(
  userId: string,
  subjectId: string | null,
  topicId: string | null,
  correctCount: number,
  incorrectCount: number
) {
  if (!subjectId) return;

  const progress = await prisma.userProgress.findUnique({
    where: {
      userId_subjectId_topicId: {
        userId,
        subjectId,
        topicId: topicId || "__none__",
      },
    },
  });

  if (progress) {
    await prisma.userProgress.update({
      where: { id: progress.id },
      data: {
        totalQuestions: { increment: correctCount + incorrectCount },
        correctAnswers: { increment: correctCount },
        incorrectAnswers: { increment: incorrectCount },
        lastPracticed: new Date(),
      },
    });
  } else {
    await prisma.userProgress.create({
      data: {
        userId,
        subjectId,
        topicId: topicId || null,
        totalQuestions: correctCount + incorrectCount,
        correctAnswers: correctCount,
        incorrectAnswers: incorrectCount,
        lastPracticed: new Date(),
      },
    });
  }
}
