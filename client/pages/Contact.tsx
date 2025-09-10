import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.currentTarget;
      const fd = new FormData(form);
      const payload = {
        firstName: String(fd.get("firstName") || ""),
        lastName: String(fd.get("lastName") || ""),
        email: String(fd.get("email") || ""),
        company: String(fd.get("company") || ""),
        message: String(fd.get("message") || ""),
      };
      await fetch("/api/track/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success("Thanks! We'll be in touch shortly.");
      form.reset();
    } catch (err) {
      toast.error("Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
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
            <Input name="firstName" placeholder="First name" required />
            <Input name="lastName" placeholder="Last name" required />
          </div>
          <Input
            name="email"
            type="email"
            placeholder="Email address"
            required
          />
          <Input name="company" placeholder="Company (optional)" />
          <Textarea
            name="message"
            placeholder="How can we help?"
            rows={6}
            required
          />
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
