"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  ArrowLeft,
  Save,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";

const SUBJECTS = [
  "Indian History",
  "Geography",
  "Polity & Governance",
  "Economy",
  "Science & Technology",
  "Environment & Ecology",
  "Art & Culture",
  "CSAT",
];

const TOPICS_BY_SUBJECT: Record<string, string[]> = {
  "Indian History": ["Ancient India", "Medieval India", "Modern India", "Art & Culture"],
  Geography: ["Physical Geography", "Human Geography", "Indian Geography", "Climatology"],
  "Polity & Governance": ["Constitution", "Parliament", "Judiciary", "Federal System", "Local Governance"],
  Economy: ["Macroeconomics", "Indian Economy", "Budget", "Banking", "Fiscal Policy"],
  "Science & Technology": ["Biotechnology", "Space Technology", "Defense Tech", "Nuclear Technology"],
  "Environment & Ecology": ["Ecology", "Biodiversity", "Climate Change", "Environmental Acts"],
  "Art & Culture": ["Architecture", "Painting", "Music & Dance", "Literature"],
  CSAT: ["Comprehension", "Reasoning", "Mathematics", "Data Interpretation"],
};

const DIFFICULTIES = ["EASY", "MEDIUM", "HARD"];

interface Option {
  label: string;
  text: string;
}

export default function NewQuestionPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("MEDIUM");
  const [questionText, setQuestionText] = useState("");
  const [explanation, setExplanation] = useState("");
  const [options, setOptions] = useState<Option[]>([
    { label: "A", text: "" },
    { label: "B", text: "" },
    { label: "C", text: "" },
    { label: "D", text: "" },
  ]);
  const [correctAnswer, setCorrectAnswer] = useState("A");

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !questionText || options.some((o) => !o.text)) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/admin/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          topic: topic || undefined,
          difficulty,
          text: questionText,
          explanation: explanation || undefined,
          options: options.map((o) => ({
            label: o.label,
            text: o.text,
            isCorrect: o.label === correctAnswer,
          })),
        }),
      });

      if (!res.ok) throw new Error("Failed to create question");

      toast.success("Question created successfully!");
      router.push("/admin/questions");
    } catch (err) {
      toast.error("Failed to create question. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const updateOption = (index: number, text: string) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], text };
    setOptions(newOptions);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Add New Question</h1>
          <p className="text-sm text-gray-500">Create a new MCQ for the question bank</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="p-6 space-y-6">
            {/* Subject & Topic */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject <span className="text-red-500">*</span>
                </label>
                <select
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setTopic("");
                  }}
                  className="w-full h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select subject...</option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Topic
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!subject}
                >
                  <option value="">Select topic...</option>
                  {(TOPICS_BY_SUBJECT[subject] || []).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Difficulty
              </label>
              <div className="flex gap-2">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDifficulty(d)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      difficulty === d
                        ? d === "EASY"
                          ? "bg-green-100 text-green-700 ring-2 ring-green-500"
                          : d === "MEDIUM"
                          ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-500"
                          : "bg-red-100 text-red-700 ring-2 ring-red-500"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {d === "EASY" ? "🟢 Easy" : d === "MEDIUM" ? "🟡 Medium" : "🔴 Hard"}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Text */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Question Text <span className="text-red-500">*</span>
              </label>
              <textarea
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Type your question here... Use \n for new lines in statement-based questions."
                required
              />
            </div>

            {/* Options */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Options <span className="text-red-500">*</span>
              </label>
              <div className="space-y-3">
                {options.map((option, idx) => (
                  <div key={option.label} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-medium text-gray-600">
                      {option.label}
                    </span>
                    <Input
                      value={option.text}
                      onChange={(e) => updateOption(idx, e.target.value)}
                      placeholder={`Enter option ${option.label}`}
                      className="flex-1"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setCorrectAnswer(option.label)}
                      className={`shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        correctAnswer === option.label
                          ? "bg-green-100 text-green-700 ring-2 ring-green-500"
                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      {correctAnswer === option.label ? "✓ Correct" : "Correct?"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Explanation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Explanation
              </label>
              <textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Explain why the correct answer is right and others are wrong..."
              />
            </div>

            {/* Submit */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Question
                  </>
                )}
              </Button>
              <Link href="/admin/questions">
                <Button type="button" variant="outline">Cancel</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
