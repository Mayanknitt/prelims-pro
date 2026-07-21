"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Play, Lock, Clock, BookOpen, ChevronRight } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Complete Indian History for Prelims",
    description: "Covering ancient, medieval, and modern Indian history",
    modules: 12,
    lessons: 48,
    duration: "24 hours",
    thumbnail: "bg-rose-100",
    isFree: true,
    progress: 35,
  },
  {
    id: 2,
    title: "Indian Polity & Governance",
    description: "Comprehensive coverage of Constitution, Parliament, Judiciary",
    modules: 10,
    lessons: 40,
    duration: "20 hours",
    thumbnail: "bg-blue-100",
    isFree: true,
    progress: 60,
  },
  {
    id: 3,
    title: "Geography for UPSC Prelims",
    description: "Physical, human, and economic geography",
    modules: 8,
    lessons: 32,
    duration: "16 hours",
    thumbnail: "bg-emerald-100",
    isFree: false,
    progress: 0,
  },
  {
    id: 4,
    title: "Economy Simplified",
    description: "Micro, macro, and Indian economy concepts",
    modules: 10,
    lessons: 40,
    duration: "20 hours",
    thumbnail: "bg-violet-100",
    isFree: false,
    progress: 10,
  },
  {
    id: 5,
    title: "Science & Technology",
    description: "Biotech, space, defense, and emerging tech",
    modules: 6,
    lessons: 24,
    duration: "12 hours",
    thumbnail: "bg-cyan-100",
    isFree: false,
    progress: 0,
  },
  {
    id: 6,
    title: "Environment & Ecology",
    description: "Ecology, biodiversity, climate change, conservation",
    modules: 8,
    lessons: 30,
    duration: "15 hours",
    thumbnail: "bg-green-100",
    isFree: false,
    progress: 0,
  },
];

export default function CoursesPage() {
  const { data: session, status } = useSession();

