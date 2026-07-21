"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  ArrowLeft,
  BookOpen,
  Plus,
  Loader2,
  Trash2,
} from "lucide-react";

interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  displayOrder: number;
  _count?: { questions: number; topics: number };
  topics?: { id: string; name: string; slug: string; _count?: { questions: number } }[];
}

export default function SubjectsPage() {
  const { data: session, status } = useSession();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [newSubjectName, setNewSubjectName] = useState("");
  const [adding, setAdding] = useState(false);

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      const res = await fetch("/api/subjects");
      const data = await res.json();
      setSubjects(data.subjects || []);
    } catch {
      toast.error("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  };

  const addSubject = async () => {
    if (!newSubjectName.trim()) return;
    setAdding(true);
    try {
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: newSubjectName.trim(),
          text: "Placeholder question — please delete or edit this.",
          options: [
            { label: "A", text: "Option A", isCorrect: true },
            { label: "B", text: "Option B", isCorrect: false },
          ],
        }),
      });

      if (!res.ok) throw new Error("Failed to create subject");

      toast.success(`Subject "${newSubjectName}" created!`);
      setNewSubjectName("");
      loadSubjects();
    } catch {
      toast.error("Failed to create subject");
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Subjects & Topics</h1>
          <p className="text-sm text-gray-500">Manage your syllabus structure</p>
        </div>
      </div>

      {/* Add Subject */}
      <Card className="mb-6">
        <CardContent className="p-5">
          <div className="flex items-center gap-3">
            <Input
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              placeholder="New subject name..."
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && addSubject()}
            />
            <Button onClick={addSubject} disabled={adding || !newSubjectName.trim()}>
              {adding ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subject
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Subjects List */}
      <div className="space-y-4">
        {subjects.map((subject) => (
          <Card key={subject.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{subject.name}</CardTitle>
                    <p className="text-xs text-gray-500">
                      {subject._count?.questions || 0} questions · {subject._count?.topics || 0} topics
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  Order: {subject.displayOrder}
                </Badge>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
