"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  PlusCircle,
  Search,
  ArrowLeft,
  FileQuestion,
  Trash2,
  Loader2,
} from "lucide-react";

interface Question {
  id: string;
  text: string;
  difficulty: string;
  status: string;
  subject: { name: string };
  topic: { name: string } | null;
  options: { label: string; text: string; isCorrect: boolean }[];
  createdAt: string;
  _count: { bookmarks: number; userAnswers: number };
}

export default function QuestionsListPage() {
  const { data: session, status } = useSession();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  useEffect(() => {
    loadQuestions();
  }, [page]);

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/questions?page=${page}&limit=20`);
      const data = await res.json();
      setQuestions(data.questions || []);
      setTotal(data.pagination?.total || 0);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch {
      toast.error("Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  const filteredQuestions = questions.filter(
    (q) =>
      q.text.toLowerCase().includes(search.toLowerCase()) ||
      q.subject?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const getDifficultyColor = (d: string) => {
    switch (d) {
      case "EASY": return "success";
      case "MEDIUM": return "warning";
      case "HARD": return "danger";
      default: return "default";
    }
  };

  const truncateText = (text: string, max: number) =>
    text.length > max ? text.substring(0, max) + "..." : text;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/admin">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Questions</h1>
            <p className="text-sm text-gray-500">{total} total questions</p>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-4 sm:mt-0">
          <Link href="/admin/import">
            <Button variant="outline" size="sm">
              <PlusCircle className="h-4 w-4 mr-2" />
              Bulk Import
            </Button>
          </Link>
          <Link href="/admin/questions/new">
            <Button size="sm">
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search questions by text or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="text-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-sm text-gray-500">Loading questions...</p>
        </div>
      ) : filteredQuestions.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileQuestion className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              No questions yet
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Start by adding your first question
            </p>
            <Link href="/admin/questions/new">
              <Button>
                <PlusCircle className="h-4 w-4 mr-2" />
                Add First Question
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredQuestions.map((q) => (
            <Card key={q.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge variant="outline" className="text-xs">
                        {q.subject?.name}
                      </Badge>
                      {q.topic && (
                        <span className="text-xs text-gray-400">{q.topic.name}</span>
                      )}
                      <Badge variant={getDifficultyColor(q.difficulty) as any} className="text-xs">
                        {q.difficulty}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-900 leading-relaxed">
                      {truncateText(q.text, 200)}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span>{q.options.length} options</span>
                      <span>{q._count.userAnswers} attempts</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button variant="ghost" size="sm" className="text-gray-400">
                      {q._count.bookmarks}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-500">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
