import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Command, Menu } from "lucide-react";
import CommandMenu from "@/components/site/CommandMenu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
        >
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
          <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-[linear-gradient(to_right,var(--brand-from),var(--brand-via),var(--brand-to))]">
            Webora Agency
          </span>
        </Link>
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "transition-colors hover:text-foreground/80 hover:underline underline-offset-4 decoration-teal-500",
                  isActive ? "text-foreground" : "text-foreground/70",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-5/6 sm:max-w-xs">
              <div className="mb-4 flex items-center gap-2">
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
                <span className="text-lg font-extrabold tracking-tight">
                  Webora Agency
                </span>
              </div>
              <div className="grid gap-2 text-sm">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground",
                        isActive
                          ? "bg-accent text-accent-foreground"
                          : "text-foreground/80",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4 grid gap-2">
                <Button
                  onClick={() => window.dispatchEvent(new Event("open-cmdk"))}
                  variant="outline"
                >
                  Search ⌘K
                </Button>
                <Button className="rounded-full" variant="gradient" asChild>
                  <Link to="/pricing">Get Started</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <Button
            variant="ghost"
            className="hidden md:inline-flex"
            onClick={() => window.dispatchEvent(new Event("open-cmdk"))}
          >
            <Command className="mr-2 h-4 w-4" />
            <span className="text-sm">Search</span>
            <kbd className="ml-2 rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </Button>
          <Button className="rounded-full" variant="gradient" asChild>
            <Link to="/pricing">Get Started</Link>
          </Button>
        </div>
      </div>
      <CommandMenu />
    </header>
  );
}
