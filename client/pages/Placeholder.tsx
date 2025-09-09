import { ReactNode } from "react";

export default function Placeholder({ title }: { title: ReactNode }) {
  return (
    <section className="py-24">
      <div className="container text-center max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
          {title}
        </h1>
        <p className="mt-4 text-muted-foreground">
          This page is a placeholder. Tell me what content you want here and
          I’ll build it to match the brand and style.
        </p>
      </div>
    </section>
  );
}
