import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! We'll be in touch shortly.");
    }, 600);
  };

  return (
    <main className="py-16">
      <div className="container max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center mb-8">
          Contact Webora Agency
        </h1>
        <form
          onSubmit={onSubmit}
          className="space-y-4 motion-safe:animate-fade-up"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="First name" required />
            <Input placeholder="Last name" required />
          </div>
          <Input type="email" placeholder="Email address" required />
          <Input placeholder="Company (optional)" />
          <Textarea placeholder="How can we help?" rows={6} required />
          <Button
            type="submit"
            className="rounded-full"
            variant="gradient"
            disabled={loading}
          >
            {loading ? "Sending…" : "Send Message"}
          </Button>
        </form>
      </div>
    </main>
  );
}
