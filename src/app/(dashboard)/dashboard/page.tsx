"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileQuestion,
  BarChart3,
  TrendingUp,
  Clock,
  Target,
  BookOpen,
  Zap,
  Flame,
  ChevronRight,
  ArrowRight,
  PlayCircle,
  Newspaper,
} from "lucide-react";

const subjectProgress = [
  { name: "Indian History", total: 1200, done: 890, accuracy: 82 },
  { name: "Geography", total: 1000, done: 650, accuracy: 76 },
  { name: "Polity & Governance", total: 800, done: 720, accuracy: 88 },
  { name: "Economy", total: 700, done: 340, accuracy: 71 },
  { name: "Science & Tech", total: 600, done: 280, accuracy: 79 },
  { name: "Environment & Ecology", total: 500, done: 410, accuracy: 85 },
];

const recentQuizzes = [
  { id: 1, subject: "Polity", score: "8/10", accuracy: 80, date: "Today" },
  { id: 2, subject: "History - Modern India", score: "7/10", accuracy: 70, date: "Yesterday" },
  { id: 3, subject: "Geography - Physical", score: "9/10", accuracy: 90, date: "2 days ago" },
];

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  }

  if (!session) {
    redirect("/login");
  }

  const totalQuestions = subjectProgress.reduce((a, b) => a + b.total, 0);
  const totalDone = subjectProgress.reduce((a, b) => a + b.done, 0);
  const overallAccuracy = Math.round(
    subjectProgress.reduce((a, b) => a + b.accuracy * b.done, 0) / totalDone
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Welcome back, {session.user?.name?.split(" ")[0] || "Aspirant"} 👋
          </h1>
          <p className="mt-1 text-gray-500">
            Here&apos;s your preparation overview
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center gap-3">
          <Link href="/practice">
            <Button>
              <FileQuestion className="mr-2 h-4 w-4" />
              Practice Now
            </Button>
          </Link>
          <Link href="/mock-tests">
            <Button variant="outline">
              <Target className="mr-2 h-4 w-4" />
              Mock Test
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Questions Solved</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{totalDone.toLocaleString()}</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <FileQuestion className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span>
                <span>{Math.round((totalDone / totalQuestions) * 100)}%</span>
              </div>
              <Progress value={totalDone} max={totalQuestions} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Overall Accuracy</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{overallAccuracy}%</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-green-50 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <Badge variant="success" className="mt-3">
              {overallAccuracy >= 80 ? "Excellent" : overallAccuracy >= 70 ? "Good" : "Needs Improvement"}
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Study Streak</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">12 days</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center">
                <Flame className="h-6 w-6 text-orange-500" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3 text-xs text-gray-500">
              <Zap className="h-3 w-3" /> Keep going! You&apos;re on a roll.
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Time Spent</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">48h 30m</p>
              </div>
              <div className="h-12 w-12 rounded-xl bg-purple-50 flex items-center justify-center">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3 text-xs text-gray-500">
              <BarChart3 className="h-3 w-3" /> +2.5 hours today
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Progress</CardTitle>
              <CardDescription>Track your progress across all GS subjects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {subjectProgress.map((subject) => (
                  <div key={subject.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-900">{subject.name}</span>
                      <span className="text-sm text-gray-500">{subject.done}/{subject.total} · {subject.accuracy}%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={subject.done} max={subject.total} variant={subject.accuracy >= 80 ? "success" : subject.accuracy >= 70 ? "warning" : "default"} className="flex-1" />
                      <span className="text-xs font-medium text-gray-500 w-8 text-right">{Math.round((subject.done / subject.total) * 100)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Recent Quizzes</CardTitle>
              <CardDescription>Your latest practice sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="divide-y divide-gray-100">
                {recentQuizzes.map((quiz) => (
                  <div key={quiz.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{quiz.subject}</p>
                      <p className="text-xs text-gray-500">{quiz.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-900">{quiz.score}</span>
                      <Badge variant={quiz.accuracy >= 80 ? "success" : quiz.accuracy >= 60 ? "warning" : "danger"}>{quiz.accuracy}%</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/practice" className="mt-4 flex items-center justify-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium">
                View all activity <ChevronRight className="h-4 w-4" />
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Link href="/practice"><Button variant="outline" className="w-full justify-start"><Zap className="mr-2 h-4 w-4 text-yellow-500" /> Quick Practice (10 Qs)</Button></Link>
              <Link href="/current-affairs"><Button variant="outline" className="w-full justify-start"><Newspaper className="mr-2 h-4 w-4 text-blue-500" /> Today&apos;s Current Affairs</Button></Link>
              <Link href="/study-planner"><Button variant="outline" className="w-full justify-start"><BookOpen className="mr-2 h-4 w-4 text-green-500" /> View Study Plan</Button></Link>
              <Link href="/courses"><Button variant="outline" className="w-full justify-start"><PlayCircle className="mr-2 h-4 w-4 text-purple-500" /> Continue Watching</Button></Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Focus Areas 🔍</CardTitle>
              <CardDescription>Topics that need more attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="rounded-lg bg-red-50 p-3">
                  <p className="text-sm font-medium text-red-800">Economy</p>
                  <p className="text-xs text-red-600 mt-0.5">48% accuracy · 340/700 done</p>
                </div>
                <div className="rounded-lg bg-amber-50 p-3">
                  <p className="text-sm font-medium text-amber-800">Science & Tech</p>
                  <p className="text-xs text-amber-600 mt-0.5">52% accuracy · 280/600 done</p>
                </div>
                <Link href="/practice" className="flex items-center justify-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium mt-2">
                  Practice weak areas <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">⭐</span>
                <span className="text-sm font-semibold text-amber-800">Premium Feature</span>
              </div>
              <p className="text-sm text-amber-700 mb-4">Get access to all mock tests, video courses, and the AI study planner.</p>
              <Link href="/pricing"><Button variant="premium" className="w-full">Upgrade to Premium</Button></Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
