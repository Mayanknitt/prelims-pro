"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileQuestion,
  Upload,
  BookOpen,
  Users,
  BarChart3,
  PlusCircle,
  Database,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

const quickActions = [
  {
    title: "Add Question",
    description: "Create a new MCQ with options and explanation",
    href: "/admin/questions/new",
    icon: PlusCircle,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Import CSV",
    description: "Bulk upload questions from a CSV file",
    href: "/admin/import",
    icon: Upload,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Manage Subjects",
    description: "Add or edit subjects and topics",
    href: "/admin/subjects",
    icon: BookOpen,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "View Questions",
    description: "Browse, edit, or delete existing questions",
    href: "/admin/questions",
    icon: FileQuestion,
    color: "bg-orange-50 text-orange-600",
  },
];

const stats = [
  { label: "Total Questions", value: "—", icon: FileQuestion, color: "text-blue-600" },
  { label: "Active Users", value: "—", icon: Users, color: "text-green-600" },
  { label: "Subjects", value: "8", icon: BookOpen, color: "text-purple-600" },
  { label: "Avg. Accuracy", value: "—", icon: TrendingUp, color: "text-amber-600" },
];

export default function AdminPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-gray-500">
          Manage your UPSC Prelims platform content
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className={`h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Quick Actions
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {quickActions.map((action) => (
          <Link key={action.title} href={action.href}>
            <Card className="h-full cursor-pointer hover:shadow-md hover:border-blue-200 transition-all duration-200">
              <CardContent className="p-6">
                <div className={`h-10 w-10 rounded-lg ${action.color} flex items-center justify-center mb-4`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  {action.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {action.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* CSV Template Download */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Database className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Don&apos;t have questions yet?</h3>
              <p className="text-sm text-gray-500">
                Download a CSV template, fill it with your MCQs in Excel/Google Sheets, and upload.
              </p>
            </div>
          </div>
          <a
            href="/templates/question-template.csv"
            download
            className="shrink-0"
          >
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Download Template
            </Button>
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
