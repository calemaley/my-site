import {
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import PricingCard from "@/components/ui/pricing-card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$199.99",
      features: ["Website", "Live Chat"],
      highlight: false,
      url: "https://payment.intasend.com/subscriptions/charge/EKO5QYM/plan/",
    },
    {
      name: "Growth",
      price: "$299.99",
      features: ["Website", "CRM", "Lead Generation"],
      highlight: true,
      url: "https://payment.intasend.com/subscriptions/charge/WY75709/plan/",
    },
    {
      name: "Premium",
      price: "$499.99",
      features: ["Website", "CRM", "Live Chat", "Analytics", "Forum"],
      highlight: false,
      url: "https://payment.intasend.com/subscriptions/charge/3Y3JRKL/plan/",
    },
  ];
  return (
    <main className="py-16">
      <div className="container">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center mb-12">
          Simple, Transparent Pricing
        </h1>
        <div className="grid gap-6 lg:grid-cols-3 motion-safe:animate-fade-up">
          {plans.map((plan) => (
            <PricingCard key={plan.name} highlight={plan.highlight}>
              <CardHeader>
                <CardTitle className="flex items-baseline justify-between">
                  <span className="tracking-tight">{plan.name}</span>
                  <span className="text-3xl font-extrabold">
                    {plan.price}
                    <span className="text-base font-medium text-muted-foreground">
                      /month
                    </span>
                  </span>
                </CardTitle>
                <CardDescription>
                  {plan.name === "Starter" && "Includes: Website + Live Chat"}
                  {plan.name === "Growth" &&
                    "Includes: Website + CRM + Lead Generation"}
                  {plan.name === "Premium" &&
                    "Includes: Website + CRM + Live Chat + Analytics + Forum"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-600" /> {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-6 w-full rounded-full"
                  variant="gradient"
                  asChild
                >
                  <a href={plan.url} target="_blank" rel="noopener noreferrer">
                    Get Started
                  </a>
                </Button>
              </CardContent>
            </PricingCard>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          No free trial. Cancel anytime.
        </p>
      </div>
    </main>
  );
}
