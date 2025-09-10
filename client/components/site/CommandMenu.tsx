import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function CommandMenu() {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      if (
        (isMac && e.metaKey && e.key.toLowerCase() === "k") ||
        (!isMac && e.ctrlKey && e.key.toLowerCase() === "k")
      ) {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-cmdk", onOpen as EventListener);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-cmdk", onOpen as EventListener);
    };
  }, []);

  const run = (fn: () => void) => {
    fn();
    setOpen(false);
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    toast.success(`Theme: ${isDark ? "Dark" : "Light"}`);
  };

  React.useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") document.documentElement.classList.add("dark");
    const savedBrand = localStorage.getItem("brand");
    if (savedBrand)
      document.documentElement.setAttribute("data-brand", savedBrand);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-start bg-background/60 backdrop-blur-sm p-4">
      <div
        className={cn(
          "mx-auto w-full max-w-xl overflow-hidden rounded-xl border shadow-2xl",
          "bg-card text-card-foreground",
          "ring-1 ring-teal-500/30",
        )}
        role="dialog"
        aria-modal="true"
      >
        <CommandPrimitive label="Command Menu">
          <div className="relative">
            <CommandPrimitive.Input
              autoFocus
              placeholder="Type a command or search pages..."
              className="w-full border-b bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
            <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
          </div>
          <CommandPrimitive.List className="max-h-[60vh] overflow-y-auto p-2">
            <CommandPrimitive.Empty className="px-3 py-2 text-sm text-muted-foreground">
              No results.
            </CommandPrimitive.Empty>

            <CommandPrimitive.Group heading="Navigate" className="pb-2">
              {[
                { label: "Home", to: "/" },
                { label: "Features", to: "/features" },
                { label: "Pricing", to: "/pricing" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <CommandPrimitive.Item
                  key={item.to}
                  onSelect={() => run(() => navigate(item.to))}
                  className="cursor-pointer rounded-md px-3 py-2 text-sm outline-none aria-selected:bg-teal-500/10 aria-selected:text-foreground"
                >
                  {item.label}
                </CommandPrimitive.Item>
              ))}
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Actions" className="pb-2">
              <CommandPrimitive.Item
                onSelect={() => run(toggleTheme)}
                className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-teal-500/10"
              >
                Toggle Theme
              </CommandPrimitive.Item>
              <CommandPrimitive.Item
                onSelect={() =>
                  run(() => {
                    document.documentElement.setAttribute("data-brand", "teal");
                    localStorage.setItem("brand", "teal");
                  })
                }
                className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-teal-500/10"
              >
                Brand: Teal
              </CommandPrimitive.Item>
              <CommandPrimitive.Item
                onSelect={() =>
                  run(() => {
                    document.documentElement.setAttribute(
                      "data-brand",
                      "violet",
                    );
                    localStorage.setItem("brand", "violet");
                  })
                }
                className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-teal-500/10"
              >
                Brand: Violet
              </CommandPrimitive.Item>
              <CommandPrimitive.Item
                onSelect={() =>
                  run(() => {
                    document.documentElement.setAttribute(
                      "data-brand",
                      "amber",
                    );
                    localStorage.setItem("brand", "amber");
                  })
                }
                className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-teal-500/10"
              >
                Brand: Amber
              </CommandPrimitive.Item>
              <CommandPrimitive.Item
                onSelect={() =>
                  run(async () => {
                    await navigator.clipboard.writeText("hello@webora.agency");
                    toast.success("Email copied to clipboard");
                  })
                }
                className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-teal-500/10"
              >
                Copy contact email
              </CommandPrimitive.Item>
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Payments">
              {[
                {
                  label: "Open Growth plan checkout",
                  href: "https://payment.intasend.com/subscriptions/charge/WY75709/plan/",
                },
                {
                  label: "Open Starter plan checkout",
                  href: "https://payment.intasend.com/subscriptions/charge/EKO5QYM/plan/",
                },
                {
                  label: "Open Premium plan checkout",
                  href: "https://payment.intasend.com/subscriptions/charge/3Y3JRKL/plan/",
                },
              ].map((p) => (
                <CommandPrimitive.Item
                  key={p.href}
                  onSelect={() =>
                    run(() =>
                      window.open(p.href, "_blank", "noopener,noreferrer"),
                    )
                  }
                  className="cursor-pointer rounded-md px-3 py-2 text-sm aria-selected:bg-teal-500/10"
                >
                  {p.label}
                </CommandPrimitive.Item>
              ))}
            </CommandPrimitive.Group>
          </CommandPrimitive.List>
        </CommandPrimitive>
      </div>
    </div>
  );
}
