import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Crown, GraduationCap } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "/forever",
    description: "Get started with basic practice",
    features: [
      { text: "500+ free MCQs", included: true },
      { text: "2 free mock tests", included: true },
      { text: "Basic performance analytics", included: true },
      { text: "2 free video courses", included: true },
      { text: "Current affairs (basic)", included: true },
      { text: "All 10,000+ MCQs", included: false },
      { text: "Full-length mock tests", included: false },
      { text: "Advanced analytics & insights", included: false },
      { text: "All video courses", included: false },
      { text: "AI study planner", included: false },
      { text: "Study plan customization", included: false },
      { text: "Priority support", included: false },
    ],
    cta: "Get Started",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "Monthly",
    price: "₹499",
    period: "/month",
    description: "For serious aspirants",
    features: [
      { text: "All 10,000+ MCQs", included: true },
      { text: "All mock tests (100+)", included: true },
      { text: "Advanced analytics & insights", included: true },
      { text: "All video courses", included: true },
      { text: "AI study planner", included: true },
      { text: "Current affairs (full access)", included: true },
      { text: "Detailed solutions", included: true },
      { text: "Performance reports", included: true },
      { text: "Study plan customization", included: true },
      { text: "Bookmarks & notes", included: true },
      { text: "Priority support", included: false },
    ],
    cta: "Start Monthly",
    variant: "default" as const,
    popular: false,
  },
  {
    name: "Yearly",
    price: "₹2,999",
    period: "/year",
    description: "Best value — save 50%",
    features: [
      { text: "All 10,000+ MCQs", included: true },
      { text: "All mock tests (100+)", included: true },
      { text: "Advanced analytics & insights", included: true },
      { text: "All video courses", included: true },
      { text: "AI study planner", included: true },
      { text: "Current affairs (full access)", included: true },
      { text: "Detailed solutions", included: true },
      { text: "Performance reports", included: true },
      { text: "Study plan customization", included: true },
      { text: "Bookmarks & notes", included: true },
      { text: "Priority support", included: true },
    ],
    cta: "Start Yearly",
    variant: "premium" as const,
    popular: true,
  },
  {
    name: "Lifetime",
    price: "₹9,999",
    period: "/once",
    description: "One payment, lifetime access",
    features: [
      { text: "All 10,000+ MCQs", included: true },
      { text: "All mock tests (100+)", included: true },
      { text: "Advanced analytics & insights", included: true },
      { text: "All video courses", included: true },
      { text: "AI study planner", included: true },
      { text: "Current affairs (full access)", included: true },
      { text: "Detailed solutions", included: true },
      { text: "Performance reports", included: true },
      { text: "Study plan customization", included: true },
      { text: "Bookmarks & notes", included: true },
      { text: "Priority support", included: true },
      { text: "All future updates", included: true },
    ],
    cta: "Get Lifetime",
    variant: "default" as const,
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
              <Crown className="h-7 w-7 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Start free. Upgrade when you&apos;re ready to take your preparation
            to the next level.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative flex flex-col ${
                plan.popular ? "border-blue-500 ring-2 ring-blue-200" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant="default" className="bg-blue-600 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <div key={feature.text} className="flex items-start gap-2">
                      {feature.included ? (
                        <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                      ) : (
                        <X className="h-4 w-4 text-gray-300 mt-0.5 shrink-0" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? "text-gray-700" : "text-gray-400"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/register">
                    <Button
                      variant={plan.variant}
                      className="w-full"
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            All plans include a 7-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </div>
  );
}
