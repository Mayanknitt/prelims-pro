"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Newspaper, Calendar, Search, BookOpen, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const newsItems = [
  {
    id: 1,
    title: "India becomes 3rd largest startup ecosystem globally",
    summary: "According to the Economic Survey 2025-26, India has become the third largest startup ecosystem in the world with over 1.5 lakh recognized startups.",
    date: "July 21, 2026",
    category: "Economy",
    readTime: "3 min",
  },
  {
    id: 2,
    title: "Supreme Court upholds constitutional validity of data protection framework",
    summary: "The Supreme Court upheld the Digital Personal Data Protection Act, ruling that the right to privacy is not absolute and reasonable restrictions can be imposed.",
    date: "July 20, 2026",
    category: "Polity",
    readTime: "4 min",
  },
  {
    id: 3,
    title: "India's monsoon rainfall 8% above normal in June 2026",
    summary: "IMD reported that India received 8% above normal rainfall in June 2026, with central India receiving the highest excess.",
    date: "July 19, 2026",
    category: "Geography",
    readTime: "2 min",
  },
  {
    id: 4,
    title: "NASA-ISRO joint mission NISER successfully launched",
    summary: "The NISER (NASA-ISRO Synthetic Aperture Radar) mission was successfully launched to observe Earth's surface changes.",
    date: "July 18, 2026",
    category: "Science & Tech",
    readTime: "3 min",
  },
  {
    id: 5,
    title: "India's GDP growth projected at 7.2% for FY 2026-27",
    summary: "The IMF projected India's GDP growth at 7.2% for FY 2026-27, making India the fastest-growing major economy.",
    date: "July 17, 2026",
    category: "Economy",
    readTime: "2 min",
  },
  {
    id: 6,
    title: "New species of frog discovered in Western Ghats",
    summary: "Scientists discovered a new species of bioluminescent frog in the Western Ghats, highlighting the region's biodiversity.",
    date: "July 16, 2026",
    category: "Environment",
    readTime: "3 min",
  },
];

const categories = ["All", "Polity", "Economy", "Environment", "Science & Tech", "Geography", "International"];

export default function CurrentAffairsPage() {
  const { data: session, status } = useSession();

