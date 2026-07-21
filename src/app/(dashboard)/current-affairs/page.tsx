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
  { id: 1, title: "India becomes 3rd largest startup ecosystem globally", summary: "According to the Economic Survey 2025-26, India has become the third largest startup ecosystem in the world with over 1.5 lakh recognized startups.", date: "July 21, 2026", category: "Economy", readTime: "3 min" },
  { id: 2, title: "Supreme Court upholds constitutional validity of data protection framework", summary: "The Supreme Court upheld the Digital Personal Data Protection Act, ruling that the right to privacy is not absolute and reasonable restrictions can be imposed.", date: "July 20, 2026", category: "Polity", readTime: "4 min" },
  { id: 3, title: "India\'s monsoon rainfall 8% above normal in June 2026", summary: "IMD reported that India received 8% above normal rainfall in June 2026, with central India receiving the highest excess.", date: "July 19, 2026", category: "Geography", readTime: "2 min" },
  { id: 4, title: "NASA-ISRO joint mission NISER successfully launched", summary: "The NISER (NASA-ISRO Synthetic Aperture Radar) mission was successfully launched to observe Earth\'s surface changes.", date: "July 18, 2026", category: "Science & Tech", readTime: "3 min" },
  { id: 5, title: "India\'s GDP growth projected at 7.2% for FY 2026-27", summary: "The IMF projected India\'s GDP growth at 7.2% for FY 2026-27, making India the fastest-growing major economy.", date: "July 17, 2026", category: "Economy", readTime: "2 min" },
  { id: 6, title: "New species of frog discovered in Western Ghats", summary: "Scientists discovered a new species of bioluminescent frog in the Western Ghats, highlighting the region\'s biodiversity.", date: "July 16, 2026", category: "Environment", readTime: "3 min" },
];

const categories = ["All", "Polity", "Economy", "Environment", "Science & Tech", "Geography", "International"];

export default function CurrentAffairsPage() {
  const { data: session, status } = useSession();
  if (status === "loading") return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" /></div>;
  if (!session) redirect("/login");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Current Affairs</h1>
          <p className="mt-1 text-gray-500">Stay updated with daily news relevant for UPSC Prelims</p>
        </div>
        <div className="mt-4 sm:mt-0 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search current affairs..." className="pl-10 w-full sm:w-72" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (<Button key={cat} variant={cat === "All" ? "default" : "outline"} size="sm" className="rounded-full">{cat}</Button>))}
      </div>
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 mb-8">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center"><BookOpen className="h-6 w-6 text-blue-600" /></div>
            <div><h3 className="font-semibold text-gray-900">Monthly Compilation</h3><p className="text-sm text-gray-500">Download the July 2026 current affairs PDF</p></div>
          </div>
          <Button variant="outline" className="shrink-0">Download PDF <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </CardContent>
      </Card>
      <div className="space-y-4">
        {newsItems.map((item) => (
          <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{item.category}</Badge>
                    <span className="flex items-center text-xs text-gray-400"><Calendar className="h-3 w-3 mr-1" />{item.date}</span>
                    <span className="text-xs text-gray-400">{item.readTime} read</span>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{item.summary}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-300 shrink-0 mt-1" />
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100">
                <Link href={"/quiz?ca=" + item.id} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700">
                  <Newspaper className="h-3 w-3" /> Practice MCQs from this article (3 questions) <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center"><Button variant="outline" size="lg">Load More Articles</Button></div>
    </div>
  );
}
