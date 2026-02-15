"use client";

import { FormEvent, useState } from "react";
import { apiFetch } from "../../lib/api";

export default function RegisterPage() {
  const [email, setEmail] = useState("practitioner@tcm.local");
  const [fullName, setFullName] = useState("Practitioner");
  const [password, setPassword] = useState("password123");
  const [role, setRole] = useState("practitioner");
  const [status, setStatus] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    try {
      await apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          full_name: fullName,
          role
        })
      });
      setStatus("Registration successful.");
    } catch (err) {
      setStatus(`Registration failed: ${String(err)}`);
    }
  }

  return (
    <section className="card" style={{ maxWidth: 560 }}>
      <h2>Register User</h2>
      <form onSubmit={submit}>
        <div style={{ marginBottom: 10 }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        </div>
        <div style={{ marginBottom: 10 }}>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" />
        </div>
        <div style={{ marginBottom: 10 }}>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        </div>
        <div style={{ marginBottom: 10 }}>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="practitioner">Practitioner</option>
            <option value="senior_practitioner">Senior Practitioner</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button type="submit">Register</button>
      </form>
      <p>{status}</p>
    </section>
  );
}