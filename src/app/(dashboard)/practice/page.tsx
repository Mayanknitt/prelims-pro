"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Clock,
  Filter,
  ChevronRight,
} from "lucide-react";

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

