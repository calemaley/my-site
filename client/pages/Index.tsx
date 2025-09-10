import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import TiltCard from "@/components/ui/tilt-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import {
  MonitorSmartphone,
  MessageCircle,
  Users,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Bot,
  Mail,
  Phone,
  Radar,
  LineChart,
  MessageSquare,
  UserCircle2,
} from "lucide-react";

export default function Index() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-sky-400 via-teal-400 to-cyan-400 opacity-30 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-sky-500 via-teal-500 to-cyan-500 opacity-30 blur-3xl" />
        <div className="container relative py-24 md:py-32 grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs text-muted-foreground bg-background/60 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />{" "}
              Conversion-first websites
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              All-in-One Websites with CRM, Live Chat & Lead Generation
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              We design powerful business websites that don’t just look good —
              they convert. With built-in CRM, live chat, visitor tracking, and
              lead generation tools, we help you turn visitors into paying
              customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="rounded-full px-6"
                variant="gradient"
                asChild
              >
                <Link to="/pricing">
                  Get Started <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-500" /> No free trial
                — real results
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-500" /> Cancel
                anytime
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="relative mx-auto w-full max-w-xl rounded-2xl border bg-card p-3 shadow-xl">
              <div className="aspect-video w-full overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1600&auto=format&fit=crop"
                  alt="AI-powered analytics dashboard"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.01]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                {[
                  { icon: MonitorSmartphone, label: "Websites" },
                  { icon: Users, label: "CRM" },
                  { icon: MessageCircle, label: "Live Chat" },
                  { icon: BarChart3, label: "Analytics" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2"
                  >
                    <Icon className="h-4 w-4 text-teal-600" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MonitorSmartphone,
                title: "Build Websites",
                desc: "Professional, mobile-friendly websites customized for your brand with SEO optimization.",
              },
              {
                icon: Users,
                title: "CRM + Lead Generation",
                desc: "Capture every inquiry, track deals, and manage your customer pipeline with ease.",
              },
              {
                icon: MessageCircle,
                title: "Live Chat & Callbacks",
                desc: "Engage with visitors instantly using live chat or let them request a callback.",
              },
              {
                icon: BarChart3,
                title: "Visitor Analytics",
                desc: "Track visitors in real time and see what drives conversions.",
              },
            ].map(({ icon: Icon, title, desc }, i) =>
              i === 0 ? (
                <TiltCard key={title}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/20 via-teal-500/20 to-cyan-500/20">
                      <Icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold leading-none tracking-tight">
                        {title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              ) : (
                <Card key={title} className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/20 via-teal-500/20 to-cyan-500/20">
                      <Icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <CardTitle className="mt-2">{title}</CardTitle>
                    <CardDescription>{desc}</CardDescription>
                  </CardHeader>
                </Card>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Detailed Features */}
      <section className="py-16">
        <div className="container space-y-10">
          {[
            {
              icon: Users,
              title: "CRM & Lead Management",
              desc: "Every chat, form, and contact is saved automatically into your CRM for easy follow-up.",
            },
            {
              icon: MessageSquare,
              title: "Live Chat",
              desc: "Instant conversations build trust. Answer questions, qualify leads, and schedule calls on the spot.",
            },
            {
              icon: LineChart,
              title: "Visitor Analytics",
              desc: "See exactly who visits your site, which pages they view, and how they engage.",
            },
            {
              icon: UserCircle2,
              title: "Forum & Community",
              desc: "Build customer loyalty with a branded forum where users can connect and share.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="grid items-center gap-6 md:grid-cols-[auto,1fr]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border bg-background">
                <Icon className="h-7 w-7 text-teal-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-muted-foreground mt-1 max-w-3xl">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-background to-slate-50/60 dark:to-background">
        <div className="container">
          <h2 className="text-3xl font-extrabold tracking-tight text-center mb-10">
            How It Works
          </h2>
          <div className="mx-auto max-w-3xl">
            <div className="relative pl-8">
              <div className="absolute left-3 top-0 h-full w-px bg-border" />
              {[
                {
                  icon: MonitorSmartphone,
                  title: "We build or upgrade your website",
                },
                { icon: Bot, title: "Add CRM, Live Chat, and Lead Capture" },
                {
                  icon: Mail,
                  title: "Start engaging with visitors and collecting leads",
                },
                { icon: Radar, title: "Track results with detailed analytics" },
              ].map(({ icon: Icon, title }, i) => (
                <div key={title} className="relative mb-8 last:mb-0">
                  <div className="absolute -left-[29px] mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 via-teal-500 to-cyan-500 text-white">
                    {i + 1}
                  </div>
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-teal-600" />
                    <p className="font-medium">{title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-extrabold tracking-tight text-center mb-8">
            Why Choose Us
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "All-in-One Solution",
              "Easy to Use",
              "Scalable & Affordable",
            ].map((text) => (
              <Card key={text} className="text-center">
                <CardHeader>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/10">
                    <CheckCircle2 className="h-5 w-5 text-teal-600" />
                  </div>
                  <CardTitle className="mt-2 text-xl">{text}</CardTitle>
                  <CardDescription>
                    Powerful features without the complexity. Built for results.
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-slate-50/60 to-background dark:from-background">
        <div className="container">
          <h2 className="text-3xl font-extrabold tracking-tight text-center mb-10">
            What Clients Say
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                quote:
                  "Since switching to Webora Agency, our leads tripled in 2 months.",
                author: "Sarah M.",
                role: "Real Estate Agency",
              },
              {
                quote:
                  "Our new site doesn’t just look professional — it tracks every visitor and lead.",
                author: "James O.",
                role: "Private Clinic",
              },
            ].map((t) => (
              <Card key={t.author} className="transition-all hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">“{t.quote}”</CardTitle>
                  <CardDescription>
                    — {t.author}, {t.role}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl font-extrabold tracking-tight text-center mb-10">
            Simple, Transparent Pricing
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                name: "Starter",
                price: "$199.99",
                features: ["Website", "Live Chat"],
                highlight: false,
              },
              {
                name: "Growth",
                price: "$299.99",
                features: ["Website", "CRM", "Lead Generation"],
                highlight: true,
              },
              {
                name: "Premium",
                price: "$499.99",
                features: ["Website", "CRM", "Live Chat", "Analytics", "Forum"],
                highlight: false,
              },
            ].map((plan) => (
              <Card
                key={plan.name}
                className={plan.highlight ? "border-teal-500 shadow-lg" : ""}
              >
                <CardHeader>
                  <CardTitle className="flex items-baseline justify-between">
                    <span>{plan.name}</span>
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
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            No free trial. Cancel anytime.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-background to-slate-50/60 dark:to-background">
        <div className="container">
          <h2 className="text-3xl font-extrabold tracking-tight text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Do I need technical skills?</AccordionTrigger>
                <AccordionContent>
                  No, we handle setup for you.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  Can I use this with my existing website?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, we can integrate Live Chat and CRM into your current
                  site.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>How do I track my leads?</AccordionTrigger>
                <AccordionContent>
                  Every chat, form, and call is logged into your CRM dashboard
                  with analytics.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute -z-10 inset-0 bg-gradient-to-r from-sky-500/10 via-teal-500/10 to-cyan-500/10" />
        <div className="container text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Ready to Grow Your Business?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Your website should be more than just an online brochure — it should
            generate leads, track visitors, and help you close deals. We make
            that happen.
          </p>
          <div className="mt-6 flex justify-center">
            <Button
              size="lg"
              className="rounded-full px-8"
              variant="gradient"
              asChild
            >
              <Link to="/pricing">Get Started Today</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
