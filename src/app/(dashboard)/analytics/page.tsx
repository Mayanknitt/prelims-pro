"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Calendar,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

const subjectAccuracy = [
  { name: "Polity", accuracy: 88, change: "+5%", trend: "up" as const },
  { name: "History", accuracy: 82, change: "+3%", trend: "up" as const },
  { name: "Geography", accuracy: 76, change: "-2%", trend: "down" as const },
  { name: "Environment", accuracy: 85, change: "+8%", trend: "up" as const },
  { name: "Economy", accuracy: 71, change: "-4%", trend: "down" as const },
  { name: "Science & Tech", accuracy: 79, change: "+1%", trend: "up" as const },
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

