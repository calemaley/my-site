import * as React from "react";

function sid(): string {
  const k = "webora_sid";
  let v = localStorage.getItem(k);
  if (!v) {
    v = crypto.randomUUID
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2);
    localStorage.setItem(k, v);
  }
  return v;
}

export default function VisitTracker() {
  React.useEffect(() => {
    const id = sid();
    fetch("/api/track/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sid: id }),
    }).catch(() => {});

    const interval = setInterval(() => {
      fetch("/api/track/heartbeat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sid: id }),
      }).catch(() => {});
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return null;
}
