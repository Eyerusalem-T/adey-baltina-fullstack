"use client";

import { useEffect, useState } from "react";
import { Mail, MailOpen } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);

  const load = () => {
    api.get("/contact").then(setMessages);
  };
  useEffect(() => {
    load();
  }, []);

  const toggleResolved = async (id: string, resolved: boolean) => {
    await api.patch(`/contact/${id}/resolved`, { resolved: !resolved });
    load();
  };

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Messages</h1>
      <div className="space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`card-surface rounded-2xl p-4 ${m.resolved ? "opacity-60" : ""}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {m.name}{" "}
                  <span className="text-sage font-normal">· {m.email}</span>
                </p>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  {m.message}
                </p>
                <p className="text-xs text-sage mt-2">
                  {new Date(m.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => toggleResolved(m.id, m.resolved)}
                className="flex items-center gap-1 text-xs text-saffron hover:underline shrink-0"
              >
                {m.resolved ? (
                  <>
                    <MailOpen size={14} /> Resolved
                  </>
                ) : (
                  <>
                    <Mail size={14} /> Mark resolved
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
        {messages.length === 0 && <p className="text-sage">No messages yet.</p>}
      </div>
    </div>
  );
}
