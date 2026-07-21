"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Target,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { useState } from "react";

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
  const { data: session, status } = useSession();
  const [currentWeek, setCurrentWeek] = useState(0);

