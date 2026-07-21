import Link from "next/link";
import {
  FileQuestion,
  Video,
  BarChart3,
  CalendarCheck,
  Newspaper,
  BookOpen,
  Target,
  Star,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: FileQuestion,
    title: "Smart MCQ Practice",
    description:
      "10,000+ UPSC-style MCQs across all GS subjects with detailed explanations, topic-wise filtering, and adaptive difficulty.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Track your progress with detailed analytics — subject-wise strength/weakness analysis, percentile rankings, and improvement trends.",
  },
  {
    icon: Video,
    title: "Video Courses",
    description:
      "Structured video lectures covering the entire Prelims syllabus, taught by a 5x UPSC Prelims qualifier with 5 Mains and Interview experience.",
  },
  {
    icon: CalendarCheck,
    title: "AI Study Planner",
    description:
      "Personalized daily study plans that adapt to your progress. Smart revision scheduler using spaced repetition.",
  },
  {
    icon: Newspaper,
    title: "Current Affairs Integration",
    description:
      "Daily current affairs with linked MCQs. Every news item comes with practice questions to test your understanding.",
  },
  {
    icon: Target,
    title: "Full-Length Mock Tests",
    description:
      "Simulate the real UPSC Prelims experience with timed mock tests, detailed solutions, and all-India percentile ranking.",
  },
];

const stats = [
  { value: "10,000+", label: "MCQs" },
  { value: "100+", label: "Mock Tests" },
  { value: "500+", label: "Video Lessons" },
  { value: "95%", label: "Success Rate" },
];

const subjects = [
  { name: "Indian History", color: "bg-rose-50 text-rose-700 border-rose-200" },
  { name: "Geography", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { name: "Polity & Governance", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { name: "Economy", color: "bg-violet-50 text-violet-700 border-violet-200" },
  { name: "Science & Tech", color: "bg-cyan-50 text-cyan-700 border-cyan-200" },
  { name: "Environment & Ecology", color: "bg-green-50 text-green-700 border-green-200" },
  { name: "Art & Culture", color: "bg-orange-50 text-orange-700 border-orange-200" },
  { name: "CSAT", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxZTQwYWYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <Star className="h-4 w-4" />
              Built by a 5x UPSC Prelims Qualifier
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
              Crack UPSC Prelims with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">
                Smart Practice
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl leading-8 text-gray-600 max-w-2xl mx-auto">
              The platform that actually understands the UPSC Prelims.
              Thousands of MCQs, mock tests, video courses, and an AI study
              planner — all built from real exam experience.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/register">
                <Button size="xl" className="text-base">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="xl" className="text-base">
                  Explore Features
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              No credit card required • Free tier available
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-blue-600">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Everything You Need to Crack Prelims
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive preparation tools designed by someone who has
              actually cleared the exam — multiple times.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-gray-200 bg-white p-8 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Complete Syllabus Coverage
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              All GS papers covered in depth
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {subjects.map((subject) => (
              <div
                key={subject.name}
                className={`px-5 py-2.5 rounded-full border text-sm font-medium ${subject.color}`}
              >
                {subject.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
          </div>
          <blockquote className="text-xl sm:text-2xl font-medium text-gray-900 leading-relaxed">
            &ldquo;I&apos;ve cleared UPSC Prelims 5 times, with 2 Forest Prelims
            cuts, 5 Mains, and an Interview. This platform is everything I
            wished I had during my preparation.&rdquo;
          </blockquote>
          <div className="mt-6">
            <div className="font-semibold text-gray-900">Founder</div>
            <div className="text-sm text-gray-500">
              5× UPSC Prelims Qualifier • 5× Mains • Interview
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Start Your Prelims Journey Today
          </h2>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Join thousands of aspirants using PrelimsPro to crack India&apos;s
            toughest exam. Start free, upgrade when ready.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/register">
              <Button
                size="xl"
                className="bg-white text-blue-700 hover:bg-blue-50 text-base"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                variant="outline"
                size="xl"
                className="border-white/30 text-white hover:bg-white/10 text-base"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                  <BookOpen className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">
                  Prelims<span className="text-blue-400">Pro</span>
                </span>
              </div>
              <p className="text-sm">
                India&apos;s most intelligent UPSC Prelims preparation platform.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Platform</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/practice" className="hover:text-white transition-colors">Practice MCQs</Link></li>
                <li><Link href="/mock-tests" className="hover:text-white transition-colors">Mock Tests</Link></li>
                <li><Link href="/courses" className="hover:text-white transition-colors">Video Courses</Link></li>
                <li><Link href="/study-planner" className="hover:text-white transition-colors">Study Planner</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-gray-800 text-center text-sm">
            © 2026 PrelimsPro. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

