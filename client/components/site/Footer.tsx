import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Facebook, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-gradient-to-b from-background to-background">
      <div className="container py-12 grid gap-10 md:grid-cols-4">
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg overflow-hidden bg-muted">
              <video
                className="h-full w-full object-cover"
                src="https://cdn.builder.io/o/assets%2F21ac9049ad0c4a0a94806f8726fb4dc4%2Fc0c72f9c8af74dd1a83b5d37996f5388?alt=media&token=78a698b5-c3fb-4b3e-a6ca-d187733be85d&apiKey=21ac9049ad0c4a0a94806f8726fb4dc4"
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Webora Agency
            </span>
          </div>
          <p className="text-sm text-muted-foreground max-w-prose">
            We build modern, conversion-focused websites with CRM, live chat,
            analytics, and more — everything you need to turn visitors into
            customers.
          </p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />{" "}
            <a href="mailto:hello@webora.agency" className="hover:underline">
              hello@webora.agency
            </a>
            <span className="mx-2">·</span>
            <Phone className="h-4 w-4" />{" "}
            <a href="tel:+15551234567" className="hover:underline">
              (555) 123-4567
            </a>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <a
              href="#"
              aria-label="Facebook"
              className="text-muted-foreground hover:text-foreground"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="text-muted-foreground hover:text-foreground"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-foreground"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/features" className="hover:underline">
                Features
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:underline">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Newsletter</h4>
          <p className="text-sm text-muted-foreground mb-3">
            Get tips on growing traffic, converting leads, and scaling your
            business.
          </p>
          <form
            className="flex gap-2"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget as HTMLFormElement;
              const email = (new FormData(form).get("email") || "").toString();
              if (!email) return;
              try {
                await fetch("/api/track/newsletter", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email }),
                });
                form.reset();
              } catch {}
            }}
          >
            <Input
              name="email"
              type="email"
              placeholder="Your email"
              required
            />
            <Button className="rounded-full" variant="gradient" type="submit">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Webora Agency. All rights reserved.
      </div>
    </footer>
  );
}
