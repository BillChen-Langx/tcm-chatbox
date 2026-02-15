"use client";

import { useEffect, useState } from "react";
import { ChatPanel } from "../components/chat-panel";
import { ModeSwitch } from "../components/mode-switch";
import { apiFetch } from "../lib/api";

type Session = {
  id: string;
  patient_alias: string;
  mode: "diagnosis" | "learning";
};

export default function HomePage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [patientAlias, setPatientAlias] = useState("Patient A");
  const [mode, setMode] = useState<"diagnosis" | "learning">("diagnosis");

  useEffect(() => {
    apiFetch<Session[]>("/sessions")
      .then((res) => {
        setSessions(res);
        if (res.length > 0) {
          setActiveSession(res[0]);
          setMode(res[0].mode);
        }
      })
      .catch(() => undefined);
  }, []);

  async function createSession() {
    const created = await apiFetch<Session>("/sessions", {
      method: "POST",
      body: JSON.stringify({ patient_alias: patientAlias, mode })
    });
    setSessions([created, ...sessions]);
    setActiveSession(created);
  }

  async function updateActiveMode(nextMode: "diagnosis" | "learning") {
    setMode(nextMode);
    if (!activeSession) {
      return;
    }

    const updated = await apiFetch<Session>(`/sessions/${activeSession.id}/mode`, {
      method: "PATCH",
      body: JSON.stringify({ mode: nextMode })
    });
    setActiveSession(updated);
    setSessions((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  }

  return (
    <section className="card">
      <h2>Treatment Session</h2>
      <p>Default mode is Diagnosis. Switch to Learning when capturing practitioner knowledge.</p>
      <div className="row" style={{ marginBottom: 12 }}>
        <input value={patientAlias} onChange={(e) => setPatientAlias(e.target.value)} placeholder="Patient alias" />
        <ModeSwitch mode={mode} onChange={updateActiveMode} />
        <button onClick={createSession}>Start Session</button>
      </div>
      {activeSession ? <ChatPanel session={activeSession} /> : <p>No active session yet. Create one to begin.</p>}
    </section>
  );
}