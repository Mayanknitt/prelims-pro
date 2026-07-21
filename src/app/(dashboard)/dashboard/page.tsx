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

// Mock data for UI demonstration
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

