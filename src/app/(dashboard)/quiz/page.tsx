"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { redirect, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Bookmark,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock questions for UI demonstration
const MOCK_QUESTIONS = [
  {
    id: "1",
    text: "Which of the following Articles of the Constitution of India deals with the 'Right to Constitutional Remedies'?",
    options: [
      { id: "a", label: "A", text: "Article 32" },
      { id: "b", label: "B", text: "Article 226" },
      { id: "c", label: "C", text: "Article 21" },
      { id: "d", label: "D", text: "Article 14" },
    ],
    correctOptionId: "a",
    explanation:
      "Article 32 is known as the 'Right to Constitutional Remedies'. It allows citizens to approach the Supreme Court for enforcement of their Fundamental Rights. Dr. B.R. Ambedkar called Article 32 the 'heart and soul of the Constitution'.",
    subject: "Polity & Governance",
    difficulty: "EASY",
  },
  {
    id: "2",
    text: "Consider the following statements regarding the Himalayan rivers:\n\n1. Indus, Ganga, and Brahmaputra are antecedent rivers.\n2. The Indus originates from the Mansarovar Lake in Tibet.\n3. The Brahmaputra enters India through the state of Arunachal Pradesh.\n\nWhich of the statements given above is/are correct?",
    options: [
      { id: "a", label: "A", text: "1 and 2 only" },
      { id: "b", label: "B", text: "2 and 3 only" },
      { id: "c", label: "C", text: "1 and 3 only" },
      { id: "d", label: "D", text: "1, 2 and 3" },
    ],
    correctOptionId: "c",
    explanation:
      "Statement 1 is correct: Indus, Ganga, and Brahmaputra are antecedent rivers (they existed before the Himalayas were formed). Statement 2 is incorrect: The Indus originates from the Bokhar Chu glacier in Tibet near Mansarovar, not from the lake itself. Statement 3 is correct: Brahmaputra enters India through Arunachal Pradesh where it's called the Dihang.",
    subject: "Geography",
    difficulty: "MEDIUM",
  },
  {
    id: "3",
    text: "Which of the following is NOT correctly matched?\n\n(a) Pradhan Mantri Jan Dhan Yojana - Financial Inclusion\n(b) Pradhan Mantri Mudra Yojana - Skill Development\n(c) Pradhan Mantri Fasal Bima Yojana - Crop Insurance\n(d) Pradhan Mantri Awas Yojana - Housing for All",
    options: [
      { id: "a", label: "A", text: "(a)" },
      { id: "b", label: "B", text: "(b)" },
      { id: "c", label: "C", text: "(c)" },
      { id: "d", label: "D", text: "(d)" },
    ],
    correctOptionId: "b",
    explanation:
      "Pradhan Mantri Mudra Yojana (PMMY) is for providing loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises. It is related to entrepreneurship and credit access, NOT skill development. Skill development is covered by schemes like PMKVY (Pradhan Mantri Kaushal Vikas Yojana).",
    subject: "Economy",
    difficulty: "MEDIUM",
  },
  {
    id: "4",
    text: "With reference to 'Climate Change and Agriculture', consider the following statements:\n\n1. The Kharif crop is generally more vulnerable to climate change than Rabi crop.\n2. Carbon dioxide fertilization effect is expected to benefit C3 plants more than C4 plants.\n\nWhich of the statements given above is/are correct?",
    options: [
      { id: "a", label: "A", text: "1 only" },
      { id: "b", label: "B", text: "2 only" },
      { id: "c", label: "C", text: "Both 1 and 2" },
      { id: "d", label: "D", text: "Neither 1 nor 2" },
    ],
    correctOptionId: "c",
    explanation:
      "Both statements are correct. Kharif crops (sown in monsoon) are more vulnerable to climate change due to erratic rainfall patterns. C3 plants (wheat, rice, soybeans) benefit more from CO2 fertilization than C4 plants (maize, sugarcane, sorghum) because C3 plants have a less efficient carbon fixation mechanism that improves more with elevated CO2.",
    subject: "Environment & Ecology",
    difficulty: "HARD",
  },
  {
    id: "5",
    text: "Consider the following pairs:\n\n| Historical Event | Year |\n|---|---|\n| 1. Cabinet Mission | 1946 |\n| 2. Cripps Mission | 1942 |\n| 3. Simon Commission | 1928 |\n| 4. August Offer | 1940 |\n\nHow many of the above pairs are correctly matched?",
    options: [
      { id: "a", label: "A", text: "Only one" },
      { id: "b", label: "B", text: "Only two" },
      { id: "c", label: "C", text: "Only three" },
      { id: "d", label: "D", text: "All four" },
    ],
    correctOptionId: "d",
    explanation:
      "All four pairs are correctly matched:\n1. Cabinet Mission - 1946 ✓\n2. Cripps Mission - 1942 ✓\n3. Simon Commission - 1928 ✓ (arrived in India in 1928)\n4. August Offer - 1940 ✓",
    subject: "Indian History",
    difficulty: "EASY",
  },
];

type QuizState = "idle" | "active" | "completed";

import { Suspense } from "react";

