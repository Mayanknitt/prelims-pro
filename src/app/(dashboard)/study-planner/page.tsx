"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar, CheckCircle2, Circle, Target, TrendingUp, ChevronLeft, ChevronRight, Sparkles, BookOpen } from "lucide-react";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const studyDays = [
  { date: "Jul 21", day: "Mon", subjects: ["History - Modern India", "Polity - Constitution"], target: 50, done: 35, status: "in-progress" as const },
  { date: "Jul 22", day: "Tue", subjects: ["Geography - Physical", "Economy - Budget"], target: 40, done: 0, status: "pending" as const },
  { date: "Jul 23", day: "Wed", subjects: ["Science & Tech - Biotech", "Environment - Ecology"], target: 45, done: 0, status: "pending" as const },
  { date: "Jul 24", day: "Thu", subjects: ["Art & Culture", "Revision: Polity"], target: 35, done: 0, status: "pending" as const },
  { date: "Jul 25", day: "Fri", subjects: ["CSAT - Reasoning", "Current Affairs"], target: 30, done: 0, status: "pending" as const },
  { date: "Jul 26", day: "Sat", subjects: ["Mock Test"], target: 100, done: 0, status: "pending" as const },
  { date: "Jul 27", day: "Sun", subjects: ["Revision & Weak Areas"], target: 25, done: 0, status: "pending" as const },
];

export default function StudyPlannerPage() {
  const { data: session, status: authStatus } = useSession();
  const [currentWeek, setCurrentWeek] = useState(0);
  if (authStatus === "loading") return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!session) redirect("/login");

  const weeklyTarget = studyDays.reduce((a, d) => a + d.target, 0);
  const weeklyDone = studyDays.reduce((a, d) => a + d.done, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Study Planner</h1>
          <p className="mt-1 text-gray-500">Your personalized daily study plan</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center gap-3">
          <Button variant="outline" size="sm"><Calendar className="h-4 w-4 mr-2" />Set Target Date</Button>
          <Button size="sm"><Sparkles className="h-4 w-4 mr-2" />AI Generate Plan</Button>
        </div>
      </div>
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">This Week</h2>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" onClick={() => setCurrentWeek(w => w - 1)}><ChevronLeft className="h-4 w-4" /></Button>
              <span className="text-sm font-medium">July 21 - 27, 2026</span>
              <Button variant="ghost" size="icon" onClick={() => setCurrentWeek(w => w + 1)}><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1"><Target className="h-4 w-4" />Target: {weeklyTarget} questions</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-4 w-4" />Completed: {weeklyDone} questions</span>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Weekly Progress</span><span>{Math.round((weeklyDone / weeklyTarget) * 100)}%</span></div>
            <Progress value={weeklyDone} max={weeklyTarget} />
          </div>
        </CardContent>
      </Card>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {studyDays.map((day) => (
          <Card key={day.date} className={(day.status as string) === "in-progress" ? "border-blue-300 ring-1 ring-blue-200" : (day.status as string) === "completed" ? "border-green-200" : ""}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div><CardTitle className="text-sm">{day.day}</CardTitle><CardDescription className="text-xs">{day.date}</CardDescription></div>
                {(day.status as string) === "completed" ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : (day.status as string) === "in-progress" ? <div className="h-5 w-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" /> : <Circle className="h-5 w-5 text-gray-300" />}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-1.5 mb-3">{day.subjects.map(subject => (
                <div key={subject} className="text-xs text-gray-600 flex items-start gap-1.5"><BookOpen className="h-3 w-3 mt-0.5 shrink-0 text-gray-400" />{subject}</div>
              ))}</div>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2"><span>Questions</span><span>{day.done}/{day.target}</span></div>
              <Progress value={day.done} max={day.target} variant={(day.status as string) === "completed" ? "success" : "default"} />
              {(day.status as string) === "in-progress" && <Button size="sm" className="w-full mt-3">Continue Practice</Button>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
