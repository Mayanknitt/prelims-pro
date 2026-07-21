"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Filter, ChevronRight } from "lucide-react";

const subjects = [
  { name: "Indian History", slug: "indian-history", count: 1200, color: "bg-rose-50 border-rose-200 hover:bg-rose-100" },
  { name: "Geography", slug: "geography", count: 1000, color: "bg-emerald-50 border-emerald-200 hover:bg-emerald-100" },
  { name: "Polity & Governance", slug: "polity", count: 800, color: "bg-blue-50 border-blue-200 hover:bg-blue-100" },
  { name: "Economy", slug: "economy", count: 700, color: "bg-violet-50 border-violet-200 hover:bg-violet-100" },
  { name: "Science & Technology", slug: "science-tech", count: 600, color: "bg-cyan-50 border-cyan-200 hover:bg-cyan-100" },
  { name: "Environment & Ecology", slug: "environment", count: 500, color: "bg-green-50 border-green-200 hover:bg-green-100" },
  { name: "Art & Culture", slug: "art-culture", count: 400, color: "bg-orange-50 border-orange-200 hover:bg-orange-100" },
  { name: "CSAT", slug: "csat", count: 500, color: "bg-indigo-50 border-indigo-200 hover:bg-indigo-100" },
];

const quickOptions = [
  { label: "Quick Practice (10 Qs)", desc: "Mix of all subjects", time: "10 min" },
  { label: "Previous Year Questions", desc: "Real UPSC questions", time: "15 min" },
  { label: "Weak Area Focus", desc: "Questions from your weak topics", time: "10 min" },
  { label: "Full Subject Test", desc: "All questions from one subject", time: "30 min" },
];

export default function PracticePage() {
  const { data: session, status } = useSession();
  if (status === "loading") return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Practice MCQs</h1>
        <p className="mt-1 text-gray-500">Choose a subject or quick practice mode to start solving</p>
      </div>
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Modes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickOptions.map((option) => (
            <Link key={option.label} href={"/quiz?mode=" + encodeURIComponent(option.label)}>
              <Card className="h-full cursor-pointer hover:shadow-md hover:border-blue-200 transition-all duration-200">
                <CardContent className="p-5">
                  <h3 className="font-semibold text-gray-900 text-sm">{option.label}</h3>
                  <p className="text-xs text-gray-500 mt-1">{option.desc}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs text-gray-400">
                    <Clock className="h-3 w-3" /> {option.time}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Practice by Subject</h2>
          <Button variant="ghost" size="sm" className="text-gray-500"><Filter className="h-4 w-4 mr-1" />Filter</Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subjects.map((subject) => (
            <Link key={subject.slug} href={"/quiz?subject=" + subject.slug}>
              <Card className={"cursor-pointer border-2 " + subject.color + " transition-all duration-200 hover:shadow-md"}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{subject.count} questions</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Your progress</span><span>0%</span></div>
                    <Progress value={0} max={subject.count} />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
