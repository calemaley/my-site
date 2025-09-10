import * as React from "react";
import { Palette, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

function setBrand(brand: "teal" | "violet" | "amber") {
  document.documentElement.setAttribute("data-brand", brand);
  localStorage.setItem("brand", brand);
}

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

export default function SiteToggles() {
  const [brand, setBrandState] = React.useState<"teal" | "violet" | "amber">(
    "teal",
  );
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const savedBrand = (localStorage.getItem("brand") as any) || "teal";
    setBrand(savedBrand as any);
    setBrandState(savedBrand as any);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const cycleBrand = () => {
    const next =
      brand === "teal" ? "violet" : brand === "violet" ? "amber" : "teal";
    setBrand(next);
    setBrandState(next);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[65] flex flex-col gap-2">
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full shadow-md"
        onClick={() => {
          toggleTheme();
          setIsDark(!isDark);
        }}
        aria-label="Toggle theme"
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
      <Button
        size="icon"
        variant="secondary"
        className="rounded-full shadow-md"
        onClick={cycleBrand}
        aria-label="Cycle brand color"
      >
        <Palette className="h-4 w-4" />
      </Button>
    </div>
  );
}
