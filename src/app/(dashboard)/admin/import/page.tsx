"use client";

import { useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Upload,
  ArrowLeft,
  Download,
  CheckCircle2,
  XCircle,
  Loader2,
  FileSpreadsheet,
  AlertTriangle,
} from "lucide-react";

type ImportStatus = "idle" | "uploading" | "processing" | "done" | "error";

export default function ImportPage() {
  const { data: session, status: authStatus } = useSession();
  if (authStatus === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!session) redirect("/login");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadStatus, setUploadStatus] = useState<ImportStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<{
    success: number;
    failed: number;
    errors: string[];
  } | null>(null);
  const [dragOver, setDragOver] = useState(false);

  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const handleFile = async (file: File) => {
    if (!file.name.endsWith(".csv")) {
      toast.error("Please upload a CSV file");
      return;
    }

    setUploadStatus("uploading");
    setProgress(10);
    setResults(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploadStatus("processing");
      setProgress(40);

      const res = await fetch("/api/admin/import", {
        method: "POST",
        body: formData,
      });

      setProgress(90);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Import failed");
      }

      setResults(data);
      setUploadStatus("done");
      setProgress(100);
      toast.success(`Imported ${data.success} questions successfully!`);
    } catch (err: any) {
      setUploadStatus("error");
      toast.error(err.message || "Import failed");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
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
          <h1 className="text-xl font-bold text-gray-900">Import Questions from CSV</h1>
          <p className="text-sm text-gray-500">Bulk upload your MCQs using a spreadsheet</p>
        </div>
      </div>

      {/* Instructions */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-2">How to import:</h3>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-gray-600">
            <li>Download the CSV template below</li>
            <li>Open it in Excel or Google Sheets</li>
            <li>Fill in your questions (one row = one question)</li>
            <li>Save as CSV and upload here</li>
          </ol>
          <div className="mt-4">
            <a href="/templates/question-template.csv" download>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download CSV Template
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Upload Area */}
      <Card
        className={`mb-6 transition-all ${
          dragOver ? "border-blue-500 bg-blue-50" : ""
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <CardContent
          className="p-12 text-center cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
        >
          {uploadStatus === "idle" || uploadStatus === "error" ? (
            <>
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-2xl bg-blue-50 flex items-center justify-center">
                  <Upload className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Drop your CSV file here
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                or click to browse files
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileSelect}
              />
              <Button variant="outline" size="sm">
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Select CSV File
              </Button>
            </>
          ) : uploadStatus === "uploading" || uploadStatus === "processing" ? (
            <div className="py-8">
              <Loader2 className="h-10 w-10 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-sm font-medium text-gray-900 mb-2">
                Processing your file...
              </p>
              <Progress value={progress} max={100} className="max-w-xs mx-auto" />
            </div>
          ) : uploadStatus === "done" && results ? (
            <div className="py-4">
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Import Complete!
              </h3>
              <div className="flex items-center justify-center gap-4">
                <Badge variant="success" className="text-sm px-4 py-1.5">
                  {results.success} imported
                </Badge>
                {results.failed > 0 && (
                  <Badge variant="danger" className="text-sm px-4 py-1.5">
                    {results.failed} failed
                  </Badge>
                )}
              </div>
              {results.errors.length > 0 && (
                <div className="mt-4 text-left max-h-32 overflow-y-auto bg-red-50 rounded-lg p-3">
                  {results.errors.map((err, i) => (
                    <p key={i} className="text-xs text-red-600 flex items-start gap-1">
                      <AlertTriangle className="h-3 w-3 mt-0.5 shrink-0" />
                      {err}
                    </p>
                  ))}
                </div>
              )}
              <div className="mt-6 flex gap-3 justify-center">
                <Button onClick={() => { setUploadStatus("idle"); setResults(null); setProgress(0); }}>
                  Import Another File
                </Button>
                <Link href="/admin/questions">
                  <Button variant="outline">View All Questions</Button>
                </Link>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* CSV Format Guide */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">CSV Format Reference</CardTitle>
          <CardDescription>
            Your CSV should have these columns (first row is headers)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-2 font-medium text-gray-700 border">Column</th>
                  <th className="text-left p-2 font-medium text-gray-700 border">Required</th>
                  <th className="text-left p-2 font-medium text-gray-700 border">Description</th>
                  <th className="text-left p-2 font-medium text-gray-700 border">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-2 border font-mono">subject</td><td className="p-2 border">✅</td><td className="p-2 border">Subject name</td><td className="p-2 border">Polity</td></tr>
                <tr><td className="p-2 border font-mono">topic</td><td className="p-2 border">❌</td><td className="p-2 border">Topic name</td><td className="p-2 border">Constitution</td></tr>
                <tr><td className="p-2 border font-mono">difficulty</td><td className="p-2 border">✅</td><td className="p-2 border">EASY, MEDIUM, or HARD</td><td className="p-2 border">MEDIUM</td></tr>
                <tr><td className="p-2 border font-mono">question_text</td><td className="p-2 border">✅</td><td className="p-2 border">The question</td><td className="p-2 border">Which article...?</td></tr>
                <tr><td className="p-2 border font-mono">option_a</td><td className="p-2 border">✅</td><td className="p-2 border">Option A text</td><td className="p-2 border">Article 32</td></tr>
                <tr><td className="p-2 border font-mono">option_b</td><td className="p-2 border">✅</td><td className="p-2 border">Option B text</td><td className="p-2 border">Article 226</td></tr>
                <tr><td className="p-2 border font-mono">option_c</td><td className="p-2 border">✅</td><td className="p-2 border">Option C text</td><td className="p-2 border">Article 21</td></tr>
                <tr><td className="p-2 border font-mono">option_d</td><td className="p-2 border">✅</td><td className="p-2 border">Option D text</td><td className="p-2 border">Article 14</td></tr>
                <tr><td className="p-2 border font-mono">correct_answer</td><td className="p-2 border">✅</td><td className="p-2 border">A, B, C, or D</td><td className="p-2 border">A</td></tr>
                <tr><td className="p-2 border font-mono">explanation</td><td className="p-2 border">❌</td><td className="p-2 border">Explanation text</td><td className="p-2 border">Article 32...</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
