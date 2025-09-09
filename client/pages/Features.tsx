import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import FlipCard from "@/components/ui/flip-card";
import {
  CheckCircle2,
  MonitorSmartphone,
  Users,
  MessageCircle,
  BarChart3,
} from "lucide-react";

export default function Features() {
  const features = [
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
  ];
  return (
    <main className="py-16">
      <div className="container">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center mb-12">
          Everything You Need to Convert
        </h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 motion-safe:animate-fade-up">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title}>
              <CardHeader>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500/20 via-teal-500/20 to-cyan-500/20">
                  <Icon className="h-5 w-5 text-teal-600" />
                </div>
                <CardTitle className="mt-2">{title}</CardTitle>
                <CardDescription>{desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 motion-safe:animate-fade-up">
          {["Fast setup", "SEO optimized", "Responsive by default"].map((b) => (
            <FlipCard
              key={b}
              className="text-center"
              front={
                <>
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-teal-500/10">
                    <CheckCircle2 className="h-5 w-5 text-teal-600" />
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {b}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Delivered with best practices and performance in mind.
                  </p>
                </>
              }
              back={
                <>
                  <h3 className="text-xl font-semibold">{b}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Clean code, fast load times, and responsive by default.
                    Built to convert and scale.
                  </p>
                </>
              }
            />
          ))}
        </div>
      </div>
    </main>
  );
}