function QuizContent() {
  const { data: session, status } = useSession();
  const searchParams = useSearchParams();
  const subject = searchParams.get("subject");
  const mode = searchParams.get("mode");

  const [quizState, setQuizState] = useState<QuizState>("idle");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [showResult, setShowResult] = useState(false);
  const [markedForReview, setMarkedForReview] = useState<Set<string>>(new Set());

  const questions = MOCK_QUESTIONS;
  const totalQuestions = questions.length;

  if (status === "loading") return null;

  // Timer
  useEffect(() => {
    if (quizState !== "active") return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [quizState, timeLeft]);

  if (!session) {
    redirect("/login");
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const toggleReview = (questionId: string) => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handleSubmit = useCallback(() => {
    setQuizState("completed");
  }, []);

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctOptionId) correct++;
    });
    return { correct, total: questions.length, percentage: Math.round((correct / questions.length) * 100) };
  };

  const answeredCount = Object.keys(answers).length;

  if (quizState === "idle") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <Card className="p-8">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center">
              <HelpCircle className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {mode || (subject ? `Practice: ${subject}` : "Quick Practice")}
          </h1>
          <p className="text-gray-500 mb-4">
            {totalQuestions} questions · 10 minutes
          </p>
          <div className="space-y-3 text-left text-sm text-gray-600 bg-gray-50 rounded-lg p-4 mb-6">
            <p>📝 Read each question carefully before answering.</p>
            <p>⏱️ You have 10 minutes to complete this quiz.</p>
            <p>🏁 You can submit anytime or let the timer run out.</p>
          </div>
          <Button size="lg" onClick={() => setQuizState("active")}>
            Start Quiz
          </Button>
        </Card>
      </div>
    );
  }

  if (quizState === "completed") {
    const score = calculateScore();
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <Card className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div
              className={cn(
                "h-20 w-20 rounded-full flex items-center justify-center",
                score.percentage >= 80
                  ? "bg-green-50"
                  : score.percentage >= 60
                  ? "bg-yellow-50"
                  : "bg-red-50"
              )}
            >
              <span
                className={cn(
                  "text-3xl font-bold",
                  score.percentage >= 80
                    ? "text-green-600"
                    : score.percentage >= 60
                    ? "text-yellow-600"
                    : "text-red-600"
                )}
              >
                {score.percentage}%
              </span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Quiz Complete!
          </h2>
          <p className="text-gray-500 mb-6">
            You got {score.correct} out of {score.total} correct
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-2xl font-bold text-green-600">{score.correct}</p>
              <p className="text-xs text-green-700">Correct</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-2xl font-bold text-red-600">
                {score.total - score.correct}
              </p>
              <p className="text-xs text-red-700">Incorrect</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-2xl font-bold text-gray-600">
                {totalQuestions - answeredCount}
              </p>
              <p className="text-xs text-gray-700">Skipped</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Button
              variant="outline"
              onClick={() => {
                setQuizState("idle");
                setCurrentQuestion(0);
                setAnswers({});
                setTimeLeft(600);
                setShowResult(false);
                setMarkedForReview(new Set());
              }}
            >
              Try Again
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Active quiz state
  const q = questions[currentQuestion];
  const selectedAnswer = answers[q.id];
  const isMarked = markedForReview.has(q.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {q.subject}
          </Badge>
          <Badge
            variant={
              q.difficulty === "EASY"
                ? "success"
                : q.difficulty === "MEDIUM"
                ? "warning"
                : "danger"
            }
            className="text-xs"
          >
            {q.difficulty}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-gray-400" />
          <span className={cn(timeLeft < 60 ? "text-red-600 font-bold" : "text-gray-600")}>
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="flex items-center gap-3 mb-6">
        <Progress value={currentQuestion + 1} max={totalQuestions} className="flex-1" />
        <span className="text-xs text-gray-500 w-16 text-right">
          {currentQuestion + 1}/{totalQuestions}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Question Area */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-base font-medium text-gray-900 mb-6 leading-relaxed whitespace-pre-line">
              {currentQuestion + 1}. {q.text}
            </h2>

            <div className="space-y-3">
              {q.options.map((option) => {
                const isSelected = selectedAnswer === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(q.id, option.id)}
                    disabled={false}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-3",
                      isSelected
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium",
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-600"
                      )}
                    >
                      {option.label}
                    </span>
                    <span className="text-sm text-gray-700 pt-1">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentQuestion((p) => Math.max(0, p - 1))}
                disabled={currentQuestion === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleReview(q.id)}
                  className={isMarked ? "text-yellow-600" : ""}
                >
                  <Flag className="h-4 w-4 mr-1" />
                  {isMarked ? "Marked" : "Mark for Review"}
                </Button>
                {currentQuestion === totalQuestions - 1 ? (
                  <Button size="sm" onClick={handleSubmit}>
                    Submit Quiz
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() =>
                      setCurrentQuestion((p) =>
                        Math.min(totalQuestions - 1, p + 1)
                      )
                    }
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Question Palette */}
        <div>
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">
              Questions
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((question, idx) => {
                const isAnswered = answers[question.id];
                const isCurrent = idx === currentQuestion;

                return (
                  <button
                    key={question.id}
                    onClick={() => setCurrentQuestion(idx)}
                    className={cn(
                      "h-8 w-8 rounded-lg text-xs font-medium transition-all",
                      isCurrent && "ring-2 ring-blue-500 ring-offset-2",
                      isAnswered && "bg-blue-100 text-blue-700",
                      !isAnswered &&
                        !isCurrent &&
                        "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-4 space-y-2 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-blue-100" />
                Answered
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-gray-100" />
                Not Answered
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded border-2 border-yellow-400 bg-yellow-50" />
                Marked for Review
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Answered</span>
                <span className="font-medium">{answeredCount}/{totalQuestions}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Remaining</span>
                <span className="font-medium">{totalQuestions - answeredCount}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-2xl px-4 py-12 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-48 mx-auto" />
          <div className="h-4 bg-gray-200 rounded w-64 mx-auto" />
        </div>
      </div>
    }>
      <QuizContent />
    </Suspense>
  );
}
