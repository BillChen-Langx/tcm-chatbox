"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

type Session = {
  id: string;
  patient_alias: string;
  mode: "diagnosis" | "learning";
};

type Message = {
  id: string;
  sender: "practitioner" | "assistant" | "system";
  content: string;
};

type Diagnosis = {
  next_questions: string[];
  possible_patterns: string[];
  prescriptions: string[];
  advice: string[];
  red_flags: string[];
  safety_note: string;
};

export function ChatPanel({ session }: { session: Session }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  async function loadMessages() {
    const data = await apiFetch<Message[]>(`/sessions/${session.id}/messages`);
    setMessages(data);
  }

  useEffect(() => {
    loadMessages().catch(() => undefined);
  }, [session.id]);

  async function send() {
    if (!input.trim()) return;

    await apiFetch(`/sessions/${session.id}/messages`, {
      method: "POST",
      body: JSON.stringify({ content: input })
    });

    const diagnosis = await apiFetch<Diagnosis>(`/diagnosis/sessions/${session.id}/suggest`, {
      method: "POST",
      body: JSON.stringify({ practitioner_input: input })
    });

    setInput("");
    await loadMessages();

    setMessages((prev) => [
      ...prev,
      {
        id: `preview-${Date.now()}`,
        sender: "assistant",
        content: [
          "Next Questions:",
          ...diagnosis.next_questions,
          "",
          "Possible Patterns:",
          ...diagnosis.possible_patterns,
          "",
          "Suggested Prescriptions:",
          ...diagnosis.prescriptions,
          "",
          "Advice:",
          ...diagnosis.advice,
          "",
          `Safety: ${diagnosis.safety_note}`
        ].join("\n")
      }
    ]);
  }

  return (
    <div>
      <h3>
        Session for {session.patient_alias} ({session.mode})
      </h3>
      <div className="chat-box">
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.sender}`}>
            <strong>{m.sender}</strong>
            <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{m.content}</pre>
          </div>
        ))}
      </div>
      <div className="row" style={{ marginTop: 10 }}>
        <textarea
          placeholder="Enter symptoms and observations"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
        />
      </div>
      <div style={{ marginTop: 10 }}>
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}