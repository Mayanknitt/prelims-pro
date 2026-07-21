"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, TrendingUp, TrendingDown, Target, Clock, Calendar, ArrowUp, ArrowDown } from "lucide-react";

const subjectAccuracy = [
  { name: "Polity", accuracy: 88, change: "+5%", trend: "up" },
  { name: "History", accuracy: 82, change: "+3%", trend: "up" },
  { name: "Geography", accuracy: 76, change: "-2%", trend: "down" },
  { name: "Environment", accuracy: 85, change: "+8%", trend: "up" },
  { name: "Economy", accuracy: 71, change: "-4%", trend: "down" },
  { name: "Science & Tech", accuracy: 79, change: "+1%", trend: "up" },
];

const monthlyStats = [
  { month: "Feb", questions: 450, accuracy: 72 },
  { month: "Mar", questions: 680, accuracy: 75 },
  { month: "Apr", questions: 820, accuracy: 78 },
  { month: "May", questions: 940, accuracy: 76 },
  { month: "Jun", questions: 1100, accuracy: 80 },
  { month: "Jul", questions: 650, accuracy: 83 },
];

export default function AnalyticsPage() {
  const { data: session, status } = useSession();
  if (status === "loading") return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Performance Analytics</h1>
        <p className="mt-1 text-gray-500">Track your progress and identify areas for improvement</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card><CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Overall Accuracy</p><p className="text-3xl font-bold text-gray-900 mt-1">78%</p></div>
            <div className="h-12 w-12 rounded-xl bg-green-50 flex items-center justify-center"><TrendingUp className="h-6 w-6 text-green-600" /></div>
          </div>
          <div className="flex items-center gap-1 mt-2 text-xs text-green-600"><ArrowUp className="h-3 w-3" /> +3% from last month</div>
        </CardContent></Card>
        <Card><CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Total Questions</p><p className="text-3xl font-bold text-gray-900 mt-1">4,640</p></div>
            <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center"><Target className="h-6 w-6 text-blue-600" /></div>
          </div>
          <div className="flex items-center gap-1 mt-2 text-xs text-blue-600"><ArrowUp className="h-3 w-3" /> +650 this month</div>
        </CardContent></Card>
        <Card><CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Study Hours</p><p className="text-3xl font-bold text-gray-900 mt-1">124</p></div>
            <div className="h-12 w-12 rounded-xl bg-purple-50 flex items-center justify-center"><Clock className="h-6 w-6 text-purple-600" /></div>
          </div>
          <div className="flex items-center gap-1 mt-2 text-xs text-purple-600"><ArrowUp className="h-3 w-3" /> +18 hours this month</div>
        </CardContent></Card>
        <Card><CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-gray-500">Streak</p><p className="text-3xl font-bold text-gray-900 mt-1">12</p></div>
            <div className="h-12 w-12 rounded-xl bg-orange-50 flex items-center justify-center"><Calendar className="h-6 w-6 text-orange-500" /></div>
          </div>
          <div className="flex items-center gap-1 mt-2 text-xs text-orange-600">Best: 21 days</div>
        </CardContent></Card>
      </div>
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card><CardHeader><CardTitle>Subject-wise Accuracy</CardTitle><CardDescription>Your accuracy across all subjects</CardDescription></CardHeader>
          <CardContent><div className="space-y-5">{subjectAccuracy.map(s => (
            <div key={s.name}><div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-900">{s.name}</span>
              <div className="flex items-center gap-2"><span className="text-sm font-semibold text-gray-900">{s.accuracy}%</span>
                <span className={"flex items-center text-xs " + (s.trend === "up" ? "text-green-600" : "text-red-600")}>
                  {s.trend === "up" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}{s.change}</span></div>
            </div><Progress value={s.accuracy} max={100} variant={s.accuracy >= 80 ? "success" : s.accuracy >= 70 ? "warning" : "default"} /></div>
          ))}</div></CardContent></Card>
        <Card><CardHeader><CardTitle>Monthly Activity</CardTitle><CardDescription>Questions solved and accuracy trend</CardDescription></CardHeader>
          <CardContent><div className="space-y-4">{monthlyStats.map(m => (
            <div key={m.month}><div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-gray-900">{m.month}</span>
              <div className="flex items-center gap-3"><span className="text-xs text-gray-500">{m.questions} Qs</span>
                <Badge variant={m.accuracy >= 80 ? "success" : m.accuracy >= 70 ? "warning" : "danger"} className="text-xs">{m.accuracy}%</Badge></div>
            </div><Progress value={m.questions} max={1200} /></div>
          ))}</div></CardContent></Card>
      </div>
      <Card><CardHeader><CardTitle>Recommended Focus Areas</CardTitle><CardDescription>Topics that need more attention based on your performance</CardDescription></CardHeader>
        <CardContent><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="rounded-xl bg-red-50 p-4"><div className="flex items-center justify-between mb-1"><h3 className="font-medium text-red-800 text-sm">Economy</h3><Badge variant="danger">71%</Badge></div>
            <p className="text-xs text-red-600">Focus on: Budget, Banking, Fiscal Policy</p><p className="text-xs text-red-500 mt-1">340/700 questions done</p></div>
          <div className="rounded-xl bg-amber-50 p-4"><div className="flex items-center justify-between mb-1"><h3 className="font-medium text-amber-800 text-sm">Science & Tech</h3><Badge variant="warning">79%</Badge></div>
            <p className="text-xs text-amber-600">Focus on: Biotech, Space, Defense tech</p><p className="text-xs text-amber-500 mt-1">280/600 questions done</p></div>
          <div className="rounded-xl bg-amber-50 p-4"><div className="flex items-center justify-between mb-1"><h3 className="font-medium text-amber-800 text-sm">Geography</h3><Badge variant="warning">76%</Badge></div>
            <p className="text-xs text-amber-600">Focus on: Physical Geography, Climatology</p><p className="text-xs text-amber-500 mt-1">650/1000 questions done</p></div>
        </div></CardContent></Card>
    </div>
  );
}
