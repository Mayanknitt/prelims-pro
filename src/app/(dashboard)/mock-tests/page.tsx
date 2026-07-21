"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Target, Users, TrendingUp, Lock, Play, ChevronRight } from "lucide-react";

const mockTests = [
  { id: 1, title: "Full-Length Mock Test 1", description: "Complete GS Paper 1 simulation with 100 questions", questions: 100, duration: 120, isFree: true, attempts: 1243, avgScore: "62%" },
  { id: 2, title: "Full-Length Mock Test 2", description: "Complete GS Paper 1 simulation with 100 questions", questions: 100, duration: 120, isFree: true, attempts: 987, avgScore: "58%" },
  { id: 3, title: "Full-Length Mock Test 3", description: "Complete GS Paper 1 simulation with 100 questions", questions: 100, duration: 120, isFree: false, attempts: 654, avgScore: "65%" },
  { id: 4, title: "CSAT Mock Test 1", description: "CSAT Paper 2 simulation with 80 questions", questions: 80, duration: 120, isFree: false, attempts: 432, avgScore: "71%" },
  { id: 5, title: "Subject Test: Indian History", description: "100 questions covering entire Indian History syllabus", questions: 100, duration: 60, isFree: true, attempts: 876, avgScore: "55%" },
  { id: 6, title: "Subject Test: Polity", description: "100 questions covering Indian Polity & Governance", questions: 100, duration: 60, isFree: false, attempts: 543, avgScore: "68%" },
];

export default function MockTestsPage() {
  const { data: session, status } = useSession();
  if (status === "loading") return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Mock Tests</h1>
        <p className="mt-1 text-gray-500">Simulate the real UPSC Prelims experience</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTests.map((test) => (
          <Card key={test.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-base">{test.title}</CardTitle>
                  <CardDescription className="mt-1 text-sm">{test.description}</CardDescription>
                </div>
                {test.isFree ? <Badge variant="success" className="shrink-0">Free</Badge> : <Badge variant="premium" className="shrink-0"><Lock className="h-3 w-3 mr-1" />Premium</Badge>}
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Target className="h-4 w-4" />{test.questions} Qs</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{test.duration} min</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4" />{test.attempts.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-sm mb-4">
                <TrendingUp className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">Avg. Score:</span>
                <span className="font-medium text-gray-900">{test.avgScore}</span>
              </div>
              <div className="mt-auto">
                {test.isFree || session.user?.isPremium ? (
                  <Link href={"/quiz?mockTest=" + test.id}><Button className="w-full"><Play className="h-4 w-4 mr-2" />Start Test</Button></Link>
                ) : (
                  <Link href="/pricing"><Button variant="premium" className="w-full"><Lock className="h-4 w-4 mr-2" />Upgrade to Access</Button></Link>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
