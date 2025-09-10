import * as React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ContactItem {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  message: string;
  ts: number;
}
interface NewsletterItem {
  id: string;
  email: string;
  ts: number;
}
interface Stats {
  contacts: { count: number; latest: ContactItem[] };
  newsletters: { count: number; latest: NewsletterItem[] };
  visits: { total: number; online: number };
}

export default function Vibasic() {
  const [stats, setStats] = React.useState<Stats | null>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const t = localStorage.getItem("admin_token");
    if (!t) return;
    setToken(t);
  }, []);

  React.useEffect(() => {
    if (!token) return;
    fetch("/api/track/stats", { headers: { "x-admin-token": token } })
      .then(async (r) => {
        if (!r.ok) throw new Error("unauthorized");
        return r.json();
      })
      .then(setStats)
      .catch(() => setError("Unauthorized"));

    const es = new EventSource(
      `/api/track/stream?token=${encodeURIComponent(token)}`,
    );
    es.onmessage = (ev) => {
      try {
        const { type, payload } = JSON.parse(ev.data);
        if (type === "stats") setStats(payload);
      } catch {}
    };
    es.onerror = () => {};
    return () => es.close();
  }, [token]);

  const onLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const u = String(fd.get("username") || "");
    const p = String(fd.get("password") || "");
    const t = btoa(`${u}:${p}`);
    fetch("/api/track/stats", { headers: { "x-admin-token": t } })
      .then((r) => {
        if (!r.ok) throw new Error("unauthorized");
        localStorage.setItem("admin_token", t);
        setToken(t);
        setError(null);
      })
      .catch(() => setError("Invalid credentials"));
  };

  const onLogout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
    setStats(null);
  };

  if (!token) {
    return (
      <main className="py-16">
        <div className="container max-w-sm">
          <h1 className="text-3xl font-extrabold tracking-tight text-center mb-6">
            Vibasic Login
          </h1>
          <form
            onSubmit={onLogin}
            className="space-y-3 rounded-xl border bg-card p-6 shadow-sm"
          >
            <div>
              <label className="text-sm">Username</label>
              <input
                name="username"
                defaultValue=""
                required
                className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm">Password</label>
              <input
                name="password"
                type="password"
                required
                className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <button
              className="w-full rounded-full bg-[linear-gradient(to_right,var(--brand-from),var(--brand-via),var(--brand-to))] px-4 py-2 text-white text-sm"
              type="submit"
            >
              Login
            </button>
            <p className="text-xs text-muted-foreground text-center">
              Hint: use provided credentials
            </p>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="py-16">
      <div className="container">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-center mb-8">
          Vibasic Admin
        </h1>
        <p className="text-center text-sm text-muted-foreground mb-10">
          Live overview of contacts, newsletter subscriptions, and visitors.
        </p>
        <div className="mb-6 text-center">
          <button
            onClick={onLogout}
            className="inline-flex items-center rounded-full border px-3 py-1 text-xs hover:bg-accent"
          >
            Logout
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Total Contacts</CardTitle>
              <CardDescription>All contact form submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-extrabold">
                {stats?.contacts.count ?? 0}
              </div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Newsletter Subs</CardTitle>
              <CardDescription>Total newsletter signups</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-extrabold">
                {stats?.newsletters.count ?? 0}
              </div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader>
              <CardTitle>Visitors</CardTitle>
              <CardDescription>Online now / total visits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-extrabold">
                {stats?.visits.online ?? 0}
                <span className="text-base text-muted-foreground">
                  {" "}
                  / {stats?.visits.total ?? 0}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Contacts</CardTitle>
              <CardDescription>Last 5 submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(stats?.contacts.latest ?? []).map((c) => (
                  <div key={c.id} className="rounded-lg border p-3">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">
                        {c.firstName} {c.lastName}
                      </div>
                      <Badge variant="secondary">
                        {new Date(c.ts).toLocaleString()}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {c.email}
                      {c.company ? ` • ${c.company}` : ""}
                    </div>
                    <Separator className="my-2" />
                    <div className="text-sm">{c.message}</div>
                  </div>
                ))}
                {(!stats || stats.contacts.latest.length === 0) && (
                  <div className="text-sm text-muted-foreground">
                    No contacts yet.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Newsletter Subs</CardTitle>
              <CardDescription>Last 5 signups</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(stats?.newsletters.latest ?? []).map((n) => (
                  <div
                    key={n.id}
                    className="flex items-center justify-between rounded-lg border p-3 text-sm"
                  >
                    <span>{n.email}</span>
                    <Badge variant="secondary">
                      {new Date(n.ts).toLocaleString()}
                    </Badge>
                  </div>
                ))}
                {(!stats || stats.newsletters.latest.length === 0) && (
                  <div className="text-sm text-muted-foreground">
                    No subscriptions yet.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
