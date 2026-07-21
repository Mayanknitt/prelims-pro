"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Lock, Clock, BookOpen } from "lucide-react";

const courses = [
  { id: 1, title: "Complete Indian History for Prelims", description: "Covering ancient, medieval, and modern Indian history", modules: 12, lessons: 48, duration: "24 hours", thumbnail: "bg-rose-100", isFree: true, progress: 35 },
  { id: 2, title: "Indian Polity & Governance", description: "Comprehensive coverage of Constitution, Parliament, Judiciary", modules: 10, lessons: 40, duration: "20 hours", thumbnail: "bg-blue-100", isFree: true, progress: 60 },
  { id: 3, title: "Geography for UPSC Prelims", description: "Physical, human, and economic geography", modules: 8, lessons: 32, duration: "16 hours", thumbnail: "bg-emerald-100", isFree: false, progress: 0 },
  { id: 4, title: "Economy Simplified", description: "Micro, macro, and Indian economy concepts", modules: 10, lessons: 40, duration: "20 hours", thumbnail: "bg-violet-100", isFree: false, progress: 10 },
  { id: 5, title: "Science & Technology", description: "Biotech, space, defense, and emerging tech", modules: 6, lessons: 24, duration: "12 hours", thumbnail: "bg-cyan-100", isFree: false, progress: 0 },
  { id: 6, title: "Environment & Ecology", description: "Ecology, biodiversity, climate change, conservation", modules: 8, lessons: 30, duration: "15 hours", thumbnail: "bg-green-100", isFree: false, progress: 0 },
];

export default function CoursesPage() {
  const { data: session, status } = useSession();
  if (status === "loading") return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Video Courses</h1>
          <p className="mt-1 text-gray-500">Structured video lectures covering the entire Prelims syllabus</p>
        </div>
        <div className="mt-4 sm:mt-0"><Badge variant="default" className="text-sm px-3 py-1">{courses.filter(c => c.isFree).length} Free Courses Available</Badge></div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col overflow-hidden">
            <div className={"h-32 " + course.thumbnail + " flex items-center justify-center relative"}>
              <BookOpen className="h-12 w-12 text-gray-400/50" />
              {!course.isFree ? <div className="absolute top-3 right-3"><Badge variant="premium"><Lock className="h-3 w-3 mr-1" />Premium</Badge></div> : <div className="absolute top-3 right-3"><Badge variant="success">Free</Badge></div>}
            </div>
            <CardHeader>
              <CardTitle className="text-base">{course.title}</CardTitle>
              <CardDescription className="text-sm">{course.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                <span>{course.modules} modules</span><span>{course.lessons} lessons</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{course.duration}</span>
              </div>
              {course.progress > 0 && <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Progress</span><span>{course.progress}%</span></div>
                <Progress value={course.progress} max={100} />
              </div>}
              <div className="mt-auto">
                {course.isFree || session.user?.isPremium ? (
                  <Link href={"/courses/" + course.id}><Button className="w-full"><Play className="h-4 w-4 mr-2" />{course.progress > 0 ? "Continue" : "Start Course"}</Button></Link>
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
