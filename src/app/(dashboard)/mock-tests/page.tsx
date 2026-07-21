"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Target, Users, TrendingUp, Lock, Play, ChevronRight } from "lucide-react";

const mockTests = [
  {
    id: 1,
    title: "Full-Length Mock Test 1",
    description: "Complete GS Paper 1 simulation with 100 questions",
    questions: 100,
    duration: 120,
    isFree: true,
    attempts: 1243,
    avgScore: "62%",
  },
  {
    id: 2,
    title: "Full-Length Mock Test 2",
    description: "Complete GS Paper 1 simulation with 100 questions",
    questions: 100,
    duration: 120,
    isFree: true,
    attempts: 987,
    avgScore: "58%",
  },
  {
    id: 3,
    title: "Full-Length Mock Test 3",
    description: "Complete GS Paper 1 simulation with 100 questions",
    questions: 100,
    duration: 120,
    isFree: false,
    attempts: 654,
    avgScore: "65%",
  },
  {
    id: 4,
    title: "CSAT Mock Test 1",
    description: "CSAT Paper 2 simulation with 80 questions",
    questions: 80,
    duration: 120,
    isFree: false,
    attempts: 432,
    avgScore: "71%",
  },
  {
    id: 5,
    title: "Subject Test: Indian History",
    description: "100 questions covering entire Indian History syllabus",
    questions: 100,
    duration: 60,
    isFree: true,
    attempts: 876,
    avgScore: "55%",
  },
  {
    id: 6,
    title: "Subject Test: Polity",
    description: "100 questions covering Indian Polity & Governance",
    questions: 100,
    duration: 60,
    isFree: false,
    attempts: 543,
    avgScore: "68%",
  },
];

export default function MockTestsPage() {
  const { data: session, status } = useSession();

